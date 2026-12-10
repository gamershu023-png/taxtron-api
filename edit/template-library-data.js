/**
 * Belvoid Studio Web Lite — Ready-made template library data (`edit/template-library-data.js`)
 *
 * Plain data, no logic. Read by edit/template-library.js.
 *  - TEMPLATES: full looks. Each sets the canvas shape, style family, caption look, colour grade,
 *    transition, a set of timed text graphics (scenes) and a direction for AI Auto-Direct.
 *    Scenes are placed by `at`: "start", "end" or a fraction of the video length (0..1).
 *    Text may use {field} placeholders that the creator fills in before applying.
 *  - TEXT_PACKS: single text graphics to drop in at the playhead.
 *  - IDEAS: hook / title / hashtag formulas for the offline "Ideas & hooks" writer.
 * Only the overlay types every render path already draws are used (web preview, web export,
 * desktop app and the cloud 1080p worker), so nothing new needs installing.
 */
(function (global) {
  "use strict";

  // ---- overlay helpers -----------------------------------------------------------------
  const H = (title, subtitle) => ({ type: "headline_wall", title, subtitle: subtitle || "" });
  const C = (title, subtitle) => ({ type: "callout_2d", title, subtitle: subtitle || "" });
  const P = (title, subtitle) => ({ type: "plate_3d", title, subtitle: subtitle || "" });
  const B = (title, subtitle) => ({ type: "brand_pr_badge", title, subtitle: subtitle || "" });
  const G = (title, bullets, subtitle) => ({ type: "glass_card", title, subtitle: subtitle || "", bullets });
  const N = (title, toValue, prefix, suffix, subtitle, fromValue) => ({
    type: "number_counter",
    title,
    subtitle: subtitle || "",
    toValue,
    fromValue: fromValue || 0,
    prefix: prefix || "",
    suffix: suffix || ""
  });
  const K = (title, toValue, prefix, suffix, subtitle) => ({
    type: "card_3d",
    title,
    subtitle: subtitle || "",
    toValue,
    fromValue: 0,
    prefix: prefix || "",
    suffix: suffix || ""
  });
  const E = (title, subtitle) => ({ type: "end_card", title, subtitle: subtitle || "", fullscreen: true });
  const sc = (at, dur, ov) => ({ at, dur, ov });

  const f = (key, label, def) => ({ key, label, def });

  const CATEGORIES = [
    { id: "all", label: "All" },
    { id: "shorts", label: "Shorts & Reels" },
    { id: "youtube", label: "YouTube" },
    { id: "podcast", label: "Podcast" },
    { id: "business", label: "Shop & business" },
    { id: "learn", label: "Learn & money" },
    { id: "festival", label: "Festivals & wishes" },
    { id: "hinglish", label: "Hindi / Hinglish" },
    { id: "life", label: "Food, fitness, travel" }
  ];

  const GOLD = "#f5a524";
  const TEAL = "#38d6c4";
  const RED = "#f05a6e";
  const PURPLE = "#a78bfa";
  const SAFFRON = "#ff9933";
  const GREEN = "#34d399";
  const PINK = "#f472b6";

  const TEMPLATES = [
    /* ------------------------------------------------------------- Shorts & Reels */
    {
      id: "viral-hook",
      name: "Viral hook Short",
      cat: "shorts",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.08 },
      grade: "punchy_brand",
      transition: "whip_pan",
      accent: GOLD,
      does: "Big hook title, a key-point badge, and a follow card at the end.",
      fields: [f("hook", "Hook line", "Nobody tells you this"), f("handle", "Your @handle", "@yourname")],
      scenes: [
        sc("start", 2.6, H("{hook}", "Watch till the end")),
        sc(0.5, 2.2, C("KEY POINT", "Remember this one")),
        sc("end", 3, G("Found this useful?", ["Like if it helped", "Share with a friend", "Follow {handle}"]))
      ],
      prompt:
        "Make a 30-60 second vertical Short. Start right on the most surprising line as the hook (the title card says \"{hook}\"). Cut every pause and filler word, quick zoom punches on key words, bold 2-3 word captions with the key word highlighted. Keep my text graphics as they are."
    },
    {
      id: "three-tips",
      name: "3 quick tips",
      cat: "shorts",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.04 },
      grade: "clean_studio",
      transition: "zoom_in",
      accent: TEAL,
      does: "Title, then Tip 1, Tip 2, Tip 3 badges and a save-this recap.",
      fields: [f("topic", "Topic", "Editing"), f("tip1", "Tip 1", "Cut the pauses"), f("tip2", "Tip 2", "Hook in 2 seconds"), f("tip3", "Tip 3", "Add captions")],
      scenes: [
        sc("start", 2.4, H("3 {topic} TIPS", "Save this for later")),
        sc(0.28, 2, C("TIP 1", "{tip1}")),
        sc(0.5, 2, C("TIP 2", "{tip2}")),
        sc(0.72, 2, C("TIP 3", "{tip3}")),
        sc("end", 3, G("Quick recap", ["{tip1}", "{tip2}", "{tip3}"], "Save & share"))
      ],
      prompt:
        "Three-tip Short about {topic}. Keep each tip clear and in order: {tip1}; {tip2}; {tip3}. Cut pauses and mistakes, captions that highlight the key word of each tip, a zoom punch at the start of every tip. Keep my text graphics."
    },
    {
      id: "pov-story",
      name: "POV / storytime",
      cat: "shorts",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.0 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: PINK,
      does: "POV title at the start and a part-2 teaser at the end.",
      fields: [f("topic", "Story in a few words", "my first client paid me 10x")],
      scenes: [
        sc("start", 2.8, H("POV: {topic}", "Storytime")),
        sc("end", 3, C("PART 2 TOMORROW", "Follow so you don't miss it"))
      ],
      prompt:
        "Storytime Short: \"{topic}\". Keep the natural storytelling rhythm and the dramatic pauses before big moments, but cut dead air and repeated words. Soft natural captions. End on a cliffhanger line. Keep my text graphics."
    },
    {
      id: "before-after",
      name: "Before / after reveal",
      cat: "shorts",
      aspect: "9:16",
      family: "3d_graphics",
      caption: { theme: "gold_bold", yPct: 74, scale: 1.04 },
      grade: "punchy_brand",
      transition: "zoom_in",
      accent: GOLD,
      does: "3D BEFORE and AFTER plates with a comment question at the end.",
      fields: [f("topic", "What changed", "Room makeover")],
      scenes: [
        sc("start", 2.4, P("BEFORE", "{topic}")),
        sc(0.5, 2.4, P("AFTER", "Wait for it...")),
        sc("end", 3, C("Which one do you like?", "Tell me in the comments"))
      ],
      prompt:
        "Before/after reveal for \"{topic}\". Show the before quickly, build up, and land the after reveal with a zoom punch and a whoosh-style transition halfway. Short punchy captions. Keep my text graphics."
    },
    {
      id: "myth-fact",
      name: "Myth vs fact",
      cat: "shorts",
      aspect: "9:16",
      family: "3d_captions",
      caption: { theme: "depth_3d", yPct: 72, scale: 1.1 },
      grade: "noir_contrast",
      transition: "glitch",
      accent: RED,
      does: "Myth banner, 3D fact plate, and a remember-this card.",
      fields: [f("myth", "The myth", "You need a costly camera"), f("fact", "The fact", "Your phone is enough")],
      scenes: [
        sc("start", 2.6, H("MYTH: {myth}", "Let's check")),
        sc(0.48, 2.6, P("FACT", "{fact}")),
        sc("end", 3, G("Remember", ["{fact}", "Share this with a friend", "Follow for more facts"]))
      ],
      prompt:
        "Myth vs fact Short. Open on the myth \"{myth}\", then hit the fact \"{fact}\" with a glitch transition and a zoom punch. Big 3D captions on the fact lines. Cut every pause. Keep my text graphics."
    },
    {
      id: "challenge-day",
      name: "Day X challenge",
      cat: "shorts",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "kinetic_pop", yPct: 74, scale: 1.0 },
      grade: "warm_vlog",
      transition: "whip_pan",
      accent: GREEN,
      does: "Day counter title and a see-you-tomorrow badge.",
      fields: [f("day", "Day number", "7"), f("challenge", "Challenge", "30 days of reels")],
      scenes: [
        sc("start", 2.6, N("DAY {day} OF {challenge}", "{day}", "", "", "Daily challenge", 1)),
        sc("end", 2.6, C("SEE YOU TOMORROW", "Day {day} done"))
      ],
      prompt:
        "Daily challenge update (day {day} of {challenge}). Quick recap of today in under 45 seconds, cut pauses, energetic but natural captions, whip pans between moments. Keep my text graphics."
    },

    /* ------------------------------------------------------------- YouTube */
    {
      id: "yt-explainer",
      name: "YouTube explainer",
      cat: "youtube",
      aspect: "16:9",
      family: "2d",
      caption: { theme: "claude_clean", yPct: 82, scale: 0.95 },
      grade: "cinema_teal",
      transition: "dissolve",
      accent: TEAL,
      does: "Title, two chapter badges, and a subscribe end screen.",
      fields: [f("title", "Video title", "How UPI really works"), f("c1", "Chapter 1", "The basics"), f("c2", "Chapter 2", "What most people miss")],
      scenes: [
        sc("start", 3, H("{title}", "Full explainer")),
        sc(0.3, 2.4, C("CHAPTER 1", "{c1}")),
        sc(0.62, 2.4, C("CHAPTER 2", "{c2}")),
        sc("end", 3.5, E("Thanks for watching", "Subscribe for the next one"))
      ],
      prompt:
        "Landscape YouTube explainer: \"{title}\". Keep the full explanation in order, cut pauses, mistakes and repeated takes. Clean readable captions, chapter titles at \"{c1}\" and \"{c2}\". Subtle zooms only on key points. Keep my text graphics."
    },
    {
      id: "yt-tutorial",
      name: "Step-by-step tutorial",
      cat: "youtube",
      aspect: "16:9",
      family: "2d",
      caption: { theme: "claude_clean", yPct: 82, scale: 0.95 },
      grade: "clean_studio",
      transition: "cut",
      accent: TEAL,
      does: "How-to title, Step 1-2-3 badges, and a summary card.",
      fields: [f("topic", "How to...", "edit a reel on your phone")],
      scenes: [
        sc("start", 2.8, H("HOW TO {topic}", "Step by step")),
        sc(0.25, 2, C("STEP 1", "Get set up")),
        sc(0.48, 2, C("STEP 2", "Do the main part")),
        sc(0.7, 2, C("STEP 3", "Finish & check")),
        sc("end", 3.2, G("Summary", ["Step 1: set up", "Step 2: main part", "Step 3: finish"], "You did it"))
      ],
      prompt:
        "Tutorial: how to {topic}. Keep every step clear and in order. Cut pauses and mistakes. Captions that highlight numbers, settings and button names. Keep my text graphics; rename the step badges to match what I actually say if it helps."
    },
    {
      id: "yt-review",
      name: "Product review",
      cat: "youtube",
      aspect: "16:9",
      family: "brand",
      caption: { theme: "brand_clean", yPct: 82, scale: 0.95 },
      grade: "cinema_teal",
      transition: "dissolve",
      accent: GOLD,
      does: "Review title, animated ₹ price, pros card and a verdict badge.",
      fields: [f("product", "Product", "Budget 5G phone"), f("price", "Price (₹)", "14999"), f("verdict", "Verdict", "Best under ₹15,000")],
      scenes: [
        sc("start", 2.8, H("{product} REVIEW", "Honest verdict")),
        sc(0.3, 2.6, N("PRICE", "{price}", "₹", "", "{product}")),
        sc(0.6, 3, G("What I liked", ["Battery life", "Display", "Value for money"])),
        sc("end", 3, C("VERDICT", "{verdict}"))
      ],
      prompt:
        "Product review of {product}. Open with the verdict (\"{verdict}\") as the hook, then the details. Animate the ₹{price} price, call out pros and cons, end with a clear buy-or-skip line. Cut pauses. Keep my text graphics."
    },
    {
      id: "yt-top5",
      name: "Top 5 countdown",
      cat: "youtube",
      aspect: "16:9",
      family: "3d_graphics",
      caption: { theme: "gold_bold", yPct: 82, scale: 0.98 },
      grade: "punchy_brand",
      transition: "zoom_in",
      accent: PURPLE,
      does: "Countdown title and 3D #5 to #1 plates.",
      fields: [f("topic", "Top 5 what?", "apps for creators")],
      scenes: [
        sc("start", 2.6, H("TOP 5 {topic}", "Counting down")),
        sc(0.2, 1.8, P("#5", "")),
        sc(0.38, 1.8, P("#4", "")),
        sc(0.56, 1.8, P("#3", "")),
        sc(0.74, 1.8, P("#2", "")),
        sc("end", 2.8, P("#1", "The winner"))
      ],
      prompt:
        "Top 5 countdown of {topic}. Keep each item in order from #5 to #1 with a zoom punch on every new number. Cut pauses. Bold captions with item names highlighted. Keep my text graphics."
    },
    {
      id: "yt-vlog",
      name: "Daily vlog",
      cat: "youtube",
      aspect: "16:9",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 82, scale: 0.95 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: GOLD,
      does: "Place title, best-part badge and a see-you-next-time end screen.",
      fields: [f("place", "Place / theme", "A day in Jaipur"), f("handle", "Channel name", "@yourchannel")],
      scenes: [
        sc("start", 3, H("{place}", "Vlog")),
        sc(0.55, 2.2, C("BEST PART", "Don't skip this")),
        sc("end", 3.5, E("See you in the next vlog", "Subscribe {handle}"))
      ],
      prompt:
        "Vlog: {place}. Relaxed pacing that follows the story, cut long pauses and boring bits, keep scenic moments uncut. Soft captions only on spoken lines. Smooth dissolves. Keep my text graphics."
    },
    {
      id: "yt-gaming",
      name: "Gaming highlight",
      cat: "youtube",
      aspect: "16:9",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 82, scale: 1.0 },
      grade: "punchy_brand",
      transition: "glitch",
      accent: PURPLE,
      does: "Game title, CLUTCH plate on the peak, subscribe end screen.",
      fields: [f("game", "Game", "BGMI"), f("moment", "Moment", "1 vs 4 clutch")],
      scenes: [
        sc("start", 2.4, H("{game}", "{moment}")),
        sc(0.6, 2, P("CLUTCH!", "")),
        sc("end", 3, E("Subscribe for daily streams", "{game} highlights"))
      ],
      prompt:
        "Gaming highlight from {game}: {moment}. Keep only the action, cut waiting and menus, glitch transitions, zoom punch on the peak moment. Hype captions on my reactions. Keep my text graphics."
    },

    /* ------------------------------------------------------------- Podcast */
    {
      id: "podcast-clip",
      name: "Podcast clip",
      cat: "podcast",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "kinetic_pop", yPct: 70, scale: 1.04 },
      grade: "clean_studio",
      transition: "cut",
      accent: TEAL,
      does: "Guest name lower-third and a full-episode badge at the end.",
      fields: [f("guest", "Guest name", "Priya Sharma"), f("role", "Guest's role", "Founder, StartupX"), f("show", "Show name", "The Creator Show")],
      scenes: [
        sc("start", 3, C("{guest}", "{role}")),
        sc("end", 3, C("FULL EPISODE ON YOUTUBE", "{show}"))
      ],
      prompt:
        "Podcast clip with {guest} ({role}). Find the strongest 30-60 second moment and keep it whole. Keep natural pacing, cut long pauses, ums and repeated words. Clean, readable captions. No flashy effects. Keep my text graphics."
    },
    {
      id: "podcast-quote",
      name: "Quote highlight",
      cat: "podcast",
      aspect: "9:16",
      family: "3d_captions",
      caption: { theme: "depth_3d", yPct: 72, scale: 1.1 },
      grade: "noir_contrast",
      transition: "dissolve",
      accent: GOLD,
      does: "The quote as a title card and the show name at the end.",
      fields: [f("quote", "The quote", "Consistency beats talent"), f("guest", "Who said it", "Priya Sharma"), f("show", "Show / @handle", "@thecreatorshow")],
      scenes: [
        sc("start", 3.2, H("“{quote}”", "— {guest}")),
        sc("end", 2.8, C("Follow {show}", "New clips every day"))
      ],
      prompt:
        "Quote clip: \"{quote}\" by {guest}. Keep the build-up and the full line, cut dead air. Big 3D captions on the strongest words, show the final line one word at a time. Keep my text graphics."
    },
    {
      id: "interview-wide",
      name: "Interview / panel",
      cat: "podcast",
      aspect: "16:9",
      family: "brand",
      caption: { theme: "brand_clean", yPct: 84, scale: 0.92 },
      grade: "clean_studio",
      transition: "cut",
      accent: GOLD,
      does: "Name badges for guest and host, show end screen.",
      fields: [f("guest", "Guest", "Priya Sharma"), f("role", "Guest's role", "Founder, StartupX"), f("host", "Host", "Raghav"), f("show", "Show name", "The Creator Show")],
      scenes: [
        sc("start", 3.2, B("{guest}", "{role}")),
        sc(0.45, 3, B("{host}", "Host")),
        sc("end", 3.5, E("{show}", "New episodes every week"))
      ],
      prompt:
        "Landscape interview between {host} and {guest} ({role}). Keep the conversation natural, cut long pauses, crosstalk and repeated starts. Clean captions at the bottom. Keep my text graphics."
    },

    /* ------------------------------------------------------------- Shop & business */
    {
      id: "shop-offer",
      name: "Shop offer",
      cat: "business",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.04 },
      grade: "punchy_brand",
      transition: "zoom_in",
      accent: GOLD,
      corner: "{shop}",
      does: "Offer headline, animated ₹ price, why-us card, DM-to-order badge.",
      fields: [f("shop", "Shop name", "Sharma Sarees"), f("offer", "Offer", "Festive sale"), f("price", "Price (₹)", "999"), f("contact", "How to order", "WhatsApp 98xxxxxx10")],
      scenes: [
        sc("start", 2.6, H("{offer}", "{shop}")),
        sc(0.36, 2.6, N("NOW ONLY", "{price}", "₹", "", "Limited stock")),
        sc(0.66, 3, G("Why buy from us", ["Free delivery", "Easy returns", "Cash on delivery"])),
        sc("end", 3, C("DM TO ORDER", "{contact}"))
      ],
      prompt:
        "Promote {shop}: {offer}. Hook with the offer in the first 2 seconds, show products quickly, animate the ₹{price} price, end with a clear call to action to order ({contact}). Punchy captions. Keep my text graphics."
    },
    {
      id: "product-launch",
      name: "Product launch",
      cat: "business",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "brand_clean", yPct: 74, scale: 1.0 },
      grade: "cinema_teal",
      transition: "zoom_in",
      accent: TEAL,
      corner: "{brand}",
      does: "Introducing title, 3D stat card, feature list, available-now badge.",
      fields: [f("brand", "Brand", "Belvoid"), f("product", "Product", "Belvoid Studio"), f("stat", "Big number (×)", "10"), f("link", "Where to get it", "belvoid.com")],
      scenes: [
        sc("start", 2.8, H("INTRODUCING {product}", "by {brand}")),
        sc(0.35, 2.6, K("FASTER EDITING", "{stat}", "", "x", "vs doing it by hand")),
        sc(0.64, 3, G("What's new", ["Feature one", "Feature two", "Feature three"])),
        sc("end", 3, B("AVAILABLE NOW", "{link}"))
      ],
      prompt:
        "Product launch for {product} by {brand}. Open with the single biggest benefit, show the product in action, animate the {stat}x number, list 3 features, end with where to get it ({link}). Confident, clean pacing. Keep my text graphics."
    },
    {
      id: "restaurant",
      name: "Restaurant / café",
      cat: "business",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.02 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: GOLD,
      corner: "{place}",
      does: "Dish title, animated price and a visit-us badge.",
      fields: [f("dish", "Dish", "Butter Chicken Thali"), f("place", "Restaurant", "Spice Route"), f("price", "Price (₹)", "249"), f("address", "Area / address", "MG Road, Raipur")],
      scenes: [
        sc("start", 2.6, H("{dish}", "at {place}")),
        sc(0.45, 2.4, N("ONLY", "{price}", "₹", "", "{dish}")),
        sc("end", 3, C("VISIT US TODAY", "{address}"))
      ],
      prompt:
        "Restaurant promo for {place}: {dish}. Open on the most mouth-watering shot, quick cuts of cooking and plating, keep the final dish shot a little longer. Animate the ₹{price} price. Warm, soft captions. Keep my text graphics."
    },
    {
      id: "property-tour",
      name: "Property tour",
      cat: "business",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "brand_clean", yPct: 74, scale: 1.0 },
      grade: "clean_studio",
      transition: "dissolve",
      accent: GOLD,
      does: "Flat title, price in lakh, highlights card, book-a-visit badge.",
      fields: [f("bhk", "Property", "3 BHK flat"), f("city", "Area / city", "Bhilai"), f("price", "Price (lakh)", "45"), f("contact", "Contact", "Call 98xxxxxx10")],
      scenes: [
        sc("start", 2.8, H("{bhk} IN {city}", "Full tour")),
        sc(0.3, 2.6, N("PRICE", "{price}", "₹", " L", "All inclusive")),
        sc(0.58, 3, G("Highlights", ["Parking", "24x7 water & power", "Near schools & market"])),
        sc("end", 3, C("BOOK A SITE VISIT", "{contact}"))
      ],
      prompt:
        "Property walkthrough of a {bhk} in {city}. Smooth room-by-room order, cut shaky moments and waiting. Short room-name captions, animate the ₹{price} lakh price, end with the contact ({contact}). Keep my text graphics."
    },
    {
      id: "testimonial",
      name: "Customer review",
      cat: "business",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.02 },
      grade: "clean_studio",
      transition: "cut",
      accent: GOLD,
      does: "Five-star badge with the customer name and a happy-customers badge.",
      fields: [f("customer", "Customer", "Anjali, Pune"), f("brand", "Your brand", "Belvoid"), f("count", "Happy customers", "5000")],
      scenes: [
        sc("start", 2.8, C("★★★★★", "{customer}")),
        sc("end", 3, N("HAPPY CUSTOMERS", "{count}", "", "+", "Join them at {brand}"))
      ],
      prompt:
        "Customer testimonial for {brand} by {customer}. Keep the honest, emotional lines; cut pauses and repeated words. Clean captions with the key praise highlighted. Keep my text graphics."
    },
    {
      id: "hiring",
      name: "We're hiring",
      cat: "business",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.02 },
      grade: "clean_studio",
      transition: "zoom_in",
      accent: TEAL,
      does: "Hiring banner, perks card and an apply-now badge.",
      fields: [f("role", "Role", "Video Editor"), f("contact", "How to apply", "jobs@yourbrand.com")],
      scenes: [
        sc("start", 2.6, H("WE'RE HIRING", "{role}")),
        sc(0.5, 3, G("You'll get", ["Real projects from day one", "Flexible hours", "Learn from the team"])),
        sc("end", 3, C("APPLY NOW", "{contact}"))
      ],
      prompt:
        "Hiring video for a {role}. Friendly, energetic, under 45 seconds. Cut pauses, captions that highlight the role and perks, end with how to apply ({contact}). Keep my text graphics."
    },

    /* ------------------------------------------------------------- Learn & money */
    {
      id: "money-explainer",
      name: "Money explainer",
      cat: "learn",
      aspect: "9:16",
      family: "3d_graphics",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.06 },
      grade: "cinema_teal",
      transition: "zoom_in",
      accent: GOLD,
      does: "Topic title, monthly ₹ counter, 3D result card and takeaways.",
      fields: [f("topic", "Topic", "SIP explained"), f("monthly", "Monthly amount (₹)", "5000"), f("result", "Result (lakh)", "11.6")],
      scenes: [
        sc("start", 2.6, H("{topic}", "Explained simply")),
        sc(0.32, 2.6, N("INVEST EVERY MONTH", "{monthly}", "₹", "", "Start small")),
        sc(0.58, 2.6, K("IN 10 YEARS", "{result}", "₹", " L", "At about 12% a year")),
        sc("end", 3.2, G("Takeaways", ["Start early", "Stay consistent", "Don't panic in dips"], "Not financial advice"))
      ],
      prompt:
        "Finance explainer: {topic}. Animate every number, percentage and ₹ amount. Gold power-word captions, a short headline for each idea and a 3-bullet takeaway card at the end. Cut all pauses. Keep my text graphics."
    },
    {
      id: "study-notes",
      name: "Exam in 60 seconds",
      cat: "learn",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "claude_clean", yPct: 72, scale: 1.02 },
      grade: "clean_studio",
      transition: "cut",
      accent: TEAL,
      does: "Subject title, remember-this card and a save-for-exam badge.",
      fields: [f("subject", "Subject / chapter", "Photosynthesis")],
      scenes: [
        sc("start", 2.6, H("{subject} IN 60 SECONDS", "Class notes")),
        sc(0.55, 3.2, G("Remember", ["Point one", "Point two", "Point three"])),
        sc("end", 2.6, C("SAVE FOR EXAM DAY", "Share with your batch"))
      ],
      prompt:
        "Study explainer: {subject} in under 60 seconds. Keep it clear and in order, cut pauses and mistakes, captions that highlight key terms, formulas and numbers. Keep my text graphics; fill the Remember card with the three main points I say."
    },
    {
      id: "news-60",
      name: "News in 60 seconds",
      cat: "learn",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.04 },
      grade: "noir_contrast",
      transition: "glitch",
      accent: RED,
      does: "Breaking banner, what-it-means badge, daily-updates badge.",
      fields: [f("headline", "Headline", "New rules for UPI from January")],
      scenes: [
        sc("start", 2.8, H("BREAKING", "{headline}")),
        sc(0.5, 2.4, C("WHAT IT MEANS FOR YOU", "")),
        sc("end", 2.6, C("FOLLOW FOR DAILY UPDATES", ""))
      ],
      prompt:
        "News update: {headline}. Straight to the point, under 60 seconds, cut every pause. Captions that highlight dates, numbers and names. Keep my text graphics."
    },
    {
      id: "stat-shock",
      name: "Shocking number",
      cat: "learn",
      aspect: "9:16",
      family: "3d_graphics",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.06 },
      grade: "noir_contrast",
      transition: "zoom_in",
      accent: RED,
      does: "Opens on one big animated number, then a why-it-matters badge.",
      fields: [f("label", "What the number is", "of Indians don't have a budget"), f("stat", "The number (%)", "70")],
      scenes: [
        sc("start", 3, N("{label}", "{stat}", "", "%", "")),
        sc(0.55, 2.4, C("WHY IT MATTERS", "")),
        sc("end", 2.6, C("SHARE THIS", "Someone needs to see it"))
      ],
      prompt:
        "Open on the number: {stat}% {label}. Animate it big in the first 2 seconds, then explain why it matters. Cut pauses, gold power-word captions. Keep my text graphics."
    },

    /* ------------------------------------------------------------- Festivals & wishes */
    {
      id: "diwali-offer",
      name: "Diwali offer",
      cat: "festival",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.04 },
      grade: "warm_vlog",
      transition: "zoom_in",
      accent: GOLD,
      corner: "{shop}",
      does: "Happy Diwali title, % OFF counter, offer card, shop-now badge.",
      fields: [f("shop", "Shop name", "Sharma Sweets"), f("discount", "Discount (%)", "30"), f("contact", "How to order", "Call 98xxxxxx10")],
      scenes: [
        sc("start", 2.6, H("HAPPY DIWALI", "From {shop}")),
        sc(0.35, 2.6, N("FESTIVE OFFER", "{discount}", "", "% OFF", "This week only")),
        sc(0.65, 3, G("This Diwali", ["Gift boxes ready", "Free gift wrap", "Same-day delivery"])),
        sc("end", 3, C("SHOP NOW", "{contact}"))
      ],
      prompt:
        "Diwali offer video for {shop}. Warm festive mood, open with Happy Diwali and the {discount}% offer, quick product shots, end with how to order ({contact}). Gold captions. Keep my text graphics."
    },
    {
      id: "diwali-wishes",
      name: "Diwali wishes (Hindi)",
      cat: "festival",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.02 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: GOLD,
      does: "शुभ दीपावली title and a warm wish at the end.",
      fields: [f("name", "From", "Sharma family")],
      scenes: [
        sc("start", 3, H("शुभ दीपावली", "Happy Diwali from {name}")),
        sc("end", 3, C("May this Diwali bring light & joy", "— {name}"))
      ],
      prompt:
        "Diwali greeting from {name}. Warm, slow pacing with soft dissolves, keep the diyas and family moments, cut shaky bits. Gentle captions in the language I speak. Keep my text graphics."
    },
    {
      id: "holi",
      name: "Holi special",
      cat: "festival",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.04 },
      grade: "punchy_brand",
      transition: "whip_pan",
      accent: PINK,
      does: "Happy Holi title and a colourful sign-off.",
      fields: [f("name", "From", "@yourname")],
      scenes: [
        sc("start", 2.6, H("HAPPY HOLI", "Bura na mano, Holi hai!")),
        sc("end", 2.6, C("Rang barse!", "{name}"))
      ],
      prompt:
        "Holi celebration reel. High energy, whip pans between colour moments, beat-paced cuts, bold captions. Keep the best colour throws a little longer. Keep my text graphics."
    },
    {
      id: "independence",
      name: "Independence / Republic Day",
      cat: "festival",
      aspect: "9:16",
      family: "3d_captions",
      caption: { theme: "depth_3d", yPct: 72, scale: 1.08 },
      grade: "cinema_teal",
      transition: "dissolve",
      accent: SAFFRON,
      does: "Jai Hind title in saffron and a proud sign-off.",
      fields: [f("name", "From", "Team Belvoid")],
      scenes: [
        sc("start", 3, H("JAI HIND", "Happy Independence Day")),
        sc("end", 3, C("Proud to be Indian", "{name}"))
      ],
      prompt:
        "Patriotic greeting. Slow, proud build, keep flag and crowd moments, cut dead air. Big 3D captions on the strongest lines. Keep my text graphics."
    },
    {
      id: "new-year",
      name: "New Year countdown",
      cat: "festival",
      aspect: "9:16",
      family: "3d_graphics",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.06 },
      grade: "punchy_brand",
      transition: "zoom_in",
      accent: GOLD,
      does: "Goodbye-year banner, a year recap card and a 3D Hello 2027.",
      fields: [f("old", "Year ending", "2026"), f("year", "New year", "2027"), f("name", "From", "@yourname")],
      scenes: [
        sc("start", 3, H("GOODBYE {old}", "My best moments")),
        sc(0.5, 3, G("My year in 3 lines", ["Best moment", "Biggest lesson", "Next goal"])),
        sc("end", 3, P("HELLO {year}", "{name}"))
      ],
      prompt:
        "New Year reel. Quick recap of the best moments of the year with beat-paced cuts, build up to the countdown, land HELLO {year} with a zoom punch. Gold captions. Keep my text graphics."
    },
    {
      id: "xmas-sale",
      name: "Christmas & year-end sale",
      cat: "festival",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.04 },
      grade: "warm_vlog",
      transition: "zoom_in",
      accent: RED,
      corner: "{shop}",
      does: "Year-end sale title, % OFF counter and a last-days badge.",
      fields: [f("shop", "Shop / brand", "Your Store"), f("discount", "Discount (%)", "40"), f("date", "Sale ends", "31 Dec")],
      scenes: [
        sc("start", 2.6, H("YEAR-END SALE", "Merry Christmas from {shop}")),
        sc(0.4, 2.6, N("UP TO", "{discount}", "", "% OFF", "Everything in store")),
        sc("end", 3, C("ENDS {date}", "Don't miss it"))
      ],
      prompt:
        "Christmas and year-end sale for {shop}. Open with the {discount}% offer, festive quick product shots, end with the deadline ({date}). Punchy captions. Keep my text graphics."
    },
    {
      id: "wedding",
      name: "Wedding highlight",
      cat: "festival",
      aspect: "16:9",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 84, scale: 0.92 },
      grade: "film_grain",
      transition: "dissolve",
      accent: GOLD,
      does: "Couple names title, the-big-day badge and a forever end screen.",
      fields: [f("couple", "Couple", "Aman & Riya"), f("date", "Date & city", "12.12.2026 • Udaipur")],
      scenes: [
        sc("start", 3.4, H("{couple}", "{date}")),
        sc(0.5, 2.6, C("THE BIG DAY", "")),
        sc("end", 3.6, E("Forever begins", "{couple}"))
      ],
      prompt:
        "Cinematic wedding highlight for {couple}. Slow emotional build, smooth dissolves, keep vows, varmala and family reactions, cut shaky and waiting moments. Minimal soft captions only on spoken lines. Keep my text graphics."
    },
    {
      id: "birthday",
      name: "Birthday wish",
      cat: "festival",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.04 },
      grade: "warm_vlog",
      transition: "zoom_in",
      accent: PINK,
      does: "Happy Birthday title and a make-a-wish card.",
      fields: [f("name", "Birthday person", "Riya"), f("from", "From", "Your friends")],
      scenes: [
        sc("start", 3, H("HAPPY BIRTHDAY {name}!", "Wishing you the best year yet")),
        sc("end", 3, G("Make a wish", ["Lots of laughs", "Big wins", "Good health"], "Love, {from}"))
      ],
      prompt:
        "Birthday video for {name}. Fun, warm, quick cuts of the best moments and wishes, cut pauses. Bright captions. Keep my text graphics."
    },

    /* ------------------------------------------------------------- Hindi / Hinglish */
    {
      id: "hinglish-tips",
      name: "Hinglish tips",
      cat: "hinglish",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.06 },
      grade: "punchy_brand",
      transition: "whip_pan",
      accent: GOLD,
      does: "\"3 tips\" title in Hinglish, tip badges and a follow-karo badge.",
      fields: [f("topic", "Topic", "Instagram growth"), f("handle", "Your @handle", "@yourname")],
      scenes: [
        sc("start", 2.6, H("{topic} ke 3 tips", "Save kar lo")),
        sc(0.3, 2, C("Tip 1", "")),
        sc(0.52, 2, C("Tip 2", "")),
        sc(0.74, 2, C("Tip 3", "")),
        sc("end", 2.6, C("Follow karo for more", "{handle}"))
      ],
      prompt:
        "Hinglish tips Short about {topic}. The speaker talks in Hindi/Hinglish: write captions in the same language as spoken (Hinglish in Roman script), keep words exactly as spoken. Cut pauses, highlight the key word, zoom punch on each tip. Keep my text graphics."
    },
    {
      id: "hinglish-story",
      name: "Hinglish storytime",
      cat: "hinglish",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.02 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: PINK,
      does: "\"Ek baat batata hoon\" title and a part-2 comment ask.",
      fields: [f("topic", "Story", "Mera pehla client")],
      scenes: [
        sc("start", 2.8, H("Ek baat batata hoon...", "{topic}")),
        sc("end", 2.8, C("Part 2 chahiye?", "Comment karo"))
      ],
      prompt:
        "Hinglish storytime: {topic}. Natural storytelling, keep dramatic pauses before the twist, cut dead air. Captions in Hinglish (Roman script) exactly as spoken. Keep my text graphics."
    },
    {
      id: "hinglish-review",
      name: "Hinglish review",
      cat: "hinglish",
      aspect: "9:16",
      family: "brand",
      caption: { theme: "gold_bold", yPct: 72, scale: 1.04 },
      grade: "punchy_brand",
      transition: "zoom_in",
      accent: GOLD,
      does: "\"Lena chahiye?\" title, ₹ price, worth-it question at the end.",
      fields: [f("product", "Product", "Yeh earbuds"), f("price", "Price (₹)", "1499")],
      scenes: [
        sc("start", 2.6, H("{product} lena chahiye?", "Honest review")),
        sc(0.4, 2.4, N("Price", "{price}", "₹", "", "")),
        sc("end", 2.8, C("Worth it? Haan ya na?", "Comment mein batao"))
      ],
      prompt:
        "Hinglish product review of {product}. Verdict first as the hook, animate the ₹{price} price, pros and cons, captions in Hinglish exactly as spoken. Cut pauses. Keep my text graphics."
    },
    {
      id: "hindi-motivation",
      name: "Hindi motivation",
      cat: "hinglish",
      aspect: "9:16",
      family: "3d_captions",
      caption: { theme: "depth_3d", yPct: 72, scale: 1.1 },
      grade: "noir_contrast",
      transition: "dissolve",
      accent: GOLD,
      does: "Devanagari title and a tag-someone ending.",
      fields: [f("line", "Main line", "हार मत मानो")],
      scenes: [
        sc("start", 3, H("{line}", "")),
        sc("end", 2.8, C("उसे टैग करो जिसे ये सुनना है", "Tag someone"))
      ],
      prompt:
        "Hindi motivational clip. Slow build, keep the dramatic pause before the big line, cut dead air. Captions in Devanagari exactly as spoken, big 3D captions on the strongest lines. Keep my text graphics."
    },

    /* ------------------------------------------------------------- Food, fitness, travel */
    {
      id: "recipe",
      name: "Recipe in 60 seconds",
      cat: "life",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.02 },
      grade: "warm_vlog",
      transition: "cut",
      accent: GOLD,
      does: "Dish + time title, ingredients card, secret-tip badge, tag-me ending.",
      fields: [f("dish", "Dish", "Masala Maggi"), f("minutes", "Minutes", "5"), f("handle", "Your @handle", "@yourkitchen")],
      scenes: [
        sc("start", 2.6, H("{dish} IN {minutes} MIN", "Easy recipe")),
        sc(0.25, 3, G("Ingredients", ["Main ingredient", "Spices", "Garnish"])),
        sc(0.62, 2.2, C("SECRET TIP", "")),
        sc("end", 2.8, C("TRY IT & TAG ME", "{handle}"))
      ],
      prompt:
        "Recipe video: {dish} in {minutes} minutes. Show the finished dish as the hook, then steps in order. Cut waiting time, keep the final dish shot a little longer. Short step captions. Keep my text graphics."
    },
    {
      id: "workout",
      name: "Workout routine",
      cat: "life",
      aspect: "9:16",
      family: "2d",
      caption: { theme: "kinetic_pop", yPct: 72, scale: 1.04 },
      grade: "noir_contrast",
      transition: "shake",
      accent: GREEN,
      does: "Workout title, reps counter, form-tip badge, save-and-try ending.",
      fields: [f("minutes", "Minutes", "10"), f("workout", "Workout", "home abs workout"), f("reps", "Reps", "15")],
      scenes: [
        sc("start", 2.6, H("{minutes}-MIN {workout}", "No equipment")),
        sc(0.3, 2.4, N("REPS", "{reps}", "", " x 3", "Each move")),
        sc(0.6, 2.2, C("FORM TIP", "Slow and controlled")),
        sc("end", 2.6, C("SAVE & TRY TODAY", ""))
      ],
      prompt:
        "Workout reel: {minutes}-minute {workout}. Beat-paced cuts, impact shake on each new move, captions with move names and rep counts. Cut rest time. Keep my text graphics."
    },
    {
      id: "travel",
      name: "Travel reel",
      cat: "life",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.0 },
      grade: "film_grain",
      transition: "dissolve",
      accent: TEAL,
      does: "Place title, trip budget counter and a travel-tips card.",
      fields: [f("place", "Place", "Manali"), f("budget", "Trip budget (₹)", "8000")],
      scenes: [
        sc("start", 2.8, H("{place}", "Travel guide")),
        sc(0.45, 2.6, N("TRIP BUDGET", "{budget}", "₹", "", "Per person")),
        sc("end", 3.2, G("Travel tips", ["Best time to go", "Where to stay", "Must-try food"]))
      ],
      prompt:
        "Travel reel of {place}. Relaxed story pacing, keep scenic moments uncut, short headlines for place names, animate the ₹{budget} budget, soft captions only on spoken lines. Keep my text graphics."
    },
    {
      id: "grwm",
      name: "Get ready with me",
      cat: "life",
      aspect: "9:16",
      family: "vlog",
      caption: { theme: "vlog_natural", yPct: 74, scale: 1.0 },
      grade: "warm_vlog",
      transition: "dissolve",
      accent: PINK,
      does: "GRWM title, products-used card and a which-look-next question.",
      fields: [f("occasion", "Occasion", "Sangeet night")],
      scenes: [
        sc("start", 2.6, H("GRWM: {occasion}", "")),
        sc(0.5, 3, G("Products used", ["Base", "Eyes", "Lips"])),
        sc("end", 2.6, C("Which look next?", "Comment below"))
      ],
      prompt:
        "Get-ready-with-me for {occasion}. Chatty, natural pacing, quick cuts between steps, keep the final look reveal longer with a zoom punch. Soft captions. Keep my text graphics."
    },
    {
      id: "motivation",
      name: "Motivation quote",
      cat: "life",
      aspect: "9:16",
      family: "3d_captions",
      caption: { theme: "depth_3d", yPct: 72, scale: 1.1 },
      grade: "noir_contrast",
      transition: "dissolve",
      accent: GOLD,
      does: "One powerful line as a title and a tag-someone ending.",
      fields: [f("line", "Main line", "Start before you're ready")],
      scenes: [
        sc("start", 3, H("{line}", "")),
        sc("end", 2.8, C("Tag someone who needs this", ""))
      ],
      prompt:
        "Motivational clip around \"{line}\". Slow build, keep dramatic pauses before big lines but cut dead air. Big 3D captions on the most powerful lines, show the final line one word at a time. Keep my text graphics."
    }
  ];

  /* ------------------------------------------------------------------- Text & titles */
  const TEXT_PACKS = [
    {
      id: "hooks",
      label: "Hooks",
      items: [
        H("STOP SCROLLING", "This is for you"),
        H("WAIT FOR IT", ""),
        H("NOBODY TALKS ABOUT THIS", ""),
        H("YOU'RE DOING IT WRONG", "Here's the fix"),
        H("THIS CHANGED EVERYTHING", ""),
        H("WATCH TILL THE END", ""),
        H("3 THINGS I WISH I KNEW", ""),
        H("DON'T MAKE THIS MISTAKE", "")
      ]
    },
    {
      id: "hooks-hi",
      label: "Hinglish & Hindi hooks",
      items: [
        H("Ruko zara!", "Yeh dekhna zaroori hai"),
        H("Yeh galti mat karna", ""),
        H("Koi nahi batayega yeh", ""),
        H("End tak dekhna", ""),
        H("Sach batau?", ""),
        H("Isko save kar lo", ""),
        H("रुको! ये ज़रूर देखो", ""),
        H("आख़िर तक देखना", ""),
        H("ये गलती मत करना", "")
      ]
    },
    {
      id: "cta",
      label: "Calls to action",
      items: [
        C("FOLLOW FOR MORE", "@yourname"),
        C("SUBSCRIBE", "New videos every week"),
        C("LIKE & SHARE", "It really helps"),
        C("LINK IN BIO", ""),
        C("COMMENT \"YES\"", "And I'll send it to you"),
        C("SAVE THIS POST", "You'll need it later"),
        C("PART 2 TOMORROW", "Follow so you don't miss it"),
        C("DM TO ORDER", "WhatsApp 98xxxxxx10")
      ]
    },
    {
      id: "offers",
      label: "Offers & prices",
      items: [
        N("FLAT", 50, "", "% OFF", "Today only"),
        N("NOW ONLY", 999, "₹", "", "Limited stock"),
        N("PRICE", 14999, "₹", "", ""),
        N("SAVE", 2000, "₹", "", "On every order"),
        P("BUY 1 GET 1", "This weekend"),
        B("FREE DELIVERY", "On all orders"),
        B("LIMITED STOCK", "Order now"),
        C("SALE ENDS SUNDAY", "Don't miss it")
      ]
    },
    {
      id: "lists",
      label: "Lists & takeaways",
      items: [
        G("3 key takeaways", ["Point one", "Point two", "Point three"]),
        G("Pros", ["Pro one", "Pro two", "Pro three"]),
        G("Cons", ["Con one", "Con two"]),
        G("What you need", ["Item one", "Item two", "Item three"]),
        G("Recap", ["First", "Second", "Third"], "Save this")
      ]
    },
    {
      id: "chapters",
      label: "Steps & chapters",
      items: [
        C("STEP 1", ""),
        C("STEP 2", ""),
        C("STEP 3", ""),
        C("CHAPTER 1", "Introduction"),
        C("PART 1", ""),
        P("THE RESULT", ""),
        P("BEFORE", ""),
        P("AFTER", "")
      ]
    },
    {
      id: "names",
      label: "Names & places",
      items: [
        B("YOUR NAME", "Founder, Your Brand"),
        C("GUEST NAME", "What they do"),
        C("LOCATION", "City, State"),
        B("YOUR BRAND", "yourbrand.com"),
        C("★★★★★", "Customer name")
      ]
    },
    {
      id: "wishes",
      label: "Festival wishes",
      items: [
        H("HAPPY DIWALI", "Light, joy and sweets"),
        H("शुभ दीपावली", ""),
        H("HAPPY HOLI", "Bura na mano, Holi hai!"),
        H("EID MUBARAK", ""),
        H("MERRY CHRISTMAS", ""),
        P("HAPPY NEW YEAR 2027", ""),
        H("JAI HIND", "Happy Independence Day"),
        H("HAPPY BIRTHDAY!", "Have the best day"),
        P("CONGRATULATIONS!", "")
      ]
    }
  ];

  /* ------------------------------------------------------------------- Ideas & hooks */
  const IDEAS = {
    hooks: {
      en: [
        "Nobody tells you this about {topic}.",
        "I tried {topic} for 30 days. Here's what happened.",
        "3 {topic} mistakes that are holding you back.",
        "If you're new to {topic}, watch this first.",
        "{Topic} explained in 60 seconds.",
        "Stop scrolling if you care about {topic}.",
        "Here's why your {topic} isn't working.",
        "The {topic} trick 90% of people don't know.",
        "Do this before you start {topic}.",
        "{Topic}: what I wish I knew earlier.",
        "The honest truth about {topic}.",
        "You're doing {topic} wrong. Here's the fix.",
        "One {topic} tip that changed everything for me.",
        "Is {topic} worth it in 2027?"
      ],
      hinglish: [
        "{Topic} ke baare mein yeh koi nahi batata.",
        "{Topic} shuru karne se pehle yeh dekh lo.",
        "{Topic} mein yeh 3 galtiyan mat karna.",
        "Maine 30 din {topic} try kiya, result dekho.",
        "{Topic} 60 second mein samjho.",
        "Sach batau? {Topic} itna easy nahi hai.",
        "Agar aap {topic} mein naye ho, toh yeh video aapke liye hai.",
        "{Topic} ka yeh trick 90% log nahi jaante.",
        "Ruko! {Topic} karne se pehle yeh suno.",
        "{Topic} se paise kaise banaye? Pura sach.",
        "Kya {topic} sach mein worth it hai?",
        "Bhai, {topic} ka sabse bada secret yeh hai."
      ]
    },
    titles: {
      en: [
        "{Topic}: The Complete Beginner's Guide (2027)",
        "I Tried {Topic} So You Don't Have To",
        "{Topic} Explained Simply",
        "5 {Topic} Mistakes to Avoid",
        "The Truth About {Topic} Nobody Tells You",
        "{Topic} in 10 Minutes: Everything You Need",
        "How I Got Better at {Topic} (Step by Step)"
      ],
      hinglish: [
        "{Topic} Complete Guide in Hindi (2027)",
        "{Topic} kaise karein? Step by Step",
        "{Topic} ka Pura Sach | Honest Baat",
        "{Topic} mein 5 Galtiyan jo Sab Karte Hain",
        "Beginners ke liye {Topic} | Aasaan Bhasha Mein",
        "Maine {Topic} Try Kiya... Result Dekho"
      ]
    },
    outline: {
      en: [
        ["0-3 s", "Hook", "{hook}"],
        ["3-10 s", "Why it matters", "Say in one line who this is for and what they get from {topic}."],
        ["10-40 s", "3 points", "Point 1, point 2, point 3. One sentence each, with an example or number."],
        ["40-50 s", "Proof", "Show a result, a screen, or a before/after."],
        ["Last 5 s", "Call to action", "Ask one thing: follow, comment a word, or save."]
      ],
      hinglish: [
        ["0-3 s", "Hook", "{hook}"],
        ["3-10 s", "Kyun zaroori hai", "Ek line mein bolo yeh kiske liye hai aur {topic} se kya milega."],
        ["10-40 s", "3 points", "Point 1, point 2, point 3. Har ek ke saath ek example ya number."],
        ["40-50 s", "Proof", "Result, screen ya before/after dikhao."],
        ["Last 5 s", "Call to action", "Ek hi cheez maango: follow, comment ya save."]
      ]
    },
    hashtagsByFormat: {
      shorts: ["#shorts", "#reels", "#viral", "#trending", "#india"],
      youtube: ["#youtube", "#tutorial", "#explained", "#india"],
      hinglish: ["#hindi", "#hinglish", "#shorts", "#reels", "#india"]
    }
  };

  global.BelvoidTemplateData = Object.freeze({ CATEGORIES, TEMPLATES, TEXT_PACKS, IDEAS });
})(window);
