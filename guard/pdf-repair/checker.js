// belvoid.com/pdf-repair/checker. Files are read in this browser tab and never uploaded.
import { readPdf, explain, verdict, estimate } from "/guard/pdf-repair/checker-core.js";

const pdfjs = window.pdfjsLib;
pdfjs.GlobalWorkerOptions.workerSrc = "/guard/pdf-repair/vendor/pdfjs-3.11.174.worker.min.js";
const MAX_FILES = 25, MAIL = "bliss@belvoid.com";
const LABEL = { bad: "Problem", check: "Check", ok: "OK" };
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const count = (c, one) => `${c.toLocaleString("en-US")} ${one}${c === 1 ? "" : "s"}`;

let done = []; // [{ name, result }] or [{ name, error }]
let busy = false;

function card({ name, result, error }) {
  const box = el("article", "ck-file"), head = el("div", "ck-head");
  const v = error ? { state: "bad", text: error } : verdict(result);
  const title = el("div");
  title.append(el("h3", "", name), el("p", "", (result ? `${count(result.pages, "page")}. ` : "") + v.text));
  head.append(title, el("span", "ck-tag " + v.state, error ? "Not read" : LABEL[v.state]));
  box.append(head);
  if (!result) return box;
  const list = el("ul", "ck-list");
  for (const f of explain(result)) {
    const li = el("li");
    li.append(el("span", "ck-tag " + f.state, LABEL[f.state]), el("b", "", f.name), el("span", "", f.text));
    list.append(li);
  }
  box.append(list);
  if (result.locked) box.append(el("p", "note", "The owner needs to send an unlocked copy before it can be repaired."));
  const say = el("p", "ck-say");
  say.append(el("b", "", "Text found on page 1: "), el("span", "", result.opening ? `“${result.opening}${result.opening.length >= 220 ? "…" : ""}”` : "nothing."));
  box.append(say);
  return box;
}

const summary = () => done.map(({ name, result, error }) => error ? `${name}: ${error}`
  : `${name} (${count(result.pages, "page")}): ${verdict(result).text}\n` + explain(result).filter((f) => f.state !== "ok").map((f) => `  - ${f.name}: ${f.text}`).join("\n")).join("\n\n");

function showNext() {
  const e = estimate(done.filter((d) => d.result).map((d) => d.result));
  const box = $("ck-next");
  box.hidden = false;
  box.replaceChildren();
  const ask = (subject, intro, label) => {
    let list = done.filter((d) => d.result && !d.result.locked && verdict(d.result).state === "bad").map((d) => `${d.name}, ${count(d.result.pages, "page")}${d.result.picturePages.length ? `, ${d.result.picturePages.length} scanned` : ""}`);
    if (list.length > 12) list = [...list.slice(0, 12), `and ${list.length - 12} more`]; // mail links have a length limit
    const a = el("a", "btn btn-solid", label);
    a.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${intro}\n\n${list.join("\n")}\n\n(Please attach the PDFs, or paste a link to the page that lists them.)`)}`;
    return a;
  };
  const cta = el("div", "cta");
  if (!e.files) {
    box.append(el("h2", "", "No repair quote for this"), el("p", "", "This quick check can't judge whether the tags are right. If someone reported a problem with one of these files, send it to us and we will look."));
    cta.append(Object.assign(el("a", "btn btn-line", "Ask us to look"), { href: `mailto:${MAIL}?subject=${encodeURIComponent("Please check a PDF")}` }));
  } else if (e.free) {
    box.append(el("h2", "", "We will repair this one free"), el("p", "", "It is 5 pages or fewer, so it fits the free test. Email it to us and you get the repaired file and a report within 3 business days. No payment details needed. Public files only."));
    cta.append(ask("Free PDF test", "Hi, please repair this PDF as a free test:", "Email it for the free repair"));
  } else {
    box.append(el("h2", "", `About $${e.total.toLocaleString("en-US")} to repair ${e.files === 1 ? "this file" : `these ${e.files} files`}`));
    const rest = e.pages > 40 ? " That is the $99 pilot for the first 40 pages, then $3 a text page and $6 a scanned page." : " That is the $99 pilot, which covers up to 40 pages from one website. You get the $99 back if you are not happy.";
    box.append(el("p", "", `${count(e.pages, "page")}, ${e.scanned ? `${e.scanned.toLocaleString("en-US")} of them scanned` : "none of them scanned"}.${rest} We confirm the exact price before you pay.${e.forms ? " Fillable forms are quoted separately." : ""}`));
    cta.append(ask("PDF repair quote", `Hi, please confirm a price for these PDFs (about $${e.total.toLocaleString("en-US")} on your website):`, "Email us for the exact price"));
    cta.append(Object.assign(el("a", "btn btn-line", "Try up to 5 pages free first"), { href: `mailto:${MAIL}?subject=${encodeURIComponent("Free PDF test")}` }));
  }
  const copy = el("button", "btn btn-line", "Copy the results");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(summary()); copy.textContent = "Copied"; } catch { copy.textContent = "Your browser blocked copying"; }
    setTimeout(() => { copy.textContent = "Copy the results"; }, 2500);
  });
  cta.append(copy);
  box.append(cta);
}

async function run(files) {
  if (busy) return;
  const status = $("ck-status");
  const pdfs = files.filter((f) => /\.pdf$/i.test(f.name) || f.type === "application/pdf");
  if (!pdfs.length) { status.textContent = "Please choose a PDF file."; return; }
  busy = true;
  $("ck-file").disabled = true;
  done = [];
  $("ck-out").replaceChildren();
  $("ck-next").hidden = true;
  const batch = pdfs.slice(0, MAX_FILES);
  for (const [i, file] of batch.entries()) {
    const label = batch.length > 1 ? `File ${i + 1} of ${batch.length}: ` : "";
    let item;
    try {
      const data = new Uint8Array(await file.arrayBuffer());
      status.textContent = `${label}reading ${file.name}`;
      item = { name: file.name, result: await readPdf(data, pdfjs, window.PDFLib, (p, all) => { if (p % 10 === 0) $("ck-page").textContent = `Page ${p} of ${all}`; }) };
    } catch (err) {
      item = { name: file.name, error: err?.name === "PasswordException" ? "This file needs a password to open." : "This file could not be read. It may be damaged." };
    }
    $("ck-page").textContent = "";
    done.push(item);
    $("ck-out").append(card(item));
  }
  status.textContent = `Done. ${count(batch.length, "file")} checked.${pdfs.length > MAX_FILES ? ` Only the first ${MAX_FILES} were checked.` : ""}`;
  if (done.some((d) => d.result)) showNext();
  busy = false;
  $("ck-file").disabled = false;
}

const drop = $("ck-drop"), input = $("ck-file");
input.addEventListener("change", () => { const f = [...input.files]; input.value = ""; run(f); });
for (const type of ["dragenter", "dragover"]) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add("over"); });
for (const type of ["dragleave", "drop"]) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.remove("over"); });
drop.addEventListener("drop", (e) => run([...e.dataTransfer.files]));
$("ck-sample").addEventListener("click", async () => {
  if (busy) return;
  try {
    const blob = await (await fetch("/guard/pdf-repair/sample-before.pdf")).blob();
    run([new File([blob], "sample-notice.pdf", { type: "application/pdf" })]);
  } catch { $("ck-status").textContent = "The sample did not load. Please try again."; }
});
// A file dropped beside the box should not replace the page.
for (const type of ["dragover", "drop"]) window.addEventListener(type, (e) => e.preventDefault());
