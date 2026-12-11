/**
 * Find and run `belvoid-engine`, the desktop app's renderer without the app window
 * (cli/engine, built from src-tauri/src/render_core.rs). Every engine command prints one
 * JSON object on stdout; render progress arrives as JSON lines on stderr.
 */
import { spawn } from "node:child_process";
import { existsSync, promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLI_DIR = path.resolve(HERE, "..");
const EXE = process.platform === "win32" ? "belvoid-engine.exe" : "belvoid-engine";

/** Where the engine can live, most specific first. */
export function engineCandidates(env = process.env) {
  const list = [];
  if (env.BELVOID_ENGINE) list.push(env.BELVOID_ENGINE);
  list.push(path.join(CLI_DIR, "bin", EXE));
  list.push(path.join(CLI_DIR, "engine", "target", "release", EXE));
  list.push(path.join(CLI_DIR, "engine", "target", "debug", EXE));
  if (env.LOCALAPPDATA) {
    list.push(path.join(env.LOCALAPPDATA, "Belvoid Studio", EXE));
    list.push(path.join(env.LOCALAPPDATA, "Belvoid Studio", "belvoid-engine-x86_64-pc-windows-msvc.exe"));
  }
  if (env.ProgramFiles) list.push(path.join(env.ProgramFiles, "Belvoid Studio", EXE));
  for (const dir of String(env.PATH || "").split(path.delimiter)) if (dir) list.push(path.join(dir, EXE));
  return list;
}

export function findEngine(env = process.env) {
  const hit = engineCandidates(env).find((p) => p && existsSync(p));
  if (!hit) {
    const err = new Error(
      "belvoid-engine was not found. Run `belvoid setup` once (Windows: downloads it from the Belvoid release), " +
        "or build it from the repo: cargo build --release --manifest-path cli/engine/Cargo.toml. " +
        "You can also point BELVOID_ENGINE at the program."
    );
    err.code = "ENGINE_MISSING";
    throw err;
  }
  return hit;
}

/**
 * Run one engine command. Resolves with the parsed JSON result; rejects with the engine's
 * error message. `onProgress` receives each JSON progress line from stderr.
 */
export function runEngine(args, { input = null, onProgress = null, signal = null, env = process.env } = {}) {
  const exe = findEngine(env);
  const extra = env.BELVOID_FFMPEG ? ["--ffmpeg", env.BELVOID_FFMPEG] : [];
  return new Promise((resolve, reject) => {
    const child = spawn(exe, [...args, ...extra], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true, ...(signal ? { signal } : {}) });
    let out = "";
    let errBuf = "";
    const errLines = [];
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => {
      errBuf += d;
      let i;
      while ((i = errBuf.indexOf("\n")) >= 0) {
        const line = errBuf.slice(0, i).trim();
        errBuf = errBuf.slice(i + 1);
        if (!line) continue;
        try {
          const ev = JSON.parse(line);
          onProgress?.(ev);
        } catch {
          errLines.push(line);
        }
      }
    });
    child.on("error", (e) => reject(new Error(`Could not start belvoid-engine (${exe}): ${e.message}`)));
    child.on("close", (code) => {
      const last = out.trim().split("\n").filter(Boolean).pop() || "";
      let parsed = null;
      try {
        parsed = JSON.parse(last);
      } catch {
        /* handled below */
      }
      if (parsed && parsed.error) return reject(new Error(parsed.error));
      if (code !== 0 || !parsed) {
        return reject(new Error(`belvoid-engine failed (exit ${code}): ${errLines.slice(-5).join(" | ") || out.slice(-400)}`));
      }
      resolve(parsed);
    });
    if (input != null) child.stdin.end(typeof input === "string" ? input : JSON.stringify(input));
    else child.stdin.end();
  });
}

export const ENGINE_DOWNLOAD_URL = "https://github.com/gamershu023-png/taxtron-api/releases/latest/download/belvoid-engine-windows-x64.exe";

/**
 * `belvoid setup`: make sure the engine is there. On Windows, download the released
 * belvoid-engine into cli/bin/ (FFmpeg comes from the installed Belvoid Studio app).
 */
export async function setupEngine({ log = () => {}, force = false } = {}) {
  if (!force) {
    try {
      const at = findEngine();
      return { engine: at, downloaded: false, ...(await runEngine(["version"])) };
    } catch (e) {
      if (e.code !== "ENGINE_MISSING") throw e;
    }
  }
  if (process.platform !== "win32") {
    throw new Error("Build the engine once with: cargo build --release --manifest-path cli/engine/Cargo.toml (needs Rust), and install ffmpeg.");
  }
  const dest = path.join(CLI_DIR, "bin", EXE);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  log(`Downloading belvoid-engine from ${ENGINE_DOWNLOAD_URL} ...`);
  const res = await fetch(ENGINE_DOWNLOAD_URL, { redirect: "follow" });
  if (!res.ok) throw new Error(`Download failed (${res.status}). The release may not have the engine yet; build it with cargo instead.`);
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length < 100_000 || bytes[0] !== 0x4d || bytes[1] !== 0x5a) throw new Error("The download is not a Windows program; not saved.");
  await fs.writeFile(`${dest}.tmp`, bytes);
  await fs.rename(`${dest}.tmp`, dest);
  return { engine: dest, downloaded: true, bytes: bytes.length, ...(await runEngine(["version"])) };
}
