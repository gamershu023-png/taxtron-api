class_name Airfield extends Node3D
## An airport of the map: the player's small aeroplane with a practice round through rings, and a passenger aircraft that lands, lets people out, takes others in and leaves.
## The runway is real map data. The aircraft, the flights and the hall are imagined, and the game says so.
const STAND := 42.0
var game: Node; var air: Dictionary; var a := Vector2.ZERO; var b := Vector2.ZERO; var u := Vector2.ZERO; var n := Vector2.ZERO; var long := 0.0; var half := 640.0; var plane: Flyer; var stand := Vector3.ZERO
var big: Node3D; var body: AnimatableBody3D; var props: Array = []; var legs: Array = []; var leg := -1; var s := 0.0; var wait := 12.0; var v := 0.0; var hum: AudioStreamPlayer3D; var line: Array = []; var t := 0.0
var rings: Array = []; var ring: MeshInstance3D; var step_ := 0; var clock := 0.0; var done := 0; var flown := false; var beacon: MeshInstance3D
func setup(g: Node) -> void:
	game = g; air = g.zg.air; half = float(g.world.zone.half); a = Vector2(air.run[0], air.run[1]); b = Vector2(air.run[2], air.run[3]); long = a.distance_to(b); u = (b - a) / long; n = Vector2(-u.y, u.x)
	var f: Array = air.fly; stand = Vector3(f[0], 0.3, f[1]); plane = g.add_ride("plane", stand, f[2]); plane.field = self
	ring = MeshInstance3D.new(); var tm := TorusMesh.new(); tm.inner_radius = 11.0; tm.outer_radius = 12.0; tm.rings = 40; tm.ring_segments = 8; ring.mesh = tm; var m := StandardMaterial3D.new(); m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; m.albedo_color = Color(1.0, 0.72, 0.16); ring.material_override = m; ring.visible = false; ring.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(ring)
	beacon = g.beam(); beacon.visible = false; for q in air.rings: rings.append(Vector3(q[0], q[1], q[2]))
	var land := MeshInstance3D.new(); var pm := PlaneMesh.new(); pm.size = Vector2(9000, 9000); pm.subdivide_width = 7; pm.subdivide_depth = 7; land.mesh = pm; var lm := ShaderMaterial.new(); lm.shader = load("res://shaders/fields.gdshader"); land.material_override = lm; land.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; land.position.y = -0.8; add_child(land)      # the country beyond the map
	# the passenger aircraft
	big = Node3D.new(); add_child(big); for l in 2: var x := Ride.part(big, g.world.kit.turbo[l], Color.WHITE); x.visibility_range_end = [170.0, 0.0][l]; x.visibility_range_begin = [0.0, 170.0][l]
	for sx in [-4.05, 4.05]: var q := Node3D.new(); q.position = Vector3(sx, 3.77, 5.02); big.add_child(q); Ride.part(q, g.world.kit.turbo_prop[0], Color.WHITE); props.append(q)
	body = AnimatableBody3D.new(); body.collision_layer = 4; body.collision_mask = 0; body.sync_to_physics = false
	for d in [[2.8, 2.6, 24.0, 2.6], [26.0, 0.6, 2.4, 4.1]]: var sh := BoxShape3D.new(); sh.size = Vector3(d[0], d[1], d[2]); var c := CollisionShape3D.new(); c.shape = sh; c.position.y = d[3]; body.add_child(c)
	big.add_child(body); hum = AudioStreamPlayer3D.new(); hum.stream = g.sound.s.plane; hum.unit_size = 22.0; hum.max_distance = 700.0; hum.volume_db = -4.0; big.add_child(hum); big.visible = false
	for l in air.legs: legs.append(track(l))
	if g.test.has("leg"): go(int(g.test.leg))
	else: go(2); s = legs[2].len; v = 0.0; wait = 20.0      # one stands there when the player comes
## a leg: points [x, height, z, speed], back = pushed backwards, hold = seconds at its end
func track(l: Dictionary) -> Dictionary:
	var c := Curve3D.new(); c.bake_interval = 2.0; var p: Array = l.p; var sp: Array = []
	for i in p.size():
		var q := Vector3(p[i][0], p[i][1], p[i][2]); var d := (Vector3(p[mini(i + 1, p.size() - 1)][0], p[mini(i + 1, p.size() - 1)][1], p[mini(i + 1, p.size() - 1)][2]) - Vector3(p[maxi(i - 1, 0)][0], p[maxi(i - 1, 0)][1], p[maxi(i - 1, 0)][2])).normalized()
		var r0 := q.distance_to(Vector3(p[maxi(i - 1, 0)][0], p[maxi(i - 1, 0)][1], p[maxi(i - 1, 0)][2])) / 3.0; var r1 := q.distance_to(Vector3(p[mini(i + 1, p.size() - 1)][0], p[mini(i + 1, p.size() - 1)][1], p[mini(i + 1, p.size() - 1)][2])) / 3.0; c.add_point(q, -d * r0, d * r1)
	for i in p.size(): sp.append([c.get_closest_offset(Vector3(p[i][0], p[i][1], p[i][2])), float(p[i][3])])
	return {"c": c, "len": c.get_baked_length(), "v": sp, "back": l.get("back", false), "hold": float(l.get("hold", 0)), "off": l.get("off", false)}
func go(i: int) -> void: leg = i % legs.size(); s = 0.0; wait = 0.0; v = legs[leg].v[0][1]
func pace(l: Dictionary) -> float:
	for i in range(1, l.v.size()):
		if s <= l.v[i][0]: var k: float = (s - l.v[i - 1][0]) / maxf(0.1, l.v[i][0] - l.v[i - 1][0]); return sqrt(lerpf(l.v[i - 1][1] ** 2, l.v[i][1] ** 2, k))
	return l.v[-1][1]
func _physics_process(dt: float) -> void:
	t += dt; if leg < 0: return
	var l: Dictionary = legs[leg]; var moving: bool = s < l.len - 0.05
	if moving: v = move_toward(v, maxf(0.7, pace(l)), dt * 4.0); s = minf(l.len, s + v * dt)
	elif wait <= 0.0: v = 0.0; wait = l.hold; people(leg)
	else: wait -= dt; if wait <= 0.0: go(leg + 1); return
	var p: Vector3 = l.c.sample_baked(s, true); var q: Vector3 = l.c.sample_baked(minf(s + 6.0, l.len), true); var o: Vector3 = l.c.sample_baked(maxf(s - 6.0, 0.0), true); var d := (q - o).normalized(); if l.back: d = -d
	big.position = p; var flat := Vector3(d.x, 0, d.z).normalized(); var pitch := asin(clampf(d.y, -0.4, 0.4)); if p.y > 0.1 and p.y < 25.0 and d.y < 0.0: pitch += 0.09 * (1.0 - p.y / 25.0)
	big.basis = Basis(Vector3.UP, atan2(flat.x, flat.z)) * Basis(Vector3.RIGHT, -pitch); big.visible = not l.off; body.process_mode = Node.PROCESS_MODE_INHERIT if big.visible else Node.PROCESS_MODE_DISABLED
func _process(dt: float) -> void:
	var run: bool = leg >= 0 and big.visible and not (leg == 2 and s >= legs[2].len - 0.1 and wait < STAND - 8.0 and wait > 6.0)
	for q in props: q.rotation.z += dt * (30.0 if run else 0.0)
	if hum.playing != run and hum.is_inside_tree(): hum.playing = run
	hum.pitch_scale = 0.62 + 0.3 * clampf(v / 50.0, 0.0, 1.0); walk(dt)
# ------------------------------------------------------------------ passengers between hall and aircraft
func people(i: int) -> void:
	if i != 2 or game.test.has("nopeople") or game.me().distance_to(stand) > 320.0: return
	var w: Array = air.walk; for k in 7: line.append({"q": null, "t": -3.0 - k * 2.1, "way": w, "dir": 1}); line.append({"q": null, "t": -17.0 - k * 1.9, "way": w, "dir": -1})
func walk(dt: float) -> void:
	for i in range(line.size() - 1, -1, -1):
		var e: Dictionary = line[i]; e.t += dt; if e.t < 0.0: continue
		if e.q == null: e.q = game.people.add(["didi", "dada", "chhotu", "bhaiya", "dadi", "chacha", "sukwaro"][game.rng.randi() % 7], game.rng); e.q.play("walk")
		var d: float = e.t * 1.35; var w: Array = e.way; var done_ := true
		for k in range(1, w.size()):
			var x: Array = w[k - 1] if e.dir > 0 else w[w.size() - k]; var y: Array = w[k] if e.dir > 0 else w[w.size() - 1 - k]; var p := Vector3(x[0], x[1], x[2]); var q := Vector3(y[0], y[1], y[2]); var le := p.distance_to(q)
			if d <= le: e.q.pos = p.lerp(q, d / le); e.q.yaw = lerp_angle(e.q.yaw, atan2(q.x - p.x, q.z - p.z), minf(1.0, dt * 8.0)); done_ = false; break
			d -= le
		if done_: game.people.all.erase(e.q); line.remove_at(i)
# ------------------------------------------------------------------ the player's flight
## the least height at a place: nothing over the runway and on the way in, otherwise above houses and trees
func floor_at(p: Vector3, yaw: float) -> float:
	var q := Vector2(p.x, p.z) - a; var along := q.dot(u); var off := absf(q.dot(n)); var on := absf(sin(yaw - atan2(u.x, u.y))) < 0.6
	if off > 70.0 or not on or along < -420.0 or along > long + 420.0: return 30.0
	return maxf(0.0, maxf(-along, along - long) * 0.05 - 1.0) + maxf(0.0, off - 24.0) * 0.5
func on_run(p: Vector3) -> bool: var q := Vector2(p.x, p.z) - a; return absf(q.dot(n)) < 20.0 and q.dot(u) > -40.0 and q.dot(u) < long + 40.0
func target() -> Vector3:
	var st: Array = air.start
	if step_ == 0: return Vector3(st[0], 0, st[1])
	if step_ <= rings.size(): return rings[step_ - 1]
	return Vector3(stand.x, 0, stand.z) if not plane.air and plane.speed < 20.0 else Vector3((a.x + b.x) * 0.5, 0, (a.y + b.y) * 0.5)
## every picture while the player sits in the aeroplane; called by main instead of fares and parcels
func fly(dt: float) -> void:
	var h: Hud = game.hud; var p := plane.global_position; game.job_time = -1.0; var tg := target(); var far := Vector2(tg.x - p.x, tg.z - p.z).length(); clock += dt; ring.visible = false; beacon.visible = false
	if plane.home: h.task = "आगे नक्शा खत्म, जहाज़ लौट रहा है"
	elif step_ == 0:
		h.task = "पीली लाइन से रनवे तक चलो  •  %d मीटर" % int(far); beacon.visible = true; beacon.position = tg
		if far < 22.0 or plane.air: step_ = 1; clock = 0.0; h.say("रनवे साफ़ है", "सीधे करो, फिर गैस दबाकर रखो", 4.0); game.sound.play("dingdong", -8.0)
	elif step_ <= rings.size():
		h.task = ("गैस: ऊपर  •  ब्रेक: नीचे  •  छल्ला %d / %d" % [step_, rings.size()]) if plane.air else "गैस दबाकर रखो, 95 पर जहाज़ उठेगा"; ring.visible = true; ring.position = tg; var c: Vector3 = rings[step_ - 2] if step_ > 1 else Vector3(air.start[0], tg.y, air.start[1]); var d := (tg - c); d.y = 0.0
		ring.basis = Basis(Vector3.UP, atan2(d.x, d.z)) * Basis(Vector3.RIGHT, PI / 2); ring.scale = Vector3.ONE * (1.0 + 0.03 * sin(t * 4.0))
		if plane.global_position.distance_to(tg) < 17.0: step_ += 1; game.sound.play("coin"); h.add_toast("छल्ला %d" % (step_ - 1)); if step_ > rings.size(): h.say("अब उतरो", "रनवे के सामने आकर ब्रेक दबाओ", 4.0)
	else:
		h.task = ("रनवे पर उतरो" if plane.air else "ब्रेक लगाकर रुको" if plane.speed > 3.0 else "")
		if not plane.air and absf(plane.speed) < 3.0 and on_run(p):
			var pay := maxf(200.0, 520.0 - clock * 1.2); game.money += pay; done += 1; h.say("शानदार उड़ान!", "₹%d  •  समय %s" % [int(pay), Extra.clock(clock)], 5.0); game.sound.play("bell"); step_ = 0; clock = 0.0; game.save_game()
	if not plane.air and flown and h.msg_t <= 0.0: h.add_toast("ज़मीन पर")
	if air.has("via") and step_ == 0:                          # along the middle of the taxiway: only the points still ahead
		var w := PackedVector3Array([p]); for q in air.via: if Vector2(q[0] - tg.x, q[1] - tg.z).length() < far - 4.0 and Vector2(q[0] - p.x, q[1] - p.z).length() > 9.0: w.append(Vector3(q[0], 0, q[1]))
		w.append(tg); game.path = w; flown = plane.air; return
	flown = plane.air; game.path = PackedVector3Array() if step_ > 0 else PackedVector3Array([p, Vector3(air.turn[0], 0, air.turn[1]), tg] if p.distance_to(Vector3(air.turn[0], 0, air.turn[1])) > 30.0 and Vector2(p.x - tg.x, p.z - tg.z).length() > 190.0 else [p, tg])
func left() -> void: ring.visible = false; beacon.visible = false; step_ = 0
