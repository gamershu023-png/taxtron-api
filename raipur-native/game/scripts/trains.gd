class_name Trains extends Node3D
## The railway: trains that come in, stand at the platform and leave, people who wait, the clock on the station's front.
const CAR := {"loco_wap": [19.6, 5.6, 0], "loco_wag": [19.6, 5.6, 0], "coach_red": [23.5, 7.4, 0], "coach_blue": [23.5, 7.4, 0], "wagon": [10.7, 3.1, 0]}      # length, half distance of the bogies
const SETS := [["loco_wap", "coach_red", 11], ["loco_wap", "coach_blue", 12], ["loco_wag", "wagon", 26], ["loco_wap", "coach_red", 9]]
var world: World; var people: People; var sound: Sound; var rail: Dictionary; var ways: Array = []; var trains: Array = []; var mm := {}; var crowd: Array = []; var rng := RandomNumberGenerator.new(); var hands: Array = []; var said := 0.0; var rumble: AudioStreamPlayer; var t := 0.0; var pitch := 1.0
func setup(w: World, p: People, s: Sound) -> void:
	world = w; people = p; sound = s; rail = w.zone.rail; rng.seed = 5
	for q in rail.ways:
		var c := Curve3D.new(); c.bake_interval = 4.0
		for i in range(0, q.p.size(), 2): c.add_point(Vector3(q.p[i], rail.y, q.p[i + 1]))
		var pl := PackedVector3Array(); for i in range(0, 41): pl.append(c.sample_baked(c.get_baked_length() * i / 40.0))
		ways.append({"line": pl, "c": c, "len": c.get_baked_length(), "stop": float(q.stop), "plat": int(q.plat) == 1, "busy": null})
	for k in CAR:
		mm[k] = []
		for l in 2:
			var x := MultiMesh.new(); x.transform_format = MultiMesh.TRANSFORM_3D; x.use_colors = true; x.use_custom_data = true; x.mesh = w.kit[k][l]; x.instance_count = 90; x.visible_instance_count = 0; var i := MultiMeshInstance3D.new(); i.multimesh = x; i.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF; i.custom_aabb = AABB(Vector3(-800, -5, -800), Vector3(1600, 40, 1600)); add_child(i); mm[k].append(x)
			for n in 90: x.set_instance_color(n, Color.WHITE); x.set_instance_custom_data(n, Color(0, 0.3, 0, 0))
	for h in [[0.10, 0.62, 0.0], [0.06, 0.92, 0.0]]:
		var b := BoxMesh.new(); b.size = Vector3(h[0], h[1], 0.03); var m := StandardMaterial3D.new(); m.albedo_color = Color(0.05, 0.05, 0.055); b.material = m; var o := MeshInstance3D.new(); o.mesh = b; o.position.y = h[1] * 0.42; var piv := Node3D.new(); piv.add_child(o); add_child(piv); piv.position = Vector3(rail.clock[0], rail.clock[2], rail.clock[1]); piv.rotation.y = rail.clock[3]; hands.append(piv)
	if s: rumble = s.player(-80); rumble.stream = s.s.train; rumble.play()
	start(0, ways.size() / 2, 1, 0.0, true); start(1, 1, -1, 55.0); start(2, ways.size() - 1, 1, 14.0)
func free_way(want: int, goods: bool) -> int:
	for i in ways.size():
		var k: int = (want + i) % ways.size()
		if ways[k].busy == null and (ways[k].plat or goods): return k
	return -1
## kind of train, which way, direction, seconds until it comes; here = already standing at the platform
func start(set_: int, want: int, dir: int, wait: float, here := false) -> void:
	var s: Array = SETS[set_]; var wi := free_way(want, set_ == 2)
	if wi < 0: return
	var cars := [s[0]]; for _i in s[2]: cars.append(s[1])
	var l := 0.0; for c in cars: l += CAR[c][0] + 0.6
	var w: Dictionary = ways[wi]; w.busy = true; var mid: float = w.stop if dir > 0 else w.len - w.stop; var tr := {"set": set_, "way": wi, "dir": dir, "cars": cars, "l": l, "stop": mid + l * 0.5, "s": mid + l * 0.5 if here else 150.0, "v": 0.0, "wait": wait, "state": "stand" if here else "far", "hold": 40.0, "bodies": [], "goods": set_ == 2}
	for c in cars:
		var b := AnimatableBody3D.new(); b.sync_to_physics = false; b.collision_layer = 2; b.collision_mask = 0; var sh := BoxShape3D.new(); sh.size = Vector3(3.3, 3.6, CAR[c][0]); var cs := CollisionShape3D.new(); cs.shape = sh; cs.position.y = 2.2; b.add_child(cs); add_child(b); b.position = Vector3(0, -60, 0); tr.bodies.append(b)
	trains.append(tr)
## the tracks join at both ends, so only one train moves at a time
func clear(me_: Dictionary) -> bool:
	for q in trains:
		if q != me_ and (q.state == "come" or q.state == "go"): return false
	return true
func at(w: Dictionary, s: float, dir: int) -> Vector3: return w.c.sample_baked(s if dir > 0 else w.len - s)
func step(dt: float, me: Vector3) -> void:
	t += dt; said -= dt; var loud := -80.0
	for i in range(trains.size() - 1, -1, -1):
		var q: Dictionary = trains[i]; var w: Dictionary = ways[q.way]
		if q.state == "far":
			q.wait -= dt
			if q.wait < 0.0 and clear(q): q.state = "come"; q.v = 15.0 if not q.goods else 13.0; if not q.goods and said <= 0.0: call_out(me)
			continue
		var want := 16.0 if not q.goods else 13.0
		if q.state == "come" and not q.goods:
			want = minf(want, sqrt(maxf(0.0, 2.0 * 0.55 * (q.stop - q.s))) + 0.05)
			if q.stop - q.s < 0.25: q.state = "stand"; q.v = 0.0; q.hold = rng.randf_range(35.0, 60.0)
		if q.state == "stand":
			want = 0.0; q.hold -= dt
			if q.hold < 0.0 and clear(q): q.state = "go"; horn(me, at(w, q.s, q.dir))
		if q.goods and q.s > 420.0 and q.s - q.v * dt <= 420.0: horn(me, at(w, q.s, q.dir))
		q.v = move_toward(q.v, want, dt * (0.45 if want > q.v else 2.0)); q.s += q.v * dt
		if q.s - q.l > w.len - 150.0:
			for b in q.bodies: b.queue_free()
			w.busy = null; trains.remove_at(i); start(rng.randi() % SETS.size(), rng.randi() % ways.size(), 1 if rng.randf() < 0.5 else -1, rng.randf_range(12.0, 40.0)); continue
		if q.v > 0.3:
			var d := minf(near(w, q, me), 400.0); loud = maxf(loud, lerpf(-2.0, -46.0, clampf(d / 160.0, 0, 1)) + linear_to_db(clampf(q.v / 12.0, 0.15, 1.0))); pitch = clampf(0.55 + q.v / 26.0, 0.55, 1.25)
	if rumble: rumble.volume_db = lerpf(rumble.volume_db, loud, 0.1); rumble.pitch_scale = pitch
	var sec := World.india(); hands[0].rotation = Vector3(0, rail.clock[3], 0); hands[1].rotation = hands[0].rotation; hands[0].rotate_object_local(Vector3.BACK, -TAU * fposmod(sec / 43200.0, 1.0)); hands[1].rotate_object_local(Vector3.BACK, -TAU * fposmod(sec / 3600.0, 1.0))
	crowds(me)
func near(w: Dictionary, q: Dictionary, me: Vector3) -> float: var o: float = w.c.get_closest_offset(me); o = o if q.dir > 0 else w.len - o; return me.distance_to(at(w, clampf(o, maxf(0.0, q.s - q.l), minf(w.len, q.s)), q.dir))
func horn(me: Vector3, p: Vector3) -> void: var d := me.distance_to(p); if sound and d < 500.0: sound.play("trainhorn", lerpf(-5.0, -30.0, d / 500.0))
func call_out(me: Vector3) -> void: var d := me.distance_to(Vector3(rail.clock[0], 0, rail.clock[1])); said = 30.0; if sound and d < 220.0: sound.play("dingdong", lerpf(-7.0, -30.0, d / 220.0))
## people who wait on the platforms and in the hall, only round the player
func crowds(me: Vector3) -> void:
	var most: int = Q.q.people * 2
	for i in range(crowd.size() - 1, -1, -1):
		if crowd[i][0].distance_to(me) > 62.0: people.all.erase(crowd[i][1]); rail.crowd[crowd[i][2]].resize(3); crowd.remove_at(i)
	if crowd.size() >= most: return
	for _k in 12:
		var i: int = rng.randi() % rail.crowd.size(); var c: Array = rail.crowd[i]
		if c.size() > 3: continue
		var p := Vector3(c[0], 0.15, c[1]); var d := p.distance_to(me)
		if d > 55.0 or t > 3.0 and d < 26.0: continue
		var q = people.add(people.info.people.keys()[rng.randi() % 8], rng); q.pos = p; q.yaw = c[2]; q.clip = ["idle", "idle", "phone", "talk"][rng.randi() % 4]; q.old = q.clip; c.append(1); crowd.append([p, q, i]); if crowd.size() >= most: return
func draw(cam: Vector3) -> void:
	var n := {}; var nd: float = Q.q.near * 0.9; for k in mm: n[k] = [0, 0]
	for q in trains:
		var w: Dictionary = ways[q.way]; var s: float = q.s; var j := 0
		for c in q.cars:
			var l: float = CAR[c][0]; var h: float = CAR[c][1]; var m := s - l * 0.5; s -= l + 0.6; var b: AnimatableBody3D = q.bodies[j]; j += 1
			if q.state == "far" or m - h < 1.0 or m + h > w.len - 1.0: b.position = Vector3(0, -60, 0); continue
			var f := at(w, m + h, q.dir); var r := at(w, m - h, q.dir); var d := (f - r).normalized(); var p := (f + r) * 0.5
			if maxf(absf(p.x), absf(p.z)) > 590.0: b.position = Vector3(0, -60, 0); continue
			var x := Transform3D(Basis(Vector3.UP, atan2(d.x, d.z)), p); b.global_transform = x; var e: int = 0 if cam.distance_to(p) < nd else 1; var i: int = n[c][e]
			if i >= 90: continue
			mm[c][e].set_instance_transform(i, x); n[c][e] = i + 1
	for k in mm: for l in 2: mm[k][l].visible_instance_count = n[k][l]
