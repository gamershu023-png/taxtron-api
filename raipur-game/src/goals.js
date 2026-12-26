// Three small goals a day, the same for everybody, and how many days in a row they were done. Kept on the device only.
import { rng } from './geo.js';
/** [key, how many, Chhattisgarhi, English]. main.js calls did(key) when something happens. */
const POOL = [
  ['coin', 15, '15 सिक्का बटोरव', 'Collect 15 coins'], ['km', 5, '5 km गाड़ी चलावव', 'Drive 5 km'], ['new', 2, '2 नवा जगा खोजव', 'Find 2 new places'], ['play', 2, 'जगा के 2 खेल खेलव', 'Play 2 games at places'],
  ['stop', 3, 'मेट्रो म 3 टेसन घूमव', 'Ride the metro for 3 stations'], ['fare', 3, '3 सवारी ला पहुँचावव', 'Drop 3 auto passengers'], ['poha', 4, '4 घर फरा पहुँचावव', 'Deliver to 4 homes'],
  ['paper', 8, '8 घर अखबार फेंकव', 'Throw 8 newspapers'], ['drift', 200, 'ड्रिफ्ट म 200 नंबर लावव', 'Score 200 in the drift job'], ['mrace', 1, 'मेट्रो ला हरावव', 'Beat the metro once'], ['race', 1, 'एक दउड़ पूरा करव', 'Finish a race'],
  ['save', 1, 'एक मरीज ला अस्पताल पहुँचावव', 'Bring a patient to hospital'], ['bus', 3, 'बस म 3 स्टॉप करव', 'Make 3 bus stops'], ['free', 1, 'पुलिस ले बाँचव', 'Get away from the police once'],
  ['home', 1, 'अपन घर भीतरी जावव', 'Go inside your house'], ['photo', 1, 'एक फोटो लेवव', 'Take a photo'], ['city', 1, 'दूसर सहर जावव', 'Travel to the other city'], ['six', 3, 'किरकेट म 3 छक्का मारव', 'Hit 3 sixes in cricket', 20813],
  ['boat', 10, '10 कमल टोरव', 'Pick 10 lotus flowers by boat', 20813], ['plough', 100, 'एक खेत जोतव', 'Plough a whole field', 20813], ['pop', 20, 'मेला म 20 फुग्गा फोड़व', 'Pop 20 balloons at the fair', 20813], ['nacha', 40, 'मेला म 40 ताल नाचव', 'Dance 40 beats at the fair', 20814], ['wheel', 1, 'मेला म झूला झूलव', 'Ride the giant wheel at the fair', 20813],
  ['dhan', 30, '30 बोरा धान बेचव', 'Sell 30 sacks of paddy', 20814], ['knock', 15, '15 ठन जिनिस गिरावव', 'Knock over 15 cones, crates or drums', 20814],
]; // a fifth value is the first day (days since 1970) for a new goal, so that today's three never change half way
export const EACH = 150, ALL = 500;
export class Goals {
  constructor(store, day, onDone) {
    Object.assign(this, { store, day, onDone }); const r = rng(day().n * 104729 + 11), o = POOL.filter((g) => !(g[4] > day().n)), pick = []; for (let i = 0; i < 6; i++) r(); while (pick.length < 3) pick.push(o.splice(r() * o.length | 0, 1)[0]);
    this.d = store.get('goals', {}); this.k = day().k; if (this.d.k !== this.k || !Array.isArray(this.d.n)) this.d = { k: this.k, n: [0, 0, 0], run: this.d.last === day().n - 1 ? this.d.run || 0 : 0, last: this.d.last }; this.list = pick;
  }
  get done() { return this.list.filter((g, i) => this.d.n[i] >= g[1]).length; }
  /** Something happened. Says so through onDone when a goal, or the last of the three, is reached. */
  did(key, n = 1) {
    const i = this.list.findIndex((g) => g[0] === key); if (i < 0) return; const g = this.list[i], a = this.d.n[i]; if (a >= g[1]) return; const b = this.d.n[i] = Math.min(g[1], a + n);
    if (b >= g[1]) { const all = this.done === 3; if (all) { this.d.last = this.day().n; this.d.run = (this.d.run || 0) + 1; } this.store.set('goals', this.d); this.onDone(g, all, this.d.run); } else if (key !== 'km' || (b * 10 | 0) !== (a * 10 | 0)) this.store.set('goals', this.d);
  }
  html() {
    const run = this.d.run || 0; return `<p><b>आज के 3 काम</b><small>${this.done === 3 ? 'All done. New goals tomorrow' : `Today's goals: ₹${EACH} each, ₹${ALL} more for all three`}${run > 1 ? `. ${run} days in a row` : ''}</small></p>` + this.list.map((g, i) => { const n = this.d.n[i], ok = n >= g[1]; return `<div class="${ok ? 'ok' : ''}"><span><b>${g[2]}</b><small>${g[3]}</small></span><i>${ok ? '✓' : `${Math.floor(n)}/${g[1]}`}</i></div>`; }).join('');
  }
}
