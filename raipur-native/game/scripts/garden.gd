class_name Garden extends Node3D
## Maitri Bagh: the animals in their enclosures, the toy train one can ride, the fountains of the avenue and people who stroll about.
var game: Node; var world: World; var people: People; var zoo: Dictionary; var rng := RandomNumberGenerator.new(); var herds: Array = []; var t := 0.0
var line: Curve3D; var long := 0.0; var cars: Array = []; var s := 0.0; var v := 0.0; var hold := 18.0; var aboard := false; var off := false; var near := false; var seats: Array = []; var roll: AudioStreamPlayer3D; var lap := 0.0; var walks: Array = []; var strollers: Array = []; var seen := {}
const GAP := [0.0, 4.25, 8.65, 13.05, 17.45]                 # how far behind the front of the train the middle of each car is
func setup(w: World, p: People, g: Node = null) -> void:
	physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF; world = w; people = p; game = g; zoo = w.zone.game.zoo; rng.seed = 11
	line = Curve3D.new(); line.bake_interval = 1.0; for i in range(0, zoo.rail.size(), 2): line.add_point(Vector3(zoo.rail[i], 0.145, zoo.rail[i + 1]))
	line.add_point(line.get_point_position(0)); long = line.get_baked_length(); s = fposmod(float(zoo.stop) + 10.0, long)
	for i in GAP.size():
		var o := Node3D.new(); add_child(o); var b := AnimatableBody3D.new(); b.sync_to_physics = false; b.collision_layer = 2; b.collision_mask = 0; var c := CollisionShape3D.new(); var sh := BoxShape3D.new(); sh.size = Vector3(1.3, 1.5, 4.2 if i else 3.8); c.shape = sh; c.position.y = 0.85; b.add_child(c); o.add_child(b); cars.append(o)
		for l in 2: var x := Ride.part(o, w.kit.zoo_coach[l] if i else w.kit.zoo_engine[l], [Color.WHITE, Color.WHITE, Color(0.55, 0.85, 1.0), Color(0.75, 1.0, 0.6), Color(1.0, 0.95, 0.6)][i]); x.visibility_range_end = [38.0, 260.0][l]; x.visibility_range_begin = [0.0, 38.0][l]; if l: x.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		for z in ([-1.35, 0.0, 1.35] if i else [-1.45]): for sx in ([-0.3, 0.3] if i else [0.0]): seats.append([i, Vector3(sx, 0.41 if i else 0.46, z + 0.02), null])
	for k in seats.size(): if k == 0 or k % 3 != 1 and k != 8: var q := people.add(["kaka", "didi", "chhotu", "dadi", "bhaiya", "sukwaro", "dada"][k % 7] if k else "chacha", rng); q.clip = "sit"; q.old = "sit"; q.use_basis = true; seats[k][2] = q
	if g and g.sound: roll = AudioStreamPlayer3D.new(); roll.stream = g.sound.s.train; roll.unit_size = 5.0; roll.max_distance = 90.0; roll.volume_db = -14.0; roll.pitch_scale = 1.25; cars[1].add_child(roll); roll.play()
	beasts(); jets(); for l in zoo.walks: var c := PackedVector3Array(); for i in range(0, l.size(), 2): c.append(Vector3(l[i], 0.05, l[i + 1])); walks.append(c)
	rails()
# ------------------------------------------------------------------ fountains
func jets() -> void:
	if world.mats.get("jet") == null: world.mats.jet = world.mat("jet.gdshader", {}); world.mats.jet.render_priority = 1
	var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_custom_data = true; var q := QuadMesh.new(); q.size = Vector2(1, 1); q.center_offset = Vector3(0, 0.5, 0); mm.mesh = q; mm.instance_count = zoo.jets.size(); var i := 0
	for j in zoo.jets: mm.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3(0.34 * j[2] + 0.5, j[2], 1)), Vector3(j[0], 0.36, j[1]))); mm.set_instance_custom_data(i, Color(float(i) / zoo.jets.size(), fposmod(i * 0.37, 1.0), 0, 0)); i += 1
	var o := MultiMeshInstance3D.new(); o.multimesh = mm; o.material_override = world.mats.jet; o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; o.visibility_range_end = 400.0; add_child(o)
# ------------------------------------------------------------------ animals
func beasts() -> void:
	var ix: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://data/beasts.json")); var b := FileAccess.get_file_as_bytes("res://data/beasts.bin")
	for h in zoo.herds:
		var room := PackedVector2Array(); for i in range(0, h.room.size(), 2): room.append(Vector2(h.room[i], h.room[i + 1]))
		var holes := []; for l in h.holes: var q := PackedVector2Array(); for i in range(0, l.size(), 2): q.append(Vector2(l[i], l[i + 1])); holes.append(q)
		var box := Rect2(room[0], Vector2.ZERO); for p in room: box = box.expand(p)
		var H := {"room": room, "holes": holes, "box": box, "see": Vector2(h.see[0], h.see[1]), "yaw": float(h.yaw), "all": [], "draw": [], "name": h.name, "close": false}
		for e in h.herd:
			var k: String = e[0]; var mt := beast_mat(ix[k], k); var d := []
			for l in 2:
				var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = true; mm.use_custom_data = true; mm.mesh = beast_mesh(ix[k], b, l); mm.instance_count = int(e[1]); mm.visible_instance_count = 0
				var o := MultiMeshInstance3D.new(); o.multimesh = mm; o.material_override = mt; o.custom_aabb = AABB(Vector3(box.position.x - 3, -1, box.position.y - 3), Vector3(box.size.x + 6, 4, box.size.y + 6)); if l: o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
				add_child(o); d.append(mm)
			H.draw.append([k, d])
			for i in int(e[1]):
				var at := spot(H); var g := 0.86 + 0.14 * rng.randf() if i else 1.0; var tone := rng.randf_range(0.86, 1.06); var a := {"k": k, "at": at, "to": at, "yaw": rng.randf() * TAU, "do": "stand", "t": rng.randf() * 6.0, "ph": rng.randf(), "amp": 0.0, "head": 0.0, "rest": 0.0, "size": float(e[2]) * g, "tone": Color(tone, tone, tone, rng.randf()), "y": 0.0}
				if k == "croc" and h.has("swim") and i < 2: a.at = Vector2(h.swim[0], h.swim[1]) + Vector2(rng.randf_range(-1, 1), rng.randf_range(-1, 1)) * float(h.swim[2]) * 0.35; a.y = -0.79; a.do = "float"
				H.all.append(a)
			settle(H)
		herds.append(H)
func settle(h: Dictionary) -> void: # at the start some lie, some stand
	for a in h.all: if a.do != "float": choose(h, a, true)
func inside(h: Dictionary, p: Vector2) -> bool:
	if not Geometry2D.is_point_in_polygon(p, h.room): return false
	for q in h.holes: if Geometry2D.is_point_in_polygon(p, q): return false
	return true
func spot(h: Dictionary) -> Vector2:
	for _i in 60:
		var p: Vector2 = h.box.position + Vector2(rng.randf(), rng.randf()) * h.box.size
		if inside(h, p) and h.all.all(func(a): return a.at.distance_to(p) > 2.2): return p
	return h.room[0].lerp(h.box.get_center(), 0.5)
const PACE := {"tiger": 1.05, "lion": 0.95, "lioness": 1.0, "chital": 0.85, "doe": 0.8, "sambar": 0.8, "bear": 0.85, "croc": 0.35, "langur": 0.0, "peacock": 0.55, "peafan": 0.0}
const STEP := {"tiger": 0.95, "lion": 0.95, "lioness": 0.95, "chital": 0.88, "doe": 0.88, "sambar": 0.84, "bear": 0.74, "croc": 0.5, "peacock": 0.42}
func choose(h: Dictionary, a: Dictionary, first := false) -> void:
	var cat: bool = a.k in ["tiger", "lion", "lioness", "bear"]; var deer: bool = a.k in ["chital", "doe", "sambar"]; var r := rng.randf(); var pace: float = PACE[a.k]
	if a.k == "langur": a.do = "stand"; a.t = 1e9; return
	if r < 0.5 and not first and pace > 0.0:
		for _i in 14:
			var p := spot(h)
			if h.close and cat and rng.randf() < 0.7: p = h.see + Vector2(-sin(h.yaw), -cos(h.yaw)) * rng.randf_range(9.0, 12.0) + Vector2(cos(h.yaw), -sin(h.yaw)) * rng.randf_range(-12, 12)      # a big cat comes to look at the visitors
			if p.distance_to(a.at) < 3.0 or p.distance_to(a.at) > 24.0: continue
			var ok := true; var n := int(p.distance_to(a.at) / 0.8)
			for j in n + 1: if not inside(h, a.at.lerp(p, float(j) / maxf(n, 1))): ok = false; break
			if ok: a.do = "walk"; a.to = p; a.t = 40.0; return
	if r < 0.72 and deer: a.do = "graze"; a.t = rng.randf_range(6, 18)
	elif r < 0.86 and (cat or deer): a.do = "lie"; a.t = rng.randf_range(18, 50)
	elif a.k in ["peacock", "croc", "bear"] and r < 0.75: a.do = "graze" if a.k != "croc" else "stand"; a.t = rng.randf_range(3, 9)
	else: a.do = "stand"; a.t = rng.randf_range(3, 10)
	if first: a.rest = 1.0 if a.do == "lie" else 0.0
func herd(h: Dictionary, dt: float, me: Vector2) -> void:
	h.close = me.distance_to(h.see) < 20.0
	for a in h.all:
		a.t -= dt; var sp := 0.0
		if a.do == "walk":
			var d: Vector2 = a.to - a.at; var want := atan2(d.x, d.y); var turn := wrapf(want - a.yaw, -PI, PI)
			if a.rest > 0.02: pass
			else:
				a.yaw += clampf(turn, -1.1 * dt, 1.1 * dt); sp = PACE[a.k] * (1.0 - 0.75 * clampf(absf(turn), 0.0, 1.0)); var ahead: Vector2 = a.at + Vector2(sin(a.yaw), cos(a.yaw)) * 1.6
				for b in h.all: if b != a and b.at.distance_to(ahead) < 1.1: sp = 0.0; a.t -= dt * 8.0
				var nx: Vector2 = a.at + Vector2(sin(a.yaw), cos(a.yaw)) * sp * dt
				if inside(h, nx + Vector2(sin(a.yaw), cos(a.yaw)) * 0.5): a.at = nx
				else: sp = 0.0; a.t -= dt * 4.0
				a.ph = fposmod(a.ph + sp * dt / (STEP[a.k] * a.size), 1.0)
				if d.length() < 0.7 or a.t < 0.0: choose(h, a, false)
		elif a.do == "float": a.yaw += dt * 0.03 * sin(t * 0.2 + a.tone.a * 9.0)
		elif a.t < 0.0: choose(h, a)
		a.amp = move_toward(a.amp, clampf(sp / maxf(PACE[a.k], 0.1), 0.0, 1.0), dt * 2.0); a.head = move_toward(a.head, 1.0 if a.do == "graze" else 0.0, dt * 0.9); a.rest = move_toward(a.rest, 1.0 if a.do == "lie" else 0.0, dt * 0.55)
func draw(cam: Vector3) -> void:
	var c := Vector2(cam.x, cam.z); var fine := 9.0 if Q.level == "low" else (20.0 if Q.level == "mid" else 34.0); var far: float = 110.0 if Q.level == "low" else 170.0
	for h in herds:
		var away: bool = h.box.grow(far).has_point(c)
		for e in h.draw:
			var n := [0, 0]
			if away:
				for a in h.all:
					if a.k != e[0]: continue
					var l := 0 if a.at.distance_to(c) < fine else 1; var mm: MultiMesh = e[1][l]; var i: int = n[l]; n[l] += 1
					mm.set_instance_transform(i, Transform3D(Basis(Vector3.UP, a.yaw).scaled(Vector3.ONE * a.size), Vector3(a.at.x, a.y, a.at.y))); mm.set_instance_color(i, a.tone); var st: float = a.rest; mm.set_instance_custom_data(i, Color(a.ph, a.amp, a.head, st * st * (3.0 - 2.0 * st)))
			for l in 2: e[1][l].visible_instance_count = n[l]
# ------------------------------------------------------------------ the toy train
func at(d: float) -> Vector3: return line.sample_baked(fposmod(d, long))
func rails() -> void:
	for i in cars.size():
		var w: float = 1.1 if i == 0 else 1.35; var m: float = s - 1.9 - float(GAP[i]); var a := at(m + w); var b := at(m - w); var f := (a - b).normalized(); cars[i].transform = Transform3D(Basis(Vector3.UP.cross(f).normalized(), Vector3.UP, f), (a + b) * 0.5 - Vector3(0, 0.0, 0))
	for k in seats: if k[2] and not (aboard and k[2] == game.me_walk.p): k[2].basis = cars[k[0]].basis; k[2].pos = cars[k[0]].transform * k[1]
func step(dt: float, me: Vector3) -> void:
	t += dt; var m2 := Vector2(me.x, me.z); for h in herds: if h.box.grow(150.0).has_point(m2): herd(h, dt, m2)
	var to := fposmod(float(zoo.stop) + 10.0 - s, long); var want := 5.2; if to < 30.0 and hold <= 0.0 and lap > 60.0: want = minf(want, sqrt(maxf(0.0, 2.0 * 0.5 * to)) + 0.06)
	if off: want = 0.0
	var front := at(s + 2.0); var block := not aboard and Vector2(front.x - me.x, front.z - me.z).length() < 3.2 and me.y < 0.2      # somebody on the platform is no danger
	if block: want = 0.0; if v > 1.0 and game and hold <= 0.0: toot(-4.0); v = minf(v, 1.0)
	if hold > 0.0:
		hold -= dt; v = 0.0; if hold <= 0.0: lap = 0.0; toot(-8.0, me)
	else:
		v = move_toward(v, want, dt * (0.5 if want > v else 1.6)); s = fposmod(s + v * dt, long); lap += v * dt
		if lap > 60.0 and (to < 0.35 or to > long - 1.0): hold = 24.0; v = 0.0; if aboard: arrived()
	rails(); if roll: roll.volume_db = lerpf(-60.0, -12.0, clampf(v / 3.0, 0.0, 1.0)); roll.pitch_scale = 0.9 + v * 0.07
	stroll(dt, me)
func toot(db: float, me := Vector3.INF) -> void:
	if game == null or game.sound == null: return
	var d: float = 0.0 if me == Vector3.INF else me.distance_to(cars[0].position)
	if d < 130.0: game.sound.play("whistle", db - d * 0.2)
## the player's part: get in at the station, get out there or wherever the train has been stopped
func play(_dt: float, hud: Hud) -> void:
	var w: Walker = game.me_walk; var st := Vector3(zoo.stand[0], 0.32, zoo.stand[1])
	if not aboard:
		near = false; if game.ride == null and v < 0.1 and hold > 1.5: for k in range(1, 5): if cars[k].position.distance_to(w.global_position) < 4.0: near = true
		if near and hud.take("enter"): board()
		elif game.ride == null and w.global_position.distance_to(st) < 9.0 and not near: hud.task = "टॉय ट्रेन आ रही है" if hold <= 0.0 else "टॉय ट्रेन में बैठो"
		for h in herds: if not seen.has(h.name) and h.close and h.name in ["tiger", "lion", "bear", "chital", "sambar", "croc", "birds"]: meet(h)
		return
	hud.task = "रुक रही है" if off else ("चलने वाली है" if hold > 0.0 else "टॉय ट्रेन  •  %d मीटर" % int(fposmod(float(zoo.stop) + 10.0 - s, long)))
	if hud.take("exit"): off = true
	if off and v < 0.05 or hold > 20.0 and off: leave(); return
	sit()
func sit() -> void:
	var w: Walker = game.me_walk; var k: Array = mine; var x: Transform3D = cars[k[0]].transform; w.global_position = x * k[1] + Vector3(0, 0.1, 0); w.reset_physics_interpolation(); w.p.use_basis = true; w.p.basis = x.basis; w.p.pos = x * k[1]; var y: float = cars[k[0]].rotation.y; game.cam_yaw += wrapf(y - yaw_was, -PI, PI); yaw_was = y      # the view turns with the train
var mine: Array = []; var yaw_was := 0.0
func board() -> void:
	var w: Walker = game.me_walk; var free: Array = seats.filter(func(k): return k[2] == null); free.sort_custom(func(a, b): return (cars[a[0]].transform * a[1]).distance_to(w.global_position) < (cars[b[0]].transform * b[1]).distance_to(w.global_position)); mine = free[0]; aboard = true; off = false; near = false; w.velocity = Vector3.ZERO; w.process_mode = Node.PROCESS_MODE_DISABLED; w.p.play("sit"); w.p.blend = 0.0; w.p.old = "sit"
	var f: float = minf(game.money, 20.0); game.money -= f; game.hud.clear(); game.hud.say("टॉय ट्रेन", "टिकट ₹%d, तरिया का पूरा चक्कर" % int(f) if f > 0.0 else "आज की सवारी मुफ़्त", 3.0); game.sound.play("bell", -10.0); hold = minf(hold, 4.0); yaw_was = cars[mine[0]].rotation.y; game.cam_yaw = yaw_was + PI * 0.75; game.note("train")
func guest(q: People.Person) -> void: # somebody from the story sits in the nearest free seat
	var k: Array = mine; for o in seats: if o[2] == null and o != mine and o[0] == mine[0] and (k == mine or o[1].distance_to(mine[1]) < k[1].distance_to(mine[1])): k = o
	if k == mine: q.shown = false; return
	var x: Transform3D = cars[k[0]].transform; q.use_basis = true; q.basis = x.basis; q.pos = x * k[1]; q.clip = "sit"; q.old = "sit"; q.blend = 0.0
var rounds := 0
func arrived() -> void: rounds += 1; game.hud.say("स्टेशन आ गया", "मज़ा आया?", 2.5); leave()
func leave() -> void:
	var w: Walker = game.me_walk; var x: Transform3D = cars[mine[0]].transform; var st := Vector3(zoo.stand[0], 0, zoo.stand[1]); var side := x.basis.x if (st - x.origin).dot(x.basis.x) > 0.0 or x.origin.distance_to(st) > 20.0 else -x.basis.x
	aboard = false; off = false; w.process_mode = Node.PROCESS_MODE_INHERIT; w.global_position = x * Vector3(0, 0, mine[1].z) + side * 1.7 + Vector3(0, 0.45, 0); w.velocity = Vector3.ZERO; w.yaw = atan2(side.x, side.z); w.p.use_basis = false; w.p.play("idle"); w.reset_physics_interpolation(); game.hud.clear(); mine = []
	if hold <= 0.0: hold = 2.0; lap = 61.0 if lap > 60.0 else lap
const TELL := {"tiger": ["सफेद बाघ", "मैत्री बाग की शान"], "lion": ["शेर", "दिन में बीस घंटे तक सोता है"], "bear": ["भालू", "दीमक और शहद का शौकीन"], "chital": ["चीतल", "साल भर रहते हैं सफेद धब्बे"], "sambar": ["सांभर", "भारत का सबसे बड़ा हिरण"], "croc": ["मगरमच्छ", "घंटों बिना हिले पड़ा रहता है"], "birds": ["मोर", "भारत का राष्ट्रीय पक्षी"]}
func meet(h: Dictionary) -> void:
	seen[h.name] = true; var l: Array = TELL[h.name]; var bonus := 10.0; game.money += bonus; game.hud.say(l[0], l[1], 4.0); game.hud.add_toast("नया जानवर देखा  +₹%d   %d / %d" % [int(bonus), seen.size(), TELL.size()]); var n: String = {"tiger": "roar", "lion": "roar", "bear": "roar", "birds": "mor"}.get(h.name, ""); if n != "": game.sound.play(n, -9.0, {"lion": 0.9, "bear": 1.3}.get(h.name, 1.0))
# ------------------------------------------------------------------ people who walk about
func stroll(dt: float, me: Vector3) -> void:
	for i in range(strollers.size() - 1, -1, -1):
		var q: Dictionary = strollers[i]; var c: PackedVector3Array = walks[q.w]; var g: Vector3 = c[q.i]; var d: Vector3 = g - q.at
		if d.length() < 0.6: q.i += q.dir; if q.i < 0 or q.i >= c.size(): q.dir = -q.dir; q.i = clampi(q.i + 2 * q.dir, 0, c.size() - 1)
		else: q.at += d.normalized() * dt * q.v
		var y := atan2(d.x, d.z); q.p.yaw = lerp_angle(q.p.yaw, y, minf(1.0, dt * 4.0)); q.p.pos = q.at + Vector3(cos(y), 0, -sin(y)) * q.side
		if q.at.distance_to(me) > 75.0: people.all.erase(q.p); strollers.remove_at(i)
	if strollers.size() < int(Q.q.people / 2.5) and rng.randf() < 0.2:
		var w := rng.randi() % walks.size(); var i: int = rng.randi() % int(walks[w].size()); var p: Vector3 = walks[w][i]; var d := p.distance_to(me)
		if d < (28.0 if t > 4.0 else 8.0) or d > 62.0: return
		var dir := 1 if rng.randf() < 0.5 else -1; var who: String = ["didi", "bhaiya", "dadi", "chhotu", "chacha", "sukwaro", "dada"][rng.randi() % 7]
		for k in (2 if rng.randf() < 0.55 else 1): var q := people.add(who if k == 0 else ["chhotu", "didi", "bhaiya"][rng.randi() % 3], rng); q.clip = "walk"; q.old = "walk"; q.frame = rng.randf() * 10.0; q.pos = p; strollers.append({"p": q, "w": w, "i": clampi(i + dir, 0, walks[w].size() - 1), "dir": dir, "at": p, "v": float(people.info.people[who].walk) * 0.92, "side": 0.7 + 0.8 * k}); q.rate = float(people.info.people[who].walk) * 0.92 / float(people.info.people[q.who].walk)
static func beast_mesh(d: Dictionary, b: PackedByteArray, lod: int) -> ArrayMesh:
	var q: Array = d.lods[lod]; var p := int(q[0]); var n := int(q[1]); var c := int(q[2]); var v := b.slice(p, p + n * 12).to_vector3_array(); p += n * 12; var nn := b.slice(p, p + n * 12).to_vector3_array(); p += n * 12
	var u := b.slice(p, p + n * 8).to_vector2_array(); p += n * 8; var w := b.slice(p, p + n * 8).to_vector2_array(); p += n * 8; var col := b.slice(p, p + n * 4); p += n * 4; var m := ArrayMesh.new(); World.mesh_from(v, nn, u, w, col, b.slice(p, p + c * 4).to_int32_array(), m, null); return m
static func beast_mat(d: Dictionary, k: String) -> ShaderMaterial:
	var m := ShaderMaterial.new(); m.shader = load("res://shaders/beast.gdshader"); var j := PackedVector3Array(); for q in d.j: j.append(Vector3(q[0], q[1], q[2]))
	m.set_shader_parameter("joint", j); m.set_shader_parameter("neck", Vector3(d.neck[0], d.neck[1], d.neck[2])); m.set_shader_parameter("kind", int(d.kind)); var l: Array = POSE.get(k, POSE.tiger); m.set_shader_parameter("lie", l[0]); m.set_shader_parameter("lf", l[1]); m.set_shader_parameter("lh", l[2]); m.set_shader_parameter("graze", l[3]); m.set_shader_parameter("stride", l[4]); return m
## lying: how far the body sinks, the front leg's three joints, the hind leg's; how far the head goes down to the grass; length of step
const POSE := {
	"tiger": [0.42, Vector3(0, -1.45, 0.1), Vector3(0.1, 1.05, -2.3), 0.5, 0.40], "lion": [0.42, Vector3(0, -1.45, 0.1), Vector3(0.1, 1.05, -2.3), 0.5, 0.40], "lioness": [0.42, Vector3(0, -1.45, 0.1), Vector3(0.1, 1.05, -2.3), 0.5, 0.40],
	"chital": [0.46, Vector3(-0.9, 2.5, -0.2), Vector3(-0.5, 1.2, -2.3), 2.2, 0.40], "doe": [0.46, Vector3(-0.9, 2.5, -0.2), Vector3(-0.5, 1.2, -2.3), 2.2, 0.40], "sambar": [0.46, Vector3(-0.9, 2.5, -0.2), Vector3(-0.5, 1.2, -2.3), 2.2, 0.38],
	"bear": [0.36, Vector3(0, -1.4, 0.1), Vector3(0.0, 1.1, -1.6), 0.75, 0.36], "croc": [0.0, Vector3.ZERO, Vector3.ZERO, 0.0, 0.3], "langur": [0.0, Vector3.ZERO, Vector3.ZERO, 0.0, 0.0], "peacock": [0.0, Vector3.ZERO, Vector3.ZERO, 2.1, 0.45], "peafan": [0.0, Vector3.ZERO, Vector3.ZERO, 0.3, 0.2]}
