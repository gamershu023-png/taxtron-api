// Asks the page inside the debug app, over the port that try.sh opens. node probe.mjs "<JavaScript>" (Node 22 or newer)
const page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((p) => p.type === 'page'); if (!page) throw new Error('no page');
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('refused')); });
const expression = `(async()=>{const r=await (${process.argv[2]});return typeof r==='string'?r:JSON.stringify(r)})()`;
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id !== 1) return; const r = d.result?.exceptionDetails; console.log(r ? 'ERROR ' + (r.exception?.description || r.text) : d.result?.result?.value); process.exit(0); };
ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } }));
setTimeout(() => { console.log('no answer'); process.exit(0); }, 20000);
