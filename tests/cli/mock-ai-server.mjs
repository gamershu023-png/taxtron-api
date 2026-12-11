/**
 * Stand-in for taxtron.in/api used by the CLI tests: answers /api/transcribe with a fixed word list
 * (fixture JSON {words:[{text,start,end}], language}) and checks the request looks like the app's.
 * Usage: node tests/cli/mock-ai-server.mjs fixture.json  -> prints the port on stdout.
 */
import http from "node:http";
import { readFileSync } from "node:fs";

const fixture = JSON.parse(readFileSync(process.argv[2], "utf8"));
export const calls = [];
const server = http.createServer((req, res) => {
  let body = "";
  req.on("data", (d) => (body += d));
  req.on("end", () => {
    const send = (code, obj) => {
      res.writeHead(code, { "Content-Type": "application/json" });
      res.end(JSON.stringify(obj));
    };
    if (req.url !== "/api/transcribe") return send(404, { error: "not found" });
    if (!/^Bearer \S+/.test(req.headers.authorization || "")) return send(401, { error: "Sign in" });
    let b;
    try {
      b = JSON.parse(body);
    } catch {
      return send(400, { error: "bad json" });
    }
    if (!b.audioBase64 || !(b.durationSec > 0) || b.durationSec > 185) return send(400, { error: "bad audio" });
    const mp3 = Buffer.from(b.audioBase64, "base64");
    const looksMp3 = mp3[0] === 0x49 || (mp3[0] === 0xff && (mp3[1] & 0xe0) === 0xe0);
    if (!looksMp3) return send(400, { error: "not mp3" });
    const words = fixture.words.filter((w) => w.start < b.durationSec);
    process.stderr.write(`transcribe chunk ${b.runId} ${b.durationSec}s ${mp3.length}B -> ${words.length} words\n`);
    send(200, { words, language: fixture.language || "en", creditsCharged: Math.max(1, Math.ceil((b.durationSec - 2.5) / 60)) });
  });
});
server.listen(Number(process.argv[3]) || 0, "127.0.0.1", () => process.stdout.write(`${server.address().port}\n`));
