class_name Net extends Node
## The open world of the browser game (api/_lib/game-open.js), joined from here: same server, same 24 bytes a position. No code, no typed words, a made-up name.
## Maps, vehicles, names and shouts of the browser game come from data/web.json (tools/web_maps.mjs).
const URL := "wss://belvoid.com/api/game-relay?open=1"; const SIZE := 24; const LOST := 7.0
const LOOKS := {"car": "car", "suv": "car", "jeep": "car", "ambulance": "car", "police": "car", "tractor": "car", "auto": "auto", "erick": "auto", "bela": "auto", "bike": "bike", "cycle": "bike", "bus": "bus", "truck": "minibus"}
const SAY := {"full": "अभी जगह भरी है", "rest": "आज का खुला संसार बंद हुआ, कल आना", "off": "अभी बंद है", "old": "खेल का नया रूप चाहिए", "idle": "बहुत देर से खड़े थे", "out": "आपको बाहर किया गया"}
static var on := false; static var secret := ""; static var nick: Array = []; static var hidden := {}
var game: Node; var ws: WebSocketPeer; var web: Dictionary; var map := -1; var here: Array = []; var my := Vector2.ZERO; var m: Dictionary; var others := {}; var total := 0; var live := false; var tries := 0; var wait := 0.0; var t := 0.0; var sent := -9.0; var last := PackedByteArray(); var asked := 0.0; var late := 0.0; var why := ""; var id := -1
func _ready() -> void:
	web = JSON.parse_string(FileAccess.get_file_as_string("res://data/web.json")); var i: Variant = web.zones.get(World.place)
	if i is Array: map = int(i[0]); m = web.maps[map]; here = i.slice(1)
	process_mode = Node.PROCESS_MODE_ALWAYS
func can() -> bool: return map >= 0
func enter() -> void:
	if not can(): return
	if secret == "":
		var c := Crypto.new().generate_random_bytes(16); for b in c: secret += "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[b & 31]
	on = true; tries = 0; why = ""; dial()
func leave() -> void:
	on = false; if ws and live: word({"k": "bye"})
	drop(); secret = ""; hidden = {}
func drop() -> void:
	if ws: ws.close()
	ws = null; live = false; total = 0; for k in others.keys(): gone(k)
func dial() -> void:
	ws = WebSocketPeer.new(); live = false; late = 0.0; last = PackedByteArray(); var e := ws.connect_to_url(game.test.server + "/?open=1" if game.test.has("server") else URL); if e != OK: ws = null; retry()
func retry() -> void:
	tries += 1; wait = minf(8.0, 0.5 * pow(2.0, tries)); if tries > 6: on = false; why = "net"; game.hud.say("इंटरनेट नहीं मिला", "बाद में फिर कोशिश करो", 3.5)
func word(d: Dictionary) -> void: if ws and ws.get_ready_state() == WebSocketPeer.STATE_OPEN: ws.send_text(JSON.stringify(d))
func name_of(n: Variant) -> String:
	if not n is Array or n.size() != 3: return "खिलाड़ी"
	var a := whole(n[0]); var b := whole(n[1]); var c := whole(n[2]); return "%s %s %d" % [web.a[a], web.b[b], c + 10] if a >= 0 and a < web.a.size() and b >= 0 and b < web.b.size() and c >= 0 and c < 90 else "खिलाड़ी"
# ------------------------------------------------------------------ the line
func _process(dt: float) -> void:
	t += dt
	if on and ws == null: wait -= dt; if wait <= 0.0: dial()
	if ws: pump(dt)
	show_all(dt)
func pump(dt: float) -> void:
	ws.poll(); var st := ws.get_ready_state()
	if st == WebSocketPeer.STATE_CLOSED:
		var was := live; if why == "" and ws.get_close_code() == 4403: why = "off"
		ws = null; live = false; if not on: return
		if SAY.has(why) and not (why == "full" and was): on = false; game.hud.say(SAY[why], "", 3.5); for k in others.keys(): gone(k)
		else: why = ""; retry(); if was: wait = 0.1; tries = 1
		return
	if st != WebSocketPeer.STATE_OPEN: late += dt; if late > 12.0: ws.close(); ws = null; retry()
	if ws == null or st != WebSocketPeer.STATE_OPEN: return
	if not live and late >= 0.0: late = -1.0; word({"k": "hi", "v": web.v, "s": secret, "n": nick if nick.size() == 3 else null, "g": "f" if game.hero == "sukwaro" else "m", "f": ""})
	while ws and ws.get_available_packet_count() > 0:
		var b := ws.get_packet(); if ws.was_string_packet(): heard(JSON.parse_string(b.get_string_from_utf8()) if b.size() < 9000 else null)
		else: places(b)
	if not live: return
	if t - asked > 4.0: asked = t; word({"k": "q", "t": int(t * 1000)}); for k in others.keys(): if t - others[k].live > LOST: gone(k)
	if t - sent < (0.2 if others.size() else 1.0) or game.me_walk == null: return
	var p := pack(); if p.slice(0, 20) == last and t - sent < 2.0: return
	last = p.slice(0, 20); sent = t; ws.send(p, WebSocketPeer.WRITE_MODE_BINARY)
static func whole(v: Variant) -> int: return clampi(int(v), -1, 1 << 30) if (v is float or v is int) and is_finite(v) else -1
func heard(d: Variant) -> void:
	if not d is Dictionary: return
	match str(d.get("k")):
		"hi": live = true; tries = 0; id = whole(d.get("i")); nick = d.n if d.get("n") is Array else []; game.hud.add_toast("खुला संसार: " + name_of(nick))
		"end": why = str(d.get("why", ""))
		"in":
			for c in d.l.slice(0, 40) if d.get("l") is Array else []:
				if not c is Array or c.size() < 3: continue
				var i := whole(c[0]); if hidden.has(i): continue
				if others.has(i): others[i].name = name_of(c[1]); others[i].tag.text = others[i].name; continue
				others[i] = {"name": name_of(c[1]), "fem": str(c[2]) == "f", "live": t, "kind": "", "node": null, "who": null, "p": Vector3.ZERO, "at": Vector3.ZERO, "h": 0.0, "v": 0.0, "got": 0.0, "here": false, "tag": label(name_of(c[1])), "say": 0.0, "spin": 0.0}
		"o": gone(whole(d.get("i")))
		"n": total = maxi(0, whole(d.get("on")))
		"y": var i := whole(d.get("i")); var q := whole(d.get("t")); if others.has(i) and q >= 0 and q < web.shouts.size(): others[i].tag.text = web.shouts[q] + "\n" + others[i].name; others[i].say = 3.5; game.sound.play("tap")
func gone(i: int) -> void:
	if not others.has(i): return
	var o: Dictionary = others[i]; others.erase(i); o.tag.queue_free(); if o.node: o.node.queue_free()
	if o.who: game.people.all.erase(o.who)
func hide_one(i: int) -> void: hidden[i] = true; word({"k": "hide", "i": i}); gone(i)
func shout(i: int) -> void: word({"k": "y", "t": i}); game.hud.say(web.shouts[i], "", 1.8)
# ------------------------------------------------------------------ places: metres of this game, degrees, metres of the other game's map
func to_web(p: Vector3) -> Vector2: var c := here; return Vector2((c[0] + p.x / c[2] - m.lon) * m.kx, -(c[1] - p.z / c[3] - m.lat) * m.kz)
func from_web(x: float, z: float) -> Vector3: var c := here; return Vector3((m.lon + x / m.kx - c[0]) * c[2], 0, -(m.lat - z / m.kz - c[1]) * c[3])
func pack() -> PackedByteArray:
	var r: Ride = game.ride; var up: bool = r is Flyer; if up: r = null      # others see somebody who stands at the airport
	var b := PackedByteArray(); b.resize(SIZE); var k: String = r.kind if r else "auto"; if k == "scooter": k = "bike"
	var at: Vector3 = game.field.stand if up else game.me(); var p := to_web(at); var c: Color = r.body_vis.get_child(0).multimesh.get_instance_color(0) if r else Color(0.9, 0.7, 0.1); var h: float = game.heading(); var v: float = (r.speed if r else me_speed()) if game.playing else 0.0
	b.encode_u8(0, map); b.encode_u8(1, (0 if r else 1) | web.types.find(k) << 2); b.encode_u8(2, c.r8); b.encode_u8(3, c.g8); b.encode_u8(4, c.b8); b.encode_float(5, p.x); b.encode_float(9, p.y)
	b.encode_s16(13, clampi(roundi(maxf(at.y, 0.0) * 50.0), -32768, 32767)); b.encode_s16(15, roundi(wrapf(h, -PI, PI) * 1e4)); b.encode_s16(17, clampi(roundi(v * 200.0), -32768, 32767)); b.encode_s8(19, clampi(roundi((r.steering if r else 0.0) * 120.0), -127, 127)); b.encode_u32(20, Time.get_ticks_msec() & 0xffffffff); return b
func me_speed() -> float: var v: Vector3 = game.me_walk.velocity; return Vector2(v.x, v.z).length()
func places(b: PackedByteArray) -> void:
	for o in range(0, b.size() - SIZE - 1, SIZE + 2):
		var i := b.decode_u16(o); if not others.has(i): continue
		var f: Dictionary = others[i]; var q := o + 2; f.live = t; var how := b.decode_u8(q + 1) & 3; var ty := b.decode_u8(q + 1) >> 2; var x := b.decode_float(q + 5); var z := b.decode_float(q + 9)
		if b.decode_u8(q) != map or ty >= web.types.size() or not is_finite(x) or not is_finite(z): f.here = false; continue
		var clock := b.decode_u32(q + 20); if f.get("clock", -1) == clock: continue
		f.clock = clock; var p := from_web(x, z); p.y = maxf(0.0, b.decode_s16(q + 13) / 50.0); var col := Color8(b.decode_u8(q + 2), b.decode_u8(q + 3), b.decode_u8(q + 4))
		if not f.here or p.distance_to(f.at) > 30.0: f.at = p
		f.p = p; f.h = b.decode_s16(q + 15) / 1e4; f.v = b.decode_s16(q + 17) / 200.0; f.steer = b.decode_s8(q + 19) / 120.0; f.got = t; f.how = how; f.here = how < 2 and maxf(absf(p.x), absf(p.z)) < float(game.world.zone.half) + 60.0
		var kind := "walk" if how == 1 else str(LOOKS.get(web.types[ty], "car")); if kind != f.kind or kind != "walk" and col != f.get("col", col): build(f, kind, col)
		f.col = col
# ------------------------------------------------------------------ how the others look
func label(s: String) -> Label3D:
	var l := Label3D.new(); l.text = s; l.font = game.hud.f1; l.font_size = 40; l.outline_size = 12; l.pixel_size = 0.0085; l.billboard = BaseMaterial3D.BILLBOARD_ENABLED; l.modulate = Color(1.0, 0.9, 0.6); l.visible = false; game.add_child(l); return l
func build(f: Dictionary, kind: String, col: Color) -> void:
	if f.node: f.node.queue_free(); f.node = null
	f.kind = kind; f.wheels = []; var rng: RandomNumberGenerator = game.rng; if f.who: game.people.all.erase(f.who); f.who = null
	f.who = game.people.add("didi" if f.fem else "bhaiya", rng); var w: People.Person = f.who; w.shown = false
	if kind == "walk": w.clip = "idle"; return
	var n := Node3D.new(); game.add_child(n); f.node = n; var kit: Dictionary = game.world.kit; var whole := kit.has(kind) and not kit.has(kind + "_body"); Ride.part(n, kit[kind if whole else kind + "_body"][0], col)
	if not whole:
		var big: bool = kind in Traffic.BIG; for q in (Traffic.WHEEL[kind][1] if big else Ride.KIND[kind].w): var h := Node3D.new(); h.position = Vector3(q[0], Traffic.WHEEL[kind][0] if big else Ride.KIND[kind].r, q[1]); n.add_child(h); var wm := Ride.part(h, kit[kind + "_wheel"][0], Color.WHITE); wm.rotation.y = 0.0 if q[0] <= 0 else PI; f.wheels.append(h)
	if Ride.KIND.has(kind): w.clip = Ride.KIND[kind].clip; w.old = w.clip; w.use_basis = true; w.helm = 2 if kind == "bike" else -1
func show_all(dt: float) -> void:
	for i in others:
		var f: Dictionary = others[i]; if f.kind == "": continue
		var ago := minf(t - f.got, 0.7); var d := Vector3(sin(f.h), 0, cos(f.h)); var to: Vector3 = f.p + d * f.v * (ago + 0.1); f.at = f.at.lerp(to, 1.0 - exp(-dt * 9.0)); var seen: bool = f.here; var far: float = game.cam.position.distance_to(f.at); f.yaw = lerp_angle(f.get("yaw", f.h), f.h, 1.0 - exp(-dt * 10.0)); var w: People.Person = f.who; var y: float = f.at.y
		if y < 0.6: y = game.world.low(f.at)
		if f.node:
			var n: Node3D = f.node; n.visible = seen; f.lean = lerpf(f.get("lean", 0.0), clampf(-f.v * f.v * f.steer * 0.04, -0.5, 0.5) if f.kind == "bike" else 0.0, 1.0 - exp(-dt * 6.0)); n.transform = Transform3D(Basis(Vector3.UP, f.yaw) * Basis(Vector3(0, 0, 1), f.lean), Vector3(f.at.x, y, f.at.z)); f.spin += f.v * dt / 0.3
			for h in f.wheels: h.rotation.x = fmod(f.spin, TAU)
			w.shown = seen and f.kind != "car" and Ride.KIND.has(f.kind) and far < 90.0
			if w.shown: var s: Array = Ride.KIND[f.kind].seat; var tr: Transform3D = n.transform * Transform3D(Basis(), Vector3(s[0], s[1], s[2])); w.basis = tr.basis; w.pos = tr.origin
		else:
			w.shown = seen and far < 110.0; w.use_basis = false; w.pos = Vector3(f.at.x, f.at.y if f.at.y > 0.6 else game.ground(f.at) if far < 60.0 else 0.1, f.at.z); w.yaw = f.yaw; w.play("idle" if f.v < 0.3 else "walk" if f.v < 2.6 else "run")
		f.say = maxf(0.0, f.say - dt); if f.say == 0.0 and "\n" in f.tag.text: f.tag.text = f.name
		f.tag.visible = seen and far < (120.0 if f.say > 0.0 else 55.0); f.tag.position = Vector3(f.at.x, y + {"walk": 2.1, "bus": 3.6, "minibus": 3.1}.get(f.kind, 2.25), f.at.z)
func near() -> Array: # the players close by, nearest first
	var l := []; for i in others: if others[i].here: l.append([others[i].at.distance_to(game.me()), i, others[i].name])
	l.sort_custom(func(a, b): return a[0] < b[0]); return l
func _notification(w: int) -> void:
	if w == NOTIFICATION_APPLICATION_PAUSED and ws: drop(); wait = 0.3
