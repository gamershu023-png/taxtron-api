// Draws any moment of a video. window.seek(t) must give the same picture every time it gets the same t.
import { THEMES, timeline, focusFor } from '/engine/brief.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const span = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const out = (x) => 1 - (1 - x) ** 4;
const inOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const pop = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;

const params = new URLSearchParams(location.search);
const format = params.get('format');
const { brief, frames } = await (await fetch('/brief.json')).json();
const [W, H] = { wide: [1920, 1080], square: [1080, 1080], tall: [1080, 1920] }[format];
const tall = format === 'tall';
const wide = format === 'wide';

const stage = document.getElementById('stage');
stage.style.width = `${W}px`;
stage.style.height = `${H}px`;
const theme = { ...THEMES[brief.theme], ...(brief.colors ?? {}) };
for (const [name, value] of Object.entries(theme)) stage.style.setProperty(`--${name}`, value);

function make(parent, className, style = {}, text) {
  const node = document.createElement('div');
  node.className = className;
  for (const [name, value] of Object.entries(style)) node.style[name] = typeof value === 'number' ? `${value}px` : value;
  if (text !== undefined) node.textContent = text;
  parent.append(node);
  return node;
}

/** "Plain *accent* text" with line breaks, one masked box a word. */
function words(node, text) {
  let accent = false;
  const boxes = [];
  text.split('\n').forEach((line, index) => {
    if (index) node.append(document.createElement('br'));
    for (const raw of line.split(' ')) {
      let word = raw;
      if (word.startsWith('*')) { accent = true; word = word.slice(1); }
      const closes = /\*[.,!?:]?$/.test(word);
      const box = document.createElement('span');
      box.className = 'w';
      const inner = document.createElement('span');
      inner.textContent = word.replace('*', '');
      if (accent) inner.className = 'hi';
      if (closes) accent = false;
      box.append(inner);
      node.append(box, ' ');
      boxes.push(inner);
    }
  });
  return boxes;
}
function riseWords(boxes, t, start, step = 0.055) {
  boxes.forEach((box, index) => {
    box.style.transform = `translateY(${(1 - out(span(t, start + index * step, start + index * step + 0.6))) * 118}%)`;
  });
}
/** Shrinks type until the block fits, so a long client sentence never runs off the picture. */
function fit(node, size, maxHeight, min = 26) {
  let now = size;
  node.style.fontSize = `${now}px`;
  while (now > min && (node.scrollHeight > maxHeight || node.scrollWidth > node.clientWidth + 1)) node.style.fontSize = `${(now -= 2)}px`;
}
const rise = (node, p, distance = 40) => {
  node.style.opacity = clamp(p * 1.6);
  node.style.transform = `translateY(${(1 - p) * distance}px)`;
};
// A proof carries a faint mark until the client has paid.
if (params.has('proof')) make(stage, 'proof', { fontSize: wide ? 34 : 30 }, 'Proof by Belvoid');
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="var(--onaccent)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.6 4.7L19 7.4"/></svg>';
const POINTER = '<svg viewBox="0 0 24 24"><path d="M3 2l5.6 18.4 3.5-7.2 7.4-3.1z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

const pad = wide ? 150 : 64;
const builders = {
  title(root, scene) {
    const box = make(root, 'col', { left: pad, right: pad, top: 0, bottom: 0, gap: tall ? 46 : 34 });
    const head = make(box, 'head', { width: '100%' });
    const boxes = words(head, scene.text);
    let note;
    if (scene.note) note = make(box, 'note', { width: '100%', fontSize: wide ? 42 : 44 }, scene.note);
    return {
      ready: () => fit(head, wide ? 136 : tall ? 128 : 108, H * 0.56),
      draw(t) {
        riseWords(boxes, t, 0.1, 0.07);
        if (note) rise(note, out(span(t, 0.75, 1.4)));
        box.style.transform = `scale(${lerp(1, 1.035, clamp(t / scene.dur))})`;
      },
    };
  },

  screen(root, scene) {
    const top = wide ? 62 : tall ? 290 : 62;
    const headRoom = wide ? 128 : tall ? 260 : 190;
    const head = make(root, 'head', { position: 'absolute', left: pad, right: pad, top, height: headRoom, display: 'grid', alignContent: 'center' });
    const line = make(head, '', {});
    const boxes = words(line, scene.text);
    const [sourceW, sourceH] = scene.size;
    const ratio = scene.ratio ?? sourceW / sourceH;
    const frameW = wide ? Math.min(1560, (H - top - headRoom - 24 - 62 - 44) * ratio) : W - 80;
    const viewH = wide ? frameW / ratio : tall ? Math.min(1000, (frameW / ratio) * 1.65) : 660;
    const win = make(root, 'window', { left: (W - frameW) / 2, top: top + headRoom + 24, width: frameW, height: viewH + 44 });
    const bar = make(win, 'bar');
    bar.innerHTML = '<i></i><i></i><i></i>';
    const title = document.createElement('b');
    title.textContent = scene.window ?? brief.name;
    bar.append(title);
    const view = make(win, 'view', { background: scene.dark ? '#161a1d' : '#fff' });
    const shots = scene.shots.map((shot) => {
      const sources = shot.frames ? frames[shot.frames].map((name) => `${shot.frames}/${name}`) : [shot.src];
      const images = sources.map((source) => {
        const image = document.createElement('img');
        image.src = `/asset/${source}`;
        image.style.width = `${sourceW}px`;
        image.style.visibility = 'hidden';
        view.append(image);
        return image;
      });
      return { ...shot, images };
    });
    const marks = (scene.marks ?? []).map((mark) => {
      const ring = make(view, 'ring');
      const tag = mark.label ? make(view, 'tag', { fontSize: wide ? 25 : 30, padding: wide ? '11px 15px' : '13px 18px' }, mark.label) : null;
      return { ...mark, ring, tag };
    });
    const ripples = (scene.cursor ?? []).filter((step) => step.click).map((step) => ({ step, node: make(view, 'ripple') }));
    let pointer;
    if (scene.cursor) { pointer = make(view, 'cursor'); pointer.innerHTML = POINTER; }

    const cover = Math.max(frameW / sourceW, viewH / sourceH);
    const cameras = (scene.focus ?? [{ at: 0, box: [0, 0, sourceW, sourceH] }]).map((step) => {
      const box = focusFor(step, format);
      const scale = Math.min(Math.max(cover, Math.min(frameW / box[2], viewH / box[3])), 3.2);
      return {
        at: step.at,
        scale,
        x: clamp(frameW / 2 - (box[0] + box[2] / 2) * scale, frameW - sourceW * scale, 0),
        y: clamp(viewH / 2 - (box[1] + box[3] / 2) * scale, viewH - sourceH * scale, 0),
      };
    });
    const camera = (t) => {
      let now = cameras[0];
      for (const next of cameras.slice(1)) {
        const p = inOut(span(t, next.at, next.at + 0.95));
        // Zoom and position move together, so the focus point travels in a straight line.
        now = { scale: lerp(now.scale, next.scale, p), x: lerp(now.x, next.x, p), y: lerp(now.y, next.y, p) };
      }
      return now;
    };
    const pointerAt = (t) => {
      const path = scene.cursor;
      let now = path[0];
      for (const next of path.slice(1)) {
        const p = inOut(span(t, next.at - (next.move ?? 0.7), next.at));
        now = { x: lerp(now.x, next.x, p), y: lerp(now.y, next.y, p) };
      }
      return now;
    };
    return {
      ready: () => fit(line, wide ? 76 : tall ? 82 : 66, headRoom),
      draw(t) {
        riseWords(boxes, t, 0.05);
        const enter = out(span(t, 0, 1));
        win.style.opacity = clamp(enter * 1.8);
        win.style.transform = `perspective(1900px) translateY(${(1 - enter) * 150}px) rotateX(${(1 - enter) * 16}deg) scale(${lerp(0.92, 1, enter)})`;
        const cam = camera(t);
        const place = (x, y) => [x * cam.scale + cam.x, y * cam.scale + cam.y];
        shots.forEach((shot, index) => {
          const next = shots[index + 1];
          const on = t >= shot.at || index === 0;
          const gone = next && t >= next.at + (next.frames ? 0 : 0.16);
          const active = Math.min(shot.images.length - 1, Math.max(0, Math.floor(span(t, shot.at, shot.at + (shot.dur ?? 1)) * shot.images.length)));
          shot.images.forEach((image, frame) => {
            const visible = on && !gone && frame === active;
            image.style.visibility = visible ? 'inherit' : 'hidden';
            if (!visible) return;
            image.style.opacity = index === 0 || shot.frames ? 1 : span(t, shot.at, shot.at + 0.16);
            image.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.scale})`;
          });
        });
        for (const mark of marks) {
          const [x, y] = place(mark.box[0], mark.box[1]);
          const w = mark.box[2] * cam.scale;
          const h = mark.box[3] * cam.scale;
          const p = pop(span(t, mark.at, mark.at + 0.4)) * (t >= mark.at ? 1 : 0);
          const fade = 1 - span(t, (mark.until ?? 99) - 0.2, mark.until ?? 99);
          mark.ring.style.opacity = clamp(p) * fade;
          Object.assign(mark.ring.style, { left: `${x - 6}px`, top: `${y - 6}px`, width: `${w + 12}px`, height: `${h + 12}px`, transform: `scale(${lerp(1.08, 1, p)})` });
          if (!mark.tag) continue;
          mark.tag.style.opacity = clamp(p) * fade;
          const left = mark.side === 'right' ? x + w + 20 : mark.side === 'corner' ? Math.min(x + w, frameW - 12) - mark.tag.offsetWidth - 14 : clamp(x - 6, 12, frameW - mark.tag.offsetWidth - 12);
          const tagTop = mark.side === 'right' ? y + h / 2 - mark.tag.offsetHeight / 2 : mark.side === 'corner' ? y - mark.tag.offsetHeight / 2 - 4 : mark.side === 'below' ? y + h + 18 : y - mark.tag.offsetHeight - 18;
          Object.assign(mark.tag.style, { left: `${left}px`, top: `${tagTop}px`, transform: `scale(${lerp(0.7, 1, p)})`, transformOrigin: 'left center' });
        }
        if (pointer) {
          const now = pointerAt(t);
          const [x, y] = place(now.x, now.y);
          const press = scene.cursor.some((step) => step.click && t > step.at - 0.02 && t < step.at + (step.hold ?? 0.14));
          Object.assign(pointer.style, { left: `${x - 5}px`, top: `${y - 3}px`, opacity: span(t, 0.5, 0.8), transform: `scale(${(wide ? 1 : 1.25) * (press ? 0.86 : 1)})` });
          for (const { step, node } of ripples) {
            const p = span(t, step.at, step.at + 0.5);
            const [rx, ry] = place(step.x, step.y);
            Object.assign(node.style, { left: `${rx}px`, top: `${ry}px`, opacity: p > 0 && p < 1 ? (1 - p) * 0.9 : 0, transform: `scale(${lerp(0.2, 1.1, out(p))})` });
          }
        }
      },
    };
  },

  typed(root, scene) {
    const box = make(root, 'abs', { left: wide ? 330 : 56, right: wide ? 330 : 56, top: 0, bottom: 0 });
    const head = make(box, 'head', { position: 'absolute', left: 0, right: 0, top: wide ? 110 : tall ? 330 : 80, height: wide ? 190 : 260, display: 'grid', alignContent: 'center' });
    const line = make(head, '');
    const boxes = words(line, scene.text);
    const card = make(box, 'ticket', { left: 0, right: 0, top: wide ? 350 : tall ? 700 : 390, padding: wide ? '48px 56px 54px' : '46px 46px 52px' });
    make(card, 'crumb', { fontSize: wide ? 27 : 28 }, scene.crumb);
    const title = document.createElement('h3');
    title.textContent = scene.title;
    title.style.cssText = `font-size:${wide ? 50 : 50}px;margin:12px 0 24px`;
    card.append(title);
    const body = make(card, 'typed', { fontSize: wide ? 40 : 42, minHeight: wide ? 200 : tall ? 330 : 270 });
    // {{what was typed|what replaces it}}
    const parts = scene.body.split(/(\{\{.*?\}\})/).filter(Boolean).map((part) => {
      const swap = /^\{\{(.*)\|(.*)\}\}$/.exec(part);
      return swap ? { from: swap[1], to: swap[2] } : { from: part };
    });
    const total = parts.reduce((sum, part) => sum + part.from.length, 0);
    const spans = parts.map((part) => {
      const node = document.createElement('span');
      if (part.to) node.className = 'sens';
      body.append(node);
      return node;
    });
    const caret = document.createElement('span');
    caret.className = 'caret';
    body.append(caret);
    return {
      ready: () => fit(line, wide ? 92 : 88, wide ? 190 : 260),
      draw(t) {
        riseWords(boxes, t, 0.05);
        const enter = out(span(t, 0.05, 0.9));
        card.style.opacity = clamp(enter * 1.6);
        card.style.transform = `translateY(${(1 - enter) * 110}px)`;
        let left = Math.floor(total * span(t, scene.typeAt[0], scene.typeAt[1]));
        let order = 0;
        parts.forEach((part, index) => {
          const node = spans[index];
          const typed = part.from.slice(0, left);
          const whole = left >= part.from.length;
          left = Math.max(0, left - part.from.length);
          if (!part.to) { node.textContent = typed; return; }
          const swapAt = scene.swapAt + order++ * 0.3;
          node.textContent = t >= swapAt ? part.to : typed;
          node.className = t >= swapAt ? 'sens tok' : whole ? 'sens hot' : typed ? 'sens' : '';
        });
        caret.style.opacity = t < scene.swapAt && Math.floor(t * 2.4) % 2 === 0 ? 1 : 0;
      },
    };
  },

  points(root, scene) {
    const box = make(root, 'col', { left: wide ? 170 : 64, right: wide ? 170 : 64, top: 0, bottom: 0, gap: wide ? 64 : 54 });
    const head = make(box, 'head', { width: '100%' });
    const boxes = words(head, scene.text);
    const grid = make(box, '', { display: 'grid', width: '100%', gap: wide ? 30 : 24, gridTemplateColumns: wide ? `repeat(${scene.items.length},1fr)` : '1fr' });
    const cards = scene.items.map((item) => {
      const card = make(grid, 'cardp', { flexDirection: wide ? 'column' : 'row', gap: wide ? 24 : 28, padding: wide ? 38 : tall ? '34px 36px' : '24px 30px', alignItems: wide ? 'flex-start' : 'center' });
      const tick = make(card, 'tick', { width: wide ? 54 : 58, height: wide ? 54 : 58 });
      tick.innerHTML = TICK;
      const copy = make(card, '');
      const title = document.createElement('h3');
      title.textContent = item.title;
      title.style.fontSize = `${wide ? 38 : 42}px`;
      copy.append(title);
      if (item.note) {
        const note = document.createElement('p');
        note.textContent = item.note;
        note.style.cssText = `font-size:${wide ? 28 : 31}px;margin-top:10px`;
        copy.append(note);
      }
      return { card, tick };
    });
    return {
      ready: () => fit(head, wide ? 92 : tall ? 92 : 74, wide ? 220 : 250),
      draw(t) {
        riseWords(boxes, t, 0.05);
        cards.forEach(({ card, tick }, index) => {
          const at = 0.5 + index * 0.35;
          rise(card, out(span(t, at, at + 0.6)), 70);
          tick.style.transform = `scale(${t >= at + 0.2 ? pop(span(t, at + 0.2, at + 0.6)) : 0})`;
        });
      },
    };
  },

  stat(root, scene) {
    const box = make(root, 'col', { left: pad, right: pad, top: 0, bottom: 0, gap: tall ? 44 : 26 });
    const head = make(box, 'head', { width: '100%' });
    const boxes = words(head, scene.text);
    const number = make(box, 'big hi', { fontSize: wide ? 380 : 420 });
    const note = make(box, 'note', { width: '100%', fontSize: wide ? 40 : 42 }, scene.note);
    return {
      ready: () => fit(head, wide ? 88 : 88, 250),
      draw(t) {
        riseWords(boxes, t, 0.05);
        const p = inOut(span(t, 0.9, 2.1));
        number.textContent = String(Math.round(lerp(scene.from, scene.to, p)));
        const land = span(t, 2.05, 2.45);
        number.style.opacity = span(t, 0.3, 0.6);
        number.style.transform = `scale(${1 + Math.sin(land * Math.PI) * 0.07})`;
        rise(note, out(span(t, 2.1, 2.7)));
      },
    };
  },

  end(root, scene) {
    const box = make(root, 'col', { left: pad, right: pad, top: 0, bottom: 0, gap: 0 });
    const logo = document.createElement('img');
    logo.src = `/asset/${brief.logo}`;
    logo.className = 'logo';
    logo.style.height = `${wide ? 170 : 220}px`;
    box.append(logo);
    const name = make(box, 'head', { width: '100%', marginTop: 34, fontSize: wide ? 128 : 116 });
    const boxes = words(name, scene.text ?? brief.name);
    const note = make(box, 'note', { width: '100%', marginTop: 22, fontSize: wide ? 44 : 48 }, scene.note);
    const pill = make(box, 'pill', { marginTop: 52, fontSize: wide ? 40 : 46, padding: '24px 46px' }, scene.button);
    const small = scene.small ? make(box, 'note', { marginTop: 30, fontSize: wide ? 28 : 32 }, scene.small) : null;
    return {
      ready: () => fit(name, wide ? 128 : 116, 270),
      draw(t) {
        logo.style.transform = `scale(${t > 0.05 ? pop(span(t, 0.05, 0.7)) : 0})`;
        riseWords(boxes, t, 0.3);
        rise(note, out(span(t, 0.65, 1.25)));
        const p = span(t, 1, 1.5);
        pill.style.opacity = clamp(p * 2);
        pill.style.transform = `scale(${lerp(0.8, 1, pop(p))})`;
        if (small) rise(small, out(span(t, 1.3, 1.9)));
      },
    };
  },
};

const { scenes, total } = timeline(brief);
const holder = document.getElementById('scenes');
const built = scenes.map((scene) => {
  const root = make(holder, 'scene');
  return { scene, root, ...builders[scene.type](root, scene) };
});

const blobs = [
  [theme.glow1, 0.15, 0.1, 1.05], [theme.glow2, 0.9, 0.85, 1.15],
].map(([color, x, y, size]) => {
  const side = Math.max(W, H) * size;
  return { x, y, side, node: make(document.getElementById('bg'), 'blob', { width: side, height: side, background: `radial-gradient(circle,${color} 0%,transparent 66%)` }) };
});
const mark = document.getElementById('mark');
Object.assign(mark.style, wide
  ? { left: '56px', bottom: '40px', fontSize: '26px', gap: '12px', display: 'none' }
  : { left: '0', right: '0', top: tall ? '150px' : '-100px', justifyContent: 'center', fontSize: '36px', gap: '14px' });
const markLogo = document.createElement('img');
markLogo.src = `/asset/${brief.logo}`;
markLogo.style.height = wide ? '34px' : '48px';
mark.append(markLogo, brief.name);

await document.fonts.load('700 40px Geist');
await document.fonts.load('600 40px GeistMono');
await Promise.all([...document.images].map((image) => image.decode()));
built.forEach((item) => item.ready());

window.seek = (time) => {
  const t = clamp(time, 0, total - 1e-4);
  blobs.forEach((blob, index) => {
    const drift = t * 0.35 + index * 2;
    blob.node.style.transform = `translate(${blob.x * W - blob.side / 2 + Math.sin(drift) * 90}px,${blob.y * H - blob.side / 2 + Math.cos(drift * 0.8) * 70}px)`;
  });
  built.forEach(({ scene, root, draw }, index) => {
    const last = index === built.length - 1;
    const local = t - scene.start;
    const leaving = last ? 0 : span(local, scene.dur - 0.3, scene.dur);
    const on = local >= 0 && local < scene.dur;
    root.style.visibility = on ? 'visible' : 'hidden';
    if (!on) return;
    root.style.opacity = 1 - leaving;
    root.style.transform = `translateY(${-(leaving ** 2) * 60}px) scale(${1 - (leaving ** 2) * 0.03})`;
    draw(local);
  });
  const end = scenes.at(-1);
  mark.style.opacity = tall ? span(t, 0.3, 0.8) * (1 - span(t, end.start - 0.3, end.start)) : 0;
};

/** What a viewer could not read: text cut off, or outside the safe area. */
window.inspect = () => {
  const problems = [];
  const safeX = wide ? 60 : 36;
  const safeY = tall ? 120 : 30;
  const current = built.find(({ root }) => root.style.visibility === 'visible');
  for (const node of current.root.querySelectorAll('.w,.note,.pill,.tag,.cardp,.ticket,.big,.window')) {
    if (getComputedStyle(node).opacity < 0.5) continue;
    const box = node.getBoundingClientRect();
    if (!box.width) continue;
    const name = `${node.className}: "${node.textContent.trim().slice(0, 40)}"`;
    if (box.left < safeX - 1 || box.right > W - safeX + 1 || box.top < safeY - 1 || box.bottom > H - safeY + 1) problems.push(`outside the safe area, ${name}`);
    if (node.matches('.tag')) {
      const view = node.parentElement.getBoundingClientRect();
      if (box.left < view.left || box.right > view.right || box.top < view.top || box.bottom > view.bottom) problems.push(`label cut off by the window, ${name}`);
    }
  }
  const lowest = Math.max(0, ...[...current.root.querySelectorAll('.head .w')].map((node) => node.getBoundingClientRect().bottom - 8));
  const window_ = current.root.querySelector('.window,.ticket');
  if (window_ && lowest > window_.getBoundingClientRect().top) problems.push('headline runs into the screenshot');
  return problems;
};
window.seek(0);
window.ready = true;
