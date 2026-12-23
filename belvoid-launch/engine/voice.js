// Turns each scene's "say" line into speech. Lines are kept between runs, so changing one line only speaks that one again.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { timeline } from './brief.js';

/** Seconds of quiet before a line starts and after it ends, so the voice never runs over a cut. */
export const LEAD = 0.25;
const TAIL = 0.15;

/** Reads a mono 16-bit WAV written by voice.py. */
export function readWav(path) {
  const file = readFileSync(path);
  const samples = new Float32Array((file.length - 44) / 2);
  for (let i = 0; i < samples.length; i++) samples[i] = file.readInt16LE(44 + i * 2) / 32768;
  return { samples, rate: file.readUInt32LE(24) };
}

/** Lines that take longer to say than their scene lasts. */
export function voiceProblems(lines) {
  return lines.filter((line) => LEAD + line.seconds + TAIL > line.dur)
    .map((line) => `scene ${line.scene}: the voice needs ${(LEAD + line.seconds + TAIL).toFixed(1)} s but the scene lasts ${line.dur} s, use fewer words or a longer scene`);
}

export function speak(brief, folder) {
  const { scenes } = timeline(brief);
  const voice = brief.voice ?? 'af_heart';
  const speed = brief.voiceSpeed ?? 1;
  mkdirSync(folder, { recursive: true });
  const lines = scenes.map((scene, index) => ({ scene: index + 1, dur: scene.dur, at: scene.start + LEAD, text: scene.say })).filter((line) => line.text)
    .map((line) => ({ ...line, out: join(folder, `${createHash('sha256').update(JSON.stringify([voice, speed, line.text])).digest('hex').slice(0, 16)}.wav`) }));
  const missing = lines.filter((line) => !existsSync(line.out));
  if (missing.length) {
    if (!process.env.KOKORO_HOME) throw new Error('This brief has a voice-over. Set KOKORO_HOME to the folder with the voice model (see README).');
    const made = spawnSync(process.env.PYTHON ?? 'python3', [join(dirname(fileURLToPath(import.meta.url)), 'voice.py')], { input: JSON.stringify({ voice, speed, lines: missing }), encoding: 'utf8' });
    if (made.error || made.status) throw new Error(`The voice could not be made. ${made.error?.message ?? made.stderr.trim().split('\n').at(-1)}`);
  }
  return lines.map((line) => { const clip = readWav(line.out); return { ...line, ...clip, seconds: clip.samples.length / clip.rate }; });
}

/** Captions for the spoken lines, as a WebVTT file. */
export function captions(lines) {
  const clock = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(3).padStart(6, '0')}`;
  // Letters are spelled "A.I." for the voice only.
  return `WEBVTT\n\n${lines.map((line) => `${clock(line.at)} --> ${clock(line.at + line.seconds)}\n${line.text.replace(/\b(?:[A-Z]\.){2,}/g, (word) => word.replaceAll('.', ''))}\n`).join('\n')}`;
}
