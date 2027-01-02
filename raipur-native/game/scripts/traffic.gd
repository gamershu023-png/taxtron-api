class_name Traffic extends Node3D
## Cars, autos, scooters and walkers that follow the real road graph, keep left, give way and appear only out of sight.
var world: World; var people: People; var rng := RandomNumberGenerator.new(); var edges: Array = []; var at_node := {}; var nodes: Array = []
var cars: Array = []; var walkers: Array = []; var mm := {}; var star := Way.new(); var me := Vector3.ZERO; var me_v := Vector3.ZERO; var me_r := 1.2; var horn := false; var spots: Array = []; var dipped := false; var lights: Signals
const TYPES := {"car": [2.3, 1.75, 11.0, 1.17], "auto": [1.76, 1.25, 8.5, 1.02], "bike": [1.26, 0.6, 11.0, 0.64], "scooter": [1.18, 0.6, 9.5, 0.62], "bus": [5.3, 2.5, 8.0, 2.95], "minibus": [3.55, 2.15, 8.5, 2.0]}   # wheelbase, width, speed, front axle
const BIG := ["bus", "minibus"]                          # they keep to the main roads
const NOSE := {"bus": 4.6, "minibus": 3.1}            # metres more in front and behind than a car needs
const WHEEL := {"bus": [0.50, [[-1.08, 2.95], [1.08, 2.95], [-1.05, -2.35], [1.05, -2.35]]], "minibus": [0.41, [[-0.94, 2.0], [0.94, 2.0], [-0.92, -1.55], [0.92, -1.55]]]}
func setup(w: World, p: People) -> void:
	world = w; people = p; dipped = w.zone.get("dip") != null; rng.randomize(); if Q.args().has("--test"): rng.seed = 11
	for n in w.zone.nodes: nodes.append(Vector3(n[0], 0, n[1])); star.add_point(nodes.size() - 1, nodes[-1])
	for e in w.zone.edges:
		var pts := PackedVector3Array(); var l := PackedFloat32Array(); var s := 0.0
		for i in range(0, e.p.size(), 2):
			var v := Vector3(e.p[i], e.h[i >> 1] if e.has("h") else 0.0, e.p[i + 1]); if pts.size() and v.distance_to(pts[-1]) < 0.05: continue
			if pts.size(): s += v.distance_to(pts[-1])
			pts.append(v); l.append(s)
		var a := int(e.a); var b := int(e.b); var i := edges.size(); edges.append({"p": pts, "l": l, "len": s, "a": a, "b": b, "w": float(e.w), "ow": int(e.ow) == 1, "name": e.name, "major": e.w >= 6.0, "ring": int(e.ring) == 1, "fly": e.has("h")})
		if pts.size() < 2 or a == b: continue
		at_node.get_or_add(a, []).append([i, 1]); star.connect_points(a, b, not e.ow); star.wide(a, b, e.w)
		if not e.ow: at_node.get_or_add(b, []).append([i, -1])
		elif not at_node.has(b): at_node[b] = []
	turn_back(float(w.zone.half)); if w.poles.size(): lights = Signals.new(); add_child(lights); lights.setup(self, w.poles)
	var pm := PlaneMesh.new(); var bm := ShaderMaterial.new(); bm.shader = load("res://shaders/blob.gdshader"); pm.material = bm; pm.size = Vector2.ONE; blobs = pool(pm, 60)
	for k in TYPES:
		var l := [pool(w.kit[k + "_body"][0] if w.kit.has(k + "_body") else w.kit[k][0], 10), pool(w.kit[k][1 if w.kit[k].size() > 1 else 0], 30)]
		if w.kit.has(k + "_wheel"): l.append(pool(w.kit[k + "_wheel"][0], 40))
		mm[k] = l
func pool(m: Mesh, n: int) -> MultiMesh:
	var x := MultiMesh.new(); x.transform_format = MultiMesh.TRANSFORM_3D; x.use_colors = true; x.use_custom_data = true; x.mesh = m; x.instance_count = n; x.visible_instance_count = 0; var i := MultiMeshInstance3D.new(); i.multimesh = x; i.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF; i.custom_aabb = AABB(Vector3(-600, -5, -600), Vector3(1200, 40, 1200)); add_child(i); return x
func point(e: Dictionary, s: float, dir: int, off: float) -> Vector3:
	var t := clampf(s, 0.0, e.len); if dir < 0: t = e.len - t
	var l: PackedFloat32Array = e.l; var i := clampi(l.bsearch(t) - 1, 0, l.size() - 2); var a: Vector3 = e.p[i]; var b: Vector3 = e.p[i + 1]; var d := (b - a).normalized() * dir; var o := a.lerp(b, (t - l[i]) / maxf(l[i + 1] - l[i], 0.01)) + Vector3(d.z, 0, -d.x) * off; if dipped: o.y = world.low(o)
	return o
var bus_share := 0.16
func lane(e: Dictionary, k: String) -> float: return (rng.randf_range(-0.2, 0.25) * e.w if e.ow else e.w * (0.24 if k in ["car", "auto"] or k in BIG else rng.randf_range(0.24, 0.36)))
func next(a: Dictionary, walk := false) -> void:
	var e: Dictionary = edges[a.e]; var n: int = e.b if a.dir > 0 else e.a; var o: Array = at_node.get(n, []); var best := []; var h: Vector3 = (point(e, e.len, a.dir, 0) - point(e, e.len - 3.0, a.dir, 0)).normalized()
	for q in o:
		var f: Dictionary = edges[q[0]]; if q[0] == a.e and o.size() > 1 or walk and f.fly: continue
		if not walk and (f.w < 3.5 and a.k == "car" or a.k in BIG and not f.major): continue
		var g: Vector3 = (point(f, 3.0, q[1], 0) - point(f, 0, q[1], 0)).normalized(); var s := (1.2 + h.dot(g)) * (2.0 if f.major else 1.0) * (1.6 if f.ring else 1.0) * rng.randf_range(0.3, 1.0); best.append([s, q])
	if best.is_empty(): a.e_next = [a.e, -a.dir] if not e.ow else []; return
	best.sort_custom(func(x, y): return x[0] > y[0]); a.e_next = best[0][1]
func spawn(list: Array, walk: bool, first: bool) -> void:
	for _t in 12:
		var i := rng.randi() % edges.size(); var e: Dictionary = edges[i]; if e.len < 14.0 or e.ring or walk and e.fly or (not walk and not e.major and rng.randf() < 0.55): continue
		var dir := 1 if e.ow or rng.randf() < 0.5 else -1; var s := rng.randf_range(3.0, e.len - 6.0); var p := point(e, s, dir, 0); var d := p.distance_to(me); if d > (150.0 if not walk else 75.0) or d < ((18.0 if first else 85.0) if not walk else (4.0 if first else 45.0)): continue
		if walk:
			var who: String = people.info.people.keys()[rng.randi() % 8]; var q := people.add(who, rng); var side: float = -1.0 if rng.randf() < 0.5 else 1.0; var a := {"e": i, "dir": dir, "s": s, "side": side, "off": side * (e.w / 2 + (0.75 if e.major else -0.45)), "q": q, "v": people.info.people[who].walk * rng.randf_range(0.9, 1.1), "k": "walk", "e_next": null, "ray": rng.randf(), "y": 0.0, "stand": 0.0, "push": Vector3.ZERO}
			a.pos = point(e, s, dir, a.off); q.clip = "walk"; if rng.randf() < 0.16: a.stand = 1e9; q.clip = ["idle", "phone", "talk"][rng.randi() % 3]; q.yaw = rng.randf() * TAU
			list.append(a); return
		var k: String = ["car", "auto", "bike", "scooter", "bike", "scooter"][rng.randi() % 6]; if e.w < 3.8 and k == "car": k = "scooter"
		if e.major and e.w >= 6.0 and e.len > 24.0 and d > 30.0 and rng.randf() < bus_share: k = BIG[rng.randi() % 2]
		var f := point(e, s, dir, lane(e, k)); var ok := true
		for c in cars: if c.f.distance_to(f) < (14.0 if k in BIG or c.k in BIG else 7.0): ok = false
		if not ok: continue
		var h := (point(e, s + 1.0, dir, 0) - point(e, s, dir, 0)).normalized(); var col: Color = [Color("e6b30f"), Color("e6b30f"), Color("2c7a3c")][rng.randi() % 3] if k == "auto" else Color(["b3272d", "1f5a8c", "1d7a4a", "c9671b", "6a2c70", "20808a"][rng.randi() % 6]) if k in BIG else Color(["e8e8e4", "d8d8d6", "7c1717", "18365f", "8a8f94", "3a3d42", "1b1b1d"][rng.randi() % 7])
		var c := {"k": k, "e": i, "dir": dir, "s": s, "off": lane(e, k), "f": f, "r": f - h * TYPES[k][0], "v": 3.0, "top": TYPES[k][2] * rng.randf_range(0.75, 1.1), "col": col, "stuck": 0.0, "free": 0.0, "spin": 0.0, "lean": 0.0, "e_next": null, "var": rng.randi() % 8, "h": h, "riders": []}
		var b := AnimatableBody3D.new(); b.sync_to_physics = false; b.collision_layer = 2; b.collision_mask = 0; var sh := BoxShape3D.new(); sh.size = Vector3(TYPES[k][1], 1.3 if not k in BIG else 2.4, 9.8 if k == "bus" else 6.9 if k == "minibus" else 3.5 if k == "car" else (2.5 if k == "auto" else 1.8)); var cs := CollisionShape3D.new(); cs.shape = sh; cs.position.y = 0.95 if not k in BIG else 1.6; b.add_child(cs); add_child(b); c.body = b
		if k != "car" and not k in BIG:
			var q := people.add(["budhru", "chacha", "bhaiya", "sukwaro", "didi"][rng.randi() % (5 if k == "scooter" else 3)], rng); q.clip = {"auto": "auto", "bike": "moto", "scooter": "scoot"}[k]; q.old = q.clip; q.use_basis = true; q.lodmin = 1; q.helm = rng.randi() % 6 if rng.randf() < 0.65 else -1; c.riders.append([q, Ride.KIND[k].seat[2], 0.0])
			if rng.randf() < 0.45: var r := people.add(["sukwaro", "didi", "chhotu", "dada"][rng.randi() % 4], rng); r.clip = "sit" if k == "auto" else "pillion"; r.old = r.clip; r.use_basis = true; r.lodmin = 1; c.riders.append([r, -0.78 if k == "auto" else Ride.KIND[k].seat[2] - 0.42, 0.20 if k == "auto" else 0.0])
		list.append(c); return
func drop(a: Dictionary) -> void:
	if a.has("body"): a.body.queue_free(); for r in a.riders: people.all.erase(r[0])
	else: people.all.erase(a.q)
func step(dt: float) -> void:
	if lights: lights.tick(dt)
	var q: Dictionary = Q.q; var first := cars.is_empty() and walkers.is_empty()
	for _i in (40 if first else 1):
		if cars.size() < q.cars: spawn(cars, false, first)
		if walkers.size() < q.people * float(world.zone.game.get("folk", 1.0)): spawn(walkers, true, first)
	for i in range(cars.size() - 1, -1, -1):
		var c: Dictionary = cars[i]; if c.f.distance_to(me) > 175.0 or c.e_next is Array and c.e_next.is_empty(): drop(c); cars.remove_at(i); continue
		drive(c, dt)
	for i in range(walkers.size() - 1, -1, -1):
		var a: Dictionary = walkers[i]; if a.pos.distance_to(me) > 95.0 or a.e_next is Array and a.e_next.is_empty(): drop(a); walkers.remove_at(i); continue
		stroll(a, dt)
func drive(c: Dictionary, dt: float) -> void:
	var e: Dictionary = edges[c.e]; var left: float = e.len - c.s; if c.e_next == null and left < 22.0: next(c)
	var want: float = c.top * clampf(e.w / 7.0, 0.5, 1.0)
	if c.e_next != null and c.e_next.size():
		var f: Dictionary = edges[c.e_next[0]]; var t: Vector3 = (point(f, 4.0, c.e_next[1], 0) - point(f, 0, c.e_next[1], 0)).normalized(); var turn: float = 1.0 - c.h.dot(t); if turn > 0.12 or f.ring: want = minf(want, lerpf(7.0, 2.8, clampf(turn, 0, 1)) + maxf(0.0, left - 4.0) * 0.45)
	if e.ring: want = minf(want, 6.0)
	# look ahead: anyone in the way?
	var half: float = TYPES[c.k][1] * 0.5; var room := 99.0; c.wait = false
	if lights:
		var g := lights.stop(c.e, c.dir, c.s, c.v); if g > 90.0 and c.e_next != null and c.e_next.size() and left < 30.0: g = lights.stop(c.e_next[0], c.e_next[1], 0.0, c.v, left)
		if g < 30.0: want = minf(want, maxf(0.0, (g - 0.8 - NOSE.get(c.k, 0.0) * 0.3) * 0.7)); c.wait = g < 6.0
	if c.free <= 0.0:
		for o in cars:
			if o == c: continue
			var v: Vector3 = o.f.lerp(o.r, 0.5) - c.f; var al: float = v.dot(c.h); if al < -0.3 or al > (16.0 if not c.k in BIG else 24.0) or absf(v.y) > 2.8: continue
			if absf(v.dot(Vector3(c.h.z, 0, -c.h.x))) < half + TYPES[o.k][1] * 0.5 + 0.35 and (c.h.dot(o.h) > -0.4 or al < 5.0): room = minf(room, al - TYPES[o.k][0] * 0.5 - 1.2 - NOSE.get(o.k, 0.0) * 0.5 - NOSE.get(c.k, 0.0) * 0.45); if o.get("wait", false) and al < 9.0 + NOSE.get(o.k, 0.0): c.wait = true
	var vm: Vector3 = me - c.f; var am: float = vm.dot(c.h); if am > -0.5 and am < 18.0 and absf(vm.y) < 2.8 and absf(vm.dot(Vector3(c.h.z, 0, -c.h.x))) < half + me_r * 0.6 + 0.4: room = minf(room, am - me_r - 1.0 - NOSE.get(c.k, 0.0) * 0.45)
	if room < 30.0: want = minf(want, maxf(0.0, room * 0.75))
	c.v = move_toward(c.v, want, dt * (2.4 if want > c.v else 7.0)); c.stuck = c.stuck + dt if c.v < 0.3 and not c.wait else 0.0; c.free -= dt; if c.stuck > 5.0 + c.var: c.free = 2.5; c.stuck = 0.0
	c.s += c.v * dt
	if c.s >= e.len:
		if c.e_next == null: next(c)
		if c.e_next.is_empty(): return
		c.s -= e.len; c.e = c.e_next[0]; c.dir = c.e_next[1]; c.e_next = null; c.off = lane(edges[c.e], c.k)
	var tgt := point(edges[c.e], c.s, c.dir, c.off); var gap: float = tgt.distance_to(c.f); c.f = c.f.move_toward(tgt, (c.v * 1.0 + gap * 1.6) * dt if gap > 0.02 else 1.0)
	var old: Vector3 = c.h; var d: Vector3 = c.f - c.r; if d.length() > 0.01: c.h = d.normalized(); c.r = c.f - c.h * TYPES[c.k][0]
	var y := old.signed_angle_to(c.h, Vector3.UP) / maxf(dt, 0.001); c.lean = lerpf(c.lean, clampf(-y * c.v / 9.8, -0.45, 0.45) if c.k in ["bike", "scooter"] else 0.0, 0.12); c.spin += c.v / (WHEEL[c.k][0] if c.k in BIG else Ride.KIND[c.k].r) * dt; c.body.global_transform = Transform3D(Basis(Vector3.UP, atan2(c.h.x, c.h.z)), c.f - c.h * TYPES[c.k][3])
func stroll(a: Dictionary, dt: float) -> void:
	var q: People.Person = a.q; var e: Dictionary = edges[a.e]
	var away: Vector3 = a.pos - me; away.y = 0; var dm := away.length(); var danger := me_v.length() > 2.5 and dm < 2.2 + me_v.length() * 0.55 and me_v.normalized().dot(-away.normalized()) < -0.75
	if danger: var s := Vector3(me_v.z, 0, -me_v.x).normalized(); a.push = s * signf(s.dot(away) + 0.01) * 2.6
	elif dm < 0.9 and dm > 0.01: a.push = away / dm * 0.8
	a.push = a.push.move_toward(Vector3.ZERO, dt * 3.0); var v: Vector3 = a.push
	if a.stand <= 0.0:
		a.s += a.v * dt
		if a.s >= e.len:
			next(a, true); if a.e_next.is_empty(): return
			a.s = 0.0; a.e = a.e_next[0]; a.dir = a.e_next[1]; a.e_next = null; e = edges[a.e]; a.off = a.side * (e.w / 2 + (0.75 if e.major else -0.45))
		var t: Vector3 = point(e, a.s, a.dir, a.off) - a.pos; t.y = 0; v += t.limit_length(1.0) * a.v * (1.0 if t.length() < 2.5 else 1.4); if t.length() > 3.0: a.s -= a.v * dt
	a.pos += v * dt; var f := v.length()
	if f > 0.25: q.yaw = lerp_angle(q.yaw, atan2(v.x, v.z), 1.0 - exp(-dt * 7.0))
	if a.stand <= 0.0 or f > 0.3: q.play("run" if f > 2.2 else "walk"); q.rate = clampf(f / (people.info.people[q.who].run if f > 2.2 else a.v), 0.4, 1.6)
	elif q.clip == "walk" or q.clip == "run": q.play("idle"); q.rate = 1.0
	a.ray -= dt
	if a.ray < 0.0:
		a.ray = 0.25; var lw: float = world.low(a.pos) if dipped else 0.0
		if lw < -0.05: a.y = lw; a.pos.y = lw; q.pos = a.pos; return
		var h := get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(a.pos + Vector3(0, 1.2 - a.pos.y, 0), a.pos + Vector3(0, -2.0 - a.pos.y, 0), 1)); if h: a.y = h.position.y if h.position.y < 0.6 else 0.15
	a.pos.y = move_toward(a.pos.y, a.y, dt * 1.2); q.pos = a.pos
var blobs: MultiMesh; var rides: Array = []
## soft patches instead of shadows on the lightest level
func patches(cam: Vector3) -> void:
	var n := 0; var l: Array = []
	if Q.q.shadow_far < 1.0:
		for c in cars: l.append([c.f - c.h * TYPES[c.k][0] * 0.5, atan2(c.h.x, c.h.z), TYPES[c.k][1] + 0.7, TYPES[c.k][0] * 1.9])
		for r in rides: l.append([r.position, r.rotation.y, r.k.box[0] + 0.7, r.k.box[2] + 0.8])
		for p in people.all: if p.shown and not p.use_basis: l.append([p.pos, 0.0, 0.8, 0.8])
	for o in l:
		if n < 60 and cam.distance_to(o[0]) < 45.0: blobs.set_instance_transform(n, Transform3D(Basis(Vector3.UP, o[1]).scaled_local(Vector3(o[2], 1, o[3])), o[0] + Vector3(0, 0.035, 0))); n += 1
	blobs.visible_instance_count = n
func draw(cam: Vector3) -> void:
	patches(cam)
	var near: float = 32.0 if Q.level != "low" else 14.0
	for k in mm:
		var n := [0, 0, 0]; var ms: Array = mm[k]
		for c in cars:
			if c.k != k: continue
			var t := Transform3D(Basis(Vector3.UP, atan2(c.h.x, c.h.z)) * Basis(Vector3.RIGHT, -asin(clampf(c.h.y, -0.5, 0.5))) * Basis(Vector3(0, 0, 1), c.lean), c.f - c.h * TYPES[k][3]); var l: int = 0 if cam.distance_to(c.f) < near else 1; if n[l] >= ms[l].instance_count: continue
			ms[l].set_instance_transform(n[l], t); ms[l].set_instance_color(n[l], c.col); ms[l].set_instance_custom_data(n[l], Color(c.var, 0.3, 0, 0)); n[l] += 1
			if l == 0 and ms.size() > 2:
				var wr: float = WHEEL[k][0] if k in BIG else Ride.KIND[k].r
				for w in (WHEEL[k][1] if k in BIG else Ride.KIND[k].w): if n[2] < 40: ms[2].set_instance_transform(n[2], t * Transform3D(Basis(Vector3.RIGHT, c.spin) * Basis(Vector3.UP, 0.0 if w[0] <= 0 else PI), Vector3(w[0], wr, w[1]))); ms[2].set_instance_color(n[2], Color.WHITE); n[2] += 1
			for r in c.riders: r[0].basis = t.basis; r[0].pos = t * Vector3(0, r[2], r[1]); r[0].shown = cam.distance_to(c.f) < 90.0
		for l in ms.size(): ms[l].visible_instance_count = n[l]
## closest road and how far along it: [edge index, metres from its start, distance]
func closest(p: Vector3) -> Array:
	var bd := 1e9; var o := [0, 0.0, 1e9]
	for i in edges.size():
		var e: Dictionary = edges[i]
		for k in e.p.size() - 1:
			var c := Geometry3D.get_closest_point_to_segment(p, e.p[k], e.p[k + 1]); var d := Vector2(c.x - p.x, c.z - p.z).length() + maxf(0.0, absf(c.y - p.y) - 1.5) * 3.0
			if d < bd: bd = d; o = [i, e.l[k] + c.distance_to(e.p[k]), d]
	return o
func piece(e: Dictionary, s0: float, s1: float) -> PackedVector3Array:
	var o := PackedVector3Array([point(e, s0, 1, 0)]); var up := s1 >= s0
	for q in e.p.size(): var k: int = q if up else e.p.size() - 1 - q; if (e.l[k] > s0 and e.l[k] < s1) if up else (e.l[k] < s0 and e.l[k] > s1): o.append(e.p[k])
	o.append(point(e, s1, 1, 0)); return o
## where a divided road leaves the map one may turn round to the other side; only for the guide line, as a last way
func turn_back(half: float) -> void:
	var rim := func(v: Vector3) -> bool: return maxf(absf(v.x), absf(v.z)) > half - 2.0
	for e in edges:
		if not e.ow or not rim.call(nodes[e.b]): continue
		for f in edges:
			if f.ow and rim.call(nodes[f.a]) and e.b != f.a and nodes[e.b].distance_to(nodes[f.a]) < 32.0 and not star.are_points_connected(e.b, f.a, false): star.connect_points(e.b, f.a, false); star.set_point_weight_scale(f.a, 12.0)
func route(a: Vector3, b: Vector3, head := Vector3.ZERO) -> PackedVector3Array:
	var ca := closest(a); var cb := closest(b); var ea: Dictionary = edges[ca[0]]; var eb: Dictionary = edges[cb[0]]; var best := 1e9; var out := PackedVector3Array()
	if ca[0] == cb[0] and (not ea.ow or cb[1] >= ca[1]): return piece(ea, ca[1], cb[1])
	for da in [1, -1]:
		if da < 0 and ea.ow: continue
		for db in [1, -1]:
			if db < 0 and eb.ow: continue
			var na: int = ea.b if da > 0 else ea.a; var nb: int = eb.a if db > 0 else eb.b; var ids := star.get_id_path(na, nb); if ids.is_empty(): continue
			var c: float = (ea.len - ca[1] if da > 0 else ca[1]) + (cb[1] if db > 0 else eb.len - cb[1]); for i in ids.size() - 1: c += star._compute_cost(ids[i], ids[i + 1])
			if head != Vector3.ZERO and head.dot(point(ea, ca[1] + 1.0, 1, 0) - point(ea, ca[1] - 1.0, 1, 0)) * da < 0: c += 45.0
			if c >= best: continue
			best = c; out = piece(ea, ca[1], ea.len if da > 0 else 0.0)
			for i in ids.size() - 1:
				var bl := 1e9; var pick := []
				for q in at_node.get(ids[i], []): var e: Dictionary = edges[q[0]]; if (e.b if q[1] > 0 else e.a) == ids[i + 1] and e.len < bl: bl = e.len; pick = q
				if pick.is_empty(): continue
				var e2: Dictionary = edges[pick[0]]; out.append_array(piece(e2, 0.0 if pick[1] > 0 else e2.len, e2.len if pick[1] > 0 else 0.0))
			out.append_array(piece(eb, 0.0 if db > 0 else eb.len, cb[1]))
	return out
func road_at(p: Vector3) -> String:
	var bd := 14.0; var nm := ""
	for e in edges:
		if e.name == null: continue
		for i in e.p.size() - 1: var d := Geometry3D.get_closest_point_to_segment(p, e.p[i], e.p[i + 1]).distance_to(p); if d < bd: bd = d; nm = e.name
	return nm
## finds the way; lanes too narrow for two to pass count three times their length, so nobody is sent through one without need
class Way extends AStar3D:
	var slow := {}
	func wide(a: int, b: int, w: float) -> void: var k := Vector2i(mini(a, b), maxi(a, b)); slow[k] = minf(slow.get(k, 9.0), 3.0 if w < 3.2 else 1.3 if w < 4.5 else 1.0)
	func _compute_cost(a: int, b: int) -> float: return get_point_position(a).distance_to(get_point_position(b)) * slow.get(Vector2i(mini(a, b), maxi(a, b)), 1.0)
