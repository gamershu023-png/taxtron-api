class_name Radar extends Control
## The round map. The roads are drawn once, in metres, and then only moved and turned by the graphics chip; drawing every road again for each picture took more time than all the rest of the game's own work.
## What changes all the time (the way, marks, other players, trains, the arrow) lies in a second layer on top.
var hud: Hud; var game: Node; var roads := Control.new(); var top := Control.new(); var mat := ShaderMaterial.new(); var sc := 0.85; var done := false
const R := 92.0
func _init(h: Hud) -> void:
	hud = h; game = h.game; mouse_filter = MOUSE_FILTER_IGNORE; mat.shader = Shader.new(); mat.shader.code = "shader_type canvas_item; uniform vec2 mid; uniform float far; varying vec2 v; void vertex() { v = VERTEX; } void fragment() { COLOR.a *= clamp((far - distance(v, mid)) * 0.8, 0.0, 1.0); }"
	for c in [roads, top]: c.mouse_filter = MOUSE_FILTER_IGNORE; add_child(c)
	roads.material = mat; roads.draw.connect(lines); top.draw.connect(marks)
func lines() -> void:
	if game.trains: for w in game.trains.ways: var l := flat(w.line); if l.size() > 1: roads.draw_polyline(l, Color(0.45, 0.47, 0.50), 2.2, true)
	for big in [false, true]:
		for e in game.traffic.edges:
			var l := flat(e.p); if bool(e.major) == big and l.size() > 1: roads.draw_polyline(l, Color(0.86, 0.83, 0.74) if big else Color(0.62, 0.60, 0.54), 7.0 if big else 3.6, true)
static func flat(p: Variant) -> PackedVector2Array:
	var l := PackedVector2Array(); for q: Vector3 in p: if l.is_empty() or l[-1].distance_squared_to(Vector2(q.x, q.z)) > 0.01: l.append(Vector2(q.x, q.z))
	return l
func follow(dt: float) -> void:
	visible = game.playing and not hud.edit and game.traffic != null; if not visible: return
	if not done: done = true; roads.queue_redraw()
	modulate.a = 1.0 - clampf(game.fade, 0.0, 1.0); position = Vector2(112 + hud.safe.x, 112 + hud.safe.y); var me: Vector3 = game.me()
	sc = lerpf(sc, 0.62 if game.ride and absf(game.ride.speed) > 9 else 0.85, minf(dt * 3.0, 1.0)); var yaw: float = game.cam_yaw
	roads.rotation = yaw; roads.scale = Vector2(sc, sc); roads.position = -(Vector2(me.x, me.z) * sc).rotated(yaw); mat.set_shader_parameter("mid", Vector2(me.x, me.z)); mat.set_shader_parameter("far", R / sc); top.queue_redraw()
func marks() -> void:
	var me: Vector3 = game.me(); var yaw: float = game.cam_yaw; var r := R
	var to := func(p: Vector3) -> Vector2: return (Vector2(p.x - me.x, p.z - me.z) * sc).rotated(yaw)
	if game.trains:
		for t in game.trains.trains:
			if t.state == "far": continue
			var w: Dictionary = game.trains.ways[t.way]; var s := hud.clip(to.call(game.trains.at(w, maxf(t.s - t.l, 0.0), t.dir)), to.call(game.trains.at(w, minf(t.s, w.len), t.dir)), r); if s.size(): top.draw_line(s[0], s[1], Color(0.85, 0.30, 0.26), 3.6, true)
	for i in range(1, game.path.size()): var s := hud.clip(to.call(game.path[i - 1]), to.call(game.path[i]), r); if s.size(): top.draw_line(s[0], s[1], hud.GOLD, 4.0, true)
	for q in game.net.near(): var v: Vector2 = to.call(game.net.others[q[1]].at).limit_length(r - 3); top.draw_circle(v, 5.0, Color(0, 0, 0, 0.7)); top.draw_circle(v, 3.8, Color(0.95, 0.45, 0.75))
	for m in game.marks(): var v: Vector2 = to.call(m[0]).limit_length(r - 3); top.draw_circle(v, 7, Color(0, 0, 0, 0.7)); top.draw_circle(v, 5.5, m[1])
	var f := Vector2(sin(game.heading()), cos(game.heading())).rotated(yaw); var g := Vector2(f.y, -f.x); top.draw_colored_polygon(PackedVector2Array([f * 11, -f * 7 + g * 7, -f * 3, -f * 7 - g * 7]), Color.WHITE)
	top.draw_arc(Vector2.ZERO, r + 1, 0, TAU, 64, Color(hud.GOLD, 0.9), 2.5, true); var nn := Vector2(0, -1).rotated(yaw) * (r + 1); top.draw_circle(nn, 10, Color(0.1, 0.09, 0.08)); top.draw_string(hud.f2, nn + Vector2(-20, 6), "N", HORIZONTAL_ALIGNMENT_CENTER, 40, 15, hud.CREAM)
