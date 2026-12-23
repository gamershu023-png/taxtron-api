// Search guides under belvoid.com/pdf-repair, for US towns, schools and web companies. Used by pdf-repair-pages.mjs.
// Dates and exceptions were checked against ada.gov and hhs.gov on LAW_CHECKED. Recheck them before changing LAW_CHECKED.
const LAW_CHECKED = "23 December 2026";
const STEPS = "https://www.ada.gov/resources/web-rule-first-steps", SMALL = "https://www.ada.gov/resources/small-entity-compliance-guide";
const HHS = "https://www.hhs.gov/press-room/hhs-extends-mobile-and-web-accessibility-deadline.html";
const copy = (text) => `<blockquote class="copy">${text.trim().split("\n\n").map((p) => `<p>${p.trim().replace(/\n/g, "<br>")}</p>`).join("")}</blockquote>`;
const table = (head, rows) => `<div class="table-wrap fit"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>
${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;
const check = `<p><a class="btn btn-solid" href="/pdf-repair/checker">Check your PDFs free</a></p>
<p>The checker runs in your browser. Your files are not uploaded and there is no sign-up.</p>`;
const legal = `<p class="note">General information, not legal advice. Dates and exceptions were checked against <a href="${STEPS}">ADA.gov's first steps guide</a> and its <a href="${SMALL}">small entity guide</a> on ${LAW_CHECKED}. Ask your own lawyer how the rule applies to you.</p>`;

export const GUIDES = [
  {
    key: "ada-pdf-deadline", name: "ADA deadline for PDFs", title: "ADA PDF deadline: April 2027 or 2028?",
    description: "Find your ADA Title II web deadline by population, see how it covers PDFs, and get a month-by-month plan for towns, counties and special districts.",
    heading: "When do our PDFs have to be accessible?",
    intro: "For state and local governments the date is April 26, 2027 or April 26, 2028. It depends on population, not on the size of your staff.",
    toc: [["date", "Find your date"], ["count", "Which population counts"], ["pdfs", "What it means for PDFs"], ["plan", "A simple plan"], ["now", "Before the deadline"]],
    content: `
<h2 id="date">Find your date</h2>
${table(["Who you are", "Deadline"], [
  ["State or local government with 50,000 people or more", "April 26, 2027"],
  ["State or local government with fewer than 50,000 people", "April 26, 2028"],
  ["Special district, such as water, sewer, transit or mosquito control", "April 26, 2028, whatever its size"]
])}
<p>These are the dates after the Justice Department moved them by one year in April 2026. Many older articles still show 2026 and 2027. The standard did not change: it is WCAG 2.1, Level AA.</p>
<p>Clinics and other groups that get money from the US health department (HHS) have a separate rule. Its dates are <a href="${HHS}">May 11, 2027 with 15 or more employees, and May 10, 2028 with fewer</a>.</p>
<h2 id="count">Which population counts</h2>
<ul>
<li><strong>City, town or county:</strong> its population in the 2020 Census.</li>
<li><strong>A department or library run by a city or county:</strong> the population of that city or county.</li>
<li><strong>Independent school district:</strong> its figure in the Census Bureau's Small Area Income and Poverty Estimates.</li>
</ul>
<p>The number of people you serve does not count, and neither does your number of employees.</p>
<h2 id="pdfs">What it means for PDFs</h2>
<p>The rule covers PDFs, Word files, spreadsheets and slides on your website, not only web pages. Some older files are excepted. <a href="/pdf-repair/which-pdfs-to-fix">See which PDFs can wait</a>.</p>
<h2 id="plan">A simple plan</h2>
<ol>
<li><strong>List every PDF</strong> on the site, with its page, date and owner.</li>
<li><strong>Remove what nobody needs.</strong> Check your records rules before you delete anything.</li>
<li><strong>Stop adding new problems.</strong> Export from Word with tags instead of printing and scanning.</li>
<li><strong>Fix what people use now:</strong> forms, current agendas, budgets, notices and codes.</li>
<li><strong>Move true records</strong> into a clearly labeled archive.</li>
<li><strong>Write down</strong> who checks a file before it goes online.</li>
</ol>
${check}
<h2 id="now">Before the deadline</h2>
<p>The ADA already applies today. If a person asks for a document they can use, you still have to help them, even when an exception covers the file. Put a contact for such requests on your website.</p>
${legal}`
  },
  {
    key: "which-pdfs-to-fix", name: "Which PDFs to fix first", title: "Which old PDFs need ADA fixes, and which can wait",
    description: "Old minutes, forms, budgets and flyers under the ADA web rule: which PDFs may be excepted, which are not, and a simple order for fixing the rest.",
    heading: "Which PDFs do we have to fix?",
    intro: "Not every old file. The ADA web rule has exceptions for older documents, but a file loses them if people still use it or if you update it.",
    toc: [["table", "Common files"], ["old", "Files already online"], ["archive", "The archive exception"], ["lose", "How a file loses its exception"], ["order", "What to fix first"], ["sheet", "A sheet to copy"]],
    content: `
<h2 id="table">Common files, sorted</h2>
<p>"Your date" is April 26, 2027 or 2028. <a href="/pdf-repair/ada-pdf-deadline">Find yours here</a>.</p>
${table(["File", "Likely answer"], [
  ["Business license or permit application people still use", "Fix. Its age does not matter."],
  ["Current ordinance list, fee schedule or park rules", "Fix. People use it now."],
  ["Agenda or minutes made after your date", "Fix."],
  ["Council minutes from years ago", "May wait, if nobody needs them to use a service."],
  ["Flyer for an event that is over", "May wait, or take it down."],
  ["Water bill inside a customer's own secure account", "May be excepted, because it is about one person and is secured."],
  ["Notice of a rate increase for all customers", "Fix. It is not about one person."],
  ["PDF made by a contractor for your website", "Fix. A vendor's file counts as yours."]
])}
<h2 id="old">Files already online before your date</h2>
<p>A PDF, Word file, spreadsheet or slide deck may be excepted when both are true:</p>
<ul>
<li>It was on your website or app before your date.</li>
<li>It is not used now to apply for, get into or take part in your services, programs or activities.</li>
</ul>
<h2 id="archive">The archive exception</h2>
<p>All four of these must be true:</p>
<ul>
<li>It was made before your date, or it copies paper records made before that date.</li>
<li>You keep it only for reference, research or recordkeeping.</li>
<li>It sits in an area clearly labeled as an archive.</li>
<li>It has not changed since you archived it.</li>
</ul>
<p>Moving a current form into a folder named "Archive" does not make it a record.</p>
<h2 id="lose">How a file loses its exception</h2>
<p>If you change it, treat it as new. ADA.gov gives the example of a 2020 document that was later updated with new contact details: it no longer qualifies.</p>
<p>Even for an excepted file, a person with a disability can ask for a version they can use, and you still have to respond.</p>
<h2 id="order">What to fix first</h2>
<ol>
<li>Forms and applications.</li>
<li>Files with a date coming up: agendas, hearing notices, bids.</li>
<li>Rules and prices in force: codes, fees, budgets.</li>
<li>The files people open most. Your website statistics show them.</li>
<li>Everything else that has to be fixed.</li>
</ol>
${check}
<h2 id="sheet">A sheet to copy</h2>
<p>Make one row for each PDF. Paste this line into a spreadsheet as the header:</p>
${copy(`File name, Web address, Page it is linked from, Date posted, Owner, Still used? (yes/no), Pages, Scanned? (yes/no), Decision (fix, archive, remove, replace with a web page), Done on`)}
${legal}`
  },
  {
    key: "agenda-packets", name: "Accessible agenda packets", title: "How to make an agenda packet PDF accessible",
    description: "Steps for town and city clerks: build the agenda in Word, handle scanned attachments, merge without losing tags, and check the packet before posting.",
    heading: "How to make an agenda packet accessible",
    intro: "Most of the work happens before the packet becomes a PDF. These steps are for clerks who build it from many people's files.",
    toc: [["word", "1. Build it in Word"], ["export", "2. Export, don't print"], ["attach", "3. Ask for better attachments"], ["merge", "4. Merge and check"], ["late", "When time is short"], ["list", "Checklist to copy"]],
    content: `
<h2 id="word">1. Build the agenda in Word</h2>
<ul>
<li>Use the Heading 1, 2 and 3 styles for sections. Bold text is not a heading to a screen reader.</li>
<li>Use Word's own numbered lists, not typed numbers.</li>
<li>Mark the first row of a table as a header row.</li>
<li>Right-click each picture, choose the alt text option, and say what it shows.</li>
<li>Give links real words, such as "2027 draft budget", not "click here".</li>
</ul>
<p>Save it as a template and the next agenda starts with this done.</p>
<h2 id="export">2. Export, don't print</h2>
<p><strong>Windows:</strong> File, Save As, choose PDF, open the options and make sure "Document structure tags for accessibility" is ticked.</p>
<p><strong>Mac:</strong> File, Save As, choose PDF, then "Best for electronic distribution and accessibility".</p>
<p>Don't use "Print to PDF". It usually leaves out the tags. Don't print and scan to add a signature either. Put the signature in the Word file, or post the unsigned version.</p>
<h2 id="attach">3. Ask for better attachments</h2>
<p>Staff reports, bids and letters are usually where a packet fails. Send this to the people who give you files:</p>
${copy(`For the council packet, please send the original Word or Excel file, or a PDF saved from it. Please don't send a scan or a photo. If you only have paper, tell me by [day] so there is time to convert it. Add one sentence that describes each chart, map or picture.`)}
<h2 id="merge">4. Merge, then check the finished packet</h2>
<p>Merging can lose tags or picture descriptions, even when each file was fine alone. So check the packet itself, not only its parts.</p>
${check}
<h2 id="late">When time is short</h2>
<ul>
<li>Post the agenda as a normal web page and attach the packet. The most-read part is then easy to use on a phone too.</li>
<li>Post attachments as separate files, so one bad scan does not spoil the rest.</li>
<li>Say on the page who to contact for another format, and answer quickly.</li>
</ul>
<p>These steps help people sooner. They do not replace fixing the packet.</p>
<h2 id="list">Checklist to copy</h2>
${copy(`☐ Sections use heading styles
☐ Tables have a header row
☐ Pictures, charts and maps have a description
☐ No page is only a scan
☐ The file has a title and a language
☐ The merged packet was checked, not only the parts
☐ The page says who to contact for another format`)}
<p>Have a packet you can't fix in time? <a href="/pdf-repair#prices">We repair PDFs</a> at $3 a text page and $6 a scanned page after a $99 pilot. A person checks every file.</p>
${legal}`
  },
  {
    key: "scanned-pdfs", name: "Fixing scanned PDFs", title: "Scanned PDF accessibility: why OCR is not enough",
    description: "How to tell if a PDF is a scan, what OCR does and does not fix, the mistakes to look for, and when to retype, replace or repair the file.",
    heading: "How to fix a scanned PDF",
    intro: "A scan is a photo of a page. A screen reader finds no words in it. Text recognition (OCR) is the first step, not the whole repair.",
    toc: [["test", "Is it a scan?"], ["ocr", "What OCR fixes"], ["proof", "What to proofread"], ["choose", "Retype, replace or repair"], ["scan", "If you must scan"]],
    content: `
<h2 id="test">Is it a scan?</h2>
<p>Open the PDF and try to select one sentence with your mouse. If you can only draw a box around it, or the whole page turns blue, it is probably a scan. For many files at once, the checker lists the pages with no readable text.</p>
${check}
<h2 id="ocr">What OCR fixes, and what it doesn't</h2>
${table(["Need", "After OCR alone"], [
  ["Words can be read and searched", "Yes, with some mistakes"],
  ["Headings to jump between", "Usually no"],
  ["Tables read with their column names", "Usually no"],
  ["Charts, maps, seals and signatures described", "No"],
  ["Columns read in the right order", "Not always"],
  ["Language and title set", "Not always"]
])}
<p>So a scan needs OCR, then tags, then a person who compares it with the page.</p>
<h2 id="proof">What to proofread</h2>
<p>OCR mistakes often look like real words, so spell check misses them. Look at these first:</p>
<ul>
<li>Dollar amounts, dates, phone numbers and parcel numbers. 1, l and I look alike, and so do 0 and O.</li>
<li>Names of people and streets.</li>
<li>Handwriting, stamps and faint copies. OCR often gets these wrong.</li>
<li>Struck-out text in a draft ordinance. It can be read out as if it were still law.</li>
</ul>
<h2 id="choose">Retype, replace or repair</h2>
${table(["Situation", "Best choice"], [
  ["The original Word file still exists", "Export it again with tags. It is cheaper and better than any repair."],
  ["One page of plain text", "Retype it, or make it a web page."],
  ["A form people fill in", "Rebuild it as a web form or a new PDF form."],
  ["A long document with no original", "OCR, tags and a careful check."],
  ["An old record nobody uses for a service", "It <a href=\"/pdf-repair/which-pdfs-to-fix#archive\">may belong in an archive</a>."]
])}
<h2 id="scan">If you must scan</h2>
<ul>
<li>Scan at 300 dpi or more, straight, with clean margins.</li>
<li>Turn on "searchable PDF" on the scanner if it has it.</li>
<li>Scan the cleanest copy, not a copy of a copy.</li>
</ul>
<p>We repair scans for $6 a page after a $99 pilot of up to 40 pages, and a person proofreads them. <a href="mailto:bliss@belvoid.com?subject=Free%20PDF%20test">Send one public PDF of up to 5 pages</a> and we repair it free.</p>
${legal}`
  },
  {
    key: "school-district-pdfs", name: "PDFs on school websites", title: "School district PDFs and the ADA web rule",
    description: "Which date applies to your school district, which PDFs matter most (board packets, handbooks, menus, class readings), and who should do what.",
    heading: "PDFs on school district websites",
    intro: "Public schools are covered by the ADA web rule. That includes board packets and handbooks, and also the readings a teacher posts for a class.",
    toc: [["date", "Your date"], ["first", "Files to fix first"], ["class", "Class materials"], ["who", "Who does what"], ["note", "Note for staff"]],
    content: `
<h2 id="date">Your date</h2>
${table(["District", "Population to use"], [
  ["Independent school district", "Its figure in the Census Bureau's Small Area Income and Poverty Estimates (SAIPE)"],
  ["District run by a city", "The city's 2020 Census population"],
  ["District run by a county", "The county's 2020 Census population"]
])}
<p>With 50,000 people or more, the date is April 26, 2027. With fewer, it is April 26, 2028. Use the population, not your number of students.</p>
<h2 id="first">Files to fix first</h2>
<ol>
<li>Enrollment, transportation, meal and health forms.</li>
<li>The student handbook, calendar and code of conduct.</li>
<li>Notices about special education and parents' rights.</li>
<li>Current board agendas, packets and the budget.</li>
<li>Lunch menus. A plain web page usually works better than a designed PDF.</li>
</ol>
<p>Old minutes and past newsletters <a href="/pdf-repair/which-pdfs-to-fix">may be able to wait</a>.</p>
${check}
<h2 id="class">Class materials</h2>
<p>ADA.gov says the exception for older files does not cover course content that students use now. A PDF that a teacher assigns generally has to meet the standard, even behind a login. Photocopied book chapters are the usual problem, because they are scans.</p>
<ul>
<li>Ask the publisher or library for an accessible copy first.</li>
<li>Link to a web version when there is one.</li>
<li>Drop old readings that nobody assigns any more.</li>
</ul>
<h2 id="who">Who does what</h2>
${table(["Person", "Job"], [
  ["Web or communications lead", "Keeps the list of PDFs and checks new ones"],
  ["Each school or department office", "Decides which files are still needed"],
  ["Teachers", "Post original files, not scans"],
  ["Purchasing", "Asks vendors for accessible files before signing"],
  ["Special education or 504 lead", "Handles requests for another format"]
])}
<h2 id="note">Note for staff to copy</h2>
${copy(`From [date], please don't post scanned PDFs on our website or class pages.

Use heading styles in Word, describe your pictures, and save as PDF with accessibility tags. Don't use Print to PDF.

Before you post, run the file through the free checker at belvoid.com/pdf-repair/checker. It works in your browser and the file is not uploaded.

If you only have a paper copy, contact [name] first.`)}
<p>Never send student records to an outside service, including ours. We take only documents that are public or meant to be published.</p>
${legal}`
  },
  {
    key: "web-company-guide", name: "PDF work for web companies", title: "How web companies can quote PDF accessibility work",
    description: "For agencies that build town and school websites: how to count pages, price PDF repair, word the scope, and an email you can send to clients.",
    heading: "How to quote PDF repair to your website clients",
    intro: "You built an accessible website, and the client filled it with PDFs. Here is how to size that job, price it and keep it separate from your own work.",
    toc: [["size", "Size the job"], ["price", "Price it"], ["scope", "Words for your scope"], ["email", "Email to a client"], ["mistakes", "Mistakes to avoid"]],
    content: `
<h2 id="size">Size the job</h2>
<ol>
<li>Export the list of PDFs from the site's media library, or crawl the site for links that end in .pdf.</li>
<li>Ask the client to mark each one: still used, record, or not needed. The last two usually need no repair now. <a href="/pdf-repair/which-pdfs-to-fix">This page helps them decide</a>.</li>
<li>Run a sample through the checker, up to 25 files at a time. It counts pages and scanned pages and shows our price.</li>
</ol>
${check}
<h2 id="price">Price it by page, in groups</h2>
${table(["Group", "Why it is separate"], [
  ["Text pages", "The fastest. Tags, headings, tables and descriptions."],
  ["Scanned pages", "Need text recognition and proofreading first."],
  ["Fillable forms", "Every field needs a label and a keyboard test. Quote each form."],
  ["Maps, plans and large drawings", "Hard to describe well. Often better as a short written summary beside the file."]
])}
<p>If you send the work to us, you pay $3 a text page and $6 a scanned page after a $99 pilot of up to 40 pages. For example, 200 text pages and 50 scanned pages cost you about $759. The $99 pilot takes 40 of the scanned pages, the other 10 are $60 and the text pages are $600. We confirm the exact figure before you pay, and you set your own price to the client.</p>
<h2 id="scope">Words for your scope</h2>
<p>Many web contracts say nothing about PDFs, and then both sides assume the other one has them. Adapt this with your lawyer:</p>
${copy(`Documents. This project covers the website's pages and templates. PDFs, Word files, spreadsheets and slides supplied by the client are not included unless listed. Document repair is available at a price per page. The client decides which documents are still in use and which are records.`)}
<h2 id="email">Email to a client</h2>
${copy(`Subject: The PDFs on your website

Hi [name],

Your website's pages are in good shape, but the ADA web rule also covers the PDFs on the site. For [town], the date we see is [April 26, 2027 / April 26, 2028].

I looked at [number] of your current PDFs. [Number] are scans that a screen reader can't read at all. The first ones I would fix are [form], [agenda] and [budget].

Shall I send you a price for those? Old records may be able to wait, so this does not have to cover everything.

[Your name]`)}
<h2 id="mistakes">Mistakes to avoid</h2>
<ul>
<li><strong>Promising compliance.</strong> Nobody can promise that from a file repair. Say what you will fix and how you will check it.</li>
<li><strong>Trusting only an automatic pass.</strong> A tool can see that a picture has a description. It can't see that the description is wrong.</li>
<li><strong>Repairing files nobody needs.</strong> Sort first, then repair.</li>
<li><strong>Fixing old files while new scans go up every week.</strong> Show the client's staff <a href="/pdf-repair/agenda-packets">how to export a better PDF</a>.</li>
</ul>
<p>We work behind your name, and our report does not mention Belvoid. <a href="/pdf-repair#web-companies">How it works for web companies</a>.</p>
${legal}`
  }
];
