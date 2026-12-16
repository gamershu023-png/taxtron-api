/**
 * The one list of public pages for search engines and AI answer engines.
 *
 * scripts/build-seo.mjs reads this file and writes, for every page here:
 *   - the <title>, meta description, robots, canonical, Open Graph and Twitter tags,
 *   - JSON-LD structured data (WebPage + BreadcrumbList on every page, plus Organization,
 *     WebSite, SoftwareApplication with the plan prices, WebApplication and FAQPage where they fit),
 * and builds sitemap.xml and llms.txt from the same list.
 *
 * To change a page's title or description, edit it HERE and run `node scripts/build-seo.mjs`.
 * Editing the tags inside the page's `<!-- seo -->` block by hand is undone by the next build.
 *
 * Legal and company pages (privacy, terms, ...) are built by scripts/build-legal.mjs, which writes
 * their head tags itself; they are listed here only for the sitemap and llms.txt (legal: true).
 *
 * Fields:
 *   path         URL path on https://belvoid.com
 *   file         HTML file in the repo
 *   title        <title> (aim for 60 characters or fewer)
 *   description  meta description (about 120 to 160 characters)
 *   name         short name for breadcrumbs and llms.txt
 *   parent       path of the breadcrumb parent ("/" when left out)
 *   kind         extra structured data: "home" | "studio" | "pricing" | "webapp" | "tool"
 *   appName      name of the WebApplication for kind "webapp" / "tool"
 *   category     schema.org applicationCategory for kind "webapp" / "tool"
 *   faq          true: the page's visible <details><summary> questions become FAQPage data
 *   keepLd       true: keep the page's own hand-written JSON-LD as well
 *   llms         section of llms.txt the page goes in ("" or left out: not listed there)
 *   index        false: noindex page (kept out of the sitemap and llms.txt)
 */

export const SITE = "https://belvoid.com";
export const DEFAULT_IMAGE = {
  url: `${SITE}/assets/home/og-belvoid-studio.jpg`,
  width: 1200,
  height: 630,
  alt: "Belvoid Studio editing a 16:9 sunset clip with a caption and the Golden Hour look"
};

export const PAGES = [
  // ---- Belvoid Studio (the main product) ----
  {
    path: "/",
    file: "index.html",
    title: "Belvoid Studio: free video editor for Windows, AI at cost",
    description:
      "Belvoid Studio is a free desktop video editor for Windows, built on the Taxtron engine. Cut, caption, colour and mix on your PC, export up to 4K60 on your GPU, and use AI at its real price.",
    name: "Home",
    kind: "home",
    faq: true,
    llms: "Belvoid Studio"
  },
  {
    path: "/studio",
    file: "studio/index.html",
    title: "Download Belvoid Studio · Free video editor for Windows",
    description:
      "Download Belvoid Studio, the desktop video editor for Windows 10 and 11. Remove silence, caption, grade and mix, then export up to 4K60 on your GPU for free, with no watermark.",
    name: "Belvoid Studio for Windows",
    kind: "studio",
    faq: true,
    llms: "Belvoid Studio"
  },
  {
    path: "/pricing",
    file: "pricing/index.html",
    title: "Belvoid pricing · Free editing, AI at real cost",
    // Prices in this sentence are the pricing page's own wording; keep them in step with edit/ai-prices.js.
    description:
      "Editing in Belvoid Studio is free. For AI, pay ₹150 for 3 months (₹129 a quarter on 1-year auto-pay) or ₹1,500 for life and use Claude, Gemini and Sarvam at their real price with zero markup, or ₹200 for 3 months (₹150 on auto-pay) to also use your own AI account.",
    name: "Pricing",
    kind: "pricing",
    faq: true,
    llms: "Belvoid Studio"
  },
  {
    path: "/edit",
    file: "edit/index.html",
    title: "Belvoid Web Lite · Free online video editor with AI cuts",
    description:
      "Edit short videos in your browser with Belvoid Web Lite: AI jump cuts, captions, templates and quick 720p previews. One account with Belvoid Studio for Windows, which exports up to 4K for free.",
    name: "Web editor",
    kind: "webapp",
    appName: "Belvoid Web Lite",
    category: "MultimediaApplication",
    llms: "Belvoid Studio"
  },
  {
    path: "/docs",
    file: "docs/index.html",
    title: "Belvoid Docs · Guides for Belvoid Studio, AI and the CLI",
    description:
      "How to install and use Belvoid Studio on Windows: free local GPU exports, the AI tools, Copilot, your own AI keys, the belvoid command line tool and MCP server, shortcuts and fixes.",
    name: "Docs",
    faq: true,
    llms: "Belvoid Studio"
  },
  {
    path: "/proof",
    file: "proof/index.html",
    title: "Belvoid Proof: verified video for unboxing, rentals and deposits",
    description:
      "Record a parcel unboxing, a rented flat or a vehicle live in your phone's browser. Belvoid seals it with its server clock and a SHA-256 fingerprint and gives you a link anyone can check. 3 free a month.",
    name: "Belvoid Proof",
    kind: "webapp",
    appName: "Belvoid Proof",
    category: "UtilitiesApplication",
    faq: true,
    llms: "Belvoid Proof"
  },
  { file: "proof/v/index.html", index: false },
  {
    path: "/updates",
    file: "updates/index.html",
    title: "Belvoid Studio release notes and updates",
    description:
      "Release notes for Belvoid Studio, the Windows video editor built on the Taxtron engine, plus news from Belvoid docs, books and tools.",
    name: "Updates",
    llms: "Belvoid Studio"
  },
  {
    path: "/notifications",
    file: "notifications/index.html",
    title: "Announcements · Belvoid",
    description: "Announcements from Belvoid and the Taxtron engine: new Belvoid Studio releases, service notices and changes to plans and tools.",
    name: "Announcements"
  },

  // ---- Free browser tools ----
  {
    path: "/tools",
    file: "tools/index.html",
    title: "Free creator tools that run in your browser · Belvoid",
    description:
      "Free local-first tools from Belvoid: silence trimmer, loudness normalizer, PDF redactor and signer, QR codes, invoices, link cleaner and more. Nothing is uploaded.",
    name: "Tools",
    faq: true,
    llms: "Free tools"
  },
  {
    path: "/tools/silence-trimmer.html",
    file: "tools/silence-trimmer.html",
    title: "Silence Trimmer · Remove dead air from audio and video free",
    description:
      "Remove dead air and awkward pauses from audio or video in your browser. 100% local WebAudio processing, nothing uploaded, no login, instant 16-bit WAV export.",
    name: "Silence Trimmer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Silence Trimmer",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/loudness-normalizer.html",
    file: "tools/loudness-normalizer.html",
    title: "Loudness Normalizer · Free -14 LUFS podcast and video tool",
    description:
      "Normalize podcasts, videos and voiceovers to -14, -16, -19 or -23 LUFS in your browser, with an ITU-R BS.1770 loudness meter, a -1 dBTP true-peak limiter and A/B preview. Nothing uploaded.",
    name: "Loudness Normalizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Loudness Normalizer",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/thumbnail-previewer.html",
    file: "tools/thumbnail-previewer.html",
    title: "Thumbnail Previewer · Test YouTube and Reel thumbnails free",
    description:
      "Preview and split-test YouTube thumbnails and Shorts or Reels covers as they appear on desktop, mobile and the sidebar, with contrast and palette checks. Runs in your browser, nothing uploaded.",
    name: "Thumbnail Previewer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Thumbnail Previewer",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/metadata-scrubber.html",
    file: "tools/metadata-scrubber.html",
    title: "EXIF and GPS Metadata Remover · Free, local image cleaner",
    description:
      "See and remove hidden EXIF, GPS location, camera serial numbers, XMP history, PNG prompts and AI/C2PA metadata from JPEG, PNG, WebP, HEIC and AVIF images, locally in your browser.",
    name: "Metadata Scrubber",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid EXIF, GPS and AI Metadata Scrubber",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/safe-zone-checker.html",
    file: "tools/safe-zone-checker.html",
    title: "Safe Zone Checker for Reels, Shorts and TikTok · Free",
    description:
      "Check Instagram Reels, YouTube Shorts and TikTok safe zones on 9:16 videos and images in your browser, see where captions collide with the app's buttons, and export overlay PNGs. Nothing uploaded.",
    name: "Safe Zone Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Safe Zone Checker",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/screen-framer.html",
    file: "tools/screen-framer.html",
    title: "Screen Framer · Free screenshot and device mockup maker",
    description:
      "Wrap screenshots and screen recordings in clean macOS, Windows 11 or glass frames with backgrounds and URL bars, then export PNG or video. Runs fully in your browser, nothing uploaded.",
    name: "Screen Framer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Screen Framer",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/pdf-redactor.html",
    file: "tools/pdf-redactor.html",
    title: "PDF Redactor · Black out PDF text for real, free and local",
    description:
      "Black out Aadhaar, PAN, phone and bank details in a PDF and flatten each page so no hidden text is left underneath. Runs in your browser, nothing uploaded.",
    name: "PDF Redactor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid PDF Redactor",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/pdf-signer.html",
    file: "tools/pdf-signer.html",
    title: "PDF Signer · Add a signature and date stamp to a PDF free",
    description:
      "Draw or type a signature, add a date stamp and place them on any PDF page, then save the signed PDF. Runs in your browser, no account, nothing uploaded.",
    name: "PDF Signer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid PDF Signer",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/pdf-to-markdown.html",
    file: "tools/pdf-to-markdown.html",
    title: "PDF to Markdown · Clean text from messy PDFs, free",
    description:
      "Turn PDFs and eBooks into clean Markdown: repeated headers, footers, page numbers and broken line wraps are removed. Runs in your browser, nothing uploaded.",
    name: "PDF to Markdown",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid PDF to Markdown",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/syllabus-condenser.html",
    file: "tools/syllabus-condenser.html",
    title: "Notes Condenser · Turn long PDFs into a 2-page revision sheet",
    description:
      "Condense long lecture PDFs, syllabus files and notes into a short printable revision outline before an exam. Runs in your browser, nothing uploaded.",
    name: "Notes Condenser",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Syllabus and Notes Condenser",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/article-distiller.html",
    file: "tools/article-distiller.html",
    title: "Article Cleaner · Read any page without ads or clutter, free",
    description:
      "Paste a web page or messy copied text and get a clean article with no ads, menus or trackers, ready to read offline or save as Markdown. Runs in your browser.",
    name: "Article Cleaner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Article Distiller",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/invoice-generator.html",
    file: "tools/invoice-generator.html",
    title: "Invoice Generator with UPI QR · Free PDF invoices and receipts",
    description:
      "Make clean freelance invoices and receipts as PDF with a scannable UPI payment QR code. No sign-up, no paywall, runs in your browser and nothing is uploaded.",
    name: "Invoice Generator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Invoice and Receipt Generator",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/document-scanner.html",
    file: "tools/document-scanner.html",
    title: "Document Scanner · Straighten and clean phone photos of pages",
    description:
      "Fix crooked, shadowy phone photos of notes, receipts and forms into crisp black-and-white scans, then save PNG or PDF. Runs in your browser, nothing uploaded.",
    name: "Document Scanner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Document Scanner",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/batch-watermark.html",
    file: "tools/batch-watermark.html",
    title: "Batch Watermark · Stamp a logo or text on many images free",
    description:
      "Add a logo or text watermark to many photos at once and download them as a ZIP. Works in your browser with no sign-in, and nothing is uploaded.",
    name: "Batch Watermark",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Batch Watermark",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/link-cleaner.html",
    file: "tools/link-cleaner.html",
    title: "Link Cleaner · Remove utm, fbclid and tracking from links free",
    description:
      "Strip utm, fbclid, igsh, si and Amazon referral tags from links in bulk before you share them. Runs fully in your browser, nothing is sent anywhere.",
    name: "Link Cleaner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Link Cleaner",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/qr-generator.html",
    file: "tools/qr-generator.html",
    title: "QR Code Generator · Wi-Fi, UPI and contact QR codes that never expire",
    description:
      "Make QR codes for Wi-Fi, UPI payments, contacts and links as SVG or PNG. No redirects, no expiry, made in your browser and nothing uploaded.",
    name: "QR Code Generator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid QR Code Generator",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/secret-vault.html",
    file: "tools/secret-vault.html",
    title: "Secret Vault · Encrypt .env files and notes with a passphrase",
    description:
      "Encrypt .env files, API keys and private notes with AES-256-GCM and a passphrase, so you can store or share them safely. Runs in your browser, nothing uploaded.",
    name: "Secret Vault",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Secret Vault",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/warranty-locker.html",
    file: "tools/warranty-locker.html",
    title: "Warranty Locker · Keep receipts and warranty dates in one offline file",
    description:
      "Keep bills, serial numbers and warranty expiry dates in one offline HTML or JSON file you own. Receipt photos are compressed in your browser, nothing uploaded.",
    name: "Warranty Locker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Warranty Locker",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/fingerprint-inspector.html",
    file: "tools/fingerprint-inspector.html",
    title: "Browser Fingerprint Inspector · See what your browser leaks",
    description:
      "See which canvas, WebGL, font and screen signals make your browser trackable, with plain fixes. Everything is checked locally and nothing is sent anywhere.",
    name: "Browser Fingerprint Inspector",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Browser Fingerprint Inspector",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/password-audit.html",
    file: "tools/password-audit.html",
    title: "Password Strength Audit · Passphrase generator and crack time",
    description:
      "Make strong Diceware passphrases and sign-up aliases, and see how long a password lasts against real attackers. Runs in your browser, nothing is sent anywhere.",
    name: "Password Strength Audit",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Password Strength Audit",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/schema-synthesizer.html",
    file: "tools/schema-synthesizer.html",
    title: "JSON to SQL Schema · TypeScript types and mock data from samples",
    description:
      "Paste JSON or CSV and get a SQL CREATE TABLE, TypeScript interface and realistic mock rows. Runs fully in your browser, nothing uploaded.",
    name: "Schema and Mock Data Synthesizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Schema and Mock Data Synthesizer",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/cron-regex-debugger.html",
    file: "tools/cron-regex-debugger.html",
    title: "Cron and Regex Explainer · Plain-English cron and regex debugger",
    description:
      "Turn cron expressions into plain English with the next run times, and see each regex token explained with live matches. Runs in your browser.",
    name: "Cron and Regex Debugger",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Cron and Regex Debugger",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/repo-scaffold.html",
    file: "tools/repo-scaffold.html",
    title: "Gitignore and README Builder · Start a repo the right way",
    description:
      "Combine .gitignore presets for Node, Python, Tauri and more, draft a README and write a clean conventional commit. Runs in your browser, nothing uploaded.",
    name: "Repo Scaffold Builder",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Repo Scaffold Builder",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/llm-cost-calculator.html",
    file: "tools/llm-cost-calculator.html",
    title: "LLM Cost Calculator · Tokens and API cost across AI models",
    description:
      "Count tokens in a prompt or file and compare per-call and batch API costs across popular AI models in USD or INR. Runs in your browser, nothing uploaded.",
    name: "LLM Cost Calculator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid LLM Cost Calculator",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/local-diff.html",
    file: "tools/local-diff.html",
    title: "Local Diff · Compare two files or configs side by side privately",
    description:
      "Compare two texts, .env or JSON files side by side with sorted keys, and export a .diff. Runs fully in your browser, nothing uploaded.",
    name: "Local Diff",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Local Diff",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/svg-favicon-kit.html",
    file: "tools/svg-favicon-kit.html",
    title: "SVG Optimizer and Favicon Generator · ICO, PNG and manifest",
    description:
      "Shrink an SVG and turn it into a full favicon pack with favicon.ico, PNG sizes and a web manifest as one zip. Made in your browser, nothing uploaded.",
    name: "SVG Favicon Kit",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid SVG Favicon Kit",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/contrast-auditor.html",
    file: "tools/contrast-auditor.html",
    title: "Contrast Checker · WCAG colors and dark-mode palette tokens",
    description:
      "Check text and background contrast against WCAG AA and AAA, auto-fix weak pairs and export CSS or Tailwind dark-mode tokens. Runs in your browser.",
    name: "Contrast Auditor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Contrast Auditor",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/jwt-cors-inspector.html",
    file: "tools/jwt-cors-inspector.html",
    title: "JWT Decoder and CORS Checker · Inspect tokens and headers locally",
    description:
      "Decode JWTs, check HS256 signatures and expiry, and find what is wrong with CORS headers. Tokens never leave your browser.",
    name: "JWT and CORS Inspector",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid JWT and CORS Inspector",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/tab-organizer.html",
    file: "tools/tab-organizer.html",
    title: "Tab Organizer · Turn a pile of open tabs into tidy groups",
    description:
      "Paste a list of tab URLs and get them grouped by topic, de-duplicated and stripped of trackers, as Markdown or an offline HTML page. Runs in your browser.",
    name: "Tab Organizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Tab Organizer",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/taxtron-bundler.html",
    file: "tools/taxtron-bundler.html",
    title: "Studio Project Bundler · Pack media, script and brand kit in a zip",
    description:
      "Pack audio, images, a voiceover script and brand colors into one zip with a project manifest, ready to unzip into Belvoid Studio. Made in your browser.",
    name: "Studio Project Bundler",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Studio Project Bundler",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/hook-retention-inspector.html",
    file: "tools/hook-retention-inspector.html",
    title: "Hook Retention Inspector · Find dead frames in your first seconds",
    description:
      "Check the opening 3 to 6 seconds of a Short or Reel for static, low-motion frames where viewers swipe away. Runs on your video in your browser, nothing uploaded.",
    name: "Hook Retention Inspector",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Hook Retention Inspector",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/beat-cut-marker.html",
    file: "tools/beat-cut-marker.html",
    title: "Beat & Cut-Point Marker · Find beats and export edit markers",
    description:
      "Detect beats and transients in a music or voice track and export cut markers as CSV or Audacity labels for faster edits. Runs in your browser, nothing uploaded.",
    name: "Beat & Cut-Point Marker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Beat & Cut-Point Marker",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/subtitle-timing-auditor.html",
    file: "tools/subtitle-timing-auditor.html",
    title: "Subtitle Timing Auditor · Check SRT and VTT reading speed",
    description:
      "Check SRT, VTT and ASS subtitles for captions that flash too fast to read, overlapping times and long lines, and fix overlaps in one click. Nothing uploaded.",
    name: "Subtitle Timing Auditor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Subtitle Timing Auditor",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/script-slop-scrubber.html",
    file: "tools/script-slop-scrubber.html",
    title: "AI-Slop Scrubber · Remove overused AI phrases from scripts",
    description:
      "Find tired AI phrases, cliché hooks and robotic transitions in a video script or essay and swap in plainer wording. Runs in your browser, nothing uploaded.",
    name: "AI-Slop Scrubber",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid AI-Slop Scrubber",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/smart-focal-cropper.html",
    file: "tools/smart-focal-cropper.html",
    title: "Smart Focal Cropper · Crop images to 9:16, 16:9, 1:1 and 4:5",
    description:
      "Find the subject of an image and preview or export clean 9:16, 16:9, 1:1 and 4:5 crops around it. Runs in your browser with Canvas, nothing uploaded.",
    name: "Smart Focal Cropper",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Smart Focal Cropper",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/color-vectorscope.html",
    file: "tools/color-vectorscope.html",
    title: "Color Vectorscope & Skin-Tone Check · RGB parade and waveform",
    description:
      "See an RGB parade, luma waveform and vectorscope with a skin-tone line for any image or video still, so skin never turns orange or muddy. Nothing uploaded.",
    name: "Color Vectorscope",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Color Vectorscope",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/audio-ducking-planner.html",
    file: "tools/audio-ducking-planner.html",
    title: "Audio Ducking Planner · Lower music under your voiceover",
    description:
      "Work out smooth music ducking from your voiceover, see the gain curve and export keyframes as CSV or a ducked WAV mix. Runs in your browser, nothing uploaded.",
    name: "Audio Ducking Planner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Audio Ducking Planner",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/title-stress-tester.html",
    file: "tools/title-stress-tester.html",
    title: "YouTube Title Stress Tester · Truncation and clickbait check",
    description:
      "See where a YouTube title cuts off on phone, desktop, Shorts and TV, score the hook against clickbait signals and preview it with your thumbnail. Nothing uploaded.",
    name: "YouTube Title Stress Tester",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid YouTube Title Stress Tester",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/disclosure-checker.html",
    file: "tools/disclosure-checker.html",
    title: "Sponsor Disclosure Checker · FTC, ASCI and YouTube paid promotion",
    description:
      "Check a script or SRT/VTT captions for missing, late or vague sponsor and affiliate disclosures and copy clear wording. A helper, not legal advice. Nothing uploaded.",
    name: "Sponsor Disclosure Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Sponsor Disclosure Checker",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/bitrate-spec-advisor.html",
    file: "tools/bitrate-spec-advisor.html",
    title: "Bitrate & Spec Advisor · Export settings for YouTube, Reels, TikTok",
    description:
      "Get suggested bitrate, keyframe interval, audio settings, file size and an FFmpeg command for YouTube, Reels, TikTok, Shorts, LinkedIn and X. Runs in your browser.",
    name: "Bitrate & Spec Advisor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Bitrate & Spec Advisor",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/local-asset-organizer.html",
    file: "tools/local-asset-organizer.html",
    title: "Local Asset Organizer · Tag and search your clips in the browser",
    description:
      "Index B-roll clips, audio and images by size, length, tags and notes in your browser's own storage, search them instantly and export JSON or CSV. Nothing uploaded.",
    name: "Local Asset Organizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Local Asset Organizer",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/active-recall-cloze.html",
    file: "tools/active-recall-cloze.html",
    title: "Active-Recall Cloze Maker · Turn notes into fill-in-the-blank cards",
    description:
      "Turn study notes into fill-in-the-blank cloze cards and self-test questions, then export Anki-ready TSV flashcards. Runs offline in your browser.",
    name: "Active-Recall Cloze Maker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Active-Recall Cloze Maker",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/formula-sheet-mapper.html",
    file: "tools/formula-sheet-mapper.html",
    title: "Formula Sheet Mapper · Map formulas and shared variables",
    description:
      "Pull equations from physics, maths or engineering notes, map which variables they share and print a clean quick-reference formula sheet. Runs in your browser.",
    name: "Formula Sheet Mapper",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Formula Sheet Mapper",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/spaced-repetition-sm2.html",
    file: "tools/spaced-repetition-sm2.html",
    title: "Spaced-Repetition Flashcards · SM-2 review queue in your browser",
    description:
      "Review flashcards with the classic SM-2 spaced-repetition schedule, saved in your browser, with Again/Hard/Good/Easy and JSON deck backup. No account.",
    name: "Spaced-Repetition Flashcards",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Spaced-Repetition Flashcards",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/citation-normalizer.html",
    file: "tools/citation-normalizer.html",
    title: "Citation Normalizer · Clean BibTeX, APA, IEEE and MLA references",
    description:
      "Parse BibTeX or messy pasted references, remove duplicates and format a clean APA 7, IEEE, MLA 9 or BibTeX bibliography. Runs offline in your browser.",
    name: "Citation Normalizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Citation Normalizer",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/exam-time-planner.html",
    file: "tools/exam-time-planner.html",
    title: "Exam Time Planner · Marks-per-minute pacing for any paper",
    description:
      "Plan exam pacing with marks per minute, time per question, reading and review buffers and clock-time checkpoints you can print. Runs in your browser.",
    name: "Exam Time Planner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Exam Time Planner",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/transcript-cleaner.html",
    file: "tools/transcript-cleaner.html",
    title: "Transcript Cleaner · Strip timestamps and filler words",
    description:
      "Clean Zoom, YouTube or Whisper transcripts: remove timestamps, speaker tags, filler words like um and uh, stammers and broken lines. Nothing uploaded.",
    name: "Transcript Cleaner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Transcript Cleaner",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/pdf-page-organizer.html",
    file: "tools/pdf-page-organizer.html",
    title: "PDF Page Organizer · Reorder, split and remove blank pages",
    description:
      "Reorder, rotate and split PDF pages, find blank scanner pages automatically and download a rebuilt PDF. Runs in your browser, the file is never uploaded.",
    name: "PDF Page Organizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid PDF Page Organizer",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/resume-jd-analyzer.html",
    file: "tools/resume-jd-analyzer.html",
    title: "Resume vs Job Description Analyzer · Find missing keywords",
    description:
      "Compare your resume with a job description to see keyword coverage, missing skills and weak action verbs to replace. Runs in your browser, nothing uploaded.",
    name: "Resume vs JD Analyzer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Resume vs JD Analyzer",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/lab-data-checker.html",
    file: "tools/lab-data-checker.html",
    title: "Lab Data Sanity Checker · Outliers, missing values and units",
    description:
      "Check pasted CSV or TSV lab data for outliers, missing readings, mixed units and significant-figure drift, with mean and standard deviation. Nothing uploaded.",
    name: "Lab Data Sanity Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Lab Data Sanity Checker",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/markdown-print-typesetter.html",
    file: "tools/markdown-print-typesetter.html",
    title: "Markdown Print Typesetter · Clean A4 and Letter print layouts",
    description:
      "Typeset Markdown resumes, lab reports and memos into clean A4 or US Letter print pages with your choice of margins and fonts. Runs in your browser.",
    name: "Markdown Print Typesetter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Markdown Print Typesetter",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/focus-distraction-log.html",
    file: "tools/focus-distraction-log.html",
    title: "Focus & Distraction Log · Track study sessions and interruptions",
    description:
      "Run focus blocks, log each interruption in one tap, see your distraction pattern on a chart and export CSV or JSON. Saved in your browser, no account.",
    name: "Focus & Distraction Log",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Focus & Distraction Log",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/env-leak-scanner.html",
    file: "tools/env-leak-scanner.html",
    title: ".env Leak Scanner · Find API keys and secrets before you commit",
    description:
      "Scan .env files, configs and code for leaked API keys, database passwords and private keys, then make a clean .env.example. Runs locally, nothing uploaded.",
    name: ".env Leak Scanner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid .env Leak Scanner",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/prompt-injection-sanitizer.html",
    file: "tools/prompt-injection-sanitizer.html",
    title: "Prompt Injection Sanitizer · Clean untrusted text for LLMs",
    description:
      "Strip hidden Unicode, bidi tricks, HTML comments and injected instructions from untrusted text before you paste it into an LLM. Runs in your browser.",
    name: "Prompt Injection Sanitizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Prompt Injection Sanitizer",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/payload-redactor-faker.html",
    file: "tools/payload-redactor-faker.html",
    title: "JSON Payload Redactor · Mask emails, tokens and keys in webhooks",
    description:
      "Mask or replace emails, phone numbers, IPs, tokens and API keys in JSON webhook payloads before sharing a bug report or fixture. Nothing uploaded.",
    name: "JSON Payload Redactor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid JSON Payload Redactor",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/rate-limit-simulator.html",
    file: "tools/rate-limit-simulator.html",
    title: "API Rate-Limit Simulator · Retries, backoff and jitter",
    description:
      "Simulate token-bucket rate limits, bursts, 429 retry storms and exponential backoff with jitter on a timeline, and copy ready retry code. Runs in your browser.",
    name: "API Rate-Limit Simulator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid API Rate-Limit Simulator",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/merge-conflict-visualizer.html",
    file: "tools/merge-conflict-visualizer.html",
    title: "Merge Conflict Visualizer · Resolve Git conflicts side by side",
    description:
      "See Git conflict markers side by side, pick current, incoming or both for each hunk and download the resolved file. Runs in your browser, nothing uploaded.",
    name: "Merge Conflict Visualizer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Merge Conflict Visualizer",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/browser-storage-audit.html",
    file: "tools/browser-storage-audit.html",
    title: "Browser Storage & Permission Audit · Cleanup guide",
    description:
      "See what this site can store and which permissions your browser grants, then follow cleanup steps for Chrome, Firefox, Safari and Edge. Runs locally.",
    name: "Browser Storage Audit",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Browser Storage Audit",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/clipboard-snippet-shelf.html",
    file: "tools/clipboard-snippet-shelf.html",
    title: "Snippet Shelf & Text Expander · Saved replies in your browser",
    description:
      "Save reusable replies, commands and code templates in your browser, expand /shortcuts in a scratchpad and back them up as JSON. No account, nothing uploaded.",
    name: "Snippet Shelf & Text Expander",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Snippet Shelf & Text Expander",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/glob-path-playground.html",
    file: "tools/glob-path-playground.html",
    title: "Glob & .gitignore Playground · Test path patterns live",
    description:
      "Test .gitignore rules, glob patterns and regular expressions against a pasted file list and see which rule matched each path. Runs in your browser.",
    name: "Glob & .gitignore Playground",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Glob & .gitignore Playground",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/image-quality-sweeper.html",
    file: "tools/image-quality-sweeper.html",
    title: "Image Quality Sweeper · Compare JPEG and WebP compression",
    description:
      "Compress an image at JPEG and WebP qualities from 15 to 95%, compare file sizes in one table and check artifacts with a split slider. Nothing uploaded.",
    name: "Image Quality Sweeper",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Image Quality Sweeper",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/csv-cleaner-deduper.html",
    file: "tools/csv-cleaner-deduper.html",
    title: "CSV Cleaner & Deduper · Trim, dedupe and fix dates",
    description:
      "Trim spaces, drop blank and duplicate rows, normalise dates and emails, then export clean CSV or JSON. Runs in your browser, the file is never uploaded.",
    name: "CSV Cleaner & Deduper",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid CSV Cleaner & Deduper",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/decision-matrix-scorer.html",
    file: "tools/decision-matrix-scorer.html",
    title: "Decision Matrix Scorer · Weighted pros and cons for any choice",
    description:
      "Score options against weighted criteria, see live rankings and the winning margin, and export Markdown or JSON. Saved in your browser, no account.",
    name: "Decision Matrix Scorer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Decision Matrix Scorer",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/jump-cut-pace-meter.html",
    file: "tools/jump-cut-pace-meter.html",
    title: "Jump-Cut Pace Meter · Cuts per minute from captions or audio",
    description:
      "Estimate cuts per minute, average shot length and pause room from .srt/.vtt captions or an audio track, and flag drags or hyper-cut stretches. Runs in your browser.",
    name: "Jump-Cut Pace Meter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Jump-Cut Pace Meter",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/thumbnail-squint-tester.html",
    file: "tools/thumbnail-squint-tester.html",
    title: "Thumbnail Squint Tester · Check readability at phone size",
    description:
      "See your thumbnail at feed size, blurred and in grayscale, with an optional bold headline overlay, to check it still reads on a phone. The image stays on your device.",
    name: "Thumbnail Squint Tester",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Thumbnail Squint Tester",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/loop-seamlessness-checker.html",
    file: "tools/loop-seamlessness-checker.html",
    title: "Loop Seamlessness Checker · Find clicks at the loop point",
    description:
      "Check where an audio loop's tail meets its head for clicks and level jumps, and compare first and last frames of a video loop. Nothing is uploaded.",
    name: "Loop Seamlessness Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Loop Seamlessness Checker",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/color-space-gamma-diagnoser.html",
    file: "tools/color-space-gamma-diagnoser.html",
    title: "Color & Gamma Diagnoser · Why exports look washed out",
    description:
      "Preview how Rec.709, sRGB, QuickTime and Display P3 gamma mismatches shift your image, and get FFmpeg commands that tag the export correctly. Runs locally.",
    name: "Color Space & Gamma Diagnoser",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Color Space & Gamma Diagnoser",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/sfx-cue-planner.html",
    file: "tools/sfx-cue-planner.html",
    title: "SFX Cue Planner · Map script beats to sound effects",
    description:
      "Scan a script or .srt file for transitions, numbers and twists, map them to riser, whoosh, impact and UI-pop cues, and export CSV or Audacity labels.",
    name: "SFX Cue Planner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid SFX Cue Planner",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/voice-echo-sibilance-spotter.html",
    file: "tools/voice-echo-sibilance-spotter.html",
    title: "Voice Echo & Sibilance Spotter · Check a voice recording",
    description:
      "Spot harsh S sounds, long room tails and a high noise floor in a voice recording, with plain advice on de-essing and room fixes. The audio stays on your device.",
    name: "Voice Echo & Sibilance Spotter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Voice Echo & Sibilance Spotter",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/subtitle-wrap-fixer.html",
    file: "tools/subtitle-wrap-fixer.html",
    title: "Subtitle Wrap Fixer · Balanced two-line .srt and .vtt captions",
    description:
      "Re-break long subtitle lines into balanced two-line captions under a character limit, for Latin, Devanagari and CJK text, keeping every timecode as it was.",
    name: "Subtitle Wrap Fixer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Subtitle Wrap Fixer",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/brand-palette-extractor.html",
    file: "tools/brand-palette-extractor.html",
    title: "Brand Palette Extractor · Colours from any image to CSS",
    description:
      "Pull six dominant colours from a logo, frame or screenshot, check their contrast, and copy them as CSS variables or JSON. The image never leaves your browser.",
    name: "Brand Palette Extractor",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Brand Palette Extractor",
    category: "DesignApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/storyboard-shot-builder.html",
    file: "tools/storyboard-shot-builder.html",
    title: "Storyboard Shot Builder · Script to editable shot list",
    description:
      "Turn a script or outline into a shot list with suggested framing, camera moves and timing, edit it in place, and export CSV or print it. Free, no account.",
    name: "Storyboard Shot Builder",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Storyboard Shot Builder",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/screen-zoom-click-planner.html",
    file: "tools/screen-zoom-click-planner.html",
    title: "Screen Zoom Planner · Plan zooms on a screen recording",
    description:
      "Click points on a screenshot to plan timed zoom keyframes for a screen recording, preview the crop box, and export JSON or an FFmpeg crop command.",
    name: "Screen Zoom & Click Planner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Screen Zoom & Click Planner",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/bitrate-motion-budgeter.html",
    file: "tools/bitrate-motion-budgeter.html",
    title: "Bitrate & Motion Budgeter · Size and upload time by scene type",
    description:
      "Compare bitrate, file size and upload time for screen demos, talking heads, vlogs and gaming footage at your resolution, frame rate and codec.",
    name: "Bitrate & Motion Budgeter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Bitrate & Motion Budgeter",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/audio-stem-renamer.html",
    file: "tools/audio-stem-renamer.html",
    title: "Audio Stem Renamer · Clean names for VO, music and SFX files",
    description:
      "Turn messy stem file names into a clean, versioned naming scheme by role and download a PowerShell or Bash script to rename them. Names only, no audio is read.",
    name: "Audio Stem Renamer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Audio Stem Renamer",
    category: "MultimediaApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/content-repurposing-matrix.html",
    file: "tools/content-repurposing-matrix.html",
    title: "Content Repurposing Matrix · One video into a 7-day plan",
    description:
      "Turn one long video or article and its key points into a 7-day plan of Shorts, carousels, threads and a newsletter. Saved in your browser, export CSV or JSON.",
    name: "Content Repurposing Matrix",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Content Repurposing Matrix",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/syllabus-weakspot-tracker.html",
    file: "tools/syllabus-weakspot-tracker.html",
    title: "Syllabus Weak-Spot Tracker · Rank topics by exam risk",
    description:
      "Enter chapters with exam weightage and mock-test accuracy to rank the topics that cost you the most marks. Saved in your browser with CSV and JSON export.",
    name: "Syllabus Weak-Spot Tracker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Syllabus Weak-Spot Tracker",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/pointer-recursion-tracer.html",
    file: "tools/pointer-recursion-tracer.html",
    title: "Pointer & Recursion Tracer · Step through stacks and memory",
    description:
      "Step forward and back through factorial recursion, a C pointer swap, array reversal and binary search to watch stack frames and memory change.",
    name: "Pointer & Recursion Tracer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Pointer & Recursion Tracer",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/truth-table-simplifier.html",
    file: "tools/truth-table-simplifier.html",
    title: "Truth Table Simplifier · Boolean tables, SOP and equivalence",
    description:
      "Type a boolean expression to get its full truth table, minterms and a simplified sum of products, and check whether two expressions are equivalent.",
    name: "Truth Table Simplifier",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Truth Table Simplifier",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/number-base-ieee754-inspector.html",
    file: "tools/number-base-ieee754-inspector.html",
    title: "Number Base & IEEE-754 Inspector · Bits, hex and floats",
    description:
      "Convert 32-bit integers between binary, octal, decimal and hex, try bitwise masks, and flip single bits of an IEEE-754 float to see the value change.",
    name: "Number Base & IEEE-754 Inspector",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Number Base & IEEE-754 Inspector",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/algorithm-complexity-estimator.html",
    file: "tools/algorithm-complexity-estimator.html",
    title: "Algorithm Complexity Estimator · Big-O from your loops",
    description:
      "Paste a function to get a rough Big-O estimate from its loops and recursion, and see whether it fits a one-second judge limit at common input sizes.",
    name: "Algorithm Complexity Estimator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Algorithm Complexity Estimator",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/flashcard-csv-formatter.html",
    file: "tools/flashcard-csv-formatter.html",
    title: "Flashcard Formatter · Notes to Anki TSV, CSV or JSON",
    description:
      "Turn Q and A notes or delimited lists into a clean, de-duplicated flashcard deck with tags, ready to import into Anki as TSV, or saved as CSV or JSON.",
    name: "Flashcard CSV Formatter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Flashcard CSV Formatter",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/paper-skim-checklist.html",
    file: "tools/paper-skim-checklist.html",
    title: "Paper Skim Checklist · Three-pass reading notes for papers",
    description:
      "Sort an abstract into problem, method, results and limitations, track a three-pass reading checklist, and export Markdown notes. Runs in your browser.",
    name: "Paper Skim Checklist",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Paper Skim Checklist",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/lab-viva-prompt-deck.html",
    file: "tools/lab-viva-prompt-deck.html",
    title: "Lab Viva Prompt Deck · Practice questions from lab notes",
    description:
      "Paste lab notes, formulas or code to get the why, what-if and error-analysis questions examiners ask in a viva, with hints you can reveal one by one.",
    name: "Lab Viva Prompt Deck",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Lab Viva Prompt Deck",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/formula-unit-verifier.html",
    file: "tools/formula-unit-verifier.html",
    title: "Formula Unit Verifier · Check dimensions on both sides",
    description:
      "Check that both sides of a physics or engineering formula have the same base dimensions (mass, length, time, current, temperature) before you solve it.",
    name: "Formula Unit Verifier",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Formula Unit Verifier",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/study-commute-planner.html",
    file: "tools/study-commute-planner.html",
    title: "Study & Commute Planner · Fit study blocks around your day",
    description:
      "Enter your day, fixed classes and commute to get focused study blocks with breaks and recall slots for travel time, then export the timetable as Markdown.",
    name: "Study & Commute Planner",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Study & Commute Planner",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/code-edge-case-checklist.html",
    file: "tools/code-edge-case-checklist.html",
    title: "Code Edge-Case Checklist · Test cases to try before submit",
    description:
      "Paste a function to get a checklist of edge cases to test, such as empty input, division by zero, overflow and bad numbers, based on what the code does.",
    name: "Code Edge-Case Checklist",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Code Edge-Case Checklist",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/markdown-table-formatter.html",
    file: "tools/markdown-table-formatter.html",
    title: "Markdown Table Formatter · Align tables, CSV to Markdown",
    description:
      "Align ragged Markdown tables, turn CSV or TSV into a Markdown table, wrap text in a GitHub callout, or make a Mermaid flowchart from a list of steps.",
    name: "Markdown Table Formatter",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Markdown Table Formatter",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/assignment-rubric-tracker.html",
    file: "tools/assignment-rubric-tracker.html",
    title: "Assignment Rubric Tracker · Word count, pages and rubric",
    description:
      "Track your draft's word count and page estimate against a target and tick off weighted rubric items. Saved only in your browser, never uploaded.",
    name: "Assignment Rubric Tracker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Assignment Rubric Tracker",
    category: "EducationalApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/config-format-validator.html",
    file: "tools/config-format-validator.html",
    title: "Config Format Checker · JSON, YAML, TOML and XML converter",
    description:
      "Check, format and minify JSON, YAML, TOML or XML configs and convert them to JSON, YAML or TOML in your browser, so production configs stay off other sites.",
    name: "Config Format Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Config Format Checker",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/url-query-builder.html",
    file: "tools/url-query-builder.html",
    title: "URL Query Builder · Edit and decode query parameters",
    description:
      "Split a URL into its parts, edit, add or remove query parameters, decode double-encoded values, and copy the rebuilt link. Runs in your browser.",
    name: "URL Query Builder",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid URL Query Builder",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/http-cache-csp-explainer.html",
    file: "tools/http-cache-csp-explainer.html",
    title: "HTTP Cache & CSP Explainer · Headers in plain English",
    description:
      "Explain HTTP status codes and Cache-Control in plain English and flag risky Content-Security-Policy rules like unsafe-inline, unsafe-eval and wildcards.",
    name: "HTTP Cache & CSP Explainer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid HTTP Cache & CSP Explainer",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/offline-id-hash-generator.html",
    file: "tools/offline-id-hash-generator.html",
    title: "ID & Hash Generator · UUIDs, NanoIDs, passphrases, SHA-256",
    description:
      "Make random UUIDs, NanoIDs, passphrases and 256-bit keys with your browser's secure random generator, and hash text or files with SHA-256 or SHA-512.",
    name: "ID & Hash Generator",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid ID & Hash Generator",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/epoch-timezone-matrix.html",
    file: "tools/epoch-timezone-matrix.html",
    title: "Epoch & Time Zone Matrix · Unix time across world zones",
    description:
      "Convert a Unix timestamp in seconds or milliseconds, or an ISO date, and see it at once in UTC, India, US, UK, Europe, Singapore and Tokyo time.",
    name: "Epoch & Time Zone Matrix",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Epoch & Time Zone Matrix",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/csv-json-column-transformer.html",
    file: "tools/csv-json-column-transformer.html",
    title: "CSV & JSON Column Transformer · Pick, rename and convert",
    description:
      "Load CSV or a JSON array, choose and rename columns, filter rows, turn numbers and true/false into real types, and export CSV or JSON. Nothing is uploaded.",
    name: "CSV & JSON Column Transformer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid CSV & JSON Column Transformer",
    category: "BusinessApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/text-pii-masker.html",
    file: "tools/text-pii-masker.html",
    title: "Text PII Masker · Hide emails, phones, IDs and tokens",
    description:
      "Mask emails, phone numbers, IPs, PAN, Aadhaar, SSN, card numbers and API tokens in logs or notes before you share them or paste them into an AI chat.",
    name: "Text PII Masker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Text PII Masker",
    category: "SecurityApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/batch-filename-renamer.html",
    file: "tools/batch-filename-renamer.html",
    title: "Batch Filename Renamer · Preview renames, get a script",
    description:
      "Preview find and replace, prefixes, case changes and numbering on a list of file names, catch clashes, and download a PowerShell or Bash rename script.",
    name: "Batch Filename Renamer",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Batch Filename Renamer",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/hotkey-conflict-checker.html",
    file: "tools/hotkey-conflict-checker.html",
    title: "Hotkey Conflict Checker · Find clashing shortcuts",
    description:
      "Record or type shortcuts from your OS, browser, code editor and video editor, see which ones clash, and export a Markdown cheat sheet. Runs in your browser.",
    name: "Hotkey Conflict Checker",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Hotkey Conflict Checker",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/offline-html-css-playground.html",
    file: "tools/offline-html-css-playground.html",
    title: "HTML & CSS Playground · Live preview in a safe sandbox",
    description:
      "Write HTML and CSS and see it live in a sandboxed preview with scripts turned off, switch to phone width, and download the snippet as one HTML file.",
    name: "HTML & CSS Playground",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid HTML & CSS Playground",
    category: "DeveloperApplication",
    llms: "Free tools"
  },
  {
    path: "/tools/workspace-snapshot-bundler.html",
    file: "tools/workspace-snapshot-bundler.html",
    title: "Workspace Snapshot Bundler · Back up your Belvoid tool data",
    description:
      "Save the data Belvoid tools keep in this browser, such as decks, trackers and planners, to one JSON backup, and restore it here or in another browser.",
    name: "Workspace Snapshot Bundler",
    parent: "/tools",
    kind: "tool",
    appName: "Belvoid Workspace Snapshot Bundler",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },
  {
    path: "/convert",
    file: "convert/index.html",
    title: "Taxtron Convert · Free online PDF and image tools",
    description:
      "Convert, compress and manage PDF and image files online with Taxtron Convert by Belvoid (belvoid.com). Free, private browser-based tools.",
    name: "Taxtron Convert",
    kind: "webapp",
    appName: "Taxtron Convert",
    category: "UtilitiesApplication",
    llms: "Free tools"
  },

  // ---- Taxtron apps (the earlier taxtron.in apps, now on belvoid.com) ----
  {
    path: "/why-Taxtron",
    file: "why-Taxtron/index.html",
    title: "Why Taxtron · Understanding, not answers · Belvoid",
    description:
      "Why JEE aspirants use Taxtron AI by Belvoid: no ads, no distractions, step-by-step understanding of physics and maths problems.",
    name: "Why Taxtron",
    llms: "Taxtron apps"
  },
  {
    path: "/explore",
    file: "explore/index.html",
    title: "Taxtron Workspace · AI JEE concept explorer by Belvoid",
    description:
      "Explore JEE Physics, Chemistry and Maths concepts with Taxtron AI by Belvoid (belvoid.com). Get step-by-step solutions, interactive lab simulations and instant theory chat.",
    name: "Taxtron Workspace",
    keepLd: true,
    llms: "Taxtron apps"
  },
  {
    path: "/ai",
    file: "ai/index.html",
    title: "Taxtron AI Chat · Free AI assistant by Belvoid",
    description:
      "Chat with Taxtron AI, the free AI assistant from Belvoid. Ask questions in plain words, sign in with Google to keep your chat history, or continue as a guest.",
    name: "Taxtron AI Chat",
    kind: "webapp",
    appName: "Taxtron AI Chat",
    category: "UtilitiesApplication",
    llms: "Taxtron apps"
  },
  {
    path: "/engine",
    file: "engine/index.html",
    title: "Taxtron AI · Ask anything, find the right Belvoid tool",
    description:
      "Ask Taxtron AI anything in plain words. It answers and points you to the right Belvoid tool: the video editor, the creator studio, the JEE workspace or the file converters.",
    name: "Taxtron AI",
    llms: "Taxtron apps"
  },
  {
    path: "/create",
    file: "create/index.html",
    title: "Taxtron Creator Studio · AI titles and hooks for Reels",
    description:
      "Generate catchy titles, opening hooks and comment ideas for YouTube Shorts and Instagram Reels with Taxtron AI by Belvoid. Sign in with Google or continue as a guest.",
    name: "Taxtron Creator Studio",
    kind: "webapp",
    appName: "Taxtron Creator Studio",
    category: "MultimediaApplication",
    llms: "Taxtron apps"
  },
  {
    path: "/counter",
    file: "counter/index.html",
    title: "Naam Jaap Counter · Free online chanting counter",
    description:
      "Count your naam jaap or mantra chanting online with a tap: set a target such as 108, save your sessions and get a reminder when you switch tabs. Free, from Belvoid.",
    name: "Naam Jaap Counter",
    kind: "webapp",
    appName: "Naam Jaap Counter",
    category: "LifestyleApplication",
    llms: "Taxtron apps"
  },
  {
    path: "/books",
    file: "books/index.html",
    title: "Shiva Stotrams of Adi Shankaracharya, Vol. 1 · Raghav Shukla",
    description:
      "Official showcase on Belvoid (belvoid.com) for 'Shiva Stotrams of Adi Shankaracharya — Volume 1' by Raghav Shukla (Founder of Belvoid & Taxtron, CSE @ IIT Bhilai, IIT Madras Data Science Scholar & Documentarian). Explore trilingual hymns in Devanagari, IAST, and English.",
    name: "Books",
    keepLd: true,
    llms: "Books and company"
  },
  {
    path: "/universe",
    file: "universe/index.html",
    title: "Official Belvoid and Taxtron sites and channels",
    description:
      "Every official Belvoid and Taxtron website and YouTube channel in one place: belvoid.com, taxtron.in, content.taxtron.in, music.taxtron.in and the Legendary Playz channels.",
    name: "Belvoid Universe",
    llms: "Books and company"
  },

  // ---- Legal and company pages (head tags written by scripts/build-legal.mjs) ----
  ...[
    ["aboutus", "About Belvoid"],
    ["contact", "Contact"],
    ["privacy", "Privacy policy"],
    ["terms", "Terms of service"],
    ["refund", "Refunds and cancellations"],
    ["shipping", "Pricing and delivery policy"],
    ["cookies", "Cookie policy"],
    ["acceptable-use", "Acceptable use policy"],
    ["ai-content", "AI content and copyright"],
    ["your-data", "Your data"],
    ["grievance", "Grievance redressal"],
    ["security", "Security"],
    ["brand-identity-disclaimer", "Brand identity disclaimer"]
  ].map(([slug, name]) => ({
    path: `/${slug}`,
    file: `${slug}/index.html`,
    name,
    legal: true,
    llms: ["aboutus", "contact", "privacy", "terms", "refund"].includes(slug) ? "Books and company" : ""
  })),

  // ---- Not for search results: internal, sign-in, admin, duplicates and app shells ----
  ...[
    "search/index.html", // site search results page: follow its links, don't index it
    "status/index.html",
    "studio/auth/index.html",
    "admin.html",
    "tools-admin/index.html",
    "library-admin/index.html",
    "control/index.html",
    "login.html",
    "login2.html",
    "profile.html",
    "room/index.html",
    "bhilai/index.html",
    "trial/index.html",
    "trail2/index.html",
    "ai1/index.html",
    "ai3/index.html"
  ].map((file) => ({ file, index: false }))
];

/** Sections of llms.txt, in order, with one line on each. */
export const LLMS_SECTIONS = [
  ["Belvoid Studio", "The desktop video editor, its web editor, prices and documentation."],
  ["Belvoid Proof", "Live recordings sealed with a server time and fingerprint, shared as a verified link."],
  ["Free tools", "Browser tools that process files locally, with nothing uploaded."],
  ["Taxtron apps", "Taxtron is Belvoid's earlier brand (taxtron.in). These apps now live on belvoid.com."],
  ["Books and company", "Who runs Belvoid, how to reach us, and the main policies."]
];

/** Plain-text docs written for people and machines, linked from llms.txt. */
export const DOCS_MD = [
  ["/docs/belvoid-cli.md", "belvoid CLI and MCP server: edit and render videos from a terminal or an AI agent"],
  ["/docs/copilot-api.md", "Belvoid Copilot API: the AI editing agent behind Studio"],
  ["/docs/edit-ops-v1.md", "Edit Ops v1: the list of edits Copilot, the CLI and MCP can make"],
  ["/docs/byok.md", "Your own AI: connect OpenRouter, Claude or Gemini keys"],
  ["/docs/ai-fallback.md", "Which AI providers Belvoid uses and how it falls back between them"],
  ["/docs/media-finder.md", "Web media search and Autopilot"],
  ["/docs/library.md", "Belvoid Library: shared cloud designs and the AI content maker"],
  ["/docs/desktop-performance.md", "Long projects in the desktop editor"]
];
