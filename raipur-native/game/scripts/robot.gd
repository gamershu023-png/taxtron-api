extends Node
## Test driver:  -- --test --drive=auto --secs=40 --time=day --out=/tmp   drives to fares by itself and reports what happened.
var g: Node; var t := 0.0; var log_t := 0.0; var pics := 0; var stuck := 0.0; var back := 0.0; var far := 0.0; var was := Vector3.ZERO; var low := 9.0; var high := -9.0; var flips := 0; var side := 0.0; var dodge := 0.0; var dodge_t := 0.0; var frames := 0; var way: Array = []
var lit := {"wait": 0.0}
func _ready() -> void:
	g = get_parent(); get_viewport().disable_3d = true; await get_tree().process_frame; g.menu.hide(); g.play(); if g.test.get("time", "") != "": g.set_time(g.test.time)
	var k: String = g.test.drive; if not k in ["walk", "plane"]: var r: Ride = g.rides[0]; if k != "auto": r = g.add_ride(k, Vector3(g.zg.rides[1][0], 0.8, g.zg.rides[1][1]), g.zg.rides[1][2])
	if k != "walk": await get_tree().create_timer(1.0).timeout
	if k != "walk": g.enter(g.field.plane if k == "plane" else g.rides[-1] if k != "auto" else g.rides[0])
	if g.test.has("from"):                                                         # --from=x_y_z_yaw  --way=x_z,x_z,...  drive or walk along these points
		var f: Array = Array(g.test.from.split("_")).map(func(x): return float(x)); var n: Node3D = g.ride if g.ride else g.me_walk; n.position = Vector3(f[0], f[1], f[2]); n.rotation.y = f[3] if g.ride else 0.0; n.reset_physics_interpolation()
	if g.test.has("way"): for q in g.test.way.split(","): way.append(Vector3(float(q.split("_")[0]), 0, float(q.split("_")[1])))
	g.cam_yaw = g.heading() + PI; was = g.me()
	if g.test.has("keep"):                                                        # --keep=1 --webcode= : a copy from the menu, and the start after it
		if g.cloud.code == "": g.menu.bring(g.test.webcode); return
		print("kept ", g.cloud.code, g.money, g.owned, g.hero, g.extra.up, g.rides.size()); g.test.erase("api")
	if g.test.has("api"):                                                         # --api=http://127.0.0.1:8124/ : make a copy, change, bring it back, delete it
		var c: Cloud = g.cloud; g.money = 777; g.owned = ["auto", "scooter", "car"]; g.extra.up = {"scooter": {"brake": 2, "col": 3}, "auto": {"engine": 1}}; await c.make(); print("save ", c.code, " ", Cloud.note, " ", c.state()); g.money = 900; await c.push(); var kk := c.code
		g.money = 0; g.owned = ["auto"]; g.extra.up = {}; c.code = ""; c.doc = {}; print("wrong ", await c.fetch("abcd"), Cloud.note, await c.fetch("ABCDEFGHJKMN"), Cloud.note); print("back ", await c.fetch(kk.to_lower()), " ", g.money, g.owned, g.extra.up, Cloud.note)
		if g.test.has("webcode"): print("web ", await c.fetch(g.test.webcode), g.money, g.owned, g.hero, g.extra.up, c.state())
		else: await c.remove(); print("gone ", c.code == "", Cloud.note, await c.fetch(kk), Cloud.note)
	if g.test.has("net"): g.net.enter()                                            # --net=1 --server=ws://127.0.0.1:8123/?open=1
func _physics_process(dt: float) -> void:
	t += dt; frames += 1; if g.test.has("bat"): over()
	if g.test.has("story"): tale()
	if g.test.has("toy"): toy()
	if t < 2.5: return
	var r: Ride = g.ride
	if r is Flyer: fly(r, dt)
	elif way.size():
		var to: Vector3 = way[0] - g.me(); to.y = 0.0
		if to.length() < (4.0 if r else 1.0): print("reached ", way.pop_front(), " at height %.2f t=%.0f" % [g.me().y, t]); return
		if r: var k := r.to_local(way[0]); var b := atan2(k.x, k.z); r.steer = clampf(b * 2.0, -1, 1); r.throttle = 0.7 if r.speed < 8.0 - absf(b) * 5.0 else 0.0; r.brake = 0.0; low = minf(low, r.position.y); high = maxf(high, r.position.y)
		if r and absf(r.speed) < 0.3 and frames % 240 == 0: print("stands at ", r.position, near(r))
		if not r and frames % 240 == 0 and g.me_walk.velocity.length() < 0.3: for i in g.me_walk.get_slide_collision_count(): var c: KinematicCollision3D = g.me_walk.get_slide_collision(i); print("held at ", c.get_position(), " normal ", c.get_normal().snapped(Vector3.ONE * 0.01), " ", c.get_collider_shape().shape.get_class(), " ", c.get_collider_shape().global_position)
		if not r: g.cam_yaw = atan2(to.x, to.z) + PI; g.hud.stick = Vector2(0, -0.8); g.look_idle = 0.0
	elif r:
		if g.test.has("work") and g.extra.run.is_empty() and g.job.is_empty():     # --work=parcel or lap
			if t > 3.0: print("work at t=%.0f money %d goals " % [t, g.money], g.extra.goals.map(func(x): return [x.k, snappedf(x.n, 0.1), x.of]), " best ", g.extra.best)
			if g.test.work == "lap": g.extra.lap(); print("lap of ", g.extra.run.get("len", 0), " m, gold at ", g.extra.run.get("par", 0), " gates ", g.extra.run.get("pts", []).map(func(q): return Vector2i(q.p.x, q.p.z)))
			else: g.extra.parcels()
		low = minf(low, r.position.y); high = maxf(high, r.position.y); if r.global_basis.y.y < 0.6:
			flips += 1; if flips % 60 == 1: print("tipped at t=%.1f " % t, r.position, " v %.1f " % r.speed, near(r))
		far += r.position.distance_to(was); was = r.position; var goal: Vector3 = g.aim(); var tgt := goal; var p: PackedVector3Array = g.path; var bi := -1; var bd := 1e9
		for i in p.size(): var d := p[i].distance_to(r.position); if d < bd: bd = d; bi = i
		if p.size() > 1 and goal.distance_to(r.position) > 9:
			var seg := 1; bd = 1e9
			for i in range(1, p.size()): var d := Geometry3D.get_closest_point_to_segment(r.position, p[i - 1], p[i]).distance_to(r.position); if d < bd: bd = d; seg = i
			var at: Vector3 = Geometry3D.get_closest_point_to_segment(r.position, p[seg - 1], p[seg]); var need := 4.0 + absf(r.speed) * 0.6
			while seg < p.size() - 1 and need > at.distance_to(p[seg]): need -= at.distance_to(p[seg]); at = p[seg]; seg += 1
			var d := (p[seg] - at).normalized(); tgt = at + d * need + Vector3(d.z, 0, -d.x) * 1.2
		var l := r.to_local(tgt); var a := atan2(l.x, l.z); var dist := goal.distance_to(r.position); var vt := clampf(11.0 - absf(a) * 9.0, 2.5, 11.0); vt = minf(vt, maxf(0.0, dist - 2.0) * 0.6); side = signf(a) if side == 0.0 and absf(a) > 1.3 else (0.0 if absf(a) < 0.7 else side); r.steer = side if side != 0.0 else clampf(a * 1.9, -1, 1); r.throttle = clampf((vt - r.speed) * 0.5, 0, 1); r.brake = clampf((r.speed - vt - 0.8) * 0.4, 0, 1)
		stuck = stuck + dt if absf(r.speed) < 0.4 and dist > 5 else 0.0
		if stuck > 1.5: var n := near(r); dodge = (-signf(r.to_local(n[0][1]).x) if n.size() else 1.0); dodge_t = 4.4; back = 2.6 if r.kind == "car" else 1.6; stuck = 0.0; if g.test.has("v"): print("reverse at ", r.position, " yaw %.2f " % r.rotation.y, near(r))
		dodge_t -= dt
		if back <= 0 and dodge_t > 0: r.steer = dodge; r.throttle = 0.5 if r.speed < 3.0 else 0.0
		if back > 0: back -= dt; r.throttle = 0; r.brake = 1.0; r.steer = 0.0 if dodge_t > 0 else -r.steer
	elif g.story.on and not g.story.talking and not g.test.has("toy"): var to: Vector3 = g.story.target() - g.me(); g.cam_yaw = atan2(to.x, to.z) + PI; g.hud.stick = Vector2(0, -0.8); g.look_idle = 0.0
	elif not g.test.has("way") and not g.test.has("toy") and not g.test.has("bat") and not g.story.talking: g.me_walk.move = Vector2(0, -1); g.hud.stick = Vector2(0, -0.8)
	if frames % 60 == 0 and g.test.has("vv"): print("f", frames, " ", Time.get_ticks_msec())
	if g.test.has("side"): g.cam_yaw = g.heading() + PI + float(g.test.side); g.look_idle = 0.0; g.cam_dist = 2.6
	if g.test.has("go") and t > float(g.test.go): g.test.erase("go"); print("travel"); if World.place == g.test.zone: for x in g.gates: if x.to == g.test.get("to", g.gate.to): g.travel(x); break
	if g.test.has("net") and frames % 300 == 0: print("net ", g.net.live, " ", g.net.total, " me ", g.me().snapped(Vector3.ONE * 0.1), g.net.others.values().map(func(o): return [o.name, o.kind, o.at.snapped(Vector3.ONE * 0.1), snappedf(o.h, 0.1), o.here]))
	if g.test.has("lights") and g.traffic.lights:                                 # --lights=1 : who crosses on red, who waits
		for c in g.traffic.cars:
			var k: int = c.e * 2 + (c.dir + 1) / 2; var o: Array = c.get("seen", [k, c.s]); c.seen = [k, c.s]
			if c.wait: lit.wait += dt
			for q in (g.traffic.lights.by.get([c.e, c.dir], []) if o[0] == k else []): if o[1] < q.s and c.s >= q.s: var col: int = g.traffic.lights.state(q)[0]; lit[col] = lit.get(col, 0) + 1
		if frames % 1200 == 0: print("lights ", lit)
	log_t += dt; get_viewport().disable_3d = log_t < float(g.test.get("every", "6")) - 0.1 and not g.test.has("net") and not (g.test.has("snap") and g.story.talking and frames % 40 > 30)      # saves work between pictures
	if log_t > float(g.test.get("every", "6")):
		log_t = 0.0; pics += 1; print("t=%.0f pos %.0f,%.0f y %.2f v %.1f km/h money %d cars %d walkers %d job %s draws %d tris %d" % [t, g.me().x, g.me().z, g.me().y, (r.speed if r else g.me_walk.velocity.length()) * 3.6, g.money, g.traffic.cars.size(), g.traffic.walkers.size(), g.job.size() > 0, RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)])
		var vp := get_viewport().get_viewport_rid(); var dr := []; for ty in 3: dr.append(RenderingServer.viewport_get_render_info(vp, ty, RenderingServer.VIEWPORT_RENDER_INFO_DRAW_CALLS_IN_FRAME))
		print("  draws: seen %d, shadow %d, screen %d" % dr)
		if DisplayServer.get_name() != "headless": await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_jpg("%s/drive%d.jpg" % [g.test.get("out", "/tmp"), pics], 0.9)
	if t > float(g.test.get("secs", "40")): print("END km %.2f trips %d money %d height %.2f..%.2f tipped %d" % [far / 1000, g.trips, g.money, low, high, flips]); get_tree().quit()
## what solid things stand against the ride
func near(r: Ride) -> Array:
	var b := BoxShape3D.new(); b.size = Vector3(r.k.box[0] + 0.2, r.k.box[1], r.k.box[2] + 0.2); var q := PhysicsShapeQueryParameters3D.new(); q.shape = b; q.transform = r.global_transform.translated_local(Vector3(0, r.k.box[3], 0)); q.exclude = [r.get_rid()]
	return r.get_world_3d().direct_space_state.intersect_shape(q, 6).map(func(h): var x := PhysicsServer3D.body_get_shape(h.rid, h.shape); var at := PhysicsServer3D.body_get_shape_transform(h.rid, h.shape).origin; return ["moving" if h.collider is AnimatableBody3D else "fixed", at, str(PhysicsServer3D.shape_get_data(x)).left(50)])
## flies the practice round: to the runway, through the rings, down again
func fly(r: Flyer, dt: float) -> void:
	var f: Airfield = g.field; var to: Vector3 = f.target(); var k: int = f.step_; var turn_: Vector3 = Vector3(f.air.turn[0], 0, f.air.turn[1]); low = minf(low, r.position.y); high = maxf(high, r.position.y); far += r.position.distance_to(was); was = r.position
	if side != k + 1.0: side = k + 1.0; print("step ", k, " t=%.0f at " % t, r.position.snapped(Vector3.ONE * 0.1), " v %.0f air %s" % [r.speed * 3.6, r.air])
	if k == 0 and way.is_empty(): way = [turn_, to]
	if k == 0:
		to = way[0]
		if Vector2(to.x - r.position.x, to.z - r.position.z).length() < 9.0 and way.size() > 1: way.pop_front()
	elif not r.air and k == 1: var u: Vector2 = -f.u; var q := Vector2(r.position.x, r.position.z) - f.a; var c: Vector2 = f.a + f.u * (q.dot(f.u) - 40.0); to = Vector3(c.x, 0, c.y); u = u
	elif k > f.rings.size() and r.air: var q := Vector2(r.position.x, r.position.z) - f.b; var c: Vector2 = f.b - f.u * (q.dot(-f.u) + 130.0); to = Vector3(c.x, 0, c.y)
	elif k > f.rings.size(): r.steer = 0.0; r.throttle = 0.0; r.brake = 1.0; return
	var d := to - r.position; var off := wrapf(atan2(d.x, d.z) - atan2(r.global_basis.z.x, r.global_basis.z.z), -PI, PI); r.steer = clampf(off * 2.2, -1, 1); r.brake = 0.0
	if r.air: var e := to.y - r.position.y; r.throttle = 1.0 if e > 4.0 else 0.0; r.brake = 1.0 if e < -4.0 or k > f.rings.size() else 0.0
	else: r.throttle = (1.0 if k == 1 and absf(off) < 0.25 else 0.5 if r.speed < 6.0 else 0.0); r.brake = 1.0 if k == 0 and r.speed > 8.0 else 0.0
	if g.test.has("v") and frames % 120 == 0: print("fly t=%.0f " % t, r.position.snapped(Vector3.ONE * 0.1), " v %.0f off %.2f gas %.1f brake %.1f slip %.2f up %.2f grounded %d" % [r.speed * 3.6, off, r.throttle, r.brake, r.slip, r.global_basis.y.y, r.grounded])
## --story=0 : plays one part of the story: drives to every goal, taps through the talks, takes the first answer
var snaps := 0; var told := ""; var walked := 0
func tale() -> void:
	var s: Story = g.story; var k := "%s %d.%d %s on %s talk %s" % [World.place, s.part, s.step, s.now().do if s.on and s.step < s.PARTS[s.part].steps.size() else "-", s.on, s.talking]
	if g.test.has("plan") and t > 2.6: plan(); g.test.erase("plan")
	if k != told: told = k; print("tale t=%.0f " % t, k, " at ", g.me().snapped(Vector3.ONE * 0.1), " left %.0f score %d/%d money %d" % [s.left, s.score, s.scored, g.money])
	if t > 3.0 and not s.on and not s.talking and walked == 0: walked = 1; s.begin(int(g.test.story))
	if g.test.has("v") and frames % 300 == 0 and s.on and g.ride: print("at ", g.me().snapped(Vector3.ONE * 0.1), " v %.1f path %d to %s gas %.1f brake %.1f" % [g.ride.speed, g.path.size(), g.aim(), g.ride.throttle, g.ride.brake], near(g.ride))
	if g.test.has("snap"): RenderingServer.render_loop_enabled = s.talking and frames % 40 > 30 or t < 1.0      # needs --fixed-fps
	if g.test.has("snap") and s.on and not s.talking and g.playing and frames % 50 == 0 and s.place.has("p") and g.ride and not g.ride is Flyer and not (s.now().get("raw", false) and g.me().distance_to(s.place.p) < 13.0): g.ride.global_position = s.place.p + Vector3(0, 0.4, 0); g.ride.linear_velocity = Vector3.ZERO; g.ride.reset_physics_interpolation()
	if s.talking and g.test.has("snap"):                                            # --snap=1 : a picture of every line that is said
		if frames % 40 == 31: s.shown = 999.0
		if frames % 40 == 39: snaps += 1; RenderingServer.force_draw(); get_viewport().get_texture().get_image().save_jpg("%s/talk%02d.jpg" % [g.test.out, snaps], 0.9)
	if s.talking and frames % 40 == 0:
		if s.card.size(): print("card ", s.card.t, " ", s.card.s, " ", s.card.p); s.end(); walked = 2; return
		s.shown = 999.0; if s.li >= s.lines.size() - 1 and s.asks.size(): s.choose(0)
		else: s.tap(Vector2.ZERO)
	if g.test.has("v") and frames % 600 == 0: print("foot ", g.me(), g.near_ride, g.rides.map(func(r): return [r.kind, r.global_position.snapped(Vector3.ONE * 0.1), r.freeze, r.brake, r.linear_velocity.length()]))
	if s.on and not s.talking and g.playing and g.ride and s.now().get("raw", false) and s.now().do == "talk" and g.me().distance_to(s.target()) < 13.0: g.ride.brake = 1.0; g.ride.throttle = 0.0
	if s.on and not s.talking and g.playing and g.ride and s.now().get("raw", false) and s.now().do == "ride": # off the road: straight on
		if way.is_empty() and g.me().distance_to(s.target()) < 95.0 and g.me().distance_to(s.target()) > 5.0: way = [s.target()]
		elif g.me().distance_to(s.target()) < 6.0: way = []; g.ride.brake = 1.0; g.ride.throttle = 0.0
	if s.on and not s.talking and g.playing and s.now().do == "toy": # on foot through the gate to the little station, in when the train stands
		if g.ride: g.ride.brake = 1.0; g.ride.throttle = 0.0; g.leave()
		if way.is_empty() and not g.garden.aboard and g.me().distance_to(s.target()) > 5.0: way = [Vector3(-10, 0, 90), s.target()]
		if g.garden.near and not g.garden.aboard: g.hud.tapped.append("enter"); way = []
		if g.garden.aboard: way = []
	if s.on and not s.talking and g.cricket and g.cricket.on: way = []; if not g.test.has("bat"): g.test.bat = "0.05"
	elif s.on and not s.talking and s.now().do == "bat" and g.playing and way.is_empty() and g.me().distance_to(s.target()) > 2.0: way = [s.target()]
	if s.on and not s.talking and s.now().do in ["walk", "plane"] and g.playing:
		if g.ride and not g.ride is Flyer: g.ride.brake = 1.0; g.ride.throttle = 0.0; g.leave()
		if s.now().do == "plane" and g.near_ride is Flyer: way = []; side = 0.0; g.enter(g.near_ride)
## --plan=x_z,x_z,... : metres of road from one of these places to the next, and where one would stop
func plan() -> void:
	var was_: Vector3 = g.me()
	for q in g.test.plan.split(","):
		var sp: Dictionary = g.story.spot([float(q.split("_")[0]), float(q.split("_")[1])]); var p: PackedVector3Array = g.traffic.route(was_, sp.p); var l := 0.0; for i in p.size() - 1: l += p[i].distance_to(p[i + 1])
		print("plan ", q, " stop ", sp.p.snapped(Vector3.ONE * 0.1), " road %.1f m wide, %.0f m" % [g.traffic.edges[g.traffic.closest(sp.p)[0]].w, l]); was_ = sp.p

## --zone=maitri --drive=walk --toy=1 : waits at the station, rides the toy train round the garden, gets out (--toy=2: half way, by the button)
var toy_was := ""; var toy_low := 1e9
func toy() -> void:
	var z: Garden = g.garden; var now := "ride" if z.aboard else ("near" if z.near else "wait"); var n := 0
	if frames == 30: g.me_walk.position = Vector3(z.zoo.stand[0], 0.5, z.zoo.stand[1]); g.me_walk.reset_physics_interpolation()
	if now != toy_was: toy_was = now; print("toy %s t=%.1f me " % [now, t], g.me().snapped(Vector3.ONE * 0.1), " train %.0f of %.0f money %d" % [z.s, z.long, g.money])
	if now == "near" and not g.test.has("rode"): g.test.rode = 1; g.hud.tapped.append("enter")
	if z.aboard and g.test.toy == "2" and z.lap > 400.0: g.hud.tapped.append("exit"); g.test.toy = "1"
	if frames % 300 == 0:
		for h in z.herds: for a in h.all: if a.do != "float" and not z.inside(h, a.at): n += 1
		print("toy t=%.0f v %.1f herds out of place %d, strolling %d, walking %d, me " % [t, z.v, n, z.strollers.size(), z.herds.reduce(func(s, h): return s + h.all.filter(func(a): return a.amp > 0.5).size(), 0)], g.me().snapped(Vector3.ONE * 0.1))

## --zone=parsada --drive=walk --bat=0.05 : plays one over; the number is the greatest error of the tap in seconds
var err := 0.0; var was_state := ""
func over() -> void:
	var c: Cricket = g.cricket; if t < 1.0 or c == null: return
	if not c.on:
		if c.near and g.hud.msg == "" or c.near and not c.balls: g.hud.tapped.append("enter")
		elif c.balls == 0 and t < 3.0: g.me_walk.global_position = c.crease() + Vector3(0, 0.3, 2)
		return
	if c.state != was_state:
		was_state = c.state; print("bat %s ball %d runs %d out %d  due %.2f  at %s far %.0f  chaser %s" % [c.state, c.balls, c.runs, c.outs, c.due, (c.ball.position - c.mid).snapped(Vector3.ONE * 0.1), c.flat(c.ball.position), c.chaser.get("s", -1.0)]); if c.state == "dead": print("   ", g.hud.msg, " ", g.hud.sub, " ", c.log)
		if c.state == "arm": err = g.rng.randf_range(-1, 1) * float(g.test.bat); g.hud.stick = Vector2(g.rng.randf_range(-1, 1), -1.0 if g.rng.randf() < 0.5 else 0.0)
	if c.state == "fly" and c.hit_t < 0.0 and c.t >= c.due - Cricket.REACH + err: g.hud.tapped.append("hit")
