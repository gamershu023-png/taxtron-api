// The free first lesson: turns the answers into a prompt, and shows the code that comes back.
import { $, copyButtons, viewer } from "./shared.js";
const form = $("#maker");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = Object.fromEntries([...form.elements].filter((x) => x.name).map((x) => [x.name, x.value.trim()]));
  const empty = ["name", "who", "can", "did"].find((k) => !v[k]);
  for (const x of form.elements) x.removeAttribute("aria-invalid");
  if (empty) { form.elements[empty].setAttribute("aria-invalid", "true"); form.elements[empty].focus(); return; }
  $("#prompt").textContent = `मेरे लिए एक पेज की वेबसाइट बनाओ।

मेरी जानकारी:
नाम: ${v.name}
मैं कौन हूँ: ${v.who}
मुझे क्या आता है: ${v.can}
मैंने क्या किया है: ${v.did}${v.mail ? `\nमुझसे संपर्क: ${v.mail}` : ""}

नियम:
1. पूरा कोड एक ही HTML फ़ाइल में दो। CSS भी उसी में हो। बाहर की कोई फ़ाइल, फ़ॉन्ट या फ़ोटो मत जोड़ो।
2. पेज मोबाइल पर अच्छा दिखे। अक्षर कम से कम 17px के हों।
3. हल्का पृष्ठभूमि रंग, गहरे अक्षर और सिर्फ़ एक ख़ास रंग: ${v.colour}।
4. सबसे ऊपर बड़ा नाम और एक लाइन का परिचय। फिर "मुझे क्या आता है"${v.mail ? ', "मेरा काम" और "संपर्क"' : ' और "मेरा काम"'}।
5. सिर्फ़ मेरी दी हुई जानकारी लिखो। कोई नंबर, इनाम या अनुभव अपने मन से मत जोड़ो।
6. भाषा सरल हिन्दी हो।`;
  $("#ready").hidden = false; $("#ready").scrollIntoView({ block: "nearest" });
});
copyButtons(); viewer();
