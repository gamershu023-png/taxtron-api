// The brief is the only thing that changes from one client to the next. Shared by the page, the renderer and the sound.
export const FORMATS = { wide: [1920, 1080], square: [1080, 1080], tall: [1080, 1920] };

const light = { dot: '#d3d8e0', chrome: '#f3f5f8', chromeink: '#5b6575', card: '#ffffff', paper: '#ffffff', paperink: '#17233a', onaccent: '#ffffff' };
export const THEMES = {
  day: { ...light, bg: '#f4f7fc', ink: '#0d1b33', muted: '#51607a', accent: '#1558d6', line: 'rgba(20,60,130,.07)', edge: 'rgba(16,40,90,.13)', shadow: 'rgba(16,44,102,.42)', halo: 'rgba(21,88,214,.2)', glow1: 'rgba(120,170,255,.42)', glow2: 'rgba(160,225,215,.42)' },
  night: { ...light, bg: '#0a0719', ink: '#f7f5ff', muted: '#b9b1d8', accent: '#a88bff', onaccent: '#140a33', line: 'rgba(180,160,255,.07)', edge: 'rgba(200,185,255,.18)', shadow: 'rgba(0,0,0,.85)', halo: 'rgba(168,139,255,.28)', glow1: 'rgba(98,52,230,.5)', glow2: 'rgba(190,60,170,.32)', card: '#17112f' },
  paper: { ...light, bg: '#f6f3ea', ink: '#1d2b26', muted: '#5c6a63', accent: '#0d6b4f', line: 'rgba(40,70,50,.07)', edge: 'rgba(40,60,45,.15)', shadow: 'rgba(50,60,40,.4)', halo: 'rgba(13,107,79,.18)', glow1: 'rgba(255,214,140,.5)', glow2: 'rgba(150,215,185,.45)' },
};

export const focusFor = (step, format) => (Array.isArray(step.box) ? step.box : step.box[format] ?? step.box.wide);

export function timeline(brief) {
  let start = 0;
  const scenes = brief.scenes.map((scene) => {
    const placed = { ...scene, start };
    start += scene.dur;
    return placed;
  });
  return { scenes, total: start };
}

const NEEDS = {
  title: ['text'], screen: ['text', 'size', 'shots'], typed: ['text', 'crumb', 'title', 'body', 'typeAt', 'swapAt'],
  points: ['text', 'items'], stat: ['text', 'from', 'to', 'note'], end: ['note', 'button'],
};

/** Every mistake in a brief, in words. An empty list means it can be drawn. */
export function problemsIn(brief, exists = () => true) {
  const problems = [];
  for (const key of ['name', 'logo', 'theme', 'scenes']) if (!brief[key]) problems.push(`"${key}" is missing`);
  if (brief.theme && !THEMES[brief.theme]) problems.push(`theme "${brief.theme}" does not exist, use ${Object.keys(THEMES).join(', ')}`);
  if (brief.logo && !exists(brief.logo)) problems.push(`logo file not found: ${brief.logo}`);
  (brief.scenes ?? []).forEach((scene, index) => {
    const where = `scene ${index + 1} (${scene.type})`;
    if (!NEEDS[scene.type]) return problems.push(`${where}: unknown type, use ${Object.keys(NEEDS).join(', ')}`);
    if (!(scene.dur >= 1.5)) problems.push(`${where}: "dur" must be at least 1.5 seconds`);
    for (const key of NEEDS[scene.type]) if (scene[key] === undefined) problems.push(`${where}: "${key}" is missing`);
    for (const shot of scene.shots ?? []) {
      const source = shot.src ?? shot.frames;
      if (!source) problems.push(`${where}: a shot needs "src" or "frames"`);
      else if (!exists(source)) problems.push(`${where}: picture not found: ${source}`);
    }
    const timed = [...(scene.shots ?? []), ...(scene.focus ?? []), ...(scene.cursor ?? []), ...(scene.marks ?? [])];
    if (timed.some((step) => step.at > scene.dur)) problems.push(`${where}: something starts after the scene is over`);
    const count = scene.text?.replace(/\*/g, '').split(/\s+/).length ?? 0;
    if (count / 3.2 > scene.dur) problems.push(`${where}: ${count} words in ${scene.dur} s is too fast to read`);
  });
  if (brief.scenes?.length && brief.scenes.at(-1).type !== 'end') problems.push('the last scene must be "end", so viewers know what to do next');
  return problems;
}
