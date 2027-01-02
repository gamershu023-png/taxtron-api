class_name Cricket extends Node3D
## One over on the stadium's pitch: walk to the crease, take the bat, six balls. Tap when the ball is there; the stick gives the side, pushed up it is a big hit.
## The pitch lies along z: the batter at the south end (+z), the bowler comes from the north. x is the off side for a right-hander.
const G := 9.8; const REACH := 0.2              # seconds from the tap to the moment the bat meets the ball
const FIELD := [[-34, 30], [36, 28], [-52, -6], [54, 4], [-30, -42], [28, -46], [4, 62], [-60, 40], [58, -36]]
var game: Node; var mid := Vector3.ZERO; var rope := 74.0; var near := false; var on := false; var state := ""; var t := 0.0
var bat: Node3D; var ball: MeshInstance3D; var bowler: People.Person; var keeper: People.Person; var men: Array = []; var way: Array = []
var balls := 0; var runs := 0; var outs := 0; var log: Array = []; var hit_t := -1.0; var v := Vector3.ZERO; var bounced := 0; var landed := false; var speed := 20.0; var drift := 0.0; var pitch_z := 4.0; var due := 0.0; var q := 0.0; var eye := Vector3.ZERO; var look := Vector3.ZERO; var chaser := {}; var loft := false; var shot_t := 0.0; var stumps: Array = []; var fans: MultiMeshInstance3D; var joy := 0.0; var fell := -1.0; var overs := 0; var need := 0
func setup(g: Node) -> void:
	game = g; var c: Dictionary = g.zg.cricket; mid = Vector3(c.at[0], 0.06, c.at[1]); rope = c.rope; way = g.people.info.bat
	bat = Node3D.new(); var wood := StandardMaterial3D.new(); wood.albedo_color = Color("d9b57c"); wood.roughness = 0.55; var dark := StandardMaterial3D.new(); dark.albedo_color = Color("20242c"); dark.roughness = 0.9
	for p in [[Vector3(0.108, 0.54, 0.030), -0.56, wood, 0.0], [Vector3(0.060, 0.50, 0.022), -0.55, wood, -0.022], [Vector3(0.090, 0.06, 0.028), -0.27, wood, 0.0]]: var m := MeshInstance3D.new(); var b := BoxMesh.new(); b.size = p[0]; m.mesh = b; m.material_override = p[2]; m.position = Vector3(0, p[1], p[3]); bat.add_child(m)
	var h := MeshInstance3D.new(); var cy := CylinderMesh.new(); cy.top_radius = 0.017; cy.bottom_radius = 0.017; cy.height = 0.34; cy.radial_segments = 10; h.mesh = cy; h.material_override = dark; h.position.y = -0.09; bat.add_child(h); add_child(bat); bat.visible = false
	ball = MeshInstance3D.new(); var s := SphereMesh.new(); s.radius = 0.037; s.height = 0.074; s.radial_segments = 14; s.rings = 8; ball.mesh = s; var red := StandardMaterial3D.new(); red.albedo_color = Color("a51d1f"); red.roughness = 0.35; red.emission_enabled = true; red.emission = Color(0.5, 0.05, 0.04); red.emission_energy_multiplier = 0.5; ball.material_override = red; add_child(ball); ball.visible = false
	var peg := CylinderMesh.new(); peg.top_radius = 0.018; peg.bottom_radius = 0.018; peg.height = 0.71; peg.radial_segments = 8; peg.rings = 1; var bail := BoxMesh.new(); bail.size = Vector3(0.108, 0.02, 0.02)
	for e in [1.0, -1.0]:
		for i in 5: var m := MeshInstance3D.new(); m.mesh = peg if i < 3 else bail; m.material_override = wood; m.visibility_range_end = 110.0; m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(m); stumps.append([m, mid + (Vector3((i - 1) * 0.096, 0.355, 10.06 * e) if i < 3 else Vector3(-0.048 if i == 3 else 0.048, 0.72, 10.06 * e))])
	stand(); fans = audience(c); add_child(fans); fans.visible = false
func stand() -> void: for s in stumps: s[0].transform = Transform3D(Basis.IDENTITY, s[1])
## people in the seats, seen only while the over is on and so from far away; steps as in tools/kit_bowl.py
func audience(c: Dictionary) -> MultiMeshInstance3D:
	var s := SurfaceTool.new(); s.begin(Mesh.PRIMITIVE_TRIANGLES)
	for b in [[Vector3(0, 0.70, 0.02), Vector3(0.40, 0.54, 0.22), 0.1, 0.0], [Vector3(0, 1.10, 0.0), Vector3(0.17, 0.22, 0.19), 0.4, 0.0], [Vector3(0, 1.20, 0.03), Vector3(0.19, 0.10, 0.21), 0.6, 0.0], [Vector3(0, 0.47, -0.22), Vector3(0.34, 0.14, 0.46), 0.9, 0.0], [Vector3(0, 0.22, -0.42), Vector3(0.30, 0.44, 0.12), 0.9, 0.0], [Vector3(-0.25, 0.72, -0.05), Vector3(0.09, 0.42, 0.10), 0.1, 1.0], [Vector3(0.25, 0.72, -0.05), Vector3(0.09, 0.42, 0.10), 0.1, 1.0]]:
		for a in 3:
			for e in [-1.0, 1.0]:
				var n := Vector3.ZERO; n[a] = e; var u := Vector3.ZERO; u[(a + 1) % 3] = 1.0; var w := n.cross(u)
				for k in [[-1, -1], [1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]]: s.set_normal(n); s.set_uv(Vector2(b[2], b[3])); s.add_vertex(b[0] + (n + u * k[0] + w * k[1]) * b[1] * 0.5)
	var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = true; mm.use_custom_data = true; mm.mesh = s.commit(); var r := RandomNumberGenerator.new(); r.seed = 5; var all: Array = []; var shirts := ["e8862e", "f1eee6", "2c8a4a", "3b78c4", "c0392b", "e2c044", "7b4a9e", "dcd6c8", "41484f", "d9769a", "2f9c95"]
	for k in 60:
		if float(k) in c.screens: continue                                          # numbers from a file are never whole ones
		var busy := r.randf_range(0.10, 0.34); var yaw := deg_to_rad(6.0 * k); var bs := Basis(Vector3.UP, yaw)
		for up in range(1 if float(k) in c.gates else 0, 2):
			for i in (17 if up else 19):
				var rad: float = (106.0 + 0.88 * i if up else 84.0 + 0.9 * i) + 0.6; var y: float = 12.0 + 0.5 * i if up else 1.2 + 0.38 * i; var half := rad * tan(deg_to_rad(3.0)) - 0.9
				for j in int(half * 2.0 / 0.56): if r.randf() < busy * (0.55 if up else 1.0): all.append([Transform3D(bs, mid + bs * Vector3(-half + 0.28 + 0.56 * j, y, rad)), Color(shirts[r.randi() % shirts.size()]).srgb_to_linear(), Color(r.randf(), r.randf(), r.randf(), r.randf())])
	for i in range(all.size() - 1, 0, -1): var j := r.randi_range(0, i); var o_: Array = all[i]; all[i] = all[j]; all[j] = o_      # mixed, so that a weaker phone can show a part of them
	mm.instance_count = all.size(); for i in all.size(): mm.set_instance_transform(i, all[i][0]); mm.set_instance_color(i, all[i][1]); mm.set_instance_custom_data(i, all[i][2])
	var o := MultiMeshInstance3D.new(); o.multimesh = mm; var m := ShaderMaterial.new(); m.shader = load("res://shaders/fans.gdshader"); o.material_override = m; o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; return o
## bowled: the three stumps at the batter's end go over, the bails fly
func fall(dt: float) -> void:
	fell += dt; var u := minf(1.0, fell * 2.6)
	for i in 3: var a := u * u * (1.15 + 0.25 * (i % 2)); var b := Basis(Vector3.RIGHT, a) * Basis(Vector3.BACK, (i - 1) * -0.35 * u); stumps[i][0].transform = Transform3D(b, stumps[i][1] - Vector3(0, 0.355, 0) + b * Vector3(0, 0.355, 0) + Vector3(0, 0.02, 0.1 * u))
	for i in 2: var w := minf(fell, 0.62); stumps[3 + i][0].transform = Transform3D(Basis(Vector3(1, 0.4, 0.2).normalized(), w * 14.0), stumps[3 + i][1] + Vector3((i - 0.5) * 1.1 * w, maxf(-0.70, 1.9 * w - 4.9 * w * w), 2.6 * w))
func crease() -> Vector3: return mid + Vector3(-0.42, 0, 9.0)
## every picture, from main: the way in when somebody stands at the crease, otherwise the game itself
func play(dt: float, hud: Hud) -> void:
	if not on:
		near = game.ride == null and not game.story.on and game.me_walk.global_position.distance_to(crease()) < 5.0
		if near and hud.take("enter"): start()
		elif game.ride == null and not near and game.me().distance_to(mid) < 78.0: hud.task = "पिच पर जाओ, बल्ला पकड़ो"
		return
	t += dt; hud.task = ("%d रन और चाहिए  •  " % (need - runs) if need > runs else "जीत गए!  •  " if need else "") + "%d रन  •  गेंद %d / 6%s" % [runs, mini(balls + 1, 6), "  •  %d विकेट" % outs if outs else ""]
	if hud.take("exit"): stop(); return
	var tap := hud.take("hit") or Input.is_action_just_pressed("ui_accept"); var me: People.Person = game.me_walk.p
	match state:
		"wait":
			bowler.play("idle"); if t > 1.3: state = "run"; t = 0.0; bowler.play("run")
		"run":
			var run: float = game.people.info.people[bowler.who].run; bowler.rate = 1.0; bowler.pos.z += run * dt; if bowler.pos.z > mid.z - 10.6: state = "arm"; t = 0.0; bowler.play("bowl"); bowler.frame = 0.0; bowler.blend = 0.4
		"arm":
			bowler.pos.z += 1.6 * dt * maxf(0.0, 1.0 - t); if t > 0.52: release()
		"fly":
			hold_last(bowler, 20.9); if tap and hit_t < 0.0: swing(hud)
			fly(dt); if hit_t >= 0.0 and q > 0.0 and t >= due: strike()
			elif ball.position.z > mid.z + 10.2: missed()
		"off": hold_last(bowler, 20.9); field(dt)
		"dead":
			if t > 1.7: after()
	if hit_t >= 0.0: me.frame = minf(16.9, (shot_t) * 40.0); shot_t += dt; if shot_t > 1.5 and state != "fly": hit_t = -1.0; me.play("bat")
	joy = move_toward(joy, 0.0, dt * 0.28); fans.material_override.set_shader_parameter("joy", joy); hands(me); if fell >= 0.0: fall(dt)
	ball.scale = Vector3.ONE * clampf(ball.position.distance_to(eye) / 11.0, 1.0, 8.0)      # a real ball would vanish on a phone far out
func hold_last(p: People.Person, f: float) -> void: if p.clip == "bowl" and p.frame > f: p.frame = f; p.rate = 0.0
## the bat in the batter's hands, from the same table the movement was made with
func hands(me: People.Person) -> void:
	var f: float = clampf(me.frame, 0.0, 16.0) if me.clip == "swing" else 0.0; var i := mini(int(f), 15); var k := f - i; var a: Array = way[i]; var b: Array = way[i + 1]; var h: float = game.people.info.people[me.who].height / 1.7
	var at := Vector3(lerpf(a[0], b[0], k), lerpf(a[1], b[1], k) * h, lerpf(a[2], b[2], k)); var d := Vector3(lerpf(a[3], b[3], k), lerpf(a[4], b[4], k), lerpf(a[5], b[5], k)).normalized(); var bs := Basis(Vector3.UP, me.yaw); var y := -(bs * d); var face := (bs * Vector3.RIGHT); face = (face - y * face.dot(y)).normalized() if absf(face.dot(y)) < 0.95 else bs * Vector3.BACK; face = (face - y * face.dot(y)).normalized()
	bat.transform = Transform3D(Basis(y.cross(face), y, face), me.pos + bs * at)
func start() -> void:
	var w: Walker = game.me_walk; on = true; near = false; w.velocity = Vector3.ZERO; w.process_mode = Node.PROCESS_MODE_DISABLED; w.global_position = crease(); w.reset_physics_interpolation(); var me := w.p; me.pos = crease(); me.yaw = PI * 0.5; w.yaw = me.yaw; me.play("bat"); me.rate = 1.0
	balls = 0; runs = 0; outs = 0; log = []; bat.visible = true; fans.visible = true; fans.multimesh.visible_instance_count = int(fans.multimesh.instance_count * {"low": 0.4, "mid": 0.7}.get(Q.level, 1.0)); joy = 0.5; var r: RandomNumberGenerator = game.rng
	bowler = man("bhaiya", Vector3(0.9, 0, -25), 0.0, r); keeper = man("chhotu", Vector3(0.1, 0, 14.5), PI, r); men = [{"p": keeper, "home": keeper.pos}]
	for i in FIELD.size(): var p := Vector3(FIELD[i][0], 0, FIELD[i][1]); var m := man(["bhaiya", "chacha", "chhotu"][i % 3], p, atan2(-p.x, 9.0 - p.z), r); men.append({"p": m, "home": m.pos})
	game.hud.clear(); game.hud.say("छह गेंद, एक ओवर", "गेंद पास आते ही मारो। लीवर आगे: छक्का, बगल: दिशा", 4.5); game.sound.play("cheer", -14.0); next(); eye = mid + Vector3(0.9, 2.2, 15.0); look = mid + Vector3(0, 1.0, -6); game.note("cricket")
func man(who: String, at: Vector3, yaw: float, r: RandomNumberGenerator) -> People.Person: var p: People.Person = game.people.add(who, r); p.pos = mid + at; p.yaw = yaw; p.clip = "idle"; p.old = "idle"; p.c1 = Color("e9ebee"); return p
func next() -> void: state = "wait"; t = 0.0; hit_t = -1.0; ball.visible = false; bowler.pos = mid + Vector3(0.9, 0, -25); bowler.yaw = 0.0; bowler.rate = 1.0; bowler.play("idle"); fell = -1.0; stand()
func release() -> void:
	var r: RandomNumberGenerator = game.rng; var kind := r.randi() % 4; speed = [21.0, 24.0, 16.5, 19.0][kind] + r.randf_range(-1, 1); pitch_z = [4.2, 2.6, 3.6, 7.4][kind] + r.randf_range(-0.6, 0.6); drift = [0.0, 0.3, 1.3, 0.0][kind] * (1.0 if r.randf() < 0.5 else -1.0)
	ball.position = bowler.pos + Vector3(-0.35, 2.15, 0.5); ball.visible = true; var go := mid + Vector3(r.randf_range(-0.22, 0.2), 0.04, pitch_z) - ball.position; var s := go.z / speed; v = Vector3(go.x / s, (go.y + 0.5 * G * s * s) / s, speed); landed = false; state = "fly"; t = 0.0; bowler.rate = 1.0; game.sound.play("tap", -16.0)
	due = s + (mid.z + 8.55 - (mid.z + pitch_z)) / (speed * 0.88)      # when the ball reaches the bat
func fly(dt: float) -> void:
	v.y -= G * dt; ball.position += v * dt
	if not landed and ball.position.y < mid.y + 0.04: landed = true; ball.position.y = mid.y + 0.04; v.y = absf(v.y) * 0.52 + 0.35; v.z *= 0.88; v.x = v.x * 0.5 + drift
func swing(_hud: Hud) -> void:
	hit_t = t; shot_t = 0.0; var late := t + REACH - due; q = 1.0 - absf(late) / 0.15; var me: People.Person = game.me_walk.p; me.play("swing"); me.frame = 0.0; me.rate = 0.0; me.blend = 0.5; loft = game.hud.stick.y < -0.35 or Input.is_key_pressed(KEY_UP)
	due = maxf(due, t + 0.05)
func strike() -> void:
	var r: RandomNumberGenerator = game.rng; var late := clampf((hit_t + REACH - due) / 0.17, -1, 1); var s: float = clampf(game.hud.stick.x + (Input.get_axis("ui_left", "ui_right")), -1, 1); var a := s * 1.05 + late * 0.55 + r.randf_range(-0.10, 0.10) * (1.5 - q)
	var power := lerpf(11.0, 37.5 if loft else 25.5, sqrt(clampf(q, 0, 1))) * r.randf_range(0.94, 1.04); var up := deg_to_rad(lerpf(58.0, 38.0, q) if loft else lerpf(14.0, 3.0, q)); ball.position = mid + Vector3(ball.position.x - mid.x, clampf(ball.position.y - mid.y, 0.3, 1.0), 8.4)
	v = Vector3(sin(a) * cos(up), sin(up), -cos(a) * cos(up)) * power; state = "off"; t = 0.0; bounced = 0; game.sound.play("crack", -3.0 if q > 0.5 else -9.0, 0.9 + 0.25 * q); plan()
## who runs for the ball: the one who can be first at a place on its way
func plan() -> void:
	chaser = {}; var best := 1e9; var p := ball.position; var u := v; var b := 0; var s := 0.0
	while s < 7.0:
		s += 0.05; u = step(p, u, 0.05); p += u * 0.05; if p.y < mid.y + 0.04: p.y = mid.y + 0.04; b += 1
		if flat(p) > rope: break
		for m in men:
			var need: float = maxf(0.0, m.p.pos.distance_to(Vector3(p.x, m.p.pos.y, p.z)) - 0.6) / 6.2 + 0.25
			if need <= s and p.y < 2.3 + mid.y and s < best: best = s; chaser = {"m": m, "at": Vector3(p.x, mid.y, p.z), "s": s, "air": b == 0}
func flat(p: Vector3) -> float: return Vector2(p.x - mid.x, p.z - mid.z).length()
func step(p: Vector3, u: Vector3, dt: float) -> Vector3:
	if p.y <= mid.y + 0.05 and u.y <= 0.0:
		if u.y < -1.2: u.y = -u.y * 0.40; u.x *= 0.72; u.z *= 0.72
		else: u.y = 0.0; var f := Vector2(u.x, u.z); f = f.move_toward(Vector2.ZERO, 3.4 * dt); u.x = f.x; u.z = f.y
	else: u.y -= G * dt; u *= 1.0 - 0.10 * dt
	return u
func field(dt: float) -> void:
	var was := ball.position.y; v = step(ball.position, v, dt); ball.position += v * dt; if ball.position.y < mid.y + 0.04: ball.position.y = mid.y + 0.04; bounced += 1 if was > mid.y + 0.06 or bounced == 0 else 0
	if chaser.size(): run_to(chaser.m.p, chaser.at, dt, 6.6)
	if flat(ball.position) > rope: score(6 if bounced == 0 else 4); return
	if chaser.size() and t >= chaser.s:
		chaser.m.p.play("idle"); ball.visible = false
		if chaser.air and game.rng.randf() < 0.8: out("कैच आउट!", "फील्डर ने पकड़ लिया"); return
		if chaser.air: score(1); say("कैच छूट गया!", "एक रन मिल गया"); return
		score(clampi(int((t + 0.5) / 1.9), 0, 3)); return
	if t > 8.0 or v.length() < 0.15 and t > 1.0: score(1)
func run_to(p: People.Person, at: Vector3, dt: float, top: float) -> void:
	var d := at - p.pos; d.y = 0.0
	if d.length() < 0.3: p.play("idle"); return
	p.play("run"); p.pos += d.normalized() * minf(d.length(), top * dt); p.yaw = lerp_angle(p.yaw, atan2(d.x, d.z), minf(1.0, dt * 9.0))
func missed() -> void:
	var x := ball.position.x - mid.x; var y := ball.position.y - mid.y; ball.visible = false
	if absf(x) < 0.15 and y < 0.76: fell = 0.0; out("बोल्ड!", "गिल्ली उड़ गई" if hit_t < 0.0 else ("जल्दी घुमा दिया" if hit_t + REACH < due else "देर हो गई"))
	else: log.append("•"); say("खाली गेंद", "" if hit_t < 0.0 else ("थोड़ा रुककर मारो" if hit_t + REACH < due else "थोड़ा पहले मारो")); done()
func score(n: int) -> void:
	runs += n; log.append(str(n) if n else "•")
	if n >= 4: joy = 1.0 if n == 6 else 0.7; say("छक्का!" if n == 6 else "चौका!", "गेंद सीधे रस्सी के पार" if n == 6 else "रस्सी तक दौड़ गई"); game.sound.play("cheer", -4.0 if n == 6 else -8.0)
	else: say(["कोई रन नहीं", "एक रन", "दो रन", "तीन रन"][n], "")
	done()
func out(a: String, b: String) -> void: outs += 1; log.append("W"); say(a, b); game.sound.play("crash", -12.0, 1.9); done()
func say(a: String, b: String) -> void: game.hud.say(a, b, 1.9)
func done() -> void: balls += 1; state = "dead"; t = 0.0
func after() -> void:
	for m in men: m.p.pos = m.home; m.p.play("idle"); var d: Vector3 = crease() - m.home; m.p.yaw = atan2(d.x, d.z)
	if balls >= 6 or outs >= 2: finish()
	else: next()
func finish() -> void:
	var best: float = game.extra.best.get("cricket", 0.0); var pay := runs * 5.0; game.money += pay; var new := float(runs) > best; if new: game.extra.best["cricket"] = float(runs)
	stop(); game.hud.say("%d रन, %d गेंद" % [runs, balls], "%s   ₹%d   %s" % ["  ".join(log), int(pay), "नया रिकॉर्ड!" if new and best > 0.0 else "सबसे अच्छा: %d" % int(maxf(best, runs))], 6.0); game.sound.play("coin"); if runs >= 20: game.sound.play("cheer", -5.0)
	game.save_game()
func stop() -> void:
	on = false; overs += 1; state = ""; bat.visible = false; ball.visible = false; fans.visible = false; game.people.all.erase(bowler); for m in men: game.people.all.erase(m.p)
	men = []; var w: Walker = game.me_walk; w.process_mode = Node.PROCESS_MODE_INHERIT; w.p.rate = 1.0; w.p.play("idle"); w.global_position = mid + Vector3(-1.6, 0.2, 9.4); w.yaw = PI; w.reset_physics_interpolation(); game.cam_yaw = 0.0; game.hud.clear()
## behind the batter; after the hit the view follows the ball
func shot(dt: float, cam: Camera3D) -> void:
	var to := mid + Vector3(0.95, 2.0, 15.6); var at := mid + Vector3(0.15, 0.95, -6.0); var f := 33.0
	if state == "off" or state == "dead" and v.z < 0.0 and hit_t >= 0.0: at = ball.position; at.y = mid.y + 0.6 + (at.y - mid.y) * 0.72; to = mid + Vector3(0.6, 5.0, 17.0); f = clampf(50.0 - at.distance_to(to) * 0.30, 26.0, 50.0)
	eye = eye.lerp(to, 1.0 - exp(-dt * 3.0)); look = look.lerp(at, 1.0 - exp(-dt * 7.0)); cam.position = eye; cam.look_at(look); cam.fov = lerpf(cam.fov, f, 1.0 - exp(-dt * 3.0))
