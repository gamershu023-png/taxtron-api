#!/usr/bin/env python3
"""Belvoid Studio desktop app end-to-end test (the real Tauri app, its Rust engine and FFmpeg).

Drives the built app through tauri-driver like a person would: import a real MP4, remove the
pauses, undo/redo, add a caption, add music, run AI Auto-Cut, save, reopen and export an MP4,
then checks the exported file with ffprobe. Only the native file dialogs are answered by the
test (it can't click a GTK dialog); everything else is the real app.

AI Auto-Cut answers with tests/smoke/fixtures/auto-edit-reply.json (a reply recorded from the
live API) so this test needs no network; tests/smoke/live-check.mjs --ai covers the live AI.

Linux only (tauri-driver + WebKitWebDriver). Usage:
  tauri-driver --port 4444 &        # under Xvfb or xvfb-run
  python3 tests/smoke/desktop-app.py --app src-tauri/target/debug/taxtron-studio-desktop --media tests/smoke/.media
"""
import argparse, json, os, subprocess, sys, time
from selenium import webdriver
from selenium.webdriver.common.options import ArgOptions
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.common.exceptions import StaleElementReferenceException

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--app", default=os.path.join(HERE, "../../src-tauri/target/debug/taxtron-studio-desktop"))
ap.add_argument("--media", default=os.path.join(HERE, ".media"))
ap.add_argument("--out", default=os.path.join(HERE, ".out"))
ap.add_argument("--driver", default="http://127.0.0.1:4444")
a = ap.parse_args()
APP = os.path.abspath(a.app); MEDIA = os.path.abspath(a.media); OUT = os.path.abspath(a.out)
os.makedirs(OUT, exist_ok=True)
FIXTURE = open(os.path.join(HERE, "fixtures/auto-edit-reply.json")).read()

o = ArgOptions()
o.set_capability("tauri:options", {"application": APP})
o.set_capability("browserName", "wry")
d = webdriver.Remote(a.driver, options=o)
d.set_script_timeout(120)

results = []
def ok(name, cond, detail=""):
    results.append({"name": name, "ok": bool(cond), "detail": str(detail)})
    print(("PASS " if cond else "FAIL ") + name + (f"  ({detail})" if detail else ""), flush=True)
def js(s, *args): return d.execute_script(s, *args)
def ajs(s): return d.execute_async_script("const done=arguments[arguments.length-1];" + s)
def wait(cond_js, timeout=30):
    t = time.time()
    while time.time() - t < timeout:
        try:
            v = js("return (" + cond_js + ")")
            if v: return v
        except Exception:
            pass
        time.sleep(0.5)
    return None
def palette(text):  # Ctrl+K command search, like a user
    js("document.getElementById('bvPaletteBtn').click()"); time.sleep(0.6)
    # The palette can re-draw its box while it opens (slow CI): if the box goes stale, find it again.
    for attempt in range(3):
        try:
            box = d.switch_to.active_element; box.clear(); box.send_keys(text); time.sleep(0.4)
            break
        except StaleElementReferenceException:
            time.sleep(0.6)
    else:
        raise RuntimeError("command palette box kept going stale")
    d.switch_to.active_element.send_keys(Keys.ENTER)
S = "window.__TAXTRON_DESKTOP__"
TIMELINE_END = "return " + S + ".store.edl.videoClips.reduce((m,c)=>Math.max(m,(c.timelineStartSec||0)+(c.endSec-c.startSec)/(c.speed||1)),0)"
V1_COUNT = "return " + S + ".store.edl.videoClips.length"

try:
    ok("app window opens", wait("!!window.__TAXTRON_DESKTOP__", 150))
    js("window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message)));addEventListener('unhandledrejection',e=>__errs.push('promise: '+String(e.reason)))")
    js("[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Start Editing')?.click()")
    time.sleep(1)
    info = ajs("window.__TAURI__.core.invoke('get_desktop_info').then(done).catch(e=>done('ERR '+e))")
    ok("native engine answers", isinstance(info, dict), (info or {}).get("version", info) if isinstance(info, dict) else info)

    # Only the native file dialogs are answered by the test; AI replies come from the fixture.
    js("""window.__pick=[]; window.__savePath=''; window.__aiReply=arguments[0];
      window.__TAURI__.dialog.open=async()=>{const p=window.__pick.shift();return p===undefined?null:p};
      window.__TAURI__.dialog.save=async()=>window.__savePath||null;
      const realFetch=window.fetch;
      window.fetch=async(u,o)=>{ if(/\\/auto-edit$/.test(String(u))){ const id=JSON.parse(o.body).clipsManifest[0].clipId;
        return new Response(window.__aiReply.replaceAll('__CLIP_ID__',id),{status:200,headers:{'content-type':'application/json'}}) } return realFetch(u,o) };""", FIXTURE)

    js("window.__pick.push([arguments[0]])", os.path.join(MEDIA, "talk.mp4"))
    js("document.getElementById('topImportBtn').click()")
    ok("import a real MP4 (probe, proxy, waveform)", wait(S + ".state.mediaPool.size>=1", 60))
    if not wait(S + ".store.edl.videoClips.length", 10):
        js("document.getElementById('mediaAddAllV1Btn')?.click()")
    wait("(()=>{const D=window.__TAXTRON_DESKTOP__;const m=[...D.state.mediaPool.values()][0];const c=D.store.edl.videoClips[0];return m&&c&&m.durationProbed&&m.durationSec>0&&Math.abs(c.endSec-m.durationSec)<0.05})()", 60)
    # A clip first lands with a provisional length until FFmpeg has probed the file; wait for the real one.
    dur0 = js(TIMELINE_END)
    ok("clip lands on the timeline", abs(dur0 - 12) < 0.1, f"{js(V1_COUNT)} clip, {dur0:.2f}s")

    palette("Remove Silence")
    r = wait("(()=>{const t=document.getElementById('bvSilResult')?.textContent||'';return !/Analyzing/.test(t)&&t})()", 40)
    ok("finds the pauses (native FFmpeg)", r and "2 pauses" in r, (r or "")[:120])
    js("document.getElementById('bvSilApply')?.click()"); time.sleep(1.5)
    n2 = js(V1_COUNT); dur1 = js(TIMELINE_END)
    ok("Remove Pauses cuts the dead air", n2 == 3 and 2.5 < dur0 - dur1 < 3.6, f"{n2} clips, {dur0:.2f}s -> {dur1:.2f}s")

    js(S + ".store.undo()"); u = js(V1_COUNT); js(S + ".store.redo()"); r2 = js(V1_COUNT)
    ok("undo / redo", u == 1 and r2 == n2, f"undo -> {u} clip, redo -> {r2} clips")

    c0 = js("return (" + S + ".store.edl.captions||[]).length")
    js("document.getElementById('addCaptionBtn')?.click()"); time.sleep(1)
    c1 = js("return (" + S + ".store.edl.captions||[]).length")
    ok("+ Caption adds a caption", c1 == c0 + 1, f"{c0} -> {c1}")

    js("window.__pick.push([arguments[0]])", os.path.join(MEDIA, "music.wav"))
    js("document.getElementById('topImportBtn').click()")
    ok("import music (WAV)", wait(S + ".state.mediaPool.size>=2", 40))
    added = js("""const D=window.__TAXTRON_DESKTOP__; const m=[...D.state.mediaPool.values()].find(m=>m.kind!=='video');
      const before=D.store.edl.audioClips.length; D.addClipAndPreview(m,'A2'); return [before, D.store.edl.audioClips.length]""")
    ok("music goes on an audio track", added and added[1] == added[0] + 1, f"audio clips {added[0]} -> {added[1]}")

    # Templates & ideas (2.2.0): pick a ready-made look like a creator, fill in a word, use it.
    js("document.getElementById('bvTemplatesBtn').click()")
    ok("Templates window opens with the shared library", wait("document.querySelectorAll('.bv-tpl-card').length>=40", 10), js("return document.querySelectorAll('.bv-tpl-card').length"))
    js("document.querySelector('.bv-tpl-card[data-tpl=\"viral-hook\"]').click()"); time.sleep(0.6)
    fld = d.find_element(By.CSS_SELECTOR, "[data-field='hook']"); fld.clear(); fld.send_keys("Robot test hook")
    js("document.querySelector('[data-use]').click()"); time.sleep(1)
    tg = js("return " + S + ".store.edl.motionGraphics.filter(m=>m.templateId==='viral-hook').map(m=>[m.type,m.text,m.startSec,m.endSec])")
    ok("template adds its text, captions and look in one step", tg and len(tg) >= 2 and tg[0][1] == "Robot test hook" and js("return " + S + ".store.edl.captionStyle.preset") == "pop", tg)
    js(S + ".store.undo()"); tu = js("return " + S + ".store.edl.motionGraphics.filter(m=>m.templateId).length"); js(S + ".store.redo()")
    ok("one Ctrl+Z takes the template off", tu == 0 and js("return " + S + ".store.edl.motionGraphics.filter(m=>m.templateId).length") == len(tg))

    proj = os.path.join(OUT, "e2e-project.belvoid"); outmp4 = os.path.join(OUT, "e2e-export.mp4")
    for f in (proj, outmp4):
        if os.path.exists(f): os.remove(f)
    js("window.__savePath=arguments[0]", proj)
    js("document.getElementById('bvSaveStatus').click()")
    t = time.time()
    while not os.path.exists(proj) and time.time() - t < 15: time.sleep(0.5)
    ok("save project (.belvoid file)", os.path.exists(proj) and json.load(open(proj)).get("edl"), os.path.basename(proj))

    before = js("const e=window.__TAXTRON_DESKTOP__.store.edl;return [e.videoClips.length,e.audioClips.length,e.captions.length]")
    js(S + ".store.edl.videoClips.splice(0)")  # wipe the timeline in memory so reopening has to restore it
    js("window.__pick.push(arguments[0])", proj)
    palette("Open Project")
    time.sleep(1.5)
    js("[...document.querySelectorAll('button')].find(b=>/^Don.t Save$/.test(b.innerText.trim())&&b.offsetParent)?.click()")
    wait(S + ".store.edl.videoClips.length", 10)
    after = js("const e=window.__TAXTRON_DESKTOP__.store.edl;return [e.videoClips.length,e.audioClips.length,e.captions.length]")
    ok("reopen the saved project", after == before, f"clips/audio/captions {before} -> {after}")

    js("window.__TAXTRON_DESKTOP__.switchPage?.('aicut')"); time.sleep(0.5)
    js("document.getElementById('aiCutRunBtn').click()")
    badge = wait("(()=>{const t=document.getElementById('aiCutStatusBadge')?.textContent||'';return /Done|fail|error|HTTP/i.test(t)&&t})()", 60)
    ai = js("const e=window.__TAXTRON_DESKTOP__.store.edl;return [e.videoClips.filter(c=>c.track==='V1').length,e.captions.length]")
    ok("AI Auto-Cut applies the AI's plan", badge and badge.startswith("Done") and ai[0] == 5 and ai[1] >= 6, f"{badge}; {ai[0]} cuts, {ai[1]} captions")
    durAi = js(TIMELINE_END)
    time.sleep(0.5)
    tg2 = js("return " + S + ".store.edl.motionGraphics.filter(m=>m.templateId==='viral-hook').map(m=>[m.startSec,m.endSec])")
    ok("template text re-fits the AI's new cut", tg2 and all(e <= durAi + 0.01 for _, e in tg2) and len(tg2) >= 2, f"{tg2} in {durAi:.2f}s")

    # Effects browser: drop a Subscribe sticker at 0.6 s (saved as a real PNG on this PC)
    js(S + ".state.playheadSec=0.6; " + S + ".switchPage('edit')")
    js("document.querySelector('.dock-tab[data-dock=\"effects\"]').click()"); time.sleep(0.4)
    js("document.querySelector('[data-sec=\"stickers\"]').click()"); time.sleep(0.4)
    js("document.querySelector('[data-sticker=\"subscribe\"]').click()")
    st = wait("(()=>{const c=" + S + ".store.edl.videoClips.find(c=>/sticker_subscribe/.test(c.name));return c&&[c.track,c.timelineStartSec,c.scale,c.sourcePath]})()", 15)
    ok("Effects: a sticker lands on an overlay track at the playhead", st and st[0] == "V2" and abs(st[1] - 0.6) < 0.01 and os.path.exists(st[3]), st)
    js(S + ".state.selectedItemId=null")

    js("window.__savePath=arguments[0]", outmp4)
    js("document.getElementById('bvExportBtn').click()"); time.sleep(1.5)
    js("document.querySelector('#bvExPresets [data-preset=\"shorts\"]')?.click()"); time.sleep(0.3)
    ok("Export: the Shorts / Reels preset picks 1080p 30 fps", js("return document.querySelector('#bvExPresets .active')?.dataset.preset") == "shorts" and "30 fps" in js("return document.getElementById('bvExSummary').textContent"), js("return document.getElementById('bvExSummary').textContent"))
    status_txt = js("return document.getElementById('bvExStatus')?.textContent||''")
    js("const p=document.getElementById('bvExPath'); if(p&&!p.value){p.value=arguments[0];p.dispatchEvent(new Event('input',{bubbles:true}));p.dispatchEvent(new Event('change',{bubbles:true}))}", outmp4)
    js("document.getElementById('bvExRender').click()")
    t = time.time()
    while time.time() - t < 240 and not (os.path.exists(outmp4) and js("return !window.__TAXTRON_DESKTOP__.state.isRendering")): time.sleep(2)
    time.sleep(2)
    if os.path.exists(outmp4):
        pj = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", outmp4], capture_output=True, text=True).stdout)
        dur = float(pj["format"]["duration"]); kinds = [x["codec_type"] for x in pj["streams"]]
        vid = next((x for x in pj["streams"] if x["codec_type"] == "video"), {})
        ok("export a 1080x1920 MP4 with sound (native FFmpeg)", vid.get("width") == 1080 and vid.get("height") == 1920 and "audio" in kinds and abs(dur - durAi) < 1.0, f"{dur:.2f}s file for a {durAi:.2f}s edit, {vid.get('width')}x{vid.get('height')}, {kinds}")
        frame = os.path.join(OUT, "template-frame.png")
        hook_t = (tg2[0][0] + tg2[0][1]) / 2 if tg2 else 1.0
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{hook_t:.2f}", "-i", outmp4, "-frames:v", "1", frame])
        ok("template title is burned into the export", os.path.exists(frame) and os.path.getsize(frame) > 1000, f"frame at {hook_t:.2f}s saved")
        if st:
            raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", "1.6", "-i", outmp4, "-frames:v", "1", "-vf", "crop=240:60:420:1467", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
            px = [raw[i:i + 3] for i in range(0, len(raw) - 2, 3)]
            # The test video is only red/green/blue/yellow bars, so white pixels there are the sticker's "SUBSCRIBE" text.
            white = sum(1 for p in px if p[0] > 200 and p[1] > 200 and p[2] > 200) / max(1, len(px))
            ok("the sticker is in the exported video (transparent PNG over the footage)", white > 0.06, f"{white:.0%} of the spot shows the sticker's white text")
        m = __import__("re").search(r"([\d.]+)s video", status_txt)
        ok("export window states the real video length", m and abs(float(m.group(1)) - dur) < 1.0, status_txt[:160])
    else:
        ok("export a 1080x1920 MP4 with sound (native FFmpeg)", False, js("return document.getElementById('bvExStatus')?.textContent||''"))
    # ---- Pro edit engine: real mouse events on real timeline clips (2.3)
    js("""window.__drag=(id,dx,dy,mods={},part)=>{const el=document.querySelector(`.timeline-clip[data-item-id="${id}"]`);
        const t=part?el.querySelector(part):el; const r=t.getBoundingClientRect(); const x=r.left+r.width/2, y=r.top+r.height/2;
        const o=(cx,cy)=>({bubbles:true,clientX:cx,clientY:cy,button:0,ctrlKey:!!mods.ctrl,altKey:!!mods.alt,shiftKey:!!mods.shift});
        t.dispatchEvent(new MouseEvent('mousedown',o(x,y)));
        for(let i=1;i<=6;i++) window.dispatchEvent(new MouseEvent('mousemove',o(x+dx*i/6,y+dy*i/6)));
        window.dispatchEvent(new MouseEvent('mouseup',o(x+dx,y+dy)));};
""")
    from selenium.webdriver.common.action_chains import ActionChains
    def key(k, ctrl=False, alt=False, shift=False):  # real key presses
        ch = ActionChains(d)
        mods = [m for m, on in ((Keys.CONTROL, ctrl), (Keys.ALT, alt), (Keys.SHIFT, shift)) if on]
        for m in mods: ch = ch.key_down(m)
        ch = ch.send_keys(k)
        for m in reversed(mods): ch = ch.key_up(m)
        ch.perform(); time.sleep(0.3)
    js("document.activeElement&&document.activeElement.blur&&document.activeElement.blur()")
    # close the export window (and any other dialog) first, like a user would
    for _ in range(4):
        if not js("return !!document.querySelector('.bv-modal-backdrop')"): break
        js("const b=document.querySelector('.bv-modal-backdrop'); const c=b.querySelector('.bv-modal-close,[data-close],button[aria-label=Close]')||[...b.querySelectorAll('button')].find(x=>/close|done|cancel/i.test(x.innerText)); c?c.click():b.remove()")
        time.sleep(0.5)
    js(S + ".applyUiMode('pro')"); js(S + ".switchPage('edit')"); time.sleep(0.8)
    st = S + ".store"
    mus = js("const a=" + st + ".edl.audioClips.find(c=>c.track==='A3'); " + S + ".store.edl.snapping=false; return a&&a.id")
    depth0 = js("return " + st + ".undoStack.length")
    t0 = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).timelineStartSec", mus)
    js("__drag(arguments[0], 130, 0)", mus); time.sleep(0.4)
    t1 = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).timelineStartSec", mus)
    depth1 = js("return " + st + ".undoStack.length")
    fps = js("return " + st + ".edl.fps")
    on_grid = abs(t1 * fps - round(t1 * fps)) < 0.06
    ok("drag a clip = one Undo step, lands on a frame", t1 > t0 + 0.5 and depth1 == depth0 + 1 and on_grid, f"{t0:.3f}s -> {t1:.3f}s, undo steps +{depth1-depth0}, fps {fps}")
    key('z', ctrl=True)
    t2 = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).timelineStartSec", mus)
    ok("one Ctrl+Z undoes the whole drag", abs(t2 - t0) < 1e-6, f"{t2}")
    js("__drag(arguments[0], 0, 0)", mus); time.sleep(0.3)
    ok("a plain click keeps Redo available", js("return " + st + ".canRedo()"))
    key('y', ctrl=True)
    # Up/down to another track of the same kind
    js("document.querySelector('.track-lane[data-track=\"A4\"]')?.scrollIntoView({block:'center'})"); time.sleep(0.3)
    lane = js("const l=document.querySelector('.track-lane[data-track=\"A4\"]'); const c=document.querySelector(`.timeline-clip[data-item-id=\"${arguments[0]}\"]`); return l&&c? l.getBoundingClientRect().top+l.getBoundingClientRect().height/2 - (c.getBoundingClientRect().top+c.getBoundingClientRect().height/2) : null", mus)
    if lane is not None:
        js("__drag(arguments[0], 0, arguments[1])", mus, lane); time.sleep(0.4)
        trk = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).track", mus)
        ok("drag a clip down to another track", trk == "A4", trk)
    else:
        ok("drag a clip down to another track", False, "A4 lane not shown")
    # Nudge with Alt+Arrow (one frame)
    js(S + ".state.selectedItemId=arguments[0]", mus)
    tn0 = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).timelineStartSec", mus)
    key(Keys.ARROW_RIGHT, alt=True)
    tn1 = js("return " + st + ".edl.audioClips.find(c=>c.id===arguments[0]).timelineStartSec", mus)
    ok("Alt+Right nudges one frame", abs((tn1 - tn0) - 1 / fps) < 0.002, f"{tn0:.3f}s -> {tn1:.3f}s")
    # Roll the first cut on V1 with Ctrl+drag on its right edge: program length unchanged
    v1 = js("return " + st + ".edl.videoClips.filter(c=>c.track==='V1').sort((a,b)=>a.timelineStartSec-b.timelineStartSec).map(c=>[c.id,c.endSec])")
    total0 = js(TIMELINE_END)
    js("__drag(arguments[0], -40, 0, {ctrl:true}, '.clip-trim-handle.right')", v1[0][0]); time.sleep(0.4)
    v1b = js("return " + st + ".edl.videoClips.filter(c=>c.track==='V1').sort((a,b)=>a.timelineStartSec-b.timelineStartSec).map(c=>[c.id,c.endSec,c.startSec])")
    ok("Ctrl+drag an edge rolls the cut (length unchanged)", v1b[0][1] < v1[0][1] - 0.1 and abs(js(TIMELINE_END) - total0) < 0.01, f"cut {v1[0][1]:.2f}s -> {v1b[0][1]:.2f}s, length {total0:.2f}s")
    # Split every track at the playhead with Ctrl+Shift+K, one Undo
    js(S + ".state.playheadSec=1.5")
    n0 = js("return " + st + ".edl.videoClips.length+" + st + ".edl.audioClips.length")
    key('k', ctrl=True, shift=True)
    n1 = js("return " + st + ".edl.videoClips.length+" + st + ".edl.audioClips.length")
    key('z', ctrl=True)
    n2 = js("return " + st + ".edl.videoClips.length+" + st + ".edl.audioClips.length")
    ok("Ctrl+Shift+K splits all tracks; one Undo restores", n1 >= n0 + 2 and n2 == n0, f"{n0} -> {n1} -> {n2} clips")
    # Playback: two cuts from one recording play on separate decoders (no seek stall at the cut)
    cut_t = js("const v=" + st + ".edl.videoClips.filter(c=>c.track==='V1').sort((a,b)=>a.timelineStartSec-b.timelineStartSec); return v[1]?v[1].timelineStartSec:null")
    if cut_t:
        js(S + ".state.playheadSec=Math.max(0,arguments[0]-0.6); " + S + ".state.shuttleSpeed=1", cut_t)
        time.sleep(0.25)
        decks = js("return document.querySelectorAll('video').length")
        time.sleep(1.2)
        js(S + ".state.shuttleSpeed=0")
        ok("next cut is pre-rolled on a standby decoder", decks >= 2, f"{decks} video decoders while playing over the cut")

    # ---- Copilot (2.6.0): ask -> plan -> preview -> Apply as ONE Undo -> Ctrl+Z. Server faked in-page
    # with the real contract (task "copilot": estimate / start -> tool_calls / continue -> plan).
    js("""document.querySelectorAll('.bv-modal-backdrop').forEach(m=>m.remove());
      const D=window.__TAXTRON_DESKTOP__; D.walletClient.getBearerToken=async()=>'tok_test'; D.walletClient.refreshWallet=async()=>{};
      if(D.walletClient.wallet) D.walletClient.wallet.balance=120; else D.walletClient.wallet={balance:120};
      window.__cp={tools:{}}; const prev=window.fetch;
      window.fetch=async(u,o)=>{ const b=(()=>{try{return JSON.parse(o&&o.body||'{}')}catch(e){return {}}})();
        if(!/\\/ai-assist$/.test(String(u))||b.task!=='copilot') return prev(u,o);
        const R=(x)=>new Response(JSON.stringify(x),{status:200,headers:{'content-type':'application/json'}});
        const cr={charged:0,balance:120,free:true};
        if(b.action==='estimate') return R({ok:true,enabled:true,mode:b.mode,credits:20,free:true});
        if(b.action==='start'){ window.__cp.start=b; return R({ok:true,status:'tool_calls',runId:b.runId,state:'s1',credits:cr,
          calls:[{id:'p',name:'get_project',input:{},label:'Looking at your project'},{id:'f',name:'find_silences',input:{minSec:0.5},label:'Finding pauses'}]}); }
        for(const r of b.results||[]) window.__cp.tools[r.id]=r.output;
        const end=(window.__cp.tools.p||{}).durationSec||6;
        return R({ok:true,status:'plan',runId:b.runId,state:'s2',credits:cr,plan:{title:'Tidy up',summary:'Trim the end and add a title.',
          steps:[{id:'cut',text:'Cut the last second',reason:'It trails off',op:{op:'cut_range',startSec:end-1,endSec:end}},
                 {id:'t',text:'Add a title',reason:'Hook',op:{op:'add_title',type:'intro',text:'Copilot test',atSec:0}}]}}); };""")
    js("document.querySelectorAll('input,textarea').forEach(e=>e.blur())")
    key('j', ctrl=True)
    ok("Ctrl+J opens Copilot", wait("document.querySelector('.bv-cp.open')", 10))
    cp_len0 = js(TIMELINE_END); cp_undo0 = js("return " + st + ".undoStack.length")
    js("const t=document.querySelector('[data-cp=input]'); t.value='Trim the end and add a title'; t.dispatchEvent(new Event('input',{bubbles:true})); document.querySelector('[data-cp=send]').click()")
    ok("Copilot runs the look tools and shows a plan", wait("document.querySelector('[data-cp-card=plan]')", 30), str(js("return Object.keys(window.__cp.tools)")))
    js("document.querySelector('[data-cp=preview]').click()"); time.sleep(0.6)
    gold = js("return document.querySelectorAll('.bv-cp-added').length")
    prev_len = js(TIMELINE_END)
    ok("preview shows the edit with gold marks, before anything is applied", gold >= 1 and prev_len < cp_len0 - 0.5 and js("return " + st + ".undoStack.length") == cp_undo0, f"{gold} gold, {cp_len0:.2f}s -> {prev_len:.2f}s")
    js("document.querySelector('.bv-cp-card [data-cp=apply]').click()"); time.sleep(0.6)
    cp_undo1 = js("return " + st + ".undoStack.length"); cp_len1 = js(TIMELINE_END)
    ok("Apply is one Undo step", cp_undo1 == cp_undo0 + 1 and abs(cp_len1 - prev_len) < 0.05, f"undo {cp_undo0} -> {cp_undo1}")
    js("document.querySelectorAll('input,textarea').forEach(e=>e.blur())")
    key('z', ctrl=True)
    ok("one Ctrl+Z undoes everything Copilot did", abs(js(TIMELINE_END) - cp_len0) < 0.05 and not js("return " + st + ".edl.motionGraphics.some(g=>g.text==='Copilot test')"))
    d.save_screenshot(os.path.join(OUT, "desktop-copilot.png"))
    js("document.querySelector('[data-cp=close]')?.click()")

    # "Script error." is the browser's opaque report for errors inside third-party scripts
    # (Google sign-in / fonts loaded from other sites); it carries no detail and isn't ours.
    errs = [e for e in (js("return window.__errs") or []) if e.strip() != "Script error."]
    ok("no crashes in the app", not errs, "; ".join(errs)[:300])
    d.save_screenshot(os.path.join(OUT, "desktop-final.png"))
finally:
    d.quit()

failed = [r for r in results if not r["ok"]]
print(f"\n{len(failed)} of {len(results)} checks FAILED" if failed else f"\nAll {len(results)} checks passed (desktop app)")
json.dump(results, open(os.path.join(OUT, "desktop-results.json"), "w"), indent=2)
if os.environ.get("GITHUB_STEP_SUMMARY"):
    rows = "\n".join(f"| {'✅' if r['ok'] else '❌'} | {r['name']} | {r['detail'].replace('|', '/')} |" for r in results)
    open(os.environ["GITHUB_STEP_SUMMARY"], "a").write(f"### Desktop app (this commit, Linux build)\n\n| | Check | Detail |\n|---|---|---|\n{rows}\n\n")
sys.exit(1 if failed else 0)
