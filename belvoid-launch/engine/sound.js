// Writes an original soundtrack for a brief: music at 120 beats a minute, plus clicks, taps and whooshes that match the picture.
// Nothing is sampled or licensed, so clients can use it anywhere. Scene lengths in steps of 0.5 s land cuts on the beat.
import { timeline } from './brief.js';

const RATE = 48000;
const BEAT = 0.5;
const note = (midi) => 440 * 2 ** ((midi - 69) / 12);
const CHORDS = {
  bright: [[50, 57, 62, 66, 69], [47, 54, 62, 66, 71], [43, 55, 59, 62, 69], [45, 57, 61, 64, 69]],
  deep: [[45, 52, 60, 64, 67], [41, 53, 57, 60, 64], [48, 55, 60, 64, 67], [43, 55, 59, 62, 69]],
  warm: [[48, 55, 60, 64, 71], [45, 52, 60, 64, 67], [41, 53, 57, 64, 69], [43, 55, 60, 62, 67]],
};

/** `voice` is the list from speak(): the music steps back while someone talks. */
export function soundtrack(brief, voice = []) {
  const { scenes, total } = timeline(brief);
  const length = Math.ceil((total + 0.02) * RATE);
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  let seed = 7;
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
  /** Adds one sound: shape(seconds since start) gives the sample. */
  const add = (at, seconds, gain, pan, shape) => {
    const from = Math.max(0, Math.round(at * RATE));
    const to = Math.min(length, from + Math.round(seconds * RATE));
    const l = gain * Math.cos(((pan + 1) * Math.PI) / 4);
    const r = gain * Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = from; i < to; i++) {
      const value = shape((i - from) / RATE);
      left[i] += value * l;
      right[i] += value * r;
    }
  };
  const TAU = Math.PI * 2;
  const pluck = (at, midi, gain, pan) => {
    const f = note(midi);
    add(at, 0.9, gain, pan, (t) => (Math.sin(TAU * f * t + 1.6 * Math.exp(-t * 14) * Math.sin(TAU * f * 2 * t)) * Math.exp(-t * 6.5)) * Math.min(1, t * 400));
  };

  const chords = CHORDS[brief.music ?? 'bright'];
  const drumsFrom = scenes[1]?.start ?? 0;
  const drumsTo = scenes.at(-1).start;
  const bar = BEAT * 4;
  for (let at = 0, index = 0; at < total; at += bar, index++) {
    const chord = chords[index % chords.length];
    for (const midi of chord.slice(1)) {
      for (const [detune, pan] of [[-0.06, -0.7], [0.06, 0.7]]) {
        const f = note(midi + detune);
        add(at, bar + 0.7, 0.03, pan, (t) => {
          const envelope = Math.min(1, t / 0.35) * Math.min(1, Math.max(0, (bar + 0.7 - t) / 0.7));
          let value = 0;
          for (let k = 1; k <= 5; k++) value += Math.sin(TAU * f * k * t + k) / k ** 1.8;
          return value * envelope;
        });
      }
    }
    const steps = [1, 3, 2, 4, 3, 2, 4, 1];
    for (let step = 0; step < 16; step++) {
      const when = at + (step * BEAT) / 4;
      if (when > drumsTo + 0.1 || (when < drumsFrom && step % 2)) continue;
      const midi = chord[steps[step % 8]] + 12;
      const gain = step % 4 === 0 ? 0.085 : 0.05;
      pluck(when, midi, gain, step % 2 ? 0.45 : -0.45);
      pluck(when + BEAT * 0.75, midi, gain * 0.3, step % 2 ? -0.7 : 0.7);
    }
    for (let beat = 0; beat < 4; beat++) {
      const when = at + beat * BEAT;
      if (when < drumsFrom - 0.01 || when >= drumsTo - 0.01) continue;
      let phase = 0;
      add(when, 0.32, 0.42, 0, (t) => { phase += (TAU * (46 + 95 * Math.exp(-t * 34))) / RATE; return Math.sin(phase) * Math.exp(-t * 11); });
      const root = note(chord[0] - 12);
      for (const off of [0.5, 0.75]) add(when + BEAT * off, 0.2, 0.17, 0, (t) => (Math.sin(TAU * root * t) + 0.35 * Math.sin(TAU * root * 2 * t)) * Math.exp(-t * 9) * Math.min(1, t * 200));
      let last = 0;
      add(when + BEAT / 2, 0.06, 0.06, 0.25, (t) => { const n = noise(); const high = n - last; last = n; return high * Math.exp(-t * 70); });
      if (beat % 2) { let low = 0; add(when, 0.16, 0.13, 0, (t) => { low += 0.35 * (noise() - low); return low * Math.exp(-t * 26); }); }
    }
  }
  // The final chord rings out under the end card.
  chords[0].forEach((midi, index) => pluck(drumsTo + index * 0.04, midi + 12, 0.13, (index - 2) / 3));
  add(drumsTo, 1.6, 0.4, 0, (t) => Math.sin(TAU * 41 * t) * Math.exp(-t * 3));

  const whoosh = (at) => {
    let low = 0;
    add(at - 0.35, 0.7, 0.2, 0, (t) => { const shape = Math.sin((Math.PI * t) / 0.7) ** 2; low += (0.03 + 0.25 * shape) * (noise() - low); return low * shape; });
  };
  const click = (at) => { add(at, 0.03, 0.35, 0, (t) => noise() * Math.exp(-t * 320)); add(at, 0.07, 0.2, 0, (t) => Math.sin(TAU * 1500 * t) * Math.exp(-t * 90)); };
  const ping = (at, midi = 86) => add(at, 0.5, 0.1, 0.15, (t) => Math.sin(TAU * note(midi) * t) * Math.exp(-t * 11) * Math.min(1, t * 500));
  for (const scene of scenes) {
    if (scene.start > 0) whoosh(scene.start);
    for (const step of scene.cursor ?? []) if (step.click) click(scene.start + step.at);
    (scene.marks ?? []).forEach((mark, index) => ping(scene.start + mark.at, 81 + [0, 5, 9, 12][index % 4]));
    if (scene.type === 'points') scene.items.forEach((_, index) => ping(scene.start + 0.7 + index * 0.35, 81 + index * 4));
    if (scene.type === 'stat') { for (let i = 0; i < 14; i++) add(scene.start + 0.95 + i * 0.08, 0.03, 0.07, 0, (t) => Math.sin(TAU * 2100 * t) * Math.exp(-t * 160)); ping(scene.start + 2.1, 90); }
    if (scene.type === 'typed') {
      const [from, to] = scene.typeAt;
      for (let at = from; at < to; at += 0.075) add(scene.start + at, 0.025, 0.09 + 0.03 * noise(), 0.1 * noise(), (t) => noise() * Math.exp(-t * 260));
      (scene.body.match(/\{\{/g) ?? []).forEach((_, index) => ping(scene.start + scene.swapAt + index * 0.3, 84 + index * 5));
    }
  }

  // Music at a third while a line is spoken, easing in and out over a quarter of a second.
  const spoken = new Float32Array(length);
  const duck = new Float32Array(length).fill(1);
  const EASE = 0.25;
  for (const { at, samples, rate, seconds } of voice) {
    for (let i = Math.max(0, Math.round((at - EASE) * RATE)); i < Math.min(length, (at + seconds + EASE) * RATE); i++) {
      const t = i / RATE;
      const near = Math.min(1, (t - at + EASE) / EASE, (at + seconds + EASE - t) / EASE);
      duck[i] = Math.min(duck[i], 1 - 0.68 * Math.max(0, near));
      const position = (t - at) * rate;
      const index = Math.floor(position);
      if (index >= 0 && index < samples.length - 1) spoken[i] += samples[index] + (samples[index + 1] - samples[index]) * (position - index);
    }
  }

  // Gentle limit, short fade out, 16-bit WAV.
  const wav = Buffer.alloc(44 + length * 4);
  wav.write('RIFF', 0); wav.writeUInt32LE(36 + length * 4, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22); wav.writeUInt32LE(RATE, 24);
  wav.writeUInt32LE(RATE * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(length * 4, 40);
  for (let i = 0; i < length; i++) {
    const fade = Math.min(1, (length - i) / (RATE * 0.9));
    wav.writeInt16LE(Math.round(Math.tanh(left[i] * 1.2 * duck[i] + spoken[i] * 1.5) * fade * 32000), 44 + i * 4);
    wav.writeInt16LE(Math.round(Math.tanh(right[i] * 1.2 * duck[i] + spoken[i] * 1.5) * fade * 32000), 46 + i * 4);
  }
  return wav;
}
