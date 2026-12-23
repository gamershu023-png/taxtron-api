import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { focusFor, problemsIn, timeline } from '../engine/brief.js';
import { soundtrack } from '../engine/sound.js';
import { captions, voiceProblems } from '../engine/voice.js';

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (name) => JSON.parse(readFileSync(join(HOME, 'briefs', name, 'brief.json'), 'utf8'));
const run = (...args) => new Promise((done) => execFile(process.execPath, [join(HOME, 'render.mjs'), ...args], (error, stdout, stderr) => done({ code: error?.code ?? 0, text: stdout + stderr })));
const small = () => ({ name: 'Acme', logo: 'logo.svg', theme: 'day', scenes: [{ type: 'title', dur: 2, text: 'Hello *there*' }, { type: 'end', dur: 2, note: 'What it does', button: 'Try it free' }] });

test('the three sample briefs have no mistakes and every file they name exists', () => {
  for (const name of ['gantt', 'guard', 'pdf']) assert.deepEqual(problemsIn(load(name), (path) => existsSync(join(HOME, 'briefs', name, path))), []);
});

test('mistakes in a brief are named in plain words', () => {
  const brief = small();
  brief.theme = 'neon';
  brief.scenes = [{ type: 'screen', dur: 3, text: 'one two three four five six seven eight nine ten eleven', size: [100, 100], shots: [{ at: 5, src: 'gone.png' }] }, { type: 'dance', dur: 2 }];
  const text = problemsIn(brief, (path) => path !== 'gone.png').join('\n');
  for (const part of ['theme "neon"', 'gone.png', 'too fast to read', 'after the scene is over', 'unknown type', 'last scene must be "end"']) assert.ok(text.includes(part), `${part} in:\n${text}`);
});

test('scenes follow each other without gaps', () => {
  const { scenes, total } = timeline(small());
  assert.deepEqual(scenes.map((scene) => scene.start), [0, 2]);
  assert.equal(total, 4);
});

test('a shape without its own focus uses the wide one', () => {
  assert.deepEqual(focusFor({ box: { wide: [1, 2, 3, 4] } }, 'tall'), [1, 2, 3, 4]);
  assert.deepEqual(focusFor({ box: [5, 6, 7, 8] }, 'square'), [5, 6, 7, 8]);
});

test('the soundtrack is as long as the video, repeatable, audible and never clipped', () => {
  for (const name of ['gantt', 'guard', 'pdf']) {
    const brief = load(name);
    const wav = soundtrack(brief);
    const samples = new Int16Array(wav.buffer.slice(wav.byteOffset + 44, wav.byteOffset + wav.length));
    assert.ok(Math.abs(samples.length / 2 / 48000 - timeline(brief).total) < 0.05);
    let peak = 0;
    for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
    assert.ok(peak > 8000 && peak < 32700, `${name} peaks at ${peak}`);
    // No second of silence before the closing fade.
    for (let from = 0; from + 96000 < samples.length - 96000; from += 96000) {
      let sum = 0;
      for (let i = from; i < from + 96000; i++) sum += samples[i] ** 2;
      assert.ok(Math.sqrt(sum / 96000) > 300, `${name} is silent at ${from / 96000} s`);
    }
    assert.ok(wav.equals(soundtrack(brief)));
  }
});

test('the voice is mixed in where it belongs and the music steps back under it', () => {
  const brief = load('gantt');
  const at = 10;
  const level = (wav, from, to) => { let sum = 0; for (let i = from * 48000; i < to * 48000; i++) sum += wav.readInt16LE(44 + i * 4) ** 2; return Math.sqrt(sum / ((to - from) * 48000)); };
  const line = (samples) => [{ at, samples, rate: 24000, seconds: 2 }];
  const music = soundtrack(brief);
  const quiet = soundtrack(brief, line(new Float32Array(48000)));
  const tone = soundtrack(brief, line(Float32Array.from({ length: 48000 }, (_, i) => 0.3 * Math.sin(i / 10))));
  assert.ok(level(quiet, 10, 12) < level(music, 10, 12) * 0.45);
  assert.ok(level(tone, 10, 12) > level(quiet, 10, 12) * 2);
  assert.equal(level(quiet, 5, 9), level(music, 5, 9));
});

test('a line that is too long for its scene is reported', () => {
  assert.deepEqual(voiceProblems([{ scene: 1, dur: 3, seconds: 2.5 }]), []);
  assert.match(voiceProblems([{ scene: 2, dur: 3, seconds: 3 }])[0], /scene 2: the voice needs 3.4 s but the scene lasts 3 s/);
});

test('captions follow the voice and drop the dots that only help it spell', () => {
  assert.equal(captions([{ at: 61.25, seconds: 2, text: 'Your A.P.I. changed.' }]), 'WEBVTT\n\n01:01.250 --> 01:03.250\nYour API changed.\n');
});

test('the layout check passes a good brief and stops one whose text cannot fit', { timeout: 120000 }, async () => {
  const folder = mkdtempSync(join(tmpdir(), 'launch-'));
  writeFileSync(join(folder, 'logo.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="#06f"/></svg>');
  const file = join(folder, 'brief.json');
  writeFileSync(file, JSON.stringify(small()));
  const good = await run(file, '--check', '--out', join(folder, 'out'));
  assert.equal(good.code, 0, good.text);
  const brief = small();
  brief.scenes[1].button = 'A button label that is far too long to fit across a square video';
  writeFileSync(file, JSON.stringify(brief));
  const bad = await run(file, '--check', '--formats', 'square', '--out', join(folder, 'out'));
  assert.equal(bad.code, 1);
  assert.match(bad.text, /outside the safe area, pill/);
});
