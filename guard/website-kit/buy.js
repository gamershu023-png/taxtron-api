// Buying the Website Kit. After payment the key is kept on this device and the reader opens.
import { $, call, restoreForm, store } from "./shared.js";
const msg = $("#buy-msg"), button = $("[data-buy]");
const say = (t, bad) => { msg.textContent = t; msg.className = "msgline " + (bad ? "err" : ""); };
const opened = (d) => { store.set("kit_order", null); store.set("kit_key", d.key); store.set("kit_paid", d.paymentId); location.href = "/website-kit/read"; };
let checkout;
const loadCheckout = () => (checkout ||= new Promise((ok, no) => {
  const s = Object.assign(document.createElement("script"), { src: "https://checkout.razorpay.com/v1/checkout.js", onload: ok, onerror: () => { checkout = null; no(new Error("भुगतान की खिड़की नहीं खुली। Internet जाँचें या ad blocker बंद करके फिर कोशिश करें।")); } });
  document.head.append(s);
}));
// Paying by UPI means leaving the browser, and the page may be gone afterwards. The order is kept here until it is settled.
async function checkOrder(waits = [0]) {
  let o = null;
  try { o = JSON.parse(store.get("kit_order")); } catch { /* old data */ }
  if (!o?.id || Date.now() - o.at > 3 * 864e5) { store.set("kit_order", null); return false; }
  for (const wait of waits) {
    await new Promise((k) => setTimeout(k, wait));
    if (JSON.parse(store.get("kit_order") || "null")?.id !== o.id) return false;
    try { const d = await call({ op: "check", orderId: o.id, check: o.check }); if (d.paid) { opened(d); return true; } }
    catch (e) { if (["BAD_ORDER", "REFUNDED", "AMOUNT"].includes(e.code)) { store.set("kit_order", null); return false; } }
  }
  return false;
}
button.addEventListener("click", async () => {
  if (store.get("kit_key")) return void (location.href = "/website-kit/read");
  button.disabled = true; say("भुगतान की खिड़की खुल रही है…");
  try {
    const [o] = await Promise.all([call({ op: "order" }), loadCheckout()]);
    store.set("kit_order", JSON.stringify({ id: o.orderId, check: o.check, at: Date.now() }));
    new window.Razorpay({
      key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: "Belvoid", description: o.name, image: location.origin + "/guard/belvoid-logo-96.png", theme: { color: "#b42318" },
      modal: { ondismiss: async () => {
        say("खिड़की बंद हुई। देख रहे हैं कि भुगतान हुआ या नहीं…");
        if (!(await checkOrder([1500, 5000, 10000, 15000]))) say("हमें भुगतान नहीं मिला। आपके बैंक या UPI ऐप में पैसा कटा दिखे तो कुछ मिनट बाद यही पेज फिर खोलें, किट अपने आप खुल जाएगी।");
      } },
      handler: async (r) => {
        say("भुगतान पक्का कर रहे हैं…");
        for (let i = 0; ; i++) {
          try { return opened(await call({ op: "verify", ...r })); }
          catch (e) {
            if (i < 4 && !["BAD_SIGNATURE", "AMOUNT"].includes(e.code)) { await new Promise((k) => setTimeout(k, 2500)); continue; }
            return say(`${e.message} आपकी payment ID ${r.razorpay_payment_id} है। नीचे "किट फिर से खोलें" में डालें या bliss@belvoid.com पर लिखें।`, true);
          }
        }
      }
    }).open();
  } catch (e) { say(e.message, true); } finally { button.disabled = false; }
});
restoreForm(opened);
if (store.get("kit_key")) button.textContent = "मेरी किट खोलें";
if (/Instagram|FBAN|FBAV/.test(navigator.userAgent)) $("#insta").hidden = false;
checkOrder([0, 6000]);
