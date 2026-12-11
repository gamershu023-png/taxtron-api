// Belvoid Studio: "Your own AI" (bring your own key) for Copilot.
//
// The user's Claude or Gemini API key is kept in the Windows Credential Manager (DPAPI-protected,
// per Windows user) and NEVER goes back to the web view: JavaScript can save, check (last 4
// characters), clear and use it, but cannot read it. Every model call is made from here, to two
// fixed provider URLs only, with the key added as a header here:
//   anthropic -> https://api.anthropic.com/v1/messages        (x-api-key)
//   gemini    -> https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent
//                                                              (x-goog-api-key, never in the URL)
//   openrouter -> https://openrouter.ai/api/v1/messages      (Authorization: Bearer; key made by
//                 "Connect with OpenRouter": the user signs in on openrouter.ai, sets a spend limit
//                 and expiry there, and OpenRouter hands this app a key via OAuth PKCE on a
//                 one-time 127.0.0.1 loopback page. The user never copies or pastes a key.)
// Nothing is sent to Belvoid's servers. Error text never contains the key.
// On non-Windows builds (Linux CI robots) keys live in process memory only.

use std::collections::HashMap;
use std::sync::Mutex;
use std::time::Duration;

use serde::Serialize;

const SERVICE: &str = "Belvoid Studio - Your own AI";
const USER_AGENT: &str = "BelvoidStudio/2.8 (+https://belvoid.com; your own AI)";
const MAX_BODY_BYTES: usize = 6 * 1024 * 1024;
const MAX_RESPONSE_BYTES: usize = 8 * 1024 * 1024;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Provider {
    Anthropic,
    Gemini,
    OpenRouter,
}

impl Provider {
    pub fn parse(raw: &str) -> Result<Provider, String> {
        match raw.trim().to_ascii_lowercase().as_str() {
            "anthropic" | "claude" => Ok(Provider::Anthropic),
            "gemini" | "google" => Ok(Provider::Gemini),
            "openrouter" => Ok(Provider::OpenRouter),
            _ => Err("Unknown AI provider. Use OpenRouter, Claude or Gemini.".to_string()),
        }
    }
    fn account(&self) -> &'static str {
        match self {
            Provider::Anthropic => "anthropic",
            Provider::Gemini => "gemini",
            Provider::OpenRouter => "openrouter",
        }
    }
    fn name(&self) -> &'static str {
        match self {
            Provider::Anthropic => "Claude",
            Provider::Gemini => "Gemini",
            Provider::OpenRouter => "OpenRouter",
        }
    }
}

/// Basic shape check so a pasted sentence or a password never gets stored as a key.
pub fn check_key_shape(provider: Provider, key: &str) -> Result<String, String> {
    let k = key.trim().to_string();
    let ok_chars = k.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_');
    match provider {
        Provider::Anthropic => {
            if !(k.starts_with("sk-ant-") && k.len() >= 40 && k.len() <= 256 && ok_chars) {
                return Err("That doesn't look like a Claude API key. It starts with sk-ant- and comes from console.anthropic.com (API keys).".to_string());
            }
        }
        Provider::Gemini => {
            if !(k.len() >= 30 && k.len() <= 128 && ok_chars) {
                return Err("That doesn't look like a Gemini API key. Create one at aistudio.google.com (Get API key) and paste it here.".to_string());
            }
        }
        Provider::OpenRouter => {
            if !(k.starts_with("sk-or-") && k.len() >= 30 && k.len() <= 256 && ok_chars) {
                return Err("That doesn't look like an OpenRouter key. Use Connect with OpenRouter instead, or paste a key that starts with sk-or-.".to_string());
            }
        }
    }
    Ok(k)
}

/// Model ids go into a URL path for Gemini, so only plain ids are allowed.
pub fn check_model_id(model: &str) -> Result<String, String> {
    let m = model.trim();
    let ok = m.len() >= 3 && m.len() <= 80 && !m.contains("..") && m.chars().all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-' || c == '.' || c == '_');
    if ok {
        Ok(m.to_string())
    } else {
        Err("That model name isn't valid.".to_string())
    }
}

pub fn endpoint(provider: Provider, model: &str) -> Result<String, String> {
    match provider {
        Provider::Anthropic => Ok("https://api.anthropic.com/v1/messages".to_string()),
        Provider::Gemini => {
            let m = check_model_id(model)?;
            Ok(format!("https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"))
        }
        Provider::OpenRouter => Ok("https://openrouter.ai/api/v1/messages".to_string()),
    }
}

pub fn models_endpoint(provider: Provider) -> &'static str {
    match provider {
        Provider::Anthropic => "https://api.anthropic.com/v1/models?limit=100",
        Provider::Gemini => "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",
        // The key's own spend limit and usage (no tokens spent).
        Provider::OpenRouter => "https://openrouter.ai/api/v1/key",
    }
}

/// "sk-ant-…a1b2" style hint: never more than the last 4 characters.
pub fn key_hint(provider: Provider, key: &str) -> String {
    let tail: String = key.chars().rev().take(4).collect::<Vec<_>>().into_iter().rev().collect();
    match provider {
        Provider::Anthropic => format!("sk-ant-…{tail}"),
        Provider::Gemini => format!("…{tail}"),
        Provider::OpenRouter => format!("sk-or-…{tail}"),
    }
}

/// Remove anything that looks like the key from a provider error before it reaches the UI.
pub fn scrub(text: &str, key: &str) -> String {
    let mut s = text.to_string();
    if key.len() >= 8 {
        s = s.replace(key, "[your key]");
    }
    s.chars().take(600).collect()
}

// ------------------------------------------------------------------ key storage

static MEMORY: Mutex<Option<HashMap<String, String>>> = Mutex::new(None);

#[cfg(windows)]
fn store_set(provider: Provider, key: &str) -> Result<(), String> {
    let entry = keyring::Entry::new(SERVICE, provider.account()).map_err(|e| format!("Couldn't open Windows Credential Manager: {e}"))?;
    entry.set_password(key).map_err(|e| format!("Couldn't save the key in Windows Credential Manager: {e}"))
}
#[cfg(windows)]
fn store_get(provider: Provider) -> Result<Option<String>, String> {
    let entry = keyring::Entry::new(SERVICE, provider.account()).map_err(|e| format!("Couldn't open Windows Credential Manager: {e}"))?;
    match entry.get_password() {
        Ok(k) => Ok(Some(k)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(e) => Err(format!("Couldn't read the key from Windows Credential Manager: {e}")),
    }
}
#[cfg(windows)]
fn store_clear(provider: Provider) -> Result<(), String> {
    let entry = keyring::Entry::new(SERVICE, provider.account()).map_err(|e| format!("Couldn't open Windows Credential Manager: {e}"))?;
    match entry.delete_credential() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(format!("Couldn't remove the key: {e}")),
    }
}

#[cfg(not(windows))]
fn store_set(provider: Provider, key: &str) -> Result<(), String> {
    let mut g = MEMORY.lock().map_err(|_| "Key store is busy.".to_string())?;
    g.get_or_insert_with(HashMap::new).insert(format!("{SERVICE}/{}", provider.account()), key.to_string());
    Ok(())
}
#[cfg(not(windows))]
fn store_get(provider: Provider) -> Result<Option<String>, String> {
    let g = MEMORY.lock().map_err(|_| "Key store is busy.".to_string())?;
    Ok(g.as_ref().and_then(|m| m.get(&format!("{SERVICE}/{}", provider.account())).cloned()))
}
#[cfg(not(windows))]
fn store_clear(provider: Provider) -> Result<(), String> {
    let mut g = MEMORY.lock().map_err(|_| "Key store is busy.".to_string())?;
    if let Some(m) = g.as_mut() {
        m.remove(&format!("{SERVICE}/{}", provider.account()));
    }
    Ok(())
}

#[allow(dead_code)]
fn _memory_used_on_all_targets() -> bool {
    MEMORY.lock().map(|g| g.is_some()).unwrap_or(false)
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct KeyStatus {
    pub provider: String,
    pub saved: bool,
    pub hint: Option<String>,
    /// "windows-credential-manager" | "memory"
    pub storage: String,
}

fn storage_name() -> String {
    if cfg!(windows) { "windows-credential-manager".to_string() } else { "memory".to_string() }
}

#[tauri::command]
pub fn byok_key_status(provider: String) -> Result<KeyStatus, String> {
    let p = Provider::parse(&provider)?;
    let k = store_get(p)?;
    Ok(KeyStatus { provider: p.account().to_string(), saved: k.is_some(), hint: k.as_deref().map(|k| key_hint(p, k)), storage: storage_name() })
}

#[tauri::command]
pub fn byok_save_key(provider: String, key: String) -> Result<KeyStatus, String> {
    let p = Provider::parse(&provider)?;
    let k = check_key_shape(p, &key)?;
    store_set(p, &k)?;
    Ok(KeyStatus { provider: p.account().to_string(), saved: true, hint: Some(key_hint(p, &k)), storage: storage_name() })
}

#[tauri::command]
pub fn byok_clear_key(provider: String) -> Result<KeyStatus, String> {
    let p = Provider::parse(&provider)?;
    store_clear(p)?;
    Ok(KeyStatus { provider: p.account().to_string(), saved: false, hint: None, storage: storage_name() })
}

// ------------------------------------------------------------------ provider calls

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ProviderReply {
    pub status: u16,
    /// The provider's JSON answer (or an error object), as text for the web view to parse.
    pub body: String,
}

fn client(timeout_sec: u64) -> Result<reqwest::Client, String> {
    reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(Duration::from_secs(15))
        .timeout(Duration::from_secs(timeout_sec.clamp(10, 300)))
        .user_agent(USER_AGENT)
        .build()
        .map_err(|e| format!("Couldn't start the AI request: {e}"))
}

fn with_auth(req: reqwest::RequestBuilder, provider: Provider, key: &str) -> reqwest::RequestBuilder {
    match provider {
        Provider::Anthropic => req.header("x-api-key", key).header("anthropic-version", "2023-06-01"),
        Provider::Gemini => req.header("x-goog-api-key", key),
        Provider::OpenRouter => req
            .header("authorization", format!("Bearer {key}"))
            .header("anthropic-version", "2023-06-01")
            .header("HTTP-Referer", "https://belvoid.com")
            .header("X-Title", "Belvoid Studio"),
    }
}

async fn read_reply(res: reqwest::Response, key: &str) -> Result<ProviderReply, String> {
    let status = res.status().as_u16();
    let bytes = res.bytes().await.map_err(|_| "The AI's answer was cut off. Please try again.".to_string())?;
    if bytes.len() > MAX_RESPONSE_BYTES {
        return Err("The AI's answer was too large.".to_string());
    }
    let text = String::from_utf8_lossy(&bytes).to_string();
    let body = if (200..300).contains(&status) { text } else { scrub(&text, key) };
    Ok(ProviderReply { status, body })
}

fn net_error(provider: Provider, e: reqwest::Error) -> String {
    if e.is_timeout() {
        format!("{} took too long to answer. Please try again.", provider.name())
    } else {
        format!("Couldn't reach {}. Check your internet connection.", provider.name())
    }
}

/// One model call with the saved key. `body` is the provider's JSON request (built by
/// desktop/byok-core.js); `beta` is an optional anthropic-beta header value.
#[tauri::command]
pub async fn byok_call(provider: String, model: String, body: String, beta: Option<String>, timeout_sec: Option<u64>) -> Result<ProviderReply, String> {
    let p = Provider::parse(&provider)?;
    if body.len() > MAX_BODY_BYTES {
        return Err("This project is too large to send in one request. Ask about a shorter part.".to_string());
    }
    serde_json::from_str::<serde_json::Value>(&body).map_err(|_| "The AI request was not valid.".to_string())?;
    let url = endpoint(p, &model)?;
    let key = store_get(p)?.ok_or_else(|| format!("Add your {} key first (Copilot › Your own AI).", p.name()))?;
    let mut req = with_auth(client(timeout_sec.unwrap_or(180))?.post(url), p, &key).header("content-type", "application/json").body(body);
    if let (Provider::Anthropic, Some(b)) = (p, beta.as_deref()) {
        let b = b.trim();
        if !b.is_empty() && b.len() < 120 && b.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == ',') {
            req = req.header("anthropic-beta", b);
        }
    }
    let res = req.send().await.map_err(|e| net_error(p, e))?;
    read_reply(res, &key).await
}

/// "Test connection": lists the models this key can use (cheap, no tokens spent).
#[tauri::command]
pub async fn byok_list_models(provider: String) -> Result<ProviderReply, String> {
    let p = Provider::parse(&provider)?;
    let key = store_get(p)?.ok_or_else(|| format!("Add your {} key first.", p.name()))?;
    let res = with_auth(client(30)?.get(models_endpoint(p)), p, &key).send().await.map_err(|e| net_error(p, e))?;
    read_reply(res, &key).await
}

// ------------------------------------------------------------------ OpenRouter connect (OAuth PKCE)

const OPENROUTER_AUTH: &str = "https://openrouter.ai/auth";
const OPENROUTER_EXCHANGE: &str = "https://openrouter.ai/api/v1/auth/keys";

pub fn base64url(bytes: &[u8]) -> String {
    const T: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let mut out = String::with_capacity(bytes.len() * 4 / 3 + 4);
    for chunk in bytes.chunks(3) {
        let b = [chunk[0], *chunk.get(1).unwrap_or(&0), *chunk.get(2).unwrap_or(&0)];
        let n = ((b[0] as u32) << 16) | ((b[1] as u32) << 8) | b[2] as u32;
        out.push(T[(n >> 18) as usize & 63] as char);
        out.push(T[(n >> 12) as usize & 63] as char);
        if chunk.len() > 1 {
            out.push(T[(n >> 6) as usize & 63] as char);
        }
        if chunk.len() > 2 {
            out.push(T[n as usize & 63] as char);
        }
    }
    out
}

pub fn pkce_challenge(verifier: &str) -> String {
    use sha2::Digest;
    base64url(&sha2::Sha256::digest(verifier.as_bytes()))
}

fn random_token(n: usize) -> Result<String, String> {
    let mut buf = vec![0u8; n];
    getrandom::fill(&mut buf).map_err(|_| "Couldn't make a secure random code.".to_string())?;
    Ok(base64url(&buf))
}

fn url_encode(s: &str) -> String {
    let mut o = String::new();
    for b in s.bytes() {
        if b.is_ascii_alphanumeric() || b"-_.~".contains(&b) {
            o.push(b as char);
        } else {
            o.push_str(&format!("%{b:02X}"));
        }
    }
    o
}

pub fn openrouter_auth_url(port: u16, challenge: &str, state: &str, limit_usd: f64, expiration: &str) -> String {
    let callback = format!("http://localhost:{port}/callback");
    let limit = (limit_usd.clamp(1.0, 500.0) * 100.0).round() / 100.0;
    let exp = match expiration {
        "30-days" | "90-days" | "180-days" | "1-year" | "never" => expiration,
        _ => "90-days",
    };
    format!(
        "{OPENROUTER_AUTH}?callback_url={}&code_challenge={challenge}&code_challenge_method=S256&state={state}&key_label={}&limit={limit}&expiration={exp}",
        url_encode(&callback),
        url_encode("Belvoid Studio")
    )
}

/// Read `code` and `state` from "GET /callback?code=...&state=... HTTP/1.1".
pub fn parse_callback(request_line: &str) -> Option<(String, Option<String>)> {
    let path = request_line.split_whitespace().nth(1)?;
    if !path.starts_with("/callback") {
        return None;
    }
    let query = path.split_once('?')?.1;
    let mut code = None;
    let mut state = None;
    for pair in query.split('&') {
        let (k, v) = pair.split_once('=').unwrap_or((pair, ""));
        let v: String = v.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_' || *c == '.').take(512).collect();
        match k {
            "code" if !v.is_empty() => code = Some(v),
            "state" => state = Some(v),
            _ => {}
        }
    }
    code.map(|c| (c, state))
}

fn page(title: &str, body: &str) -> String {
    format!("<!doctype html><meta charset=utf-8><title>{title}</title><body style=\"font-family:system-ui;background:#0f131d;color:#e7eefb;display:grid;place-items:center;height:100vh;margin:0\"><div style=\"max-width:420px;text-align:center\"><h2>{title}</h2><p>{body}</p></div>")
}

fn answer(stream: &mut std::net::TcpStream, status: &str, html: &str) {
    use std::io::Write;
    let _ = write!(stream, "HTTP/1.1 {status}\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: {}\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n{html}", html.len());
}

static CONNECT_GEN: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);

/// Wait (up to 5 minutes) for OpenRouter to send the browser back with `?code=`.
fn wait_for_code(listener: std::net::TcpListener, state: String, gen: u64) -> Result<String, String> {
    use std::io::Read;
    use std::sync::atomic::Ordering;
    let deadline = std::time::Instant::now() + Duration::from_secs(300);
    loop {
        if CONNECT_GEN.load(Ordering::SeqCst) != gen {
            return Err("Connecting was cancelled.".to_string());
        }
        if std::time::Instant::now() >= deadline {
            return Err("OpenRouter didn't answer within 5 minutes. Please press Connect again.".to_string());
        }
        match listener.accept() {
            Ok((mut stream, _)) => {
                let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
                let mut buf = [0u8; 4096];
                let n = stream.read(&mut buf).unwrap_or(0);
                let head = String::from_utf8_lossy(&buf[..n]).to_string();
                let line = head.lines().next().unwrap_or("");
                match parse_callback(line) {
                    Some((code, got_state)) => {
                        if got_state.as_deref().map(|s| s != state).unwrap_or(false) {
                            answer(&mut stream, "400 Bad Request", &page("That link is out of date", "Go back to Belvoid Studio and press Connect again."));
                            continue;
                        }
                        answer(&mut stream, "200 OK", &page("Connected", "OpenRouter is connected to Belvoid Studio. You can close this tab and go back to the app."));
                        return Ok(code);
                    }
                    None => answer(&mut stream, "404 Not Found", &page("Belvoid Studio", "Waiting for OpenRouter…")),
                }
            }
            Err(ref e) if e.kind() == std::io::ErrorKind::WouldBlock => std::thread::sleep(Duration::from_millis(60)),
            Err(e) => return Err(format!("The local connect page stopped: {e}")),
        }
    }
}

/// "Connect with OpenRouter": opens openrouter.ai in the user's browser, where they sign in and
/// approve a key with a spend limit; the key is then saved in Windows Credential Manager.
#[tauri::command]
pub async fn byok_openrouter_connect(app: tauri::AppHandle, limit_usd: Option<f64>, expiration: Option<String>) -> Result<KeyStatus, String> {
    use std::sync::atomic::Ordering;
    use tauri_plugin_opener::OpenerExt;
    let gen = CONNECT_GEN.fetch_add(1, Ordering::SeqCst) + 1;
    let listener = std::net::TcpListener::bind("127.0.0.1:0").map_err(|e| format!("Couldn't open the local connect page: {e}"))?;
    let port = listener.local_addr().map_err(|e| e.to_string())?.port();
    listener.set_nonblocking(true).map_err(|e| e.to_string())?;
    let verifier = random_token(48)?;
    let state = random_token(18)?;
    let url = openrouter_auth_url(port, &pkce_challenge(&verifier), &state, limit_usd.unwrap_or(5.0), expiration.as_deref().unwrap_or("90-days"));
    app.opener().open_url(&url, None::<&str>).map_err(|e| format!("Couldn't open your browser: {e}"))?;
    let code = tauri::async_runtime::spawn_blocking(move || wait_for_code(listener, state, gen))
        .await
        .map_err(|e| format!("Connecting stopped: {e}"))??;
    let payload = serde_json::json!({ "code": code, "code_verifier": verifier, "code_challenge_method": "S256" }).to_string();
    let res = client(30)?
        .post(OPENROUTER_EXCHANGE)
        .header("content-type", "application/json")
        .body(payload)
        .send()
        .await
        .map_err(|e| net_error(Provider::OpenRouter, e))?;
    let status = res.status().as_u16();
    let text = res.text().await.unwrap_or_default();
    if !(200..300).contains(&status) {
        return Err(format!("OpenRouter didn't confirm the connection (HTTP {status}). Please press Connect again."));
    }
    let key = serde_json::from_str::<serde_json::Value>(&text)
        .ok()
        .and_then(|v| v.get("key").and_then(|k| k.as_str()).map(|s| s.to_string()))
        .ok_or_else(|| "OpenRouter's answer had no key. Please press Connect again.".to_string())?;
    let k = check_key_shape(Provider::OpenRouter, &key)?;
    store_set(Provider::OpenRouter, &k)?;
    if let Some(win) = tauri::Manager::get_webview_window(&app, "main") {
        let _ = win.unminimize();
        let _ = win.set_focus();
    }
    Ok(KeyStatus { provider: "openrouter".to_string(), saved: true, hint: Some(key_hint(Provider::OpenRouter, &k)), storage: storage_name() })
}

#[tauri::command]
pub fn byok_openrouter_cancel() {
    CONNECT_GEN.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn provider_parse_and_endpoints_are_fixed() {
        assert_eq!(Provider::parse("Claude").unwrap(), Provider::Anthropic);
        assert_eq!(Provider::parse("gemini").unwrap(), Provider::Gemini);
        assert!(Provider::parse("openai").is_err());
        assert_eq!(endpoint(Provider::Anthropic, "anything").unwrap(), "https://api.anthropic.com/v1/messages");
        assert_eq!(
            endpoint(Provider::Gemini, "gemini-3-flash-preview").unwrap(),
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent"
        );
        // A model id can never change the host or path.
        assert!(endpoint(Provider::Gemini, "x/../../evil").is_err());
        assert!(endpoint(Provider::Gemini, "gemini?key=1").is_err());
        assert!(endpoint(Provider::Gemini, "@evil.com").is_err());
    }

    #[test]
    fn key_shapes_and_hints() {
        let good = format!("sk-ant-api03-{}", "a".repeat(40));
        assert!(check_key_shape(Provider::Anthropic, &good).is_ok());
        assert!(check_key_shape(Provider::Anthropic, "hello world").is_err());
        assert!(check_key_shape(Provider::Anthropic, &format!("{good} x")).is_err());
        assert!(check_key_shape(Provider::Gemini, "AIzaSyD-1234567890abcdefghijklmnopqrs").is_ok());
        assert!(check_key_shape(Provider::Gemini, "short").is_err());
        assert_eq!(key_hint(Provider::Anthropic, "sk-ant-api03-xyzW1b2"), "sk-ant-…W1b2");
        assert_eq!(key_hint(Provider::Gemini, "AIzaABCD"), "…ABCD");
    }

    #[test]
    fn openrouter_pkce_and_callback() {
        // RFC 7636 appendix B test vector.
        assert_eq!(pkce_challenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"), "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM");
        assert_eq!(base64url(b"hi"), "aGk");
        let u = openrouter_auth_url(51423, "abc", "st8", 5.0, "weird");
        assert!(u.starts_with("https://openrouter.ai/auth?callback_url=http%3A%2F%2Flocalhost%3A51423%2Fcallback&code_challenge=abc&code_challenge_method=S256&state=st8"));
        assert!(u.contains("&limit=5&expiration=90-days"));
        assert_eq!(parse_callback("GET /callback?code=abc-123&state=st8 HTTP/1.1"), Some(("abc-123".to_string(), Some("st8".to_string()))));
        assert_eq!(parse_callback("GET /callback?state=x HTTP/1.1"), None);
        assert_eq!(parse_callback("GET /favicon.ico HTTP/1.1"), None);
        assert_eq!(endpoint(Provider::OpenRouter, "anthropic/claude-sonnet-5.5").unwrap(), "https://openrouter.ai/api/v1/messages");
        assert!(check_key_shape(Provider::OpenRouter, "sk-or-v1-0123456789abcdef0123456789abcdef").is_ok());
        assert!(check_key_shape(Provider::OpenRouter, "sk-ant-nope").is_err());
    }

    #[test]
    fn scrub_removes_the_key() {
        let key = "sk-ant-api03-SECRETSECRET";
        let out = scrub(&format!("{{\"error\":\"bad key {key}\"}}"), key);
        assert!(!out.contains(key));
        assert!(out.contains("[your key]"));
    }

    #[test]
    fn memory_store_round_trip() {
        let good = format!("sk-ant-api03-{}", "b".repeat(40));
        let s = byok_save_key("anthropic".into(), good.clone()).unwrap();
        assert!(s.saved);
        assert_eq!(s.hint.as_deref(), Some("sk-ant-…bbbb"));
        let st = byok_key_status("claude".into()).unwrap();
        assert!(st.saved);
        let c = byok_clear_key("anthropic".into()).unwrap();
        assert!(!c.saved);
        assert!(!byok_key_status("anthropic".into()).unwrap().saved);
    }
}
