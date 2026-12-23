#!/usr/bin/env node
// node render.mjs briefs/gantt/brief.json [--formats wide,square,tall] [--out out] [--check] [--stills] [--proof]
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { cpus } from 'node:os';
import { basename, dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FORMATS, problemsIn, timeline } from './engine/brief.js';
import { soundtrack } from './engine/sound.js';
import { captions, speak, voiceProblems } from './engine/voice.js';

const HOME = dirname(fileURLToPath(import.meta.url));
const FPS = 30;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };

const args = process.argv.slice(2);
const option = (name, fallback) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback);
const file = args.find((arg) => arg.endsWith('.json'));
if (!file) {
  console.error('Usage: node render.mjs <brief.json> [--formats wide,square,tall] [--out folder] [--check] [--stills] [--proof]');
  process.exit(2);
}
const folder = dirname(resolve(file));
const brief = JSON.parse(readFileSync(file, 'utf8'));
const formats = option('formats', 'wide,square,tall').split(',');
const unknown = formats.filter((format) => !FORMATS[format]);
const mistakes = [...unknown.map((format) => `unknown format "${format}"`), ...problemsIn(brief, (path) => existsSync(join(folder, path)))];
if (mistakes.length) {
  console.error(`This brief can't be drawn yet:\n${mistakes.map((line) => `  - ${line}`).join('\n')}`);
  process.exit(1);
}
const { scenes, total } = timeline(brief);
const slug = option('name', basename(folder) + (args.includes('--proof') ? '-proof' : ''));
const out = resolve(option('out', join(HOME, 'out', slug)));
mkdirSync(out, { recursive: true });

const frames = {};
for (const shot of brief.scenes.flatMap((scene) => scene.shots ?? [])) {
  if (shot.frames) frames[shot.frames] = readdirSync(join(folder, shot.frames)).filter((name) => /\.(jpe?g|png)$/.test(name)).sort();
}
const inside = (root, path) => { const full = resolve(root, `.${sep}${path}`); return full.startsWith(root + sep) && existsSync(full) ? full : null; };
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  if (path === '/brief.json') return response.writeHead(200, { 'content-type': TYPES['.json'] }).end(JSON.stringify({ brief, frames }));
  const found = path.startsWith('/asset/') ? inside(folder, path.slice(7)) : inside(HOME, path.slice(1));
  if (!found) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': TYPES[extname(found).toLowerCase()] ?? 'application/octet-stream' }).end(readFileSync(found));
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();

async function open(format) {
  const [width, height] = FORMATS[format];
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`${origin}/engine/stage.html?format=${format}${args.includes('--proof') ? '&proof' : ''}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 60000 }).catch(() => { throw new Error(`The page did not load. ${errors.join(' ')}`); });
  return page;
}
const draw = async (page, time, path, quality) => {
  await page.evaluate((t) => window.seek(t), time);
  return page.screenshot({ path, type: 'jpeg', quality });
};
function ffmpeg(list, input) {
  return new Promise((done, fail) => {
    const child = spawn(process.env.FFMPEG ?? 'ffmpeg', ['-v', 'error', '-y', ...list], { stdio: ['pipe', 'inherit', 'inherit'] });
    child.on('error', () => fail(new Error('ffmpeg was not found. Install it, or set FFMPEG to its path.')));
    child.on('close', (code) => (code ? fail(new Error(`ffmpeg stopped with code ${code}`)) : done()));
    child.stdin.end(input);
  });
}

let bad = 0;
try {
  const voice = speak(brief, join(HOME, 'out', '.voice'));
  for (const problem of voiceProblems(voice)) { console.log(`! ${problem}`); bad++; }
  // Look at every scene three times in every format before spending time on a full render.
  for (const format of formats) {
    const page = await open(format);
    const seen = new Set();
    for (const [index, scene] of scenes.entries()) {
      for (const share of [0.45, 0.7, 0.88]) {
        await page.evaluate((t) => window.seek(t), scene.start + scene.dur * share);
        for (const problem of await page.evaluate(() => window.inspect())) seen.add(`${format}, scene ${index + 1} (${scene.type}): ${problem}`);
        if (args.includes('--stills')) await page.screenshot({ path: join(out, `still-${format}-${String(index + 1).padStart(2, '0')}-${share * 100}.jpg`), type: 'jpeg', quality: 80 });
      }
    }
    seen.forEach((problem) => console.log(`! ${problem}`));
    bad += seen.size;
    await page.close();
  }
  console.log(bad ? `${bad} problem(s) found.` : `Layout is clean in ${formats.join(', ')}. ${total} s.`);
  if (!args.includes('--check')) {
    if (bad) throw new Error('Fix the problems first, then render.');
    const sound = join(out, 'soundtrack.wav');
    writeFileSync(sound, soundtrack(brief, voice));
    if (voice.length) writeFileSync(join(out, `${slug}.vtt`), captions(voice));
    const count = Math.round(total * FPS);
    for (const format of formats) {
      const began = Date.now();
      const temp = join(out, `.frames-${format}`);
      rmSync(temp, { recursive: true, force: true });
      mkdirSync(temp);
      const workers = Math.min(4, cpus().length);
      let next = 0;
      await Promise.all(Array.from({ length: workers }, async () => {
        const page = await open(format);
        while (next < count) {
          const from = next;
          next += 15;
          for (let i = from; i < Math.min(count, from + 15); i++) await draw(page, i / FPS, join(temp, `${String(i).padStart(5, '0')}.jpg`), 94);
        }
        await page.close();
      }));
      const video = join(out, `${slug}-${format}.mp4`);
      await ffmpeg(['-framerate', String(FPS), '-i', join(temp, '%05d.jpg'), '-i', sound, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '48000',
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', video]);
      const page = await open(format);
      await draw(page, scenes[brief.cover?.scene ?? 0].start + (brief.cover?.at ?? 1.5), join(out, `${slug}-${format}-cover.jpg`), 95);
      await page.close();
      rmSync(temp, { recursive: true, force: true });
      console.log(`${video} (${Math.round((Date.now() - began) / 1000)} s to make)`);
    }
    rmSync(sound);
  }
} catch (error) {
  console.error(error.message);
  bad ||= 1;
} finally {
  await browser.close();
  server.close();
}
process.exit(bad ? 1 : 0);
