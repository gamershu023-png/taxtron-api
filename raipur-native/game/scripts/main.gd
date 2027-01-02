extends Node3D
## The game itself: loading, menu, camera, walking and driving, fares and deliveries, time of day, saving.
var world: World; var people: People; var traffic: Traffic; var hud: Hud; var sound: Sound; var menu: Menu; var cam: Camera3D; var me_walk: Walker; var ride: Ride; var rides: Array = []; var near_ride: Ride
var playing := false:
	set(v): playing = v; hold(not v)
var photo := Photo.new(); var cam_yaw := 0.0; var cam_pitch := -0.16; var cam_pos := Vector3.ZERO; var cam_dist := 4.0; var look_idle := 9.0; var shake := 0.0; var orbit := 0.0
var money := 0.0; var shown_money := 0.0; var hero := "budhru"; var owned: Array = ["auto"]; var trips := 0; var clock := 0.0; var order := ["day", "evening", "night", "day", "rain", "evening"]; var phase := 0
var offers: Array = []; var job: Dictionary = {}; var job_time := -1.0; var path := PackedVector3Array(); var path_t := 0.0; var beams: Array = []; var fade := 0.0; var fade_to := 0.0; var fade_text := ""; var rng := RandomNumberGenerator.new(); var test := {}; var auto_t := 0.0; var still := 0.0; var slow := 0.0; var fps_t := 0.0; var last_v := Vector3.ZERO
var trains: Trains; var garden: Garden; var cricket: Cricket; var crowd: Crowd; var homes: Crowd; var extra := Extra.new(); var field: Airfield; var story := Story.new(); var net := Net.new(); var cloud := Cloud.new(); var zg: Dictionary = {}; var gate := {}; var gates: Array[Dictionary] = []; var hands := 0.0; var chime := -1; static var came := ""; static var arrive_in := ""; static var carry := {}            # the ride one comes with from another place
const SAVE := "user://save.json"
const PRICE := {"auto": 0, "scooter": 1500, "bike": 4000, "car": 12000}
const TALK := ["भैया, ज़रा जल्दी चलो!", "आराम से चलाना, सामान है।", "मीटर से चलोगे ना?", "गोल चौक तो बहुत सुंदर हो गया है।", "आज बहुत धूप है भैया।", "बस यहीं पास में है।"]
func _ready() -> void:
	rng.randomize(); var a := Q.args()                                    # test switches; the store version has none
	for x in a: var p := x.trim_prefix("--").split("="); test[p[0]] = p[1] if p.size() > 1 else "1"
	if not test.has("test"): test.erase("q")
	cam = Camera3D.new(); add_child(cam); cam.near = 0.12; cam.far = 1500; cam.fov = 62; cam.position = Vector3(-30, 4, 34); cam.look_at(Vector3(0, 3, 0)); cam.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF
	var layer := CanvasLayer.new(); add_child(layer); hud = Hud.new(); hud.game = self; hud.visible = false; layer.add_child(hud); story.game = self; layer.add_child(story); menu = Menu.new(); menu.game = self; layer.add_child(menu); photo.game = self; layer.add_child(photo)
	if test.has("zone") and came == "": World.place = test.zone
	elif not test.size() and FileAccess.file_exists(SAVE): var sv: Variant = read(SAVE); if sv is Dictionary and ResourceLoader.exists("res://data/%s/sdf.png" % sv.get("zone", "")): World.place = sv.zone
	world = World.new(); add_child(world); var t0 := Time.get_ticks_msec(); world.progress.connect(menu.loading); await world.build()
	people = People.new(); add_child(people); people.setup(world); print("loaded in ", Time.get_ticks_msec() - t0, " ms")
	if test.has("shots") and world.zone.get("rail") != null: railway(null)
	if test.has("shots"): waiting()
	if test.has("shots") and world.zone.game.has("zoo"): garden = Garden.new(); add_child(garden); garden.setup(world, people)
	if test.has("shots"): hud.hide(); menu.hide(); add_child(load("res://scripts/test.gd").new()); return
	traffic = Traffic.new(); add_child(traffic); traffic.setup(world, people); traffic.bus_share = float(test.get("buses", "0.16")); traffic.rides = rides; sound = Sound.new(); add_child(sound); extra.game = self; add_child(extra); load_game(); extra.new_day(); net.game = self; cloud.game = self; Q.changed.connect(world.requality)
	if world.zone.get("rail") != null: railway(sound)
	waiting()
	if world.zone.game.has("zoo"): garden = Garden.new(); add_child(garden); garden.setup(world, people, self)
	me_walk = Walker.new(); me_walk.p = people.add(hero, rng); dress(); add_child(me_walk); people.mine = me_walk.p; zg = world.zone.game; var at: Array = zg.rides; var st: Array = zg.start
	for i in owned.size(): add_ride(owned[i], Vector3(at[i][0], 0.7, at[i][1]), at[i][2])
	me_walk.position = Vector3(st[0], 0.3, st[1]); me_walk.yaw = st[2]; cam_yaw = st[3]; for i in 3: var b := beam(); beams.append(b)
	for x in zg.exits:
		var gt := snap(Vector3(x.at[0], 0, x.at[1]), true); var gb := beam(); gb.position = gt.p; gb.material_override = beams[0].material_override.duplicate(); gb.material_override.set_shader_parameter("col", Color(0.25, 0.75, 1.0)); gb.visible = true; var gi := snap(gt.p); gt.inn = gi if gi.p.distance_to(gt.p) < 70.0 and way_len(gi.p, Vector3(zg.rides[0][0], 0, zg.rides[0][1])) < 9e5 else gt.duplicate(); gt.beam = gb; gt.to = x.to; gt.hi = x.hi; gates.append(gt)
	if zg.has("cricket"): cricket = Cricket.new(); add_child(cricket); cricket.setup(self)
	if zg.has("air"): field = Airfield.new(); add_child(field); field.setup(self)
	gate = gates[0]; for x in gates: if x.to == came: gate = x
	set_time(order[phase]); hud.visible = true; if Guide.wanted(self): var gd := Guide.new(); gd.game = self; add_child(gd)
	menu.title(); add_child(net); add_child(cloud)
	if test.has("drive"): print("gates of ", World.place, gates.map(func(g): return [g.to, int(Vector2(g.p.x - zg.rides[0][0], g.p.z - zg.rides[0][1]).length()), int(way_len(Vector3(zg.rides[0][0], 0, zg.rides[0][1]), g.p))]))
	if came != "":
		var road: bool = gate.to == came                                          # by road one comes in at the light, from the menu at the stand
		if road and arrive_in == "": me_walk.position = gate.inn.p + Vector3(0, 0.3, 0) + Vector3(sin(gate.inn.yaw), 0, cos(gate.inn.yaw)) * 10.0; me_walk.yaw = gate.inn.yaw; cam_yaw = gate.inn.yaw + PI
		for r in rides:
			if r.kind != arrive_in: continue
			if road: r.position = gate.inn.p + Vector3(0, 0.7, 0) + Vector3(sin(gate.inn.yaw), 0, cos(gate.inn.yaw)) * 12.0; r.rotation.y = gate.inn.yaw
			r.reset_physics_interpolation(); me_walk.position = r.position; enter(r); cam_yaw = r.rotation.y + PI
		arrive_in = ""; came = ""; print("arrived in ", World.place, " at ", me_walk.position); menu.hide(); play(); hud.say(world.zone.hi, zg.about, 4.0)
		if carry.size() and ride: ride_on()
		story.resume()
	carry = {}; if test.has("money"): money = float(test.money)
	if test.has("menu"):
		if test.has("server"): net.enter(); await get_tree().create_timer(2.0).timeout
		for w in [menu.title, menu.tale.bind(menu.title), menu.pause, menu.jobs, menu.garage, menu.workshop.bind("auto"), menu.together, menu.talk, menu.player.bind(1, "तेज तोता 16"), menu.online, menu.places, menu.division.bind(3), menu.settings.bind(menu.title), menu.credits]: w.call(); await get_tree().create_timer(0.9).timeout; await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_jpg("%s/menu%d.jpg" % [test.out, orbit * 1000], 0.9)
		get_tree().quit()
	if test.has("drive"): add_child(load("res://scripts/robot.gd").new())
	if test.has("thumbs"): add_child(load("res://scripts/thumbs.gd").new())
	if test.has("fuzz"): add_child(load("res://scripts/fuzz.gd").new())
func waiting() -> void:
	if world.zone.get("crowd", []).size(): crowd = Crowd.new(); add_child(crowd); crowd.setup(people, world.zone.crowd)
	if world.homes.size(): homes = Crowd.new(); add_child(homes); homes.share = 0.8; homes.setup(people, world.homes)
func railway(s: Sound) -> void: trains = Trains.new(); add_child(trains); trains.setup(world, people, s)
func add_ride(k: String, at: Vector3, yaw: float) -> Ride:
	var r := (Flyer.new() if k == "plane" else Ride.new()).make(k, Color({"auto": "e6b30f", "scooter": "b5233a", "bike": "18365f", "car": "e8e8e4", "plane": "ffffff"}[k]), world); r.position = at; r.rotation.y = yaw; add_child(r); rides.append(r); extra.fit(r); r.lights(world.time in ["night", "rain"]); return r
func dress() -> void:
	me_walk.p.who = hero; me_walk.p.seed = 0.31; me_walk.p.lodmin = 0; if hero == "budhru": me_walk.p.c1 = Color("8fb3cf"); me_walk.p.c2 = 3
	else: me_walk.p.c1 = Color("c2447a"); me_walk.p.c2 = 5
func me() -> Vector3: return ride.get_global_transform_interpolated().origin if ride else me_walk.get_global_transform_interpolated().origin
func heading() -> float: var f := ride.global_basis.z if ride else Vector3.ZERO; return atan2(f.x, f.z) if ride else me_walk.yaw
func set_time(t: String) -> void:
	world.light(t); sound.weather(t); for r in rides: r.lights(t == "night" or t == "rain"); r.wet = 1.0 if t == "rain" else 0.0
# ------------------------------------------------------------------ work
func beam() -> MeshInstance3D:
	var m := MeshInstance3D.new(); var c := CylinderMesh.new(); c.top_radius = 1.5; c.bottom_radius = 1.5; c.height = 5.0; c.cap_top = false; c.cap_bottom = false; c.radial_segments = 28; c.rings = 1; m.mesh = c; var s := Shader.new(); s.code = "shader_type spatial; render_mode unshaded, cull_disabled, blend_add, depth_draw_never, shadows_disabled; uniform vec4 col : source_color = vec4(1.0,0.72,0.16,1.0); void fragment() { float h = 1.0 - UV.y * 2.0; float a = pow(clamp(UV.y * 2.0, 0.0, 1.0), 3.0) * 0.55 + smoothstep(0.46, 0.5, UV.y) * 0.6; ALBEDO = col.rgb * a * (0.85 + 0.15 * sin(TIME * 3.0)); }"; var mt := ShaderMaterial.new(); mt.shader = s; m.material_override = mt; m.visible = false; m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(m); return m
func roadside(from: Vector3, lo: float, hi: float) -> Dictionary:
	for _i in 200:
		var e: Dictionary = traffic.edges[rng.randi() % traffic.edges.size()]; if e.len < 20 or e.ring or e.fly or e.w < 3.8: continue
		var s := rng.randf_range(6, e.len - 6); var d := 1; var p := traffic.point(e, s, d, e.w * 0.5 - 0.9); var r := p.distance_to(from); if r < lo or r > hi or maxf(absf(p.x), absf(p.z)) > float(world.zone.half) - 80.0: continue
		return {"p": p, "stand": traffic.point(e, s, d, e.w * 0.5 + (0.9 if e.major else 0.2)), "name": place(p)}
	return {"p": from + Vector3(20, 0, 0), "stand": from + Vector3(22, 0, 0), "name": world.zone.hi}
## the nearest spot on a main road, in the left lane, heading for the middle of the map
func snap(at: Vector3, free := false) -> Dictionary:                                # free: a way out; a smaller road will do, but not beside the stand or another way out
	var bd := 1e9; var o := {"p": at, "yaw": 0.0}; var home := Vector3(zg.rides[0][0], 0, zg.rides[0][1]) if free else Vector3.ZERO
	for e in traffic.edges:
		if not e.major and (not free or e.w < 3.4) or e.fly or e.len < 12: continue
		for s in range(4, int(e.len) - 4, 4):
			var d := 1; var a: Vector3 = traffic.point(e, s, d, 0)
			var cost: float = a.distance_to(at) + (0.0 if e.major else 70.0)
			if free and (a.distance_to(home) < 60.0 or gates.any(func(g): return g.p.distance_to(a) < 30.0) or maxf(absf(a.x), absf(a.z)) > float(world.zone.half) - 12.0): cost += 400.0
			if cost < bd:
				var h: Vector3 = (traffic.point(e, s + 1, 1, 0) - a).normalized()
				if h.dot(-a) < 0:
					if e.ow and not free: continue
					if not e.ow: h = -h; d = -1
				if free and way_len(home, a) > 9e5: continue
				bd = cost; o = {"p": a + Vector3(h.z, 0, -h.x) * (e.w * 0.25 if e.ow else e.w * 0.24), "yaw": atan2(h.x, h.z)}
	return o
func travel(x: Dictionary = gate) -> void:
	if fade_to > 0.5: return
	fade_text = x.hi; fade_to = 1.0; playing = false; var k: String = ride.kind if ride and not ride is Flyer else ""; await get_tree().create_timer(0.8).timeout; arrive_in = k; came = World.place; World.place = x.to; save_game(); get_tree().paused = false; get_tree().reload_current_scene()
func ring_clock(db := 0.0) -> void:
	if world.zone.clock != null: var d := me().distance_to(Vector3.ZERO); if d < 260.0: sound.play("chime", lerpf(-3.0, -34.0, clampf((d - 20.0) / 240.0, 0, 1)) + db)
func place(p: Vector3) -> String:
	var bd := 70.0; var n := ""
	for q in world.zone.places: var d := Vector2(q.x - p.x, q.z - p.z).length(); if d < bd: bd = d; n = q.hi
	if n != "": return n + " के पास"
	var dr := ["उत्तर", "पूर्व", "दक्षिण", "पश्चिम"]; var a := int(round(atan2(p.x, -p.z) / (PI / 2))) % 4; return zg.town + " " + dr[(a + 4) % 4]
func offer() -> void:
	while offers.size() < 3:
		var f := roadside(me(), 30, 260)
		for _k in 8:                                                               # near by road, not just near: a divider can lie between
			var w := way_len(me(), f.p, ride.global_basis.z if ride else Vector3.ZERO)
			if w > 15.0 and w < 420.0: break
			f = roadside(me(), 30, 260)
		var q := people.add(["didi", "dada", "chhotu", "bhaiya", "dadi", "chacha", "sukwaro"][rng.randi() % 7], rng); q.clip = "idle"; q.pos = f.stand; var dd: Vector3 = f.p - f.stand; q.yaw = atan2(dd.x, dd.z); q.pos.y = ground(f.stand); offers.append({"from": f, "q": q})
func ground(p: Vector3) -> float: var h := get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(Vector3(p.x, 1.4, p.z), Vector3(p.x, -2, p.z), 1)); return h.position.y if h and h.position.y < 0.6 else 0.15
func marks() -> Array:
	var o := []
	if story.on: o.append([story.target(), Color(1.0, 0.45, 0.75)])
	elif job.size(): o.append([job.to.p, Color(0.35, 0.85, 0.45)])
	elif extra.run.size(): o.append([extra.target(), Color(0.35, 0.85, 0.45)])
	else: for f in offers: o.append([f.from.p, Hud.GOLD])
	for x in gates: o.append([x.p, Color(0.3, 0.8, 1.0)])
	if ride == null: for r in rides: o.append([r.global_position, Color(0.4, 0.7, 1.0)])
	return o
func work(dt: float) -> void:
	if story.talking: playing = false; hold(true); return
	if story.on: extra.moved(dt); story.run(dt); return
	if ride is Flyer:
		for i in 3: beams[i].visible = false
		field.fly(dt); return
	offer(); extra.moved(dt); for i in 3: beams[i].visible = false
	if extra.run.size(): extra.step(dt)
	elif job.is_empty():
		hud.task = "सवारी ढूँढो" if ride else ("गाड़ी में बैठो" if near_ride == null else ""); job_time = -1.0
		for i in offers.size():
			var f: Dictionary = offers[i]; var d := me().distance_to(f.from.p); beams[i].visible = ride != null; beams[i].position = f.from.p
			if ride and d < 4.5 and absf(ride.speed) < 1.2: board(f); return
			if d > 330: people.all.erase(f.q); offers.remove_at(i); return
	else:
		beams[0].visible = true; beams[0].position = job.to.p; job.t += dt; job_time = 1.0 - job.t / job.limit; var d := me().distance_to(job.to.p); hud.task = "%s  •  %d मीटर" % [job.to.name, int(d)]
		if ride: job.rough += maxf(0.0, ride.bump * ride.soft - 1.2) * dt * (4.0 if job.get("wish", "") == "calm" else 2.0)
		if ride and d < 5.0 and absf(ride.speed) < 1.2: arrive()
	path_t -= dt
	if path_t < 0.0 and ride: path_t = 1.5; var g := aim(); path = traffic.route(me(), g, ride.global_basis.z)
func aim() -> Vector3: return story.target() if story.on and story.place.has("p") else field.target() if ride is Flyer else job.to.p if job.size() else extra.target() if extra.run.size() else nearest()
var sunk := 0.0; var help: bool = Q.setting("help", true) != false
## below this height one is in deep water; the sand of a river bed is no pond
func pond() -> float: return -0.9 if world.zone.get("river") == null else -world.zone.river.deep - 1.3
func dry() -> void:
	var n_low := me().y < pond(); var away := maxf(absf(me().x), absf(me().z)) > float(world.zone.half) + 40.0; var g := nearest_road(me()); var n: Node3D = ride if ride else me_walk; n.position = g.p + Vector3(0, 0.8, 0); hud.say("अरे, तरिया में!" if n_low else "इधर रास्ता नहीं है" if away else "वापस सड़क पर", "वापस सड़क पर" if n_low or away else "", 2.5)
	if ride: ride.linear_velocity = Vector3.ZERO; ride.angular_velocity = Vector3.ZERO; ride.rotation = Vector3(0, g.yaw, 0)
	else: me_walk.velocity = Vector3.ZERO
	n.reset_physics_interpolation(); path_t = 0.0
func nearest_road(p: Vector3) -> Dictionary:
	var c := traffic.closest(p); var e: Dictionary = traffic.edges[c[0]]; var s: float = clampf(c[1], 1.5, maxf(1.5, e.len - 1.5)); var a := traffic.point(e, s, 1, e.w * 0.22); var b := traffic.point(e, minf(s + 1.0, e.len), 1, e.w * 0.22); var h := b - a; return {"p": a, "yaw": atan2(h.x, h.z)}
func way_len(a: Vector3, b: Vector3, head := Vector3.ZERO) -> float:
	var w := traffic.route(a, b, head); var l := 0.0 if w.size() > 1 else 1e6
	for i in range(1, w.size()): l += w[i].distance_to(w[i - 1])
	return l
var near_f: Dictionary = {}; var near_t := 0
func nearest() -> Vector3:
	if near_f in offers and Time.get_ticks_msec() < near_t: return near_f.from.p
	var b := me(); var bd := 1e9; near_t = Time.get_ticks_msec() + 1400
	for f in offers: var d := way_len(me(), f.from.p, ride.global_basis.z if ride else Vector3.ZERO) - (40.0 if f == near_f else 0.0); if d < bd: bd = d; b = f.from.p; near_f = f
	return b
## kilometres between two places, by road about a quarter more than straight
static func km(a: String, b: String) -> float:
	var p := []
	for q in World.all_places: if q.z == a or q.z == b: p.append(q.at)
	return 0.0 if p.size() < 2 else maxf(2.0, 1.25 * Vector2((p[0][0] - p[1][0]) * 104.0, (p[0][1] - p[1][1]) * 110.7).length())
func board(f: Dictionary) -> void:
	offers.erase(f); var to := roadside(me(), 180, 620); for _k in 6: if way_len(f.from.p, to.p) > 9e5: to = roadside(me(), 180, 620)
	var far := {}                                                                 # now and then somebody wants to go to another town
	if gates.size() and (rng.randf() < (0.5 if extra.wants("far") else 0.22) and trips > 1 or test.has("far")):
		var g: Dictionary = gates[rng.randi() % gates.size()]
		if way_len(f.from.p, g.p) < 9e5: far = g; to = {"p": g.p, "stand": g.p, "name": g.hi}
	var way := traffic.route(f.from.p, to.p); var l := 0.0
	for i in range(1, way.size()): l += way[i].distance_to(way[i - 1])
	l = maxf(l, me().distance_to(to.p)); job = {"to": to, "q": f.q, "t": 0.0, "limit": 22.0 + l / 5.2, "pay": 20.0 + l * 0.085, "rough": 0.0, "hits": 0}; ride.fare = f.q; f.q.clip = "sit" if ride.kind in ["auto", "car"] else "pillion"; f.q.use_basis = true; path_t = 0.0
	if far.size():
		var d := km(World.place, far.to); job.far = far; job.pay += 12.0 + d * 2.0; job.limit += 30.0; hud.say("%s जाना है" % far.hi, "करीब %d किलोमीटर, किराया ₹%d से ऊपर" % [int(d), int(job.pay)], 4.5); sound.play("tap"); return
	var w := extra.wish(job); hud.say(to.name + " चलो", w if w != "" else TALK[rng.randi() % TALK.size()], 3.5); sound.play("tap")
## the passenger for another town is still sitting behind: the second half of the ride
func ride_on() -> void:
	var c := carry; carry = {}; var q := people.add(c.who, rng); q.c1 = c.c1; q.c2 = c.c2; q.seed = c.seed
	var to := roadside(me(), 120, 420); for _k in 8: if way_len(me(), to.p) > 9e5: to = roadside(me(), 120, 420)
	var l := maxf(way_len(me(), to.p), me().distance_to(to.p)); if l > 9e5: l = me().distance_to(to.p)
	job = {"to": to, "q": q, "t": 0.0, "limit": 32.0 + l / 5.2, "pay": float(c.pay) + l * 0.085, "rough": float(c.rough), "hits": int(c.hits)}; ride.fare = q; q.clip = "sit" if ride.kind in ["auto", "car"] else "pillion"; q.use_basis = true; path_t = 0.0
func arrive() -> void:
	var q: People.Person = job.q
	if job.has("far"): carry = {"who": q.who, "c1": q.c1, "c2": q.c2, "seed": q.seed, "pay": job.pay, "rough": job.rough, "hits": job.hits}; extra.note("far"); travel(job.far); return
	var base: float = job.pay; var tip := minf(base * 0.5, 60.0) * clampf(job_time * 1.6, 0, 1); var smooth := clampf(1.0 - job.rough * 0.04 - job.hits * 0.25, 0, 1); tip *= 0.4 + 0.6 * smooth; var ex: Array = extra.paid(job, job_time, smooth); tip *= ex[0]; var sum := roundf(base + tip); money += sum; extra.rise()
	var stars := clampi(int(round(2.0 + 1.5 * clampf(job_time + 0.35, 0, 1) + 1.5 * smooth)), 1, 5); hud.say("₹%d मिले" % int(sum), "★".repeat(stars) + "☆".repeat(5 - stars) + ("   " + ex[1] if ex[1] != "" else ""), 3.0); extra.note("fare"); if stars == 5: extra.note("five")
	if job.hits == 0: extra.note("calm")
	sound.play("coin")
	q.use_basis = false; q.clip = "idle"; q.pos = job.to.stand; q.pos.y = ground(q.pos); q.yaw = rng.randf() * TAU; ride.fare = null; job = {}; path = PackedVector3Array(); path_t = 0.0; get_tree().create_timer(14.0).timeout.connect(func(): people.all.erase(q)); save_game()
# ------------------------------------------------------------------ getting in and out
## for android/try.sh, which reads the log of the test app
func note(t: String) -> void: if OS.is_debug_build() and test.is_empty(): print("now: ", t)
func enter(r: Ride) -> void: ride = r; note("in " + r.kind); me_walk.process_mode = Node.PROCESS_MODE_DISABLED; me_walk.visible = false; r.driver = me_walk.p; me_walk.p.helm = 2 if r.kind == "scooter" else 0; me_walk.p.use_basis = true; me_walk.p.play(r.k.clip); me_walk.p.blend = 0.0; me_walk.p.old = r.k.clip; me_walk.p.shown = not r.kind in ["car", "plane"]; hud.clear(); cam_dist = r.k.cam[0]; look_idle = 9.0; sound.play("tap"); path_t = 0.0
## "सड़क की मदद": with the steering let go, the vehicle straightens itself along the road it is on. Never turns a corner by itself.
var road_t := 0.0; var road_yaw := 0.0; var on_road := false
func along(dt: float) -> float:
	if not help or absf(ride.speed) < 4.0 or ride.speed < 0.0: return 0.0
	road_t -= dt
	if road_t < 0.0:
		road_t = 0.2; var c := traffic.closest(me()); var e: Dictionary = traffic.edges[c[0]]; on_road = c[2] < e.w * 0.5 + 1.0
		var s := clampf(c[1], 0.0, maxf(0.0, e.len - 3.0)); var d := traffic.point(e, minf(s + 3.0, e.len), 1, 0.0) - traffic.point(e, s, 1, 0.0); road_yaw = atan2(d.x, d.z)
	var off := wrapf(road_yaw - heading(), -PI * 0.5, PI * 0.5); return clampf(off * 1.4, -0.28, 0.28) if on_road and absf(off) < 0.32 else 0.0
func leave() -> void:
	if absf(ride.speed) > 2.5 or ride is Flyer and ride.air: return
	if ride is Flyer: field.left()
	var r := ride; var side: Vector3 = r.global_basis.x * (r.k.box[0] * 0.5 + 0.55); var p: Vector3 = r.global_position + side; var sp := get_world_3d().direct_space_state
	if sp.intersect_ray(PhysicsRayQueryParameters3D.create(r.global_position + Vector3(0, 0.9, 0), p + Vector3(0, 0.9, 0), 1)): p = r.global_position - side
	ride = null; r.throttle = 0; r.brake = 1.0; r.driver = null; me_walk.process_mode = Node.PROCESS_MODE_INHERIT; me_walk.global_position = p + Vector3(0, 0.3, 0); me_walk.velocity = Vector3.ZERO; me_walk.reset_physics_interpolation(); me_walk.yaw = atan2(side.x, side.z); me_walk.p.use_basis = false; me_walk.p.shown = true; me_walk.p.play("idle"); hud.clear()
func _process(dt: float) -> void:
	if traffic == null: return
	fade = move_toward(fade, fade_to, dt * 2.2); shown_money = move_toward(shown_money, money, dt * maxf(40, absf(money - shown_money) * 3)); var v := (ride.linear_velocity if ride else me_walk.velocity) if playing else Vector3.ZERO; traffic.me = me(); traffic.me_v = v if ride else Vector3.ZERO; traffic.me_r = 1.7 if ride else 0.5
	if playing:
		var key := Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down")); near_ride = null
		if ride == null:
			for r in rides: if r.global_position.distance_to(me_walk.global_position) < 2.9: near_ride = r
			me_walk.move = hud.stick if hud.stick.length() > 0.05 else key; me_walk.run = hud.running() or Input.is_key_pressed(KEY_SHIFT); me_walk.cam_yaw = cam_yaw
			if near_ride and hud.take("enter"): enter(near_ride)
		else:
			if not test.has("drive"):
				var h := hud.drive(dt, ride.speed); ride.steer = h.steer + (along(dt) if absf(h.steer) < 0.03 else 0.0); ride.throttle = h.gas; ride.brake = h.brake; ride.hand = h.hand
			if hud.take("horn"): sound.play({"auto": "bulb", "scooter": "horn2", "bike": "horn2", "car": "horn", "plane": "horn2"}[ride.kind], -5.0)
			if hud.take("exit"): leave()
		if hud.take("say"): playing = false; menu.talk()
		if hud.take("pause"): menu.pause()
		work(dt); clock += dt; var hr := int(World.india() / 3600.0); if hr != chime: if chime >= 0: ring_clock()
		chime = hr
		if garden: garden.play(dt, hud)
		if cricket: cricket.play(minf(dt, 0.05), hud)
		for x in gates:
			if ride == null: x.out = x.get("out", false) and x.p.distance_to(me()) > 9.0      # only somebody who drives up to it goes out
			elif x.p.distance_to(me()) > 9.0: x.out = true
			elif ride and not ride is Flyer and not story.on and job.is_empty() and extra.run.is_empty() and me().distance_to(x.p) < 5.5 and absf(ride.speed) < 1.4 and x.get("out", false): travel(x)
		if ride is Flyer: sunk = 0.0
		elif me().y < pond() and world.low(me()) == 0.0 or maxf(absf(me().x), absf(me().z)) > float(world.zone.half) + 45.0: sunk += dt      # in a pond or off the map: after a moment back on the road
		else: sunk = 0.0
		if sunk > 1.6: sunk = 0.0; dry()
		hands += dt; if hands > 5.0: hands = 0.0; world.tick()
		if clock > 260.0: clock = 0.0; next_time()
		if ride:
			var dv := (ride.linear_velocity - last_v).length(); last_v = ride.linear_velocity
			if dv > 2.2 and dt < 0.1: shake = clampf(dv * 0.05, 0, 0.4); sound.play("crash", clampf(-16 + dv * 2, -16, 0)); if job.size(): job.hits += 1
			if dv > 2.2 and dt < 0.1 and story.on: story.bumped(1)
	sound.engine(ride if playing else null, dt)
	for r in rides:
		if r.driver: var s: Transform3D = r.seat(false); r.driver.basis = s.basis; r.driver.pos = s.origin
		if r.fare: var s: Transform3D = r.seat(true); r.fare.basis = s.basis; r.fare.pos = s.origin
	traffic.step(minf(dt, 0.05)); if ride and playing and traffic.lights and traffic.lights.jumped(ride.global_position, ride.linear_velocity): var f := minf(money, 20.0); money -= f; hud.say("लाल बत्ती!", "चालान ₹%d" % int(f) if f > 0.0 else "अगली बार रुकना", 2.0); sound.play("tap")
	camera(dt); traffic.draw(cam.position)
	if crowd: crowd.step(dt, me())
	if homes: homes.inside = world.time == "rain"; homes.step(dt, me())
	if trains: trains.step(minf(dt, 0.05), me()); trains.draw(cam.position)
	if garden: garden.step(minf(dt, 0.05), me()); garden.draw(cam.position)
	people.draw(dt, cam.position); watch(dt)
func next_time() -> void:
	phase = (phase + 1) % order.size(); fade_text = {"day": "सुबह", "evening": "शाम", "night": "रात", "rain": "बारिश"}[order[phase]]; fade_to = 1.0; await get_tree().create_timer(0.7).timeout; set_time(order[phase]); await get_tree().create_timer(0.5).timeout; fade_to = 0.0; ring_clock(-2.0)
func camera(dt: float) -> void:
	if photo.visible: photo.aim(cam); return
	if test.has("watch") and field: var q: PackedStringArray = test.watch.split("_"); cam.position = Vector3(float(q[0]), float(q[1]), float(q[2])); cam.look_at(field.big.position + Vector3(0, 2, 0)); cam.fov = 50.0; return      # --watch=x_y_z : a camera that follows the passenger aircraft
	if story.talking and not menu.visible: story.shot(dt, cam); return
	if cricket and cricket.on and playing: cricket.shot(dt, cam); return
	if not playing and not test.has("drive"):
		orbit += dt * 0.045; var o: Array = zg.orbit; var oa: float = orbit if o.size() < 7 else o[5] + sin(orbit * 2.0) * o[6]; var c := Vector3(sin(oa) * o[0], o[3] + sin(orbit * 2) * 1.5, cos(oa) * o[1]).rotated(Vector3.UP, -o[2]); var fo: Array = zg.get("focus", [0, 0]); var fv := Vector3(fo[0], 0, fo[1]); cam.position = fv + c; cam.look_at(fv + Vector3(0, o[4], 0) + Vector3(c.z, 0, -c.x) * 0.15); cam.rotate_y(0.24); cam.fov = 60; return
	if hud.look != Vector2.ZERO: cam_yaw -= hud.look.x * 0.0052; cam_pitch = clampf(cam_pitch - hud.look.y * 0.004, -0.9, 0.45); hud.look = Vector2.ZERO; look_idle = 0.0
	look_idle += dt; var tgt := me(); var h := 1.5; var dist := 3.4; var fov := 62.0
	if ride:
		dist = ride.k.cam[0]; h = ride.k.cam[1] - 0.45; var sp := absf(ride.speed); var back := ride.speed < -1.0; fov = 62.0 + clampf(sp * 0.75, 0, 16)
		if look_idle > 1.6: cam_yaw = lerp_angle(cam_yaw, heading() + PI, 1.0 - exp(-dt * clampf(1.0 + sp * 0.30, 1.0, 4.2))) if not back else cam_yaw; cam_pitch = lerpf(cam_pitch, -0.17, 1.0 - exp(-dt * 2.0))
	elif garden and garden.aboard: dist = 4.6; h = 1.1
	elif look_idle > 2.5 and me_walk.velocity.length() > 0.8 and absf(wrapf(me_walk.yaw - cam_yaw - PI, -PI, PI)) < 2.3: cam_yaw = lerp_angle(cam_yaw, me_walk.yaw + PI, 1.0 - exp(-dt * 0.9))
	cam_pos = tgt + Vector3(0, h, 0); var dir := Vector3(0, 0, 1).rotated(Vector3.RIGHT, cam_pitch).rotated(Vector3.UP, cam_yaw); var ex: Array[RID] = [me_walk.get_rid()]; for r in rides: ex.append(r.get_rid())
	var q := PhysicsRayQueryParameters3D.create(cam_pos, cam_pos + dir * (dist + 0.3), 1, ex); var hit := get_world_3d().direct_space_state.intersect_ray(q); var want := dist if hit.is_empty() else maxf(0.7, cam_pos.distance_to(hit.position) - 0.3); cam_dist = want if want < cam_dist else lerpf(cam_dist, want, 1.0 - exp(-dt * 3.5))
	shake = move_toward(shake, 0, dt); cam.position = cam_pos + dir * cam_dist + Vector3(rng.randf() - 0.5, rng.randf() - 0.5, 0) * shake * 0.3; cam.position.y = maxf(cam.position.y, 0.35); cam.look_at(cam_pos + Vector3(0, 0.12, 0)); cam.fov = lerpf(cam.fov, fov, 1.0 - exp(-dt * 3))
## steps the picture down when the phone cannot keep up
func watch(dt: float) -> void:
	if not playing or test.size() or Q.setting("fixed", false): return
	fps_t += dt; if dt > 1.0 / (26.0 if Q.q.fps == 60 else 20.0): slow += dt
	if fps_t > 12.0:
		if slow > 7.0 and Q.level != "low": Q.set_level("low" if Q.level == "mid" else "mid"); hud.add_toast("ग्राफ़िक्स हल्का किया")
		elif slow > 7.0 and not Q.lite: Q.set_level("low", true); hud.add_toast("ग्राफ़िक्स और हल्का किया")
		fps_t = 0.0; slow = 0.0
## a menu stops the vehicle where it is, with its speed for afterwards
var held := []
func hold(on: bool) -> void:
	if on and ride and not ride.freeze: held = [ride, ride.linear_velocity, ride.angular_velocity]; ride.throttle = 0.0; ride.steer = 0.0; ride.freeze = true
	elif not on and held.size():
		if is_instance_valid(held[0]): held[0].freeze = false; held[0].linear_velocity = held[1]; held[0].angular_velocity = held[2]; last_v = held[1]
		held = []
	if on and me_walk: me_walk.move = Vector2.ZERO; me_walk.run = false
func play() -> void: playing = true; note("playing"); hud.clear(); if trips == 0 and not Guide.wanted(self): hud.say("जय जोहार!", "", 2.5)
func save_game() -> void:
	if test.size() and not test.has("keep"): return
	var f := FileAccess.open(SAVE + ".new", FileAccess.WRITE); if f == null: return
	var ok := f.store_string(JSON.stringify({"money": money, "hero": hero, "owned": owned, "trips": trips, "phase": phase, "zone": World.place, "v": 3, "x": extra.pack(), "cloud": cloud.pack(), "story": story.pack()})); f.close(); if not ok: return
	if FileAccess.file_exists(SAVE): DirAccess.rename_absolute(SAVE, SAVE + ".old")       # a phone that dies here still has one whole file
	DirAccess.rename_absolute(SAVE + ".new", SAVE)
func load_game() -> void:
	if test.size() and not test.has("keep"): return
	for f in [SAVE, SAVE + ".old"]:
		var d: Variant = read(f); if not d is Dictionary or not d.has("money"): continue
		money = maxf(0.0, Extra.num(d.get("money"))); if not is_finite(money): money = 0.0
		shown_money = money; hero = "sukwaro" if d.get("hero") is String and d.hero == "sukwaro" else "budhru"; owned = ["auto"]; trips = int(Extra.num(d.get("trips"))); phase = posmod(int(Extra.num(d.get("phase"))), order.size())
		for k in ["scooter", "bike", "car"]: if d.get("owned") is Array and k in d.owned: owned.append(k)
		if d.get("x") is Dictionary: extra.unpack(d.x)
		if d.get("cloud") is Dictionary: cloud.unpack(d.cloud)
		if d.get("story") is Dictionary: story.unpack(d.story)
		return
static func read(f: String) -> Variant: # a file of this game, or null when it is missing or broken
	if not FileAccess.file_exists(f): return null
	var j := JSON.new(); return j.data if j.parse(FileAccess.get_file_as_string(f)) == OK else null
func buy(k: String) -> bool:
	if k in owned or money < PRICE[k]: return false
	money -= PRICE[k]; owned.append(k); var p := me() + Vector3(0, 0.8, 0) + (ride.global_basis.x if ride else Vector3.RIGHT) * 3.0; add_ride(k, p, heading()); set_time(order[phase]); save_game(); return true
var back_t := -1000      # Android hands over every press of the back button twice
func _notification(w: int) -> void:
	if w == NOTIFICATION_WM_GO_BACK_REQUEST: var n := Time.get_ticks_msec(); var again := n - back_t < 250; back_t = n; if again: return
	if w == NOTIFICATION_APPLICATION_PAUSED or w == NOTIFICATION_WM_GO_BACK_REQUEST:
		if traffic: save_game(); cloud.push(); if playing and menu: menu.pause(); return
	if w == NOTIFICATION_WM_GO_BACK_REQUEST:                                       # the back button: pause, back to the game, or out from the title
		if menu == null or traffic == null or menu.back.color.a > 0.99: get_tree().quit()
		elif photo.visible: photo.stop()
		elif hud.edit: hud.edit_done(false)
		elif menu.visible: menu.go_back()
