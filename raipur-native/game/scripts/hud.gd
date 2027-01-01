class_name Hud extends Control
## Everything drawn over the picture while playing: the controls, map, money and messages.
## Driving has three ways (Q.setting "drive"): "pads" two steering buttons, "wheel" a wheel to turn with the thumb, "tilt" the phone itself.
## Pedals and steering are taken from a whole corner of the screen, so a thumb need not hit the drawn button; it may slide from one to the other.
var game: Node; var f1: Font = load("res://data/font/mukta.ttf"); var f2: Font = load("res://data/font/baloo.ttf"); var stick := Vector2.ZERO; var base := Vector2.ZERO; var knob := Vector2.ZERO; var stick_id := -1; var look := Vector2.ZERO; var look_id := -1; var held := {}; var tapped: Array = []; var msg := ""; var msg_t := 0.0; var sub := ""; var task := ""; var toast: Array = []; var safe := Vector4.ZERO; var compass := 0.0
var u := 1.0; var way := "pads"; var auto_gas := false; var mirror := false; var moved := {}      # size of everything, way of driving, and what the player moved by hand
var steer := 0.0; var turn := 0.0; var gas := 0.0; var going := false; var tilt_sign := -1.0      # steer: wanted, turn and gas: softened, going: automatic gas is on
var tip := {}      # what the guide says now
var edit := false; var edit_id := -1; var edit_n := ""; var tick := 0
const INK := Color(0.06, 0.05, 0.05, 0.58); const CREAM := Color(0.98, 0.94, 0.86); const GOLD := Color(0.97, 0.72, 0.16)
func _ready() -> void:
	set_anchors_and_offsets_preset(PRESET_FULL_RECT); mouse_filter = MOUSE_FILTER_IGNORE; choose(); measure()
## what the settings say
func choose() -> void:
	way = str(Q.setting("drive", "pads")); if not way in ["pads", "wheel", "tilt"]: way = "pads"
	auto_gas = Q.setting("auto_gas", false) == true; mirror = Q.setting("mirror", false) == true; var m: Variant = Q.setting("moved", {}); moved = {}
	if m is Dictionary: for k in m: if m[k] is Vector2 and m[k].is_finite(): moved[k] = m[k]
## the notch, and the size of a thumb: a button is as wide on a tablet as on a phone
func measure() -> void:
	var w := DisplayServer.window_get_size(); var s := size; if w.x < 1 or s.x < 1: return
	var k := s.x / w.x; safe = Vector4.ZERO
	if OS.has_feature("mobile"):
		var a := DisplayServer.get_display_safe_area(); safe = Vector4(maxf(0, a.position.x), maxf(0, a.position.y), maxf(0, w.x - a.end.x), maxf(0, w.y - a.end.y)) * k
	var mm := 25.4 / maxf(60.0, DisplayServer.screen_get_dpi()) / k if OS.has_feature("mobile") else 0.094; var big: Variant = Q.setting("size", 1.0); u = clampf(0.094 / mm, 0.55, 1.15) * clampf(float(big) if big is float or big is int else 1.0, 0.8, 1.3)
func flip(p: Vector2) -> Vector2: return Vector2(size.x - p.x, p.y) if mirror else p
## where a control stands: its own corner, plus what the player moved it by, never off the screen
func spot(n: String, p: Vector2, r: float) -> Vector2:
	var q: Vector2 = flip(p) + moved.get(n, Vector2.ZERO); return Vector2(clampf(q.x, r * 0.7, size.x - r * 0.7), clampf(q.y, r * 0.7, size.y - r * 0.7))
func buttons() -> Array: # name, centre, radius
	var s := size; var side := maxf(safe.x, safe.z); var r := s.x - 34.0 * u - side; var b := s.y - 30.0 * u - safe.w; var o := [["pause", Vector2(s.x - 48.0 - safe.z, 40 + safe.y), 30.0]]
	if game.net.live and not edit: o.append(["say", Vector2(s.x - 48.0 - safe.z, 112 + safe.y), 30.0])
	var at := func(n: String, x: float, y: float, q: float) -> void: o.append([n, spot(n, Vector2(x, y), q * u), q * u])
	if game.ride or edit:
		at.call("gas", r - 74 * u, b - 92 * u, 80.0)
		if way == "tilt": at.call("brake", s.x - r + 80 * u, b - 92 * u, 80.0)
		else: at.call("brake", r - 244 * u, b - 64 * u, 64.0)
		at.call("horn", r - 196 * u, b - 190 * u, 40.0); at.call("hand", r - 20 * u, b - 226 * u, 38.0)
		if edit or absf(game.ride.speed) < 2.5: at.call("exit", r - 112 * u, b - 262 * u, 40.0)
	elif game.near_ride: at.call("enter", r - 74 * u, b - 96 * u, 72.0)
	return o
func wheel_at() -> Vector2: return spot("steer", Vector2((180.0 if way == "pads" else 150.0) * u + maxf(safe.x, safe.z), size.y - (118.0 if way == "pads" else 150.0) * u - safe.w), 120.0 * u)
func stick_at() -> Vector2: return spot("stick", Vector2(150 * u + maxf(safe.x, safe.z), size.y - 150 * u - safe.w), 90.0 * u)
func thumb_side(p: Vector2) -> bool: var x := flip(p).x; return x < size.x * 0.46 and p.y > size.y * 0.30
func pedal(p: Vector2, far: float) -> String:
	var n := ""; var d := far
	for q in buttons(): if q[0] in ["gas", "brake"]: var e: float = p.distance_to(q[1]) / q[2]; if e < d: d = e; n = q[0]
	return n
func _input(e: InputEvent) -> void:
	if edit: arrange(e); return
	if not game.playing: return
	if e is InputEventScreenTouch:
		var p: Vector2 = e.position
		if e.pressed:
			var best := ""; var bd := 1.22
			for q in buttons(): var d: float = p.distance_to(q[1]) / q[2]; if d < bd: bd = d; best = q[0]
			if best == "" and game.ride: best = pedal(p, 1.75)
			if best != "": held[e.index] = best; tapped.append(best); going = going or best == "gas"
			elif thumb_side(p) and stick_id < 0 and not (game.ride and way == "tilt"):
				stick_id = e.index; knob = p
				if game.ride: base = p if way == "wheel" else wheel_at()
				else: base = p
				aim()
			elif look_id < 0: look_id = e.index
		else:
			held.erase(e.index)
			if e.index == stick_id: stick_id = -1; stick = Vector2.ZERO; steer = 0.0
			if e.index == look_id: look_id = -1
	elif e is InputEventScreenDrag:
		if e.index == stick_id: knob = e.position; aim()
		elif e.index == look_id: look += e.relative / maxf(u, 0.6)
		elif held.has(e.index) and held[e.index] in ["gas", "brake"]: var n := pedal(e.position, 2.2); if n != "": held[e.index] = n; going = going or n == "gas"
func aim() -> void:
	var d := knob - base
	if game.ride:
		if way == "pads": steer = signf(d.x) * clampf(absf(d.x) / (85.0 * u), 0.55, 1.0) if absf(d.x) > 8.0 * u else 0.0
		else:
			var full := 120.0 * u; if absf(d.x) > full: base.x = knob.x - signf(d.x) * full                # the wheel waits at its end, and comes back at once
			d = knob - base; var x := clampf(d.x / full, -1, 1); steer = signf(x) * pow(absf(x), 1.3) if absf(x) > 0.05 else 0.0
		return
	var r := 84.0 * u; if d.length() > r * 1.25: base = knob - d.limit_length(r * 1.25); d = knob - base                                     # the stick follows the thumb
	stick = (d / r).limit_length(1.0); if stick.length() < 0.12: stick = Vector2.ZERO
func running() -> bool: return stick.length() > 0.92
## softened controls of the vehicle, once for every picture
func drive(dt: float, v: float) -> Dictionary:
	var want := steer
	if way == "tilt":
		var g := Input.get_gravity(); if g.length() < 2.0: g = Input.get_accelerometer()
		if g.length() > 2.0:
			if absf(g.y) > 1.5: tilt_sign = signf(g.y)
			var a := asin(clampf(-tilt_sign * g.x / g.length(), -1, 1)); var x := clampf((absf(a) - 0.035) / 0.42, 0, 1); want = signf(a) * pow(x, 1.15)
	var pad := Input.get_joy_axis(0, JOY_AXIS_LEFT_X); if absf(pad) > 0.15: want = pad
	var key := Input.get_axis("ui_left", "ui_right"); if want == 0.0 and key != 0.0: want = key
	turn = move_toward(turn, want, dt * (7.0 if absf(want) < absf(turn) or want * turn < 0.0 else 3.6 if way == "pads" else 9.0))
	var b := maxf(1.0 if down("brake") or Input.is_action_pressed("ui_down") and pad == 0.0 else 0.0, Input.get_joy_axis(0, JOY_AXIS_TRIGGER_LEFT)); var t := maxf(1.0 if down("gas") or Input.is_action_pressed("ui_up") and pad == 0.0 else 0.0, Input.get_joy_axis(0, JOY_AXIS_TRIGGER_RIGHT))
	if b > 0.1 and absf(v) < 0.8: going = false                                                                                  # braked to a stop: it waits for the gas
	if auto_gas and going and b < 0.1 and t < 0.1 and not down("hand"): t = clampf((10.0 - v) * 0.5, 0, 0.8)                        # automatic gas keeps about 36 km/h
	gas = move_toward(gas, t, dt * (4.0 if t > gas else 9.0)); return {"steer": -turn, "gas": gas, "brake": b, "hand": down("hand")}
## moving the controls: a finger takes the nearest one
func arrange(e: InputEvent) -> void:
	if e is InputEventScreenTouch:
		if not e.pressed: edit_id = -1 if e.index == edit_id else edit_id; return
		for i in 2: if Rect2(size.x * 0.5 - 250 + i * 260, 92, 240, 62).has_point(e.position): edit_done(i == 1); return
		var bd := 1.3; edit_n = ""
		for q in buttons() + ([["steer", wheel_at(), 130.0 * u]] if way != "tilt" else []): var d: float = e.position.distance_to(q[1]) / q[2]; if d < bd and q[0] != "pause": bd = d; edit_n = q[0]
		edit_id = e.index if edit_n != "" else -1
	elif e is InputEventScreenDrag and e.index == edit_id: moved[edit_n] = (moved.get(edit_n, Vector2.ZERO) + e.relative).clamp(-size, size)
	get_viewport().set_input_as_handled()
func edit_done(reset: bool) -> void:
	if reset: moved = {}; return
	Q.store("moved", moved); edit = false; game.menu.show(); game.menu.controls(game.menu.back_to)
func down(n: String) -> bool: return held.values().has(n)
func take(n: String) -> bool:
	var h := tapped.has(n); tapped.erase(n); return h
func clear() -> void: held.clear(); tapped.clear(); stick_id = -1; look_id = -1; stick = Vector2.ZERO; steer = 0.0; turn = 0.0; gas = 0.0; going = false
func say(t: String, s := "", secs := 3.5) -> void: msg = t; sub = s; msg_t = secs
func add_toast(t: String) -> void: toast.append([t, 2.4])
func _process(dt: float) -> void:
	msg_t -= dt
	for i in range(toast.size() - 1, -1, -1): toast[i][1] -= dt; if toast[i][1] < 0: toast.remove_at(i)
	tick += 1; if tick % 5 == 0 and game.playing and game.ride and OS.is_debug_build(): game.note("turn %.1f speed %.0f" % [turn, game.ride.speed])
	if tick % 45 == 1: measure()                                                             # the phone may be turned the other way round
	queue_redraw()
func text(f: Font, p: Vector2, t: String, sz: int, c: Color, al := 0, w := -1.0) -> void:
	var l := f.get_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x; var q := p - Vector2(l * 0.5 * al, 0); draw_string_outline(f, q, t, HORIZONTAL_ALIGNMENT_LEFT, w, sz, 6, Color(0, 0, 0, 0.55)); draw_string(f, q, t, HORIZONTAL_ALIGNMENT_LEFT, w, sz, c)
func knobs(p: Vector2, r: float, on: bool) -> void:
	draw_circle(p, r, Color(0.06, 0.05, 0.05, 0.62 if on else 0.40)); draw_arc(p, r, 0, TAU, 48, GOLD if on else Color(1, 1, 1, 0.55), 2.5, true); if on: draw_circle(p, r - 5, Color(GOLD, 0.16))
func chevron(p: Vector2, d: float, k: float, c: Color) -> void: draw_polyline(PackedVector2Array([p + Vector2(-d * 14, -24) * k, p + Vector2(d * 12, 0) * k, p + Vector2(-d * 14, 24) * k]), c, 8 * k, true)
func line(p: Vector2, q: Array, k: float, c: Color, w := 7.0) -> void: draw_polyline(PackedVector2Array(q.map(func(v): return p + v * k)), c, w * k, true)
func _draw() -> void:
	if edit:
		draw_rect(Rect2(Vector2.ZERO, size), Color(0, 0, 0, 0.35)); text(f1, Vector2(size.x * 0.5, 60), "उँगली से बटन खिसकाओ", 28, CREAM, 1)
		for i in 2: var q := Rect2(size.x * 0.5 - 250 + i * 260, 92, 240, 62); draw_rect(q, INK); draw_rect(q, GOLD, false, 2.5); text(f1, q.get_center() + Vector2(0, 9), ["ठीक है", "पहले जैसा"][i], 26, CREAM, 1)
		controls(); return
	if not game.playing: return
	controls(); guide()
func guide() -> void:
	if tip.is_empty(): return
	var p := Vector2.ZERO; var r := 0.0; var n: String = tip.on
	for q in buttons(): if q[0] == n: p = q[1]; r = q[2]
	if n == "stick": p = stick_at(); r = 84 * u
	elif n == "steer" and way != "tilt": p = wheel_at(); r = (160.0 if way == "pads" else 112.0) * u
	if r > 0.0: var k := fmod(Time.get_ticks_msec() / 900.0, 1.0); draw_arc(p, r + 8 + k * 26, 0, TAU, 64, Color(GOLD, 1.0 - k), 5, true); draw_arc(p, r + 6, 0, TAU, 64, GOLD, 3.5, true)
	var w := maxf(f1.get_string_size(tip.text, HORIZONTAL_ALIGNMENT_LEFT, -1, 32).x, f1.get_string_size(tip.sub, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x) + 56; var b := Rect2(size.x * 0.5 - w / 2, 96 + safe.y, w, 58 if tip.sub == "" else 90); draw_rect(b, Color(INK, 0.72)); draw_rect(Rect2(b.position, Vector2(5, b.size.y)), GOLD); text(f1, Vector2(size.x * 0.5, b.position.y + 40), tip.text, 32, CREAM, 1); text(f1, Vector2(size.x * 0.5, b.position.y + 74), tip.sub, 22, GOLD, 1)
func controls() -> void:
	for q in buttons():
		var on: bool = down(q[0]) or edit and edit_id >= 0 and edit_n == q[0]; var p: Vector2 = q[1]; var r: float = q[2]; var c := CREAM; var k := u; knobs(p, r, on)
		match q[0]:
			"gas": line(p, [Vector2(-20, 10), Vector2(0, -12), Vector2(20, 10)], k, c); line(p, [Vector2(-20, -10), Vector2(0, -32), Vector2(20, -10)], k, c); text(f1, p + Vector2(0, 46) * k, "ऑटो गैस" if auto_gas and going and not on else "चलो", int(22 * k), GOLD if auto_gas and going else c, 1)
			"brake": var rev: bool = not edit and game.ride and game.ride.speed < 0.6; line(p, [Vector2(-20, -18), Vector2(0, 4), Vector2(20, -18)] if rev else [Vector2(-20, -24), Vector2(20, -24), Vector2(20, 2), Vector2(-20, 2), Vector2(-20, -24), Vector2(20, -24)], k, c, 6.0); text(f1, p + Vector2(0, 32) * k, "पीछे" if rev else "ब्रेक", int(21 * k), c, 1)
			"horn": draw_colored_polygon(PackedVector2Array([Vector2(-16, -6), Vector2(-4, -6), Vector2(12, -17), Vector2(12, 17), Vector2(-4, 6), Vector2(-16, 6)].map(func(v): return p + v * k)), c); draw_arc(p + Vector2(12, 0) * k, 11 * k, -0.9, 0.9, 10, c, 3, true)
			"hand": draw_arc(p, 17 * k, 0, TAU, 24, c, 4 * k, true); text(f2, p + Vector2(0, 8) * k, "P", int(24 * k), c, 1)
			"exit": text(f1, p + Vector2(0, 8) * k, "उतरो", int(21 * k), c, 1)
			"enter": text(f1, p + Vector2(0, 2) * k, "बैठो", int(32 * k), c, 1); text(f1, p + Vector2(0, 30) * k, game.near_ride.k.hi, int(20 * k), GOLD, 1)
			"say": draw_rect(Rect2(p + Vector2(-15, -13), Vector2(30, 19)), c, false, 3); draw_polyline(PackedVector2Array([p + Vector2(-6, 6), p + Vector2(-9, 15), p + Vector2(3, 6)]), c, 3, true); text(f2, p + Vector2(-46, 8), str(maxi(1, game.net.total)), 22, GOLD, 2)
			"pause": draw_rect(Rect2(p + Vector2(-10, -12), Vector2(7, 24)), c); draw_rect(Rect2(p + Vector2(3, -12), Vector2(7, 24)), c)
	if game.ride or edit:
		var c := wheel_at()
		match way:
			"pads": for d in [-1.0, 1.0]: var p := c + Vector2(d * 82 * u, 0); knobs(p, 74 * u, steer * d > 0.0); chevron(p, d, u * 1.15, CREAM)
			"wheel":
				var r := 104 * u; var a := turn * 1.5; var k := Color(CREAM, 0.9 if stick_id >= 0 else 0.6); draw_circle(c, r, Color(0.06, 0.05, 0.05, 0.36)); draw_arc(c, r - 9 * u, 0, TAU, 56, Color(0.10, 0.09, 0.09, 0.85), 19 * u, true); draw_arc(c, r, 0, TAU, 56, k, 2.5, true); draw_arc(c, r - 18 * u, 0, TAU, 56, Color(k, 0.5), 1.5, true)
				for s in [0.0, PI, PI * 0.5]: var d := Vector2.from_angle(a + s); draw_line(c + d * 24 * u, c + d * (r - 18 * u), Color(0.14, 0.12, 0.12, 0.9), 15 * u, true); draw_line(c + d * 24 * u, c + d * (r - 18 * u), Color(k, 0.45), 2, true)
				draw_circle(c, 27 * u, Color(0.12, 0.10, 0.10, 0.95)); draw_arc(c, 27 * u, 0, TAU, 32, GOLD, 2.5, true); draw_arc(c, r - 9 * u, a - PI * 0.5 - 0.10, a - PI * 0.5 + 0.10, 8, GOLD, 19 * u, true)
			"tilt": if not edit: var p := Vector2(size.x * 0.5, size.y - 96 - safe.w); draw_rect(Rect2(p - Vector2(90, 4), Vector2(180, 8)), INK); draw_circle(p + Vector2(turn * 84, 0), 9, GOLD)
	else:
		var on := stick_id >= 0; var c := base if on else stick_at(); knobs(c, 84 * u, running()); draw_circle(c + stick * 62 * u, 36 * u, Color(0.98, 0.94, 0.86, 0.8 if on else 0.4)); if running(): text(f1, c + Vector2(0, -98) * u, "दौड़", int(22 * u), GOLD, 1)
	if edit: return
	map(Vector2(112 + safe.x, 112 + safe.y), 92.0)
	text(f2, Vector2(size.x - 92 - safe.z, 50 + safe.y), "₹%d" % int(game.shown_money), 34, GOLD, 2)
	if game.ride: text(f2, Vector2(size.x * 0.5, size.y - 26 - safe.w), "%d" % int(absf(game.ride.speed) * 3.6), 52, CREAM, 1); text(f1, Vector2(size.x * 0.5 + 42, size.y - 28 - safe.w), "km/h", 18, CREAM)
	if task != "": text(f1, Vector2(size.x * 0.5, 40 + safe.y), task, 25, CREAM, 1)
	if game.job_time >= 0.0: var w := 220.0; var x := size.x * 0.5 - w / 2; draw_rect(Rect2(x, 52 + safe.y, w, 8), INK); draw_rect(Rect2(x, 52 + safe.y, w * clampf(game.job_time, 0, 1), 8), GOLD if game.job_time > 0.3 else Color(0.9, 0.3, 0.2))
	if msg_t > 0.0: var a := clampf(msg_t, 0, 1); text(f2, Vector2(size.x * 0.5, size.y * 0.30), msg, 42, Color(CREAM, a), 1); text(f1, Vector2(size.x * 0.5, size.y * 0.30 + 38), sub, 25, Color(GOLD, a), 1)
	for i in toast.size(): text(f2, Vector2(size.x * 0.5, size.y * 0.45 - (2.4 - toast[i][1]) * 26 + i * 34), toast[i][0], 30, Color(GOLD, clampf(toast[i][1], 0, 1)), 1)
	if game.fade > 0.0: draw_rect(Rect2(Vector2.ZERO, size), Color(0, 0, 0, game.fade)); if game.fade_text != "": text(f2, size * 0.5, game.fade_text, 46, Color(CREAM, game.fade), 1)
func map(c: Vector2, r: float) -> void:
	draw_circle(c, r + 4, Color(0.05, 0.05, 0.05, 0.75)); draw_circle(c, r, Color(0.20, 0.20, 0.17, 0.92)); var me: Vector3 = game.me(); var yaw: float = game.cam_yaw; var sc := 0.62 if game.ride and absf(game.ride.speed) > 9 else 0.85
	var to := func(p: Vector3) -> Vector2: var d := Vector2(p.x - me.x, p.z - me.z).rotated(yaw) * sc; return d
	if game.trains:                                                                # railway lines, and the trains on them in red
		for w in game.trains.ways:
			var q: PackedVector3Array = w.line
			for i in range(1, q.size()): var s := clip(to.call(q[i - 1]), to.call(q[i]), r); if s.size(): draw_line(c + s[0], c + s[1], Color(0.45, 0.47, 0.50), 1.6, true)
		for t in game.trains.trains:
			if t.state == "far": continue
			var w: Dictionary = game.trains.ways[t.way]; var s := clip(to.call(game.trains.at(w, maxf(t.s - t.l, 0.0), t.dir)), to.call(game.trains.at(w, minf(t.s, w.len), t.dir)), r); if s.size(): draw_line(c + s[0], c + s[1], Color(0.85, 0.30, 0.26), 3.6, true)
	for e in game.traffic.edges:
		var l := PackedVector2Array(); var last := Vector2.ZERO; var inl := false
		for i in e.p.size():
			var v: Vector2 = to.call(e.p[i])
			if i: var s := clip(last, v, r); if s.size(): draw_line(c + s[0], c + s[1], Color(0.86, 0.83, 0.74) if e.major else Color(0.62, 0.60, 0.54), 5.0 if e.major else 2.6, true)
			last = v
	for i in range(1, game.path.size()): var s := clip(to.call(game.path[i - 1]), to.call(game.path[i]), r); if s.size(): draw_line(c + s[0], c + s[1], GOLD, 4.0, true)
	for q in game.net.near(): var v: Vector2 = to.call(game.net.others[q[1]].at); draw_circle(c + v.limit_length(r - 3), 5.0, Color(0, 0, 0, 0.7)); draw_circle(c + v.limit_length(r - 3), 3.8, Color(0.95, 0.45, 0.75))
	for m in game.marks(): var v: Vector2 = to.call(m[0]); draw_circle(c + v.limit_length(r - 3), 7, Color(0, 0, 0, 0.7)); draw_circle(c + v.limit_length(r - 3), 5.5, m[1])
	var f := Vector2(sin(game.heading()), cos(game.heading())).rotated(yaw); var g := Vector2(f.y, -f.x); draw_colored_polygon(PackedVector2Array([c + f * 11, c - f * 7 + g * 7, c - f * 3, c - f * 7 - g * 7]), Color.WHITE)
	draw_arc(c, r + 1, 0, TAU, 64, Color(GOLD, 0.9), 2.5, true); var nn := Vector2(0, -1).rotated(yaw) * (r + 1); draw_circle(c + nn, 10, Color(0.1, 0.09, 0.08)); text(f2, c + nn + Vector2(0, 6), "N", 15, CREAM, 1)
func clip(a: Vector2, b: Vector2, r: float) -> Array:
	var ia := a.length() < r; var ib := b.length() < r; if ia and ib: return [a, b]
	var d := b - a; var A := d.dot(d); if A < 0.0001: return []
	var B := 2 * a.dot(d); var C := a.dot(a) - r * r; var q := B * B - 4 * A * C; if q <= 0: return []
	q = sqrt(q); var t0 := maxf(0, (-B - q) / (2 * A)); var t1 := minf(1, (-B + q) / (2 * A)); if t0 >= t1: return []
	return [a + d * t0, a + d * t1]
