class_name Signals extends Node3D
## Traffic lights. They stand where the map has them (kit piece "signal"); each rules the lane it looks at. Lights round one junction share a clock: one direction goes, then the other.
const GO := 15.0; const AMBER := 3.0; const CLEAR := 2.0; const HALF := GO + AMBER + CLEAR; const HEADS := [Vector3(-0.13, 5.1, 3.5), Vector3(-0.13, 3.1, 0.15)]; const COL := [Color(1.0, 0.10, 0.05), Color(1.0, 0.55, 0.05), Color(0.08, 1.0, 0.35)]
var tr: Traffic; var all: Array = []; var by := {}; var clock := 4.0; var lamps: MultiMesh; var was := {}; var drawn := -1
func setup(t: Traffic, poles: Array) -> void:
	tr = t; var centre: Array = []
	for p: Transform3D in poles:
		var d: Vector3 = p.basis.x.normalized(); var at: Vector3 = p.origin + p.basis.z.normalized() * 2.2; var bd := 9.0; var hit := []      # the lane under the arm and the way its drivers go
		for i in tr.edges.size():
			var e: Dictionary = tr.edges[i]; if e.fly: continue
			for k in e.p.size() - 1:
				var c := Geometry3D.get_closest_point_to_segment(at, e.p[k], e.p[k + 1]); var q := Vector2(c.x - at.x, c.z - at.z).length(); var go: float = (e.p[k + 1] - e.p[k]).normalized().dot(d)
				if absf(go) < 0.7 or go < 0.0 and e.ow or q >= bd: continue
				bd = q; var s: float = e.l[k] + c.distance_to(e.p[k]); hit = [i, 1 if go > 0.0 else -1, s if go > 0.0 else e.len - s]
		if hit.is_empty(): all.append({"p": p, "at": p.origin, "d": d, "j": -1, "odd": false}); continue
		var j := -1
		for o in all: if o.j >= 0 and o.at.distance_to(p.origin) < 68.0: j = o.j
		if j < 0: j = centre.size(); centre.append([p.origin, d])
		var o := {"p": p, "at": p.origin, "d": d, "j": j, "odd": absf(d.dot(centre[j][1])) < 0.7, "e": hit[0], "dir": hit[1], "s": maxf(0.5, hit[2] - 1.5)}; all.append(o); by.get_or_add([hit[0], hit[1]], []).append(o)
	var disc := CylinderMesh.new(); disc.top_radius = 0.118; disc.bottom_radius = 0.118; disc.height = 0.02; disc.radial_segments = 14; disc.rings = 0; disc.cap_bottom = false; var m := StandardMaterial3D.new(); m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; m.vertex_color_use_as_albedo = true; m.disable_receive_shadows = true; disc.material = m
	if OS.get_cmdline_user_args().has("--lights=1"): print("poles ", all.map(func(o): return [o.at.snapped(Vector3.ONE), o.d.snapped(Vector3.ONE * 0.1), o.j, o.odd, o.has("e")]))
	lamps = MultiMesh.new(); lamps.transform_format = MultiMesh.TRANSFORM_3D; lamps.use_colors = true; lamps.mesh = disc; lamps.instance_count = all.size() * 2; var v := MultiMeshInstance3D.new(); v.multimesh = lamps; v.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(v)
	for o in all:
		var l := Label3D.new(); l.font_size = 44; l.pixel_size = 0.009; l.outline_size = 0; l.double_sided = false; l.modulate = COL[0]; l.visibility_range_end = 60.0; l.transform = o.p * Transform3D(Basis(Vector3.UP, -PI / 2), HEADS[0] + Vector3(-0.02, 0.86, 0)); add_child(l); o.num = l
## 0 red, 1 amber, 2 green, and the seconds until it changes
func state(o: Dictionary) -> Array:
	if o.j < 0: return [1 if fmod(clock, 1.0) < 0.5 else 3, 0]                             # belongs to no lane: blinks amber
	var t := fmod(clock + o.j * 7.0 + (HALF if o.odd else 0.0), HALF * 2.0)
	return [2, GO - t] if t < GO else [1, GO + AMBER - t] if t < GO + AMBER else [0, HALF * 2.0 - t]
func tick(dt: float) -> void:
	clock += dt; if int(clock * 2.0) == drawn: return
	drawn = int(clock * 2.0)
	for i in all.size():
		var o: Dictionary = all[i]; var s := state(o)
		for h in 2:
			var c: Color = COL[s[0]] if s[0] < 3 else Color(0.1, 0.06, 0.02); lamps.set_instance_transform(i * 2 + h, o.p * Transform3D(Basis(Vector3(0, 0, 1), PI / 2), HEADS[h] + Vector3(0, 0.33 - 0.33 * mini(s[0], 2) if s[0] < 3 else 0.0, 0))); lamps.set_instance_color(i * 2 + h, c)
		o.num.text = str(ceili(s[1])) if s[0] != 1 else ""; o.num.modulate = COL[mini(s[0], 2)]
## metres to a stop line that must not be crossed now, or 99: `left` is what remains of the lane before this one
func stop(e: int, dir: int, s: float, v: float, before := 0.0) -> float:
	var r := 99.0
	for o in by.get([e, dir], []):
		var gap: float = o.s - s + before; if gap < -0.6 or gap > 40.0: continue
		var c: int = state(o)[0]; if c == 0 or c == 1 and gap > v * v / 7.0: r = minf(r, maxf(gap, 0.0))
	return r
## the player has just driven over a red one
func jumped(at: Vector3, v: Vector3) -> bool:
	for i in all.size():
		var o: Dictionary = all[i]; if o.j < 0: continue
		var w: Vector3 = at - o.at; var side: float = w.dot(o.p.basis.z); var f: float = w.dot(o.d); var old: float = was.get(i, f); was[i] = f
		if old < 0.0 and f >= 0.0 and f < 3.0 and side > 0.0 and side < 7.5 and v.dot(o.d) > 1.5 and state(o)[0] == 0: return true
	return false
