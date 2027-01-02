extends Node
## Tests the touch controls with made-up fingers:  -- --test --thumbs=1 [--out=folder for pictures];  --thumbs=look makes only the pictures, for a screen of another shape
var g: Node; var h: Hud; var bad := 0
func _ready() -> void: run()
func finger(i: int, p: Vector2, on: bool) -> void: var e := InputEventScreenTouch.new(); e.index = i; e.position = p; e.pressed = on; h._input(e)
func drag(i: int, a: Vector2, b: Vector2) -> void: var e := InputEventScreenDrag.new(); e.index = i; e.position = b; e.relative = b - a; h._input(e)
func at(n: String) -> Vector2:
	for q in h.buttons(): if q[0] == n: return q[1]
	return Vector2(-1, -1)
func wait(s: float) -> void: await get_tree().create_timer(s).timeout
func ok(what: String, yes: bool, more: Variant = "") -> void: print("ok   " if yes else "BAD  ", what, "  ", more); bad += 0 if yes else 1
func pic(n: String) -> void:
	if g.test.has("out"): await wait(0.3); await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_jpg("%s/%s.jpg" % [g.test.out, n], 0.9)
func run() -> void:
	g = get_parent(); h = g.hud
	if g.test.thumbs == "look":
		await pic("title"); g.menu.hide(); g.play(); g.enter(g.rides[0]); await wait(1.5); await pic("drive"); g.menu.pause(); await pic("pause"); g.menu.settings(g.menu.pause); await pic("settings"); g.menu.controls(g.menu.pause); await pic("controls"); g.menu.division(0); await pic("places"); g.menu.credits(); await pic("credits"); g.menu.together(); await pic("together"); get_tree().quit(); return
	if g.test.thumbs == "guide":                                                   # --guide=1: the first ride, step by step
		g.menu.hide(); g.play(); await wait(0.5); print(h.tip); await pic("g0"); g.me_walk.position = g.rides[0].position + g.rides[0].global_basis.x * 1.6; await wait(0.5); print(h.tip); await pic("g1"); g.enter(g.rides[0]); await wait(0.4); print(h.tip); await pic("g2")
		finger(1, at("gas"), true); await wait(1.5); print(h.tip); await pic("g3"); finger(2, h.wheel_at() + Vector2(60, 0), true); await wait(0.9); finger(2, Vector2.ZERO, false); finger(1, Vector2.ZERO, false); await wait(0.3); print(h.tip); await pic("g4")
		g.board(g.offers[0]); await wait(0.3); print(h.tip); g.trips = 2; g.arrive(); await wait(0.3); print("end ", h.tip, h.msg, " ", g.trips); await wait(3.3); print(h.msg, h.sub, g.extra.rank_line()); await pic("g5"); g.menu.jobs(); g.menu.show(); await pic("g6"); g.menu.hide(); g.photo.start(); await pic("g7"); await g.photo.snap(); print("saved ", DirAccess.get_files_at(g.test.out + "/Chhattisgarh Grind")); get_tree().quit(); return
	if not g.test.has("out"): get_viewport().disable_3d = true
	await wait(0.5); g.menu.hide(); g.play(); await wait(0.5); var w := Vector2(200, 560); var was: Vector3 = g.me()
	h.way = "pads"; finger(0, w, true); drag(0, w, w + Vector2(0, -50)); ok("half push walks", not h.running() and h.stick.y < -0.4, h.stick); await wait(0.6); drag(0, w, w + Vector2(0, -150)); ok("full push runs, the stick follows", h.running() and h.base.y < w.y, h.base); await wait(0.6); await pic("walk"); finger(0, w, false); ok("lifted, stands", h.stick == Vector2.ZERO); ok("walked", g.me().distance_to(was) > 0.8, g.me().distance_to(was))
	await wait(0.5); g.enter(g.rides[0]); await wait(1.0); var r: Ride = g.ride
	for way in ["pads", "wheel", "tilt"]:
		for m in [false, true]:
			h.way = way; h.mirror = m; h.auto_gas = false; h.clear(); await wait(0.2); var gas := at("gas"); var c := h.wheel_at(); ok("%s%s: gas on its side" % [way, " mirrored" if m else ""], (gas.x < h.size.x / 2) == m, gas)
			for q in h.buttons(): ok("  %s on the screen" % q[0], Rect2(Vector2.ZERO, h.size).grow(-q[2] * 0.6).has_point(q[1]), q[1])
			finger(1, gas + Vector2(0, 40), true); await wait(0.4); ok("  gas", r.throttle > 0.9, r.throttle); var br := at("brake")
			if way != "tilt":
				drag(1, gas, br); await wait(0.1); ok("  slid to the brake", h.down("brake") and r.brake > 0.9 and not h.down("gas")); drag(1, br, gas); await wait(0.3)
				finger(2, c + Vector2(-70, 0), true); if way == "wheel": drag(2, c, c + Vector2(-190, 0))
				await wait(0.5); ok("  left", r.steer > 0.7, r.steer); drag(2, c, c + Vector2(70, 0)); await wait(0.5); ok("  over to the right without lifting", r.steer < -0.5, r.steer)
				if not m: await pic(way)
				finger(2, c, false); await wait(0.4); ok("  let go, straight", absf(h.turn) < 0.01, h.turn)
			elif not m: await pic(way)
			finger(1, gas, false); await wait(0.3); ok("  gas let go", r.throttle < 0.05, r.throttle); finger(3, at("brake"), true); await wait(1.5); finger(3, Vector2.ZERO, false)
	h.mirror = false; h.way = "pads"; h.clear(); await wait(0.3); g.dry(); await wait(0.6); finger(1, at("gas"), true); await wait(1.5); var v0 := r.speed; g.menu.pause(); await wait(0.1); var p0 := r.position; await wait(1.5); ok("the menu holds the vehicle", r.position.distance_to(p0) < 0.02, r.position.distance_to(p0)); g.menu.shut(); await wait(0.1); ok("and lets it go with its speed", absf(r.speed - v0) < 2.5 and v0 > 2.0, [v0, r.speed])
	g.menu.pause(); g.menu.hide(); g.photo.start(); await wait(0.3); var y0: float = g.photo.yaw; var e1 := InputEventScreenTouch.new(); e1.pressed = true; e1.position = Vector2(300, 300); g.photo._input(e1); var e2 := InputEventScreenDrag.new(); e2.position = Vector2(400, 300); e2.relative = Vector2(100, 0); g.photo._input(e2); ok("photo: a finger turns the camera", g.photo.yaw < y0); await pic("photo")
	if g.test.has("out"): await g.photo.snap(); ok("photo saved", DirAccess.get_files_at(g.test.out + "/Chhattisgarh Grind").size() > 0)
	g.photo.stop(); ok("back in the menu from the photo", g.menu.visible and h.visible); g.menu.shut()
	h.auto_gas = true; h.clear(); await wait(0.3); ok("automatic gas waits", r.throttle < 0.05); g.dry(); await wait(0.5); finger(1, at("gas"), true); await wait(0.2); finger(1, Vector2.ZERO, false); await wait(0.4); ok("automatic gas goes on", r.throttle > 0.3, r.throttle)
	finger(1, at("brake"), true); for _i in 40: await wait(0.1); if not h.going: break
	finger(1, Vector2.ZERO, false); await wait(0.4); ok("braked to a stop, it stays", r.throttle < 0.05, r.throttle)
	h.auto_gas = false; h.clear(); var e: Dictionary = g.traffic.edges[0]; for x in g.traffic.edges: if x.len > e.len: e = x
	for help in [false, true]:                                                     # a little askew on the longest road, both hands off the steering
		g.help = help; var a0: Vector3 = g.traffic.point(e, e.len * 0.3, 1, e.w * 0.22); var a1: Vector3 = g.traffic.point(e, e.len * 0.3 + 2.0, 1, e.w * 0.22); var yaw := atan2(a1.x - a0.x, a1.z - a0.z) + 0.07
		r.linear_velocity = Vector3.ZERO; r.angular_velocity = Vector3.ZERO; r.rotation = Vector3(0, yaw, 0); r.position = a0 + Vector3(0, 0.5, 0); r.reset_physics_interpolation(); await wait(0.5); finger(1, at("gas"), true); await wait(6.0); finger(1, Vector2.ZERO, false)
		var c: Array = g.traffic.closest(g.me()); ok("help %s: metres from the middle of the road" % ("on" if help else "off"), not help or c[2] < e.w * 0.5, "%.1f of %.1f, %d km/h" % [c[2], e.w * 0.5, r.speed * 3.6])
	h.edit = true; var a := at("horn"); finger(0, a, true); drag(0, a, a + Vector2(-60, -80)); finger(0, a, false); ok("button moved", at("horn").distance_to(a + Vector2(-60, -80)) < 1.0, at("horn")); drag(0, a, a); await pic("edit")
	finger(0, a + Vector2(-60, -80), true); drag(0, a, a + Vector2(9000, 9000)); finger(0, a, false); ok("never off the screen", Rect2(Vector2.ZERO, h.size).has_point(at("horn")), at("horn")); h.edit_done(true); ok("as before", at("horn") == a); h.edit_done(false); ok("back in the menu", g.menu.visible and not h.edit); await pic("menu")
	g.menu.shut(); var back := func() -> void: OS.delay_msec(300); for _i in 2: g._notification(NOTIFICATION_WM_GO_BACK_REQUEST)
	back.call(); ok("back button pauses, also when it comes twice", not g.playing and g.menu.visible); back.call(); ok("and goes on", g.playing and not g.menu.visible); g.menu.pause(); g.menu.controls(g.menu.pause); back.call(); ok("back from a page inside", g.menu.visible and not g.menu.top); back.call(); ok("to the pause menu", g.menu.top)
	print("thumbs done, bad: ", bad); get_tree().quit(1 if bad else 0)
