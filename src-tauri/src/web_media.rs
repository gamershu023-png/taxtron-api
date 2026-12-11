// Belvoid Studio: safe download of pictures, videos and music from the internet into the
// local asset cache (`%LOCALAPPDATA%\TaxtronStudio\assets`).
//
// Used by the Media Finder (search results from free stock sources) and by "Paste a link".
// Safety rules (same as the server's SSRF guard, plus DNS pinning):
//  - https only, default port, no user:password@, no IP literals, no localhost/.local/.internal;
//  - every host is resolved here and refused if ANY address is private, loopback, link-local,
//    CGNAT, multicast or otherwise not on the public internet; the connection is then pinned to
//    the checked address so DNS cannot switch it afterwards (rebinding);
//  - redirects are followed by hand (max 4) and each hop is checked again;
//  - only image / video / audio bytes are kept, checked by their magic bytes, not the header;
//  - a size cap (default 250 MB) is enforced while streaming; partial files are removed.
// A web page link (text/html) is read up to 1 MB to find its og:image / og:video and that is
// downloaded instead, so "paste the link of a page" works for beginners.

use std::fs;
use std::io::Write;
use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::path::PathBuf;
use std::time::Duration;

use serde::Serialize;

use super::{fnv1a_hex, taxtron_storage_dir, TempFileGuard};

const MAX_REDIRECTS: usize = 4;
const DEFAULT_MAX_BYTES: u64 = 250 * 1024 * 1024;
const HARD_MAX_BYTES: u64 = 600 * 1024 * 1024;
const PAGE_MAX_BYTES: usize = 1024 * 1024;
const USER_AGENT: &str = "BelvoidStudio/2.7 (+https://belvoid.com; media finder)";

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WebMediaResult {
    pub local_path: String,
    pub cached: bool,
    pub size_bytes: u64,
    /// "image" | "video" | "audio"
    pub kind: String,
    pub ext: String,
    pub final_url: String,
    /// The page the media was found on, when the user pasted a web page link.
    pub page_url: Option<String>,
}

// ------------------------------------------------------------------------- pure checks

/// True when an address is NOT on the public internet (or is otherwise unsafe to fetch).
pub fn is_blocked_ip(ip: &IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => is_blocked_v4(v4),
        IpAddr::V6(v6) => {
            if let Some(v4) = v6.to_ipv4_mapped() {
                return is_blocked_v4(&v4);
            }
            let s = v6.segments();
            v6.is_loopback()
                || v6.is_unspecified()
                || v6.is_multicast()
                || (s[0] & 0xfe00) == 0xfc00 // unique local fc00::/7
                || (s[0] & 0xffc0) == 0xfe80 // link local fe80::/10
                || (s[0] & 0xffc0) == 0xfec0 // site local (deprecated)
                || (s[0] == 0x2001 && s[1] == 0x0db8) // documentation
                || (s[0] == 0x0064 && s[1] == 0xff9b) // NAT64 can reach private v4
                || (s[0] == 0x2002) // 6to4 can embed private v4
                || (s[0] == 0 && s[1] == 0 && s[2] == 0 && s[3] == 0 && s[4] == 0 && s[5] == 0) // v4-compatible
        }
    }
}

fn is_blocked_v4(v4: &Ipv4Addr) -> bool {
    let o = v4.octets();
    v4.is_private()
        || v4.is_loopback()
        || v4.is_link_local()
        || v4.is_broadcast()
        || v4.is_multicast()
        || v4.is_unspecified()
        || v4.is_documentation()
        || o[0] == 0
        || (o[0] == 100 && (64..=127).contains(&o[1])) // CGNAT 100.64/10
        || (o[0] == 192 && o[1] == 0 && o[2] == 0) // IETF protocol assignments
        || (o[0] == 198 && (o[1] == 18 || o[1] == 19)) // benchmarking
        || o[0] >= 240 // reserved
}

/// Checks the shape of a URL before any network use. Returns the lower-case host.
pub fn check_url_shape(raw: &str) -> Result<(reqwest::Url, String), String> {
    let url = reqwest::Url::parse(raw.trim()).map_err(|_| "That doesn't look like a web link.".to_string())?;
    if url.scheme() != "https" {
        return Err("Only secure https:// links can be downloaded.".to_string());
    }
    if !url.username().is_empty() || url.password().is_some() {
        return Err("Links with a user name or password are not allowed.".to_string());
    }
    if let Some(port) = url.port() {
        if port != 443 {
            return Err("Links to unusual ports are not allowed.".to_string());
        }
    }
    let host = match url.host() {
        Some(url::Host::Domain(d)) => d.to_ascii_lowercase(),
        Some(_) => return Err("Links to a bare IP address are not allowed.".to_string()),
        None => return Err("That link has no website name.".to_string()),
    };
    let h = host.trim_end_matches('.');
    if h.is_empty()
        || !h.contains('.')
        || h == "localhost"
        || h.ends_with(".localhost")
        || h.ends_with(".local")
        || h.ends_with(".internal")
        || h.ends_with(".lan")
        || h.ends_with(".home.arpa")
        || h.ends_with(".intranet")
        || h.ends_with(".corp")
        || h == "metadata.google.internal"
    {
        return Err("Links to this computer or a private network are not allowed.".to_string());
    }
    Ok((url, h.to_string()))
}

/// What a file really is, from its first bytes: (kind, ext).
pub fn sniff_media(head: &[u8]) -> Option<(&'static str, &'static str)> {
    let starts = |p: &[u8]| head.len() >= p.len() && &head[..p.len()] == p;
    if starts(&[0xFF, 0xD8, 0xFF]) {
        return Some(("image", "jpg"));
    }
    if starts(&[0x89, b'P', b'N', b'G', 0x0D, 0x0A, 0x1A, 0x0A]) {
        return Some(("image", "png"));
    }
    if starts(b"GIF87a") || starts(b"GIF89a") {
        return Some(("image", "gif"));
    }
    if head.len() >= 12 && &head[..4] == b"RIFF" && &head[8..12] == b"WEBP" {
        return Some(("image", "webp"));
    }
    if head.len() >= 12 && &head[..4] == b"RIFF" && &head[8..12] == b"WAVE" {
        return Some(("audio", "wav"));
    }
    if starts(&[0x1A, 0x45, 0xDF, 0xA3]) {
        return Some(("video", "webm"));
    }
    if head.len() >= 12 && &head[4..8] == b"ftyp" {
        let brand = &head[8..12];
        if brand == b"M4A " || brand == b"M4B " {
            return Some(("audio", "m4a"));
        }
        if brand == b"qt  " {
            return Some(("video", "mov"));
        }
        if brand == b"avif" || brand == b"avis" || brand == b"heic" || brand == b"heix" || brand == b"mif1" {
            return None; // FFmpeg/WebView support for these is patchy: refuse with a clear message
        }
        return Some(("video", "mp4"));
    }
    if starts(b"OggS") {
        return Some(("audio", "ogg"));
    }
    if starts(b"fLaC") {
        return Some(("audio", "flac"));
    }
    if starts(b"ID3") || (head.len() >= 2 && head[0] == 0xFF && (head[1] & 0xE0) == 0xE0) {
        return Some(("audio", "mp3"));
    }
    None
}

fn decode_html_attr(s: &str) -> String {
    s.replace("&amp;", "&").replace("&quot;", "\"").replace("&#39;", "'").replace("&#x2F;", "/").replace("&#47;", "/")
}

/// Finds the main picture or video of a web page (og:video, og:image, twitter:image, link rel=image_src).
pub fn extract_page_media(html: &str, base: &reqwest::Url) -> Option<reqwest::Url> {
    let lower = html.to_ascii_lowercase();
    let wanted = [
        "og:video:secure_url",
        "og:video:url",
        "og:video",
        "og:image:secure_url",
        "og:image:url",
        "og:image",
        "twitter:image",
        "twitter:image:src",
    ];
    // Collect <meta ...> tags once.
    let mut metas: Vec<(String, String)> = Vec::new();
    let mut from = 0;
    while let Some(rel) = lower[from..].find("<meta") {
        let start = from + rel;
        let end = match lower[start..].find('>') {
            Some(e) => start + e,
            None => break,
        };
        let tag = &html[start..end];
        let tag_l = &lower[start..end];
        let key = attr_value(tag, tag_l, "property").or_else(|| attr_value(tag, tag_l, "name"));
        let content = attr_value(tag, tag_l, "content");
        if let (Some(k), Some(c)) = (key, content) {
            metas.push((k.to_ascii_lowercase(), c));
        }
        from = end;
    }
    for w in wanted {
        if let Some((_, c)) = metas.iter().find(|(k, c)| k == w && !c.trim().is_empty()) {
            if let Ok(u) = base.join(decode_html_attr(c.trim()).as_str()) {
                // a video page whose og:video is a player page (text/html) is handled by the caller
                return Some(u);
            }
        }
    }
    None
}

fn attr_value(tag: &str, tag_l: &str, name: &str) -> Option<String> {
    let mut search = 0;
    while let Some(rel) = tag_l[search..].find(name) {
        let i = search + rel;
        search = i + name.len();
        // must be a whole attribute name
        if i > 0 {
            let prev = tag_l.as_bytes()[i - 1];
            if !(prev == b' ' || prev == b'\t' || prev == b'\n' || prev == b'\r') {
                continue;
            }
        }
        let rest = &tag_l[search..];
        let trimmed = rest.trim_start();
        if !trimmed.starts_with('=') {
            continue;
        }
        let after_eq_off = search + (rest.len() - trimmed.len()) + 1;
        let val_l = tag_l[after_eq_off..].trim_start();
        let val_off = after_eq_off + (tag_l[after_eq_off..].len() - val_l.len());
        let quote = val_l.chars().next()?;
        if quote == '"' || quote == '\'' {
            let body = &tag[val_off + 1..];
            let close = body.find(quote)?;
            return Some(body[..close].to_string());
        }
        let body = &tag[val_off..];
        let close = body.find(|c: char| c.is_whitespace() || c == '/' || c == '>').unwrap_or(body.len());
        return Some(body[..close].to_string());
    }
    None
}

fn clean_stem(name: &str) -> String {
    let base = name.rsplit(['/', '\\']).next().unwrap_or(name);
    let base = base.split('?').next().unwrap_or(base);
    let base = match base.rfind('.') {
        Some(i) if i > 0 => &base[..i],
        _ => base,
    };
    let mut out = String::new();
    for ch in base.chars() {
        if ch.is_ascii_alphanumeric() || ch == '-' || ch == '_' {
            out.push(ch);
        } else if !out.ends_with('_') {
            out.push('_');
        }
        if out.len() >= 40 {
            break;
        }
    }
    let out = out.trim_matches('_').to_string();
    if out.is_empty() {
        "web_media".to_string()
    } else {
        out
    }
}

// ------------------------------------------------------------------------- network

async fn resolve_public(host: &str) -> Result<SocketAddr, String> {
    let addrs: Vec<SocketAddr> = tokio::net::lookup_host((host, 443))
        .await
        .map_err(|_| format!("Couldn't find the website {host}. Check the link and your internet."))?
        .collect();
    if addrs.is_empty() {
        return Err(format!("Couldn't find the website {host}."));
    }
    if addrs.iter().any(|a| is_blocked_ip(&a.ip())) {
        return Err("That link points to a private network address, so it was blocked for safety.".to_string());
    }
    Ok(addrs[0])
}

fn client_for(host: &str, addr: SocketAddr) -> Result<reqwest::Client, String> {
    reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .resolve(host, addr)
        .connect_timeout(Duration::from_secs(12))
        .timeout(Duration::from_secs(180))
        .user_agent(USER_AGENT)
        .build()
        .map_err(|e| format!("Couldn't start the download: {e}"))
}

/// Download one link (or the main picture/video of a web page) into the asset cache.
#[tauri::command]
pub async fn download_web_media(
    url: String,
    file_name: Option<String>,
    max_mb: Option<u64>,
    cache_key: Option<String>,
) -> Result<WebMediaResult, String> {
    let max_bytes = max_mb.map(|m| m.saturating_mul(1024 * 1024)).unwrap_or(DEFAULT_MAX_BYTES).clamp(1024, HARD_MAX_BYTES);
    let assets_dir: PathBuf = taxtron_storage_dir("assets")?;
    let key = cache_key.filter(|k| !k.trim().is_empty()).unwrap_or_else(|| url.trim().to_string());
    let digest = fnv1a_hex(&key);
    let stem = clean_stem(file_name.as_deref().unwrap_or(url.as_str()));

    // Already downloaded before? (same link = same file)
    for ext in ["jpg", "png", "gif", "webp", "mp4", "mov", "webm", "mp3", "wav", "m4a", "ogg", "flac"] {
        let p = assets_dir.join(format!("{stem}_{digest}.{ext}"));
        if let Ok(meta) = fs::metadata(&p) {
            if meta.is_file() && meta.len() > 64 {
                let kind = sniff_kind_of_ext(ext);
                return Ok(WebMediaResult {
                    local_path: p.to_string_lossy().to_string(),
                    cached: true,
                    size_bytes: meta.len(),
                    kind: kind.to_string(),
                    ext: ext.to_string(),
                    final_url: url.clone(),
                    page_url: None,
                });
            }
        }
    }

    let mut current = url.trim().to_string();
    let mut page_url: Option<String> = None;
    let mut hops = 0usize;
    loop {
        let (parsed, host) = check_url_shape(&current)?;
        let addr = resolve_public(&host).await?;
        let client = client_for(&host, addr)?;
        let mut res = client
            .get(parsed.clone())
            .header("Accept", "image/*,video/*,audio/*,text/html;q=0.5,*/*;q=0.1")
            .send()
            .await
            .map_err(|e| {
                if e.is_timeout() {
                    "The website took too long to answer.".to_string()
                } else {
                    "Couldn't reach that website. Check the link and your internet.".to_string()
                }
            })?;
        let status = res.status();
        if status.is_redirection() {
            hops += 1;
            if hops > MAX_REDIRECTS {
                return Err("That link redirects too many times.".to_string());
            }
            let loc = res
                .headers()
                .get(reqwest::header::LOCATION)
                .and_then(|v| v.to_str().ok())
                .ok_or_else(|| "That link redirects to nowhere.".to_string())?;
            current = parsed.join(loc).map_err(|_| "That link redirects to a broken address.".to_string())?.to_string();
            continue;
        }
        if status.as_u16() == 401 || status.as_u16() == 403 {
            return Err("That website doesn't allow downloads of this file (it needs a sign-in or blocks apps).".to_string());
        }
        if status.as_u16() == 404 {
            return Err("That file is not there any more (404).".to_string());
        }
        if !status.is_success() {
            return Err(format!("The website answered with an error ({}).", status.as_u16()));
        }
        if let Some(len) = res.content_length() {
            if len > max_bytes {
                return Err(format!(
                    "That file is {} MB, more than the {} MB limit.",
                    len / (1024 * 1024),
                    max_bytes / (1024 * 1024)
                ));
            }
        }
        let ctype = res
            .headers()
            .get(reqwest::header::CONTENT_TYPE)
            .and_then(|v| v.to_str().ok())
            .unwrap_or("")
            .to_ascii_lowercase();

        if ctype.starts_with("text/html") || ctype.starts_with("application/xhtml") {
            if page_url.is_some() {
                return Err("That page's preview points to another page, not a picture or video.".to_string());
            }
            let mut buf: Vec<u8> = Vec::new();
            while let Some(chunk) = res.chunk().await.map_err(|_| "The page stopped loading.".to_string())? {
                buf.extend_from_slice(&chunk);
                if buf.len() >= PAGE_MAX_BYTES {
                    break;
                }
            }
            let html = String::from_utf8_lossy(&buf);
            let media = extract_page_media(&html, &parsed)
                .ok_or_else(|| "That page has no main picture or video to take. Right-click the picture and choose \"Copy image address\", then paste that.".to_string())?;
            page_url = Some(parsed.to_string());
            current = media.to_string();
            hops += 1;
            if hops > MAX_REDIRECTS + 1 {
                return Err("That link redirects too many times.".to_string());
            }
            continue;
        }
        if !(ctype.is_empty()
            || ctype.starts_with("image/")
            || ctype.starts_with("video/")
            || ctype.starts_with("audio/")
            || ctype.starts_with("application/octet-stream")
            || ctype.starts_with("binary/octet-stream")
            || ctype.starts_with("application/ogg"))
        {
            return Err("That link is not a picture, video or music file.".to_string());
        }

        // Stream to a temp file with the size cap; check the real type from the first bytes.
        let tmp = assets_dir.join(format!("{stem}_{digest}.part"));
        let mut guard = TempFileGuard::new(tmp.clone());
        let mut file = fs::File::create(&tmp).map_err(|e| format!("Couldn't save the download: {e}"))?;
        let mut total: u64 = 0;
        let mut head: Vec<u8> = Vec::with_capacity(64);
        let mut sniffed: Option<(&'static str, &'static str)> = None;
        while let Some(chunk) = res.chunk().await.map_err(|_| "The download stopped half way. Please try again.".to_string())? {
            total += chunk.len() as u64;
            if total > max_bytes {
                return Err(format!("That file is bigger than the {} MB limit.", max_bytes / (1024 * 1024)));
            }
            if sniffed.is_none() {
                let need = 32usize.saturating_sub(head.len());
                head.extend_from_slice(&chunk[..chunk.len().min(need)]);
                if head.len() >= 32 || total >= 32 {
                    sniffed = Some(sniff_media(&head).ok_or_else(|| {
                        "That file isn't a picture, video or music type Studio can use (JPG, PNG, WebP, GIF, MP4, MOV, WebM, MP3, WAV, M4A, OGG).".to_string()
                    })?);
                }
            }
            file.write_all(&chunk).map_err(|e| format!("Couldn't save the download: {e}"))?;
        }
        if sniffed.is_none() {
            sniffed = sniff_media(&head);
        }
        let (kind, ext) = sniffed.ok_or_else(|| "That file is empty or not a picture, video or music file.".to_string())?;
        file.flush().ok();
        drop(file);
        let target = assets_dir.join(format!("{stem}_{digest}.{ext}"));
        if target.exists() {
            let _ = fs::remove_file(&target);
        }
        fs::rename(&tmp, &target).map_err(|e| format!("Couldn't finish saving the download: {e}"))?;
        guard.disarm();
        return Ok(WebMediaResult {
            local_path: target.to_string_lossy().to_string(),
            cached: false,
            size_bytes: total,
            kind: kind.to_string(),
            ext: ext.to_string(),
            final_url: current,
            page_url,
        });
    }
}

fn sniff_kind_of_ext(ext: &str) -> &'static str {
    match ext {
        "jpg" | "png" | "gif" | "webp" => "image",
        "mp3" | "wav" | "m4a" | "ogg" | "flac" => "audio",
        _ => "video",
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn blocks_private_and_special_addresses() {
        for ip in [
            "127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "255.255.255.255",
            "224.0.0.1", "::1", "fe80::1", "fd00::1", "::ffff:127.0.0.1", "::ffff:10.0.0.1", "64:ff9b::a00:1", "2002:a00:1::1",
        ] {
            let parsed: IpAddr = ip.parse().unwrap();
            assert!(is_blocked_ip(&parsed), "{ip} should be blocked");
        }
        for ip in ["8.8.8.8", "151.101.1.69", "2606:4700::1111", "104.16.0.1"] {
            let parsed: IpAddr = ip.parse().unwrap();
            assert!(!is_blocked_ip(&parsed), "{ip} should be allowed");
        }
    }

    #[test]
    fn url_shape_rules() {
        assert!(check_url_shape("https://images.pexels.com/photos/1/a.jpg").is_ok());
        assert!(check_url_shape("http://images.pexels.com/a.jpg").is_err());
        assert!(check_url_shape("https://user:pw@example.com/a.jpg").is_err());
        assert!(check_url_shape("https://127.0.0.1/a.jpg").is_err());
        assert!(check_url_shape("https://[::1]/a.jpg").is_err());
        assert!(check_url_shape("https://localhost/a.jpg").is_err());
        assert!(check_url_shape("https://printer.local/a.jpg").is_err());
        assert!(check_url_shape("https://example.com:8443/a.jpg").is_err());
        assert!(check_url_shape("file:///C:/Windows/win.ini").is_err());
        assert!(check_url_shape("https://intranet/a.jpg").is_err());
        assert_eq!(check_url_shape("https://Upload.Wikimedia.org/x.png").unwrap().1, "upload.wikimedia.org");
    }

    #[test]
    fn sniffs_real_types_not_names() {
        assert_eq!(sniff_media(&[0xFF, 0xD8, 0xFF, 0xE0, 0, 0]), Some(("image", "jpg")));
        assert_eq!(sniff_media(b"\x89PNG\r\n\x1a\n...."), Some(("image", "png")));
        assert_eq!(sniff_media(b"RIFF\0\0\0\0WEBPVP8 "), Some(("image", "webp")));
        assert_eq!(sniff_media(b"RIFF\0\0\0\0WAVEfmt "), Some(("audio", "wav")));
        assert_eq!(sniff_media(b"\0\0\0\x20ftypisom\0\0\0\0"), Some(("video", "mp4")));
        assert_eq!(sniff_media(b"\0\0\0\x20ftypqt  \0\0\0\0"), Some(("video", "mov")));
        assert_eq!(sniff_media(b"\0\0\0\x20ftypM4A \0\0\0\0"), Some(("audio", "m4a")));
        assert_eq!(sniff_media(b"ID3\x04\0\0\0\0"), Some(("audio", "mp3")));
        assert_eq!(sniff_media(&[0x1A, 0x45, 0xDF, 0xA3, 1, 2]), Some(("video", "webm")));
        assert_eq!(sniff_media(b"<!doctype html><html>"), None);
        assert_eq!(sniff_media(b"MZ\x90\0"), None); // a Windows program pretending to be a picture
        assert_eq!(sniff_media(b"\0\0\0\x20ftypavif\0\0\0\0"), None);
    }

    #[test]
    fn finds_page_preview_picture() {
        let base = reqwest::Url::parse("https://news.example.com/story/1").unwrap();
        let html = r#"<html><head><meta name="twitter:image" content="https://cdn.example.com/t.jpg">
            <meta property='og:image' content='/img/hero.jpg?w=1200&amp;h=630' /></head></html>"#;
        let u = extract_page_media(html, &base).unwrap();
        assert_eq!(u.as_str(), "https://news.example.com/img/hero.jpg?w=1200&h=630");
        let html2 = r#"<meta content="https://v.example.com/clip.mp4" property="og:video"><meta property="og:image" content="https://x/y.jpg">"#;
        assert_eq!(extract_page_media(html2, &base).unwrap().as_str(), "https://v.example.com/clip.mp4");
        assert!(extract_page_media("<html>no meta</html>", &base).is_none());
    }

    #[test]
    fn stems_are_safe_file_names() {
        assert_eq!(clean_stem("https://x.com/a/b/My Photo (1).JPG?x=1"), "My_Photo_1");
        assert_eq!(clean_stem("../../etc/passwd"), "passwd");
        assert_eq!(clean_stem("???"), "web_media");
    }
}
