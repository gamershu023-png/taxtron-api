// Content of belvoid.com/launch-videos. Built into guard/ by scripts/build-guard.mjs.
// The three videos and their covers come from belvoid-launch/ (see its README); all three show Belvoid's own products.
import { OPERATOR } from "./pdf-repair-pages.mjs";
import { productHero, USD_OPEN } from "./site-products.mjs";

const UPDATED = "1 January 2027";
const MAIL = "bliss@belvoid.com";
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;
const ORDER = `mailto:${MAIL}?subject=${encodeURIComponent("Launch video")}&amp;body=${encodeURIComponent("Product and website:\nWhat it does, in one sentence:\nLaunch date:\nPackage (one video or launch pack):\n")}`;

const page = (key, path, name, title, description) => ({ key: "video-" + key, file: `launch-videos/${key}.html`, path, name, title, description, brand: "video", updated: UPDATED, lastmod: "2027-01-01" });
export const VIDEO_PAGES = [
  page("index", "/launch-videos", "Launch videos", "30-second launch videos for software, $149 | Belvoid", "A finished 30-second launch video in 48 hours: your real screens, a voice-over and music, in wide, square and tall. $149, paid after you approve it."),
  page("terms", "/launch-videos/terms", "Terms, refunds and privacy", "Terms, refunds and privacy | Belvoid launch videos", "Terms for Belvoid's launch videos: what is included, payment after approval, refunds, delivery, your files and who owns the finished video.")
];

const SAMPLES = [
  ["gantt", "Belvoid Gantt", "A project planning app for Jira. The bar you see being dragged is the real app."],
  ["guard", "Belvoid Guard", "A privacy app for Jira. It opens with the problem, then shows the fix."],
  ["pdf", "Belvoid PDF repair", "A service, not an app. The screens show a real before and after."]
];

const FAQ = [
  ["Do you use AI?", "Yes. We use our own video software and AI tools to write and animate the video, and the voice is computer made. A person watches every video before you get it. If you prefer no voice, we leave it out."],
  ["What do you need from us?", "Your logo, three to six screenshots or a demo account with made-up data, and one sentence about what the product does. If your website already shows the product well, we can often start from that."],
  ["When do the 48 hours start?", "When we have your logo, your screens and your main message. If your launch is sooner than that, ask first. We only say yes if we can make it."],
  ["What if we don't like it?", "You get one round of changes, or two with the launch pack. If it still isn't right, you don't pay, and we delete it."],
  ["Who owns the video?", "You do, once it's paid for. Use it on your site, in ads and in app stores. The music is original, so there is nothing to license."],
  ["Will you show our video to other people?", "Only if you say yes. The three samples on this page are for Belvoid's own products."],
  ["How do we pay?", USD_OPEN
    ? "By card, through a payment link we email you when you approve the video. It's a one-time payment in US dollars, handled by Razorpay."
    : "If you're in India, you pay in rupees at that day's rate, through a Razorpay payment link we email you when you approve the video. We can't take payments from outside India right now, by card or any other way, and we have no date for when that will change. So we don't start paid work for companies abroad."]
];

export function launchVideoPages({ layout, docPage, yantra }) {
  const P = Object.fromEntries(VIDEO_PAGES.map((p) => [p.key.slice(6), p]));
  const video = ([key, name, note]) => `<figure class="clip">
      <video controls preload="none" playsinline width="1280" height="720" poster="/guard/launch-videos/${key}.jpg" aria-label="${name} launch video, with voice and music">
        <source src="/guard/launch-videos/${key}.mp4" type="video/mp4">
        <track kind="captions" src="/guard/launch-videos/${key}.vtt" srclang="en" label="English">
      </video>
      <figcaption><strong>${name}.</strong> ${note}</figcaption>
    </figure>`;

  const index = layout(P.index, `
${productHero("video", {
  heading: "A launch video for your software, in 48 hours.",
  lead: "Thirty seconds that show the problem, your real product solving it, and what to do next. We write it, animate it and send you finished files.",
  cta: `<a class="btn btn-solid" href="#samples">Watch three samples</a><a class="btn btn-line" href="${ORDER}">Order by email</a>`,
  note: USD_OPEN ? "From $149. You pay after you approve the video." : "From $149, paid after you approve the video. For now, we can only take payments from India."
})}

<section class="tint" id="samples"><div class="wrap">
  <div class="sec-head"><h2>Three we made</h2><p class="lead">These are for our own products, and each one is about 30 seconds long. Play them with sound.</p></div>
  <div class="clips">
    ${SAMPLES.map(video).join("\n    ")}
  </div>
</div></section>

<section id="prices"><div class="wrap">
  <div class="sec-head"><h2>Prices</h2><p class="lead">All prices are in US dollars. You pay once per video, and nothing renews.</p></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">Package</th><th scope="col">What you get</th><th scope="col">Price</th></tr></thead>
    <tbody>
      <tr><td>One video, first five clients</td><td>A video of about 30 seconds in wide, square and tall, with voice, music and a cover picture. One round of changes. Ready in 48 hours.</td><td>$149</td></tr>
      <tr><td>One video, after that</td><td>The same</td><td>$249</td></tr>
      <tr><td>Launch pack</td><td>One main video and three clips of 10 to 15 seconds for social posts. Two rounds of changes. Ready in 4 days.</td><td>$449</td></tr>
    </tbody>
  </table></div>
  ${USD_OPEN ? "" : `<p class="note"><strong>For now, we can only take payments from India,</strong> in rupees at that day's rate. We can't take orders from other countries.</p>
  `}<p class="note">The three shapes fit your website and YouTube, LinkedIn and X posts, and Shorts, Reels and TikTok.</p>
</div></section>

<section class="tint" id="how"><div class="wrap">
  <div class="sec-head"><h2>How it works</h2></div>
  <div class="prose"><ol>
    <li><strong>You send</strong> your logo, a few screens and one sentence about the product.</li>
    <li><strong>We send the video</strong> with a small watermark, within 48 hours.</li>
    <li><strong>You ask for changes,</strong> and we make them.</li>
    <li><strong>You approve and pay,</strong> and we send the clean files within one business day${USD_OPEN ? "" : " of the payment"}.</li>
  </ol></div>
</div></section>

<section id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>Questions</h2></div>
  <div>
    ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
  <div class="cta"><a class="btn btn-solid" href="${ORDER}">Order by email</a></div>
</div></section>`, { faq: FAQ });

  const terms = docPage(P.terms, {
    eyebrow: "Launch videos", heading: "Terms, refunds and privacy",
    intro: "These terms cover Belvoid's launch videos. By approving a video for payment, you agree to them.",
    toc: [["who", "Who you deal with"], ["work", "What you get"], ["pay", "Payment"], ["refunds", "Refunds and cancelling"], ["delivery", "Delivery"], ["rights", "Who owns what"], ["privacy", "Your files and privacy"], ["liability", "Limits"], ["contact", "Contact"]],
    content: `
<h2 id="who">Who you deal with</h2>
<p>The service is run by ${OPERATOR.name}, a sole proprietor in India who trades as Belvoid ("we"). "You" means the person or company ordering the video. You must be 18 or older and allowed to order for your company.</p>
<h2 id="work">What you get</h2>
<p>You get the package you chose from the <a href="/launch-videos#prices">price list</a>. We confirm the package, price and delivery date by email, and that email is the order. We make videos with our own software and AI tools, and the voice is computer made. A person checks every video before you get it. We don't promise a number of views, sign-ups or sales.</p>
<h2 id="pay">Payment</h2>
<p>You pay after you approve the video, ${USD_OPEN ? "in US dollars," : "in rupees at that day's rate,"} through a Razorpay payment link we email you. ${USD_OPEN ? "" : "We can't take payments from outside India right now, so we don't take orders from other countries. "}Each payment is one-time and there is no subscription. Your bank may add its own fees.</p>
<h2 id="refunds">Refunds and cancelling</h2>
<ul>
  <li>You can cancel at any time before you pay, and you owe nothing. You may not use the watermarked video.</li>
  <li>If the clean files have a technical fault, tell us within 14 days. We fix it free, and if we can't, we refund you in full.</li>
  <li>Because you see the finished video before you pay, we don't refund a change of mind after the clean files are sent, unless the law where you live says otherwise.</li>
</ul>
<p>Approved refunds are sent within 3 business days to the card or account you paid with, through Razorpay. Your bank can then take about 5 to 10 business days to show it.</p>
<h2 id="delivery">Delivery</h2>
<p>This is a digital service, and nothing is shipped. We email the files or a private download link. One video is ready within 48 hours, and a launch pack within 4 days, after we have your logo, screens and main message. Clean files follow within one business day after payment. If we're late, you can cancel.</p>
<h2 id="rights">Who owns what</h2>
<p>Your logo, screens and product stay yours, and you confirm that you may use what you send us. Once you've paid, the finished video is yours to use anywhere, for as long as you like. We keep our software and templates, so another client's video can have a similar style. We don't show your video to others unless you agree in writing.</p>
<h2 id="privacy">Your files and privacy</h2>
<p>We collect your name, email, what you write to us, the files you send, and order records. We use them to make and deliver the video, answer you, and keep the records tax law requires. We don't sell them or use them for advertising. Please send only screens with made-up data.</p>
<p>Razorpay processes payments, and we never see your full card number. Our email, storage, cloud computing and AI providers may process your files in India, the United States or other countries. We delete your files within 30 days after delivery, or sooner if you ask. Emails and order records are kept as long as tax and accounting law requires. To see, correct or delete what we hold about you, write to ${mail("Launch video privacy")}, and we reply within 30 days.</p>
<p>These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. We also count page visits and clicks on buy, email and phone links as daily totals, without cookies and without keeping anything that identifies you. <a href="/privacy#website">How the count works</a>. Our hosting provider, Vercel, keeps standard server logs, which include IP addresses, to run and protect the site.</p>
<h2 id="liability">Limits</h2>
<p>To the extent the law allows, neither side is liable for indirect or consequential loss, and our total liability for a job is limited to what you paid for it. These terms are governed by the laws of India. The version on this page when you order is the one that applies.</p>
<h2 id="contact">Contact</h2>
<p>Email ${mail("Launch video")}. We reply within 2 business days. Phone: <a href="tel:${OPERATOR.phone.replace(/\s/g, "")}">${OPERATOR.phone}</a>, Monday to Friday, 10:00 to 19:00 India Standard Time. Post: Belvoid, ${OPERATOR.address}.</p>`
  });
  return { "launch-videos/index.html": index, "launch-videos/terms.html": terms };
}
