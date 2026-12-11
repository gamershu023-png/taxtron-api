#!/usr/bin/env node
/**
 * `belvoid`: Belvoid Studio for the command line and for AI agents (Claude Code, Antigravity).
 * Edits `.belvoid` projects with Studio's own Edit Ops and renders them with Studio's own engine,
 * so anything made here opens in Belvoid Studio to finish by hand. Results are JSON on stdout.
 */
import path from "node:path";
import { promises as fs } from "node:fs";
import * as T from "./lib/tools.mjs";
import { login, logout, readCredentials, getIdToken } from "./lib/auth.mjs";
import { listVariants } from "./lib/ops.mjs";
import { readProject } from "./lib/project.mjs";

const HELP = `belvoid ${"2.6.0"}: edit and render videos with Belvoid Studio's engine

Look (free)
  belvoid probe <video>                         length, size, audio, frame rate
  belvoid info <project.belvoid>                tracks, clip ids and times, captions, looks
  belvoid silence <project.belvoid|video>       pauses (timeline seconds) [--threshold-db -35 --min-sec 0.5]
  belvoid transcript <project.belvoid>          the transcript after cuts [--from s --to s] [--text]
  belvoid templates | looks | presets | recipes what can be used
  belvoid variants <project.belvoid>            Shorts/clips made by a make_variants step

Edit (free)
  belvoid new <video> [more files...] -o talk.belvoid [--aspect 9:16|16:9|1:1|4:5] [--title "..."]
  belvoid add <project.belvoid> <file...> [--track V2|A3]
  belvoid recipe <id> <project.belvoid> [--set key=value ...] [--highlights moments.json] [--chapters chapters.json] -o plan.json
  belvoid validate <project.belvoid> <plan.json>
  belvoid apply <project.belvoid> <plan.json> [--allow-large-removal] [--dry-run] [-o copy.belvoid]

AI (uses Belvoid credits; sign in once)
  belvoid login | logout | whoami
  belvoid transcribe <project.belvoid> [--yes | --max-credits N] [--script auto|latin|devanagari] [--vocab "names, brands"] [--force]

Output (free, runs on this PC)
  belvoid render <project.belvoid> [out.mp4] [--preset shorts|youtube|square|feed|share|youtube4k]
                 [--variant N] [--res 720|1080|2160] [--fps 30] [--start s --duration s] [--encoder auto|libx264]
  belvoid frame <project.belvoid> <seconds> [out.png] [--variant N] [--max-width 720]
  belvoid captions-srt <project.belvoid> [out.srt] [--variant N]

  belvoid setup      get the render engine (Windows: downloads it once) and check FFmpeg
  belvoid mcp        run the MCP server on stdio (same as belvoid-mcp)
  belvoid version    versions and where the engine and FFmpeg were found

Plans are Belvoid Edit Ops v1 (docs/edit-ops-v1.md). Projects keep their previous save as .belvoid.bak.`;

function parse(argv) {
  const pos = [];
  const flags = {};
  const sets = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-o" || a === "--out" || a === "--output") {
      flags.output = argv[++i];
    } else if (a === "--set") {
      const kv = String(argv[++i] || "");
      const eq = kv.indexOf("=");
      if (eq > 0) sets[kv.slice(0, eq)] = kv.slice(eq + 1);
    } else if (a.startsWith("--")) {
      const body = a.slice(2);
      const eq = body.indexOf("=");
      const key = (eq >= 0 ? body.slice(0, eq) : body).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      if (eq >= 0) flags[key] = body.slice(eq + 1);
      else if (i + 1 < argv.length && !argv[i + 1].startsWith("--") && !["yes", "force", "dryRun", "allowLargeRemoval", "text", "json", "noBrowser", "noCaptions"].includes(key)) flags[key] = argv[++i];
      else flags[key] = true;
    } else pos.push(a);
  }
  return { pos, flags, sets };
}

function out(v) {
  process.stdout.write(`${JSON.stringify(v, null, 2)}\n`);
}

const log = (s) => process.stderr.write(`${s}\n`);
const isProject = (p) => /\.belvoid$/i.test(String(p || ""));
const num = (v) => (v === undefined || v === true ? null : Number(v));

function renderProgress(ev) {
  if (ev.type === "start") log(`Rendering with ${ev.encoder} (${Number(ev.totalSec).toFixed(1)} s of video)…`);
  else if (ev.type === "fallback") log(`${ev.from} did not work on this PC, using ${ev.to} instead.`);
  else if (ev.type === "progress") log(`  ${ev.percent.toFixed(0).padStart(3)}%  ${ev.outTimeSec.toFixed(1)} s  ${ev.speed || ""}`);
}

async function readJsonFile(file, what) {
  if (!file) return null;
  try {
    return JSON.parse(await fs.readFile(path.resolve(file), "utf8"));
  } catch (e) {
    throw new Error(`Could not read ${what} ${file}: ${e.message}`);
  }
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { pos, flags, sets } = parse(rest);
  switch (cmd) {
    case undefined:
    case "help":
    case "-h":
    case "--help":
      return log(HELP);
    case "version":
    case "--version":
      return out(await T.version());
    case "setup": {
      const { setupEngine } = await import("./lib/engine.mjs");
      const r = await setupEngine({ log, force: Boolean(flags.force) });
      if (!r.ffmpeg) log("FFmpeg was not found. Install Belvoid Studio (it ships FFmpeg) or put ffmpeg on PATH.");
      return out(r);
    }
    case "mcp":
      return import("./belvoid-mcp.mjs");
    case "probe":
      return out(await T.probe({ media: pos[0] }));
    case "info":
      return out(await T.getProject({ project: pos[0] }));
    case "silence": {
      if (!isProject(pos[0])) {
        const { runEngine } = await import("./lib/engine.mjs");
        const args = ["silence", path.resolve(pos[0] || "")];
        if (flags.thresholdDb) args.push("--threshold-db", String(flags.thresholdDb));
        if (flags.minSec) args.push("--min-sec", String(flags.minSec));
        return out(await runEngine(args));
      }
      return out(await T.findSilences({ project: pos[0], thresholdDb: num(flags.thresholdDb) ?? -35, minSec: num(flags.minSec) ?? 0.5 }));
    }
    case "transcript": {
      const r = await T.getTranscript({ project: pos[0], fromSec: num(flags.from) ?? 0, toSec: num(flags.to) ?? Infinity });
      if (flags.text) return process.stdout.write(`${r.text || r.note || ""}\n`);
      return out(r);
    }
    case "templates":
      return out(await T.listTemplates({ category: flags.category || "" }));
    case "looks":
      return out(T.listLooks());
    case "presets":
      return out(T.listPresets());
    case "recipes":
      return out(await T.listRecipes());
    case "variants":
      return out({ variants: listVariants((await readProject(pos[0])).edl) });
    case "new":
      return out(await T.newProject({ media: pos, output: flags.output || "", aspect: flags.aspect || "", title: flags.title || "" }));
    case "add":
      return out(await T.addMediaTool({ project: pos[0], media: pos.slice(1), track: flags.track || null }));
    case "recipe": {
      const plan = await T.planRecipe({
        recipe: pos[0],
        project: pos[1],
        params: sets,
        highlights: await readJsonFile(flags.highlights, "highlights"),
        chapters: await readJsonFile(flags.chapters, "chapters")
      });
      if (flags.output) {
        await fs.writeFile(path.resolve(flags.output), JSON.stringify(plan, null, 2));
        log(`Plan saved to ${path.resolve(flags.output)} (${plan.steps.length} steps). Apply it with: belvoid apply ${pos[1]} ${flags.output}`);
      }
      return out(plan);
    }
    case "validate":
      return out(await T.validatePlanTool({ project: pos[0], plan: pos[1], allowLargeRemoval: Boolean(flags.allowLargeRemoval) }));
    case "apply": {
      const r = await T.applyPlanTool({ project: pos[0], plan: pos[1], allowLargeRemoval: Boolean(flags.allowLargeRemoval), dryRun: Boolean(flags.dryRun), output: flags.output || "" });
      out(r);
      if (!r.applied && !r.dryRun) process.exitCode = 3;
      return;
    }
    case "transcribe": {
      const r = await T.transcribe({
        project: pos[0],
        force: Boolean(flags.force),
        script: flags.script || "auto",
        vocabulary: flags.vocab || flags.vocabulary || "",
        maxCredits: flags.yes ? Infinity : num(flags.maxCredits),
        onProgress: (p) => log(`Transcribing ${p.name}: ${p.done}/${p.total}`)
      });
      out(r);
      if (r.needsConfirmation) {
        log(`Run again with --yes (or --max-credits ${r.estimatedCredits}) to spend about ${r.estimatedCredits} credits.`);
        process.exitCode = 2;
      }
      return;
    }
    case "render":
      return out(
        await T.render({
          project: pos[0],
          output: pos[1] || flags.output || "",
          preset: flags.preset || "",
          res: num(flags.res),
          fps: num(flags.fps),
          bitrate: flags.bitrate || "",
          variant: flags.variant ?? null,
          start: num(flags.start),
          duration: num(flags.duration),
          encoder: flags.encoder || "auto",
          burnCaptions: flags.noCaptions ? false : undefined,
          onProgress: renderProgress
        })
      );
    case "frame":
      return out(await T.previewFrame({ project: pos[0], atSec: Number(pos[1]) || 0, output: pos[2] || flags.output || "", variant: flags.variant ?? null, maxWidth: num(flags.maxWidth) ?? 720, preset: flags.preset || "" }));
    case "captions-srt":
    case "srt":
      return out(await T.exportCaptions({ project: pos[0], output: pos[1] || flags.output || "", variant: flags.variant ?? null }));
    case "login": {
      const who = await login({ log, open: !flags.noBrowser });
      return out({ signedIn: true, ...who });
    }
    case "logout":
      await logout();
      return out({ signedIn: false });
    case "whoami": {
      const c = await readCredentials();
      if (!c && !process.env.BELVOID_TOKEN) return out({ signedIn: false, note: "Run belvoid login to use AI steps (transcripts). Everything else is free and needs no account." });
      let valid = false;
      try {
        valid = Boolean(await getIdToken());
      } catch (e) {
        return out({ signedIn: false, email: c?.email || "", error: `Session expired (${e.message}). Run belvoid login again.` });
      }
      return out({ signedIn: valid, email: c?.email || "", uid: c?.uid || "" });
    }
    default:
      throw new Error(`Unknown command "${cmd}". Run belvoid help.`);
  }
}

main().catch((e) => {
  out({ error: e.message || String(e) });
  process.exitCode = 1;
});
