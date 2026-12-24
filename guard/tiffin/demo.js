// The made-up book behind the demo. Built with the same changes a real owner makes, so it can't drift from the app.
import { addDays, kitchenView, newShop, ownerOp, customerOp, today } from "./core.js";

const PEOPLE = [
  ["rahul", "Rahul Sahu", "Boys Hostel 2", "both", "nonveg", ""], ["neha1", "Neha Verma", "Girls Hostel 1", "both", "veg", "Less chilli"], ["amit1", "Amit Patel", "Boys Hostel 2", "dinner", "veg", ""],
  ["priya", "Priya Yadav", "Girls Hostel 1", "month", "veg", ""], ["vikas", "Vikas Tiwari", "Shanti Nagar", "month", "nonveg", "Leave at the gate"], ["sneha", "Sneha Jain", "Shanti Nagar", "both", "jain", "No onion or garlic"],
  ["arjun", "Arjun Nair", "Boys Hostel 2", "pack", "nonveg", ""], ["kavit", "Kavita Rao", "Office Road", "lunch", "veg", ""], ["mohan", "Mohan Dewangan", "Office Road", "lunch", "veg", "2nd floor"], ["farha", "Farhan Khan", "Shanti Nagar", "both", "nonveg", ""]
];
const PLANS = {
  both: { type: "meal", q: { L: 1, D: 1 }, rate: { L: 60, D: 60 } }, lunch: { type: "meal", q: { L: 1 }, rate: { L: 70 } }, dinner: { type: "meal", q: { D: 1 }, rate: { D: 60 } },
  month: { type: "month", q: { L: 1, D: 1 }, price: 3000, back: 45, extra: 60 }, pack: { type: "pack", q: { L: 1, D: 1 }, price: 1650, size: 30 }
};
export function demoBook(now) {
  const t = today(now), day = (n) => addDays(t, n);
  let n = 0, ids = [];
  const ctx = { now, touch: new Set(), rid: () => ids.shift() || "x" + (++n) };
  const book = { shop: newShop({ now: now - 36e5 * 20, lang: "hi", kitchenKey: "demo" }), c: {}, feed: [] }, s = book.shop;
  ownerOp(book, "shop.save", { name: "Annapurna Tiffin", phone: "", upi: "annapurna@example", lang: "hi", meals: { ...s.meals, L: { on: true, cut: { before: 0, at: "08:00" } }, D: { on: true, cut: { before: 0, at: "15:00" } } }, off: { D: [0] } }, ctx);
  for (const [id, name, area, plan, food, note] of PEOPLE) {
    ids = [id, id + "key"];
    ownerOp(book, "cust.save", { name, area, food, note, plan: PLANS[plan], start: day(-38) }, ctx);
    const paid = { rahul: 2400, neha1: 4000, amit1: 1500, priya: 3000, vikas: 6000, sneha: 3000, arjun: 3300, kavit: 2500, mohan: 1000, farha: 4100 }[id];
    ownerOp(book, "pay.add", { id, amt: paid, how: n % 2 ? "cash" : "upi", date: day(-6) }, ctx);
  }
  for (const [id, back, m] of [["rahul", 3, "D"], ["rahul", 9, "L"], ["neha1", 5, "L"], ["priya", 4, "D"], ["farha", 2, "D"]]) ownerOp(book, "meal.set", { id, date: day(-back), meal: m, q: 0 }, ctx);
  for (const d of [t, day(1)]) ownerOp(book, "menu.save", { date: d, menu: { L: d === t ? "Dal fry, aloo gobi, 4 roti, rice" : "Rajma, jeera rice, 3 roti, salad", D: d === t ? "Paneer masala, 4 roti, dal" : "Chole, 4 roti, kheer" } }, ctx);
  const c = (id, op, args) => customerOp(book, id, op, args, ctx);
  c("neha1", "my.meal", { date: day(1), meal: "L", q: 0 });
  c("vikas", "my.pause", { from: day(2), to: day(5) });
  c("amit1", "my.paid", { amt: 700 });
  c("farha", "my.meal", { date: day(1), meal: "L", q: 2 });
  return book;
}
export const demoKitchen = (now) => kitchenView(demoBook(now), now);
