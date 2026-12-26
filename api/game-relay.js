/** WebSocket endpoint of the Raipur game for friends whose phones can't connect directly: see api/_lib/game-relay.js. */
import http from "node:http";
import { WebSocketServer } from "ws";
import { relay } from "./_lib/game-relay.js";

const server = http.createServer((req, res) => { res.writeHead(426, { "Content-Type": "text/plain", "Cache-Control": "no-store" }); res.end("Only for the Raipur game."); });
relay(new WebSocketServer({ server, maxPayload: 4096 }));
export default server;
