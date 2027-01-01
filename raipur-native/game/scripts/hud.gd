class_name Hud extends Control
## Everything drawn over the picture while playing: thumb stick, pedals, buttons, map, money and messages.
var game: Node; var f1: Font = load("res://data/font/mukta.ttf"); var f2: Font = load("res://data/font/baloo.ttf"); var stick := Vector2.ZERO; var base := Vector2.ZERO; var knob := Vector2.ZERO; var stick_id := -1; var look := Vector2.ZERO; var look_id := -1; var held := {}; var tapped: Array = []; var msg := ""; var msg_t := 0.0; var sub := ""; var task := ""; var toast: Array = []; var safe := Vector4.ZERO; var compass := 0.0
const INK := Color(0.06, 0.05, 0.05, 0.58); const CREAM := Color(0.98, 0.94, 0.86); const GOLD := Color(0.97, 0.72, 0.16)
func _ready() -> void:
	set_anchors_and_offsets_preset(PRESET_FULL_RECT); mouse_filter = MOUSE_FILTER_IGNORE; var a := DisplayServer.get_display_safe_area(); var w := DisplayServer.window_get_size()
	if OS.has_feature("mobile") and w.x > 0: var k := get_viewport_rect().size.x / w.x; safe = Vector4(a.position.x * k, a.position.y * k, maxf(0, w.x - a.end.x) * k, maxf(0, w.y - a.end.y) * k)
func buttons() -> Array: # name, centre, radius
	var s := size; var r := s.x - 40.0 - safe.z; var b := s.y - 36.0 - safe.w; var o := [["pause", Vector2(r - 8, 40 + safe.y), 30.0]]
	if game.net.live: o.append(["say", Vector2(r - 8, 112 + safe.y), 30.0])
	if game.ride: o += [["gas", Vector2(r - 62, b - 86), 76.0], ["brake", Vector2(r - 232, b - 54), 58.0], ["horn", Vector2(r - 206, b - 184), 40.0], ["hand", Vector2(r - 20, b - 228), 38.0], ["exit", Vector2(r - 112, b - 258), 38.0]]
	else:
		if game.near_ride: o.append(["enter", Vector2(r - 70, b - 90), 66.0])
		o.append(["run", Vector2(r - (214 if game.near_ride else 62), b - 62), 50.0])
	return o
func _input(e: InputEvent) -> void:
	if not game.playing: return
	if e is InputEventScreenTouch:
		var p: Vector2 = e.position
		if e.pressed:
			for q in buttons():
				if p.distance_to(q[1]) < q[2] * 1.18: held[e.index] = q[0]; tapped.append(q[0]); return
			if p.x < size.x * 0.45 and p.y > size.y * 0.28 and stick_id < 0: stick_id = e.index; base = Vector2(maxf(p.x, 110 + safe.x), minf(p.y, size.y - 110)); knob = p; aim()
			elif look_id < 0: look_id = e.index
		else:
			held.erase(e.index)
			if e.index == stick_id: stick_id = -1; stick = Vector2.ZERO
			if e.index == look_id: look_id = -1
	elif e is InputEventScreenDrag:
		if e.index == stick_id: knob = e.position; aim()
		elif e.index == look_id: look += e.relative
		elif held.has(e.index) and held[e.index] in ["gas", "brake"]:
			for q in buttons(): if q[0] in ["gas", "brake"] and e.position.distance_to(q[1]) < q[2] * 1.2: held[e.index] = q[0]
func aim() -> void: stick = ((knob - base) / 78.0).limit_length(1.0)
func down(n: String) -> bool: return held.values().has(n)
func take(n: String) -> bool:
	var h := tapped.has(n); tapped.erase(n); return h
func clear() -> void: held.clear(); tapped.clear(); stick_id = -1; look_id = -1; stick = Vector2.ZERO
func say(t: String, s := "", secs := 3.5) -> void: msg = t; sub = s; msg_t = secs
func add_toast(t: String) -> void: toast.append([t, 2.4])
func _process(dt: float) -> void:
	msg_t -= dt
	for i in range(toast.size() - 1, -1, -1): toast[i][1] -= dt; if toast[i][1] < 0: toast.remove_at(i)
	queue_redraw()
func text(f: Font, p: Vector2, t: String, sz: int, c: Color, al := 0, w := -1.0) -> void:
	var l := f.get_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x; var q := p - Vector2(l * 0.5 * al, 0); draw_string_outline(f, q, t, HORIZONTAL_ALIGNMENT_LEFT, w, sz, 6, Color(0, 0, 0, 0.55)); draw_string(f, q, t, HORIZONTAL_ALIGNMENT_LEFT, w, sz, c)
func knobs(p: Vector2, r: float, on: bool) -> void: draw_circle(p, r, Color(0.06, 0.05, 0.05, 0.62 if on else 0.42)); draw_arc(p, r, 0, TAU, 48, GOLD if on else Color(1, 1, 1, 0.55), 2.5, true)
func _draw() -> void:
	if not game.playing: return
	for q in buttons():
		var on: bool = down(q[0]); var p: Vector2 = q[1]; var r: float = q[2]; knobs(p, r, on); var c := CREAM
		match q[0]:
			"gas": draw_polyline(PackedVector2Array([p + Vector2(-20, 12), p + Vector2(0, -10), p + Vector2(20, 12)]), c, 7, true); draw_polyline(PackedVector2Array([p + Vector2(-20, -8), p + Vector2(0, -30), p + Vector2(20, -8)]), c, 7, true); text(f1, p + Vector2(0, 48), "चलो", 22, c, 1)
			"brake": draw_rect(Rect2(p - Vector2(20, 22), Vector2(40, 30)), c, false, 5); text(f1, p + Vector2(0, 36), "ब्रेक", 20, c, 1)
			"horn": draw_colored_polygon(PackedVector2Array([p + Vector2(-16, -6), p + Vector2(-4, -6), p + Vector2(12, -17), p + Vector2(12, 17), p + Vector2(-4, 6), p + Vector2(-16, 6)]), c); draw_arc(p + Vector2(12, 0), 11, -0.9, 0.9, 10, c, 3, true)
			"hand": draw_arc(p, 17, 0, TAU, 24, c, 4, true); text(f2, p + Vector2(0, 8), "P", 24, c, 1)
			"exit": text(f1, p + Vector2(0, 8), "उतरो", 21, c, 1)
			"enter": text(f1, p + Vector2(0, 2), "बैठो", 30, c, 1); text(f1, p + Vector2(0, 28), game.near_ride.k.hi, 19, GOLD, 1)
			"say": draw_rect(Rect2(p + Vector2(-15, -13), Vector2(30, 19)), c, false, 3); draw_polyline(PackedVector2Array([p + Vector2(-6, 6), p + Vector2(-9, 15), p + Vector2(3, 6)]), c, 3, true); text(f2, p + Vector2(-46, 8), str(maxi(1, game.net.total)), 22, GOLD, 2)
			"run": text(f1, p + Vector2(0, 8), "दौड़ो", 23, c, 1)
			"pause": draw_rect(Rect2(p + Vector2(-10, -12), Vector2(7, 24)), c); draw_rect(Rect2(p + Vector2(3, -12), Vector2(7, 24)), c)
	var b := base if stick_id >= 0 else Vector2(140 + safe.x, size.y - 138 - safe.w); knobs(b, 78, false); var k := b + stick * 62.0; draw_circle(k, 34, Color(0.98, 0.94, 0.86, 0.75 if stick_id >= 0 else 0.4))
	if game.ride: text(f1, b + Vector2(0, -88), "", 18, CREAM, 1); draw_polyline(PackedVector2Array([b + Vector2(-58, -9), b + Vector2(-68, 0), b + Vector2(-58, 9)]), CREAM, 4, true); draw_polyline(PackedVector2Array([b + Vector2(58, -9), b + Vector2(68, 0), b + Vector2(58, 9)]), CREAM, 4, true)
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
