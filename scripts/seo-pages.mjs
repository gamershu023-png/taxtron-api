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
