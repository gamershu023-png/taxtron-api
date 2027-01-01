class_name Extra extends Node
## Work besides the usual fares: parcel rounds, timed laps with a ghost of the best run, three goals a day, the workshop, passengers with a wish of their own.
var game: Node; var run := {}; var up := {}; var best := {}; var day := 0; var goals: Array = []; var streak := 0; var ghost: Node3D; var track: Array = []; var boxes: Node3D; var km := 0.0; var km_at := Vector3.ZERO
const COLS := ["", "e6b30f", "2f7d46", "18365f", "b5233a", "e8e8e4", "26272b", "d2691e", "5b3a8c", "4fa3b8"]; const COL_HI := ["असली", "पीला", "हरा", "नीला", "लाल", "सफ़ेद", "काला", "नारंगी", "बैंगनी", "आसमानी"]
const PARTS := {"engine": "इंजन", "brake": "ब्रेक", "soft": "सस्पेंशन"}; const COST := {"auto": 1.0, "scooter": 1.2, "bike": 1.7, "car": 2.6}; const PACE := {"auto": 8.2, "scooter": 9.0, "bike": 10.2, "car": 9.4}
const GOALS := {"fare": ["%d सवारी पहुँचाओ", 3, 6, 25], "five": ["%d सवारी से 5 तारे पाओ", 1, 3, 55], "parcel": ["%d पार्सल दो", 3, 6, 25], "lap": ["%d चक्कर में पदक जीतो", 1, 2, 90], "km": ["%d किलोमीटर चलाओ", 3, 7, 22], "calm": ["%d सवारी बिना टक्कर के", 2, 4, 35], "far": ["%d सवारी दूसरे शहर ले जाओ", 1, 1, 120]}
## ------------------------------------------------------------------ rank: grows with every fare and every finished parcel round
const RANKS := [[0, "नवा चालक", 0], [3, "मोहल्ले का साथी", 100], [10, "चौक का उस्ताद", 250], [25, "शहर का जानकार", 500], [50, "जिले का धुरंधर", 1000], [100, "संभाग का सितारा", 2000], [200, "छत्तीसगढ़ का गौरव", 5000]]
func rank() -> int:
	var n := 0; for i in RANKS.size(): if game.trips >= RANKS[i][0]: n = i
	return n
func rank_line() -> String: var i := rank(); return RANKS[i][1] + ("   •   अगला: %s, %d सवारी बाद" % [RANKS[i + 1][1], RANKS[i + 1][0] - game.trips] if i + 1 < RANKS.size() else "")
func rise() -> void:
	var was := rank(); game.trips += 1; var now := rank(); if now == was: return
	game.money += RANKS[now][2]; await get_tree().create_timer(3.2).timeout; game.hud.say(RANKS[now][1], "नया दर्जा   •   इनाम ₹%d" % RANKS[now][2], 5.0); game.sound.play("bell")
## ------------------------------------------------------------------ passengers with a wish
func wish(job: Dictionary) -> String:
	var r: float = game.rng.randf(); job.wish = ""
	if r < 0.2: job.wish = "fast"; job.limit *= 0.74; return ["ट्रेन छूट जाएगी भैया, जल्दी!", "परीक्षा है, देर मत करना!", "जल्दी पहुँचाओ, दुगुना इनाम दूँगा!"][game.rng.randi() % 3]
	if r < 0.4: job.wish = "calm"; job.limit *= 1.25; return ["अंडे हैं भैया, धीरे चलाना।", "कमर में दर्द है बेटा, आराम से।", "मटका है, झटका मत देना!"][game.rng.randi() % 3]
	return ""
## tip by wish: [factor, words]
func paid(job: Dictionary, left: float, smooth: float) -> Array:
	match job.get("wish", ""):
		"fast": return [2.0, "समय पर! दुगुना इनाम"] if left > 0.0 else [0.0, "देर हो गई"]
		"calm": return [2.0, "एक भी झटका नहीं! दुगुना इनाम"] if smooth > 0.85 else [0.3, "बहुत झटके लगे"]
	return [1.0, ""]
# ------------------------------------------------------------------ rounds
func stop_run(say := "") -> void:
	for p in run.get("who", []).slice(run.get("i", 0)): game.people.all.erase(p)
	if boxes: boxes.queue_free(); boxes = null
	if ghost: ghost.queue_free(); ghost = null
	run = {}; track = []; game.path_t = 0.0; game.path = PackedVector3Array(); game.job_time = -1.0; if say != "": game.hud.say(say, "", 2.5)
func target() -> Vector3: return run.pts[run.i].p
func ready_for(what: String) -> String:
	if game.story.on: return "कहानी चल रही है"
	if game.ride == null or game.ride is Flyer: return "पहले गाड़ी में बैठो"
	if game.job.size(): return "पहले सवारी को पहुँचाओ"
	if what == "parcel" and game.ride.kind == "car": return "पार्सल ऑटो, स्कूटी या मोटरसाइकिल से"
	return ""
func parcels() -> void:
	stop_run(); var pts := []; var from: Vector3 = game.me(); var l := 0.0
	for i in 4:
		var q: Dictionary = {}; var w := 9e9
		for _k in 30:
			q = game.roadside(from, 60 if i == 0 else 110, 220 if i == 0 else 420); w = game.way_len(from, q.p, game.ride.global_basis.z if i == 0 else Vector3.ZERO); if w < (400.0 if i == 0 else 750.0): break
		if w > 9e5: game.hud.say("यहाँ आज पार्सल नहीं है", "", 2.5); return
		if i: l += w
		pts.append(q); from = q.p
	var who := []; var n := 0
	for q in pts: who.append(stand(q, n == 0)); n += 1
	run = {"kind": "parcel", "pts": pts, "i": 0, "t": 0.0, "limit": 30.0 + l / 5.0, "who": who, "pay": 18.0 + l * 0.05, "got": 0.0}; game.path_t = 0.0; game.hud.say("दुकान से सामान उठाओ", "फिर तीन घर पहुँचाओ", 4.0)
func stand(q: Dictionary, shop: bool) -> People.Person:
	var p: People.Person = game.people.add("chacha" if shop else ["didi", "dada", "dadi", "bhaiya", "sukwaro"][game.rng.randi() % 5], game.rng); var d: Vector3 = q.p - q.stand; p.clip = "idle"; p.pos = q.stand; p.yaw = atan2(d.x, d.z); p.pos.y = game.ground(q.stand); return p
## the same lap for everybody: points on the larger roads, picked by the name of the place
func course() -> Array:
	var r := RandomNumberGenerator.new(); r.seed = hash(World.place) + 11; var pts := []; var big := []; var half := float(game.world.zone.half) - 90.0
	for e in game.traffic.edges: if e.len > 30 and not e.ring and not e.fly and e.w > 4.5: big.append(e)
	if big.size() < 3: return []
	var home := Vector3(game.zg.rides[0][0], 0, game.zg.rides[0][1]); var at := home; var near := 9e9                              # starts a short drive from the stand
	for e in big:
		for d in ([1] if e.ow else [1, -1]):
			var p: Vector3 = game.traffic.point(e, e.len * 0.5, d, e.w * 0.24); if p.distance_to(home) > 320.0: continue
			var w := absf(game.way_len(home, p) - 90.0); if w < near: near = w; at = p
	if near > 9e5: return []
	pts.append({"p": at})
	for i in 4:
		var w := 0.0; var ok := false
		for _k in 60:
			var e: Dictionary = big[r.randi() % big.size()]; var p: Vector3 = game.traffic.point(e, r.randf_range(8, e.len - 8), 1, e.w * 0.24)
			if maxf(absf(p.x), absf(p.z)) > half or p.distance_to(at) < (110.0 if _k < 30 else 70.0) or p.distance_to(at) > 380.0 or pts.any(func(q): return q.p.distance_to(p) < (90.0 if _k < 30 else 60.0)): continue
			w = game.way_len(at, p); if w > [420.0, 420.0, 700.0][_k / 20] or game.way_len(p, pts[0].p) > [900.0, 800.0, 650.0, 450.0][i] + 300.0 * (_k / 30): continue
			pts.append({"p": p}); at = p; ok = true; break
		if not ok and pts.size() > 2: break
	if pts.size() < 3: return []
	pts.append({"p": pts[0].p}); return pts
func lap() -> void:
	stop_run(); var pts := course(); if pts.is_empty(): game.hud.say("यहाँ चक्कर के लिए सड़क कम है", "", 2.5); return
	var l := 0.0; for i in range(1, pts.size()): l += minf(game.way_len(pts[i - 1].p, pts[i].p), 1500.0)
	var k: String = game.ride.kind; run = {"kind": "lap", "pts": pts, "i": 0, "t": 0.0, "who": [], "veh": k, "par": l / PACE[k], "len": l}; game.path_t = 0.0
	game.hud.say("चक्कर: %.1f किलोमीटर" % (l / 1000.0), "रोशनी से होकर निकलो, समय वहीं से शुरू", 4.0)
	var f := ghost_file(k); if FileAccess.file_exists(f): var d: Variant = game.read(f); if d is Dictionary and d.get("p") is Array and absf(num(d.get("len")) - l) < 1.0: run.old = d.p
func ghost_file(k: String) -> String: return "user://ghost_%s_%s.json" % [World.place, k]
static func clock(t: float) -> String: return "%d:%04.1f" % [int(t / 60.0), fmod(t, 60.0)]
func step(dt: float) -> void:
	var p := target(); var d: float = game.me().distance_to(p); var b: MeshInstance3D = game.beams[0]; b.visible = true; b.position = p
	if run.kind == "parcel":
		if run.i: run.t += dt; game.job_time = 1.0 - run.t / run.limit
		game.hud.task = ("दुकान  •  %d मीटर" % int(d)) if run.i == 0 else "पार्सल %d / 3  •  %d मीटर" % [run.i, int(d)]
		if d < 5.0 and (game.ride == null or absf(game.ride.speed) < 1.2): drop()
	else:
		if game.ride == null or game.ride.kind != run.veh: stop_run("चक्कर छोड़ दिया"); return
		var was: float = best.get(World.place + "|" + run.veh, 0.0)
		if run.i: run.t += dt; note_track()
		game.hud.task = ("चक्कर शुरू यहाँ से  •  %d मीटर" % int(d)) if run.i == 0 else "%s   •   %d / %d%s" % [clock(run.t), run.i, run.pts.size() - 1, "   •   सबसे अच्छा " + clock(was) if was > 0.0 else ""]
		if d < 7.5:
			run.i += 1; game.path_t = 0.0; game.sound.play("tap" if run.i > 1 else "coin")
			if run.i == 1: game.hud.say("चलो!", "", 1.5)
			elif run.i >= run.pts.size(): finish(); return
			else: game.hud.add_toast(clock(run.t))
func note_track() -> void:
	var n := int(run.t * 5.0); var r: Ride = game.ride
	if track.size() <= n: track.append([snappedf(r.position.x, 0.01), snappedf(r.position.y, 0.01), snappedf(r.position.z, 0.01), snappedf(r.rotation.y, 0.01)])
	if not run.has("old"): return
	if ghost == null: ghost = Node3D.new(); game.add_child(ghost); var w: bool = r.k.has("lean"); var m := Ride.part(ghost, game.world.kit[r.kind if w else r.kind + "_body"][0], Color(0.55, 0.85, 1.0)); m.transparency = 0.55; m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var o: Array = run.old; if n + 1 >= o.size(): ghost.visible = false; return
	var f: float = run.t * 5.0 - n; var a: Array = o[n]; var b: Array = o[n + 1]; ghost.position = Vector3(a[0], a[1], a[2]).lerp(Vector3(b[0], b[1], b[2]), f); ghost.rotation.y = lerp_angle(a[3], b[3], f); ghost.visible = ghost.position.distance_to(r.position) > 3.0
func finish() -> void:
	var t: float = run.t; var key: String = World.place + "|" + run.veh; var was: float = best.get(key, 0.0); var m := 3 if t <= run.par else 2 if t <= run.par * 1.2 else 1 if t <= run.par * 1.45 else 0; var old := 0
	if was > 0.0: old = 3 if was <= run.par else 2 if was <= run.par * 1.2 else 1 if was <= run.par * 1.45 else 0
	var pay := [10.0, 40.0, 60.0, 90.0][m] as float; if m > old: pay += 60.0 * (m - old)
	if was == 0.0 or t < was:
		best[key] = snappedf(t, 0.01); if not game.test.size(): var f := FileAccess.open(ghost_file(run.veh), FileAccess.WRITE); if f: f.store_string(JSON.stringify({"len": run.len, "p": track}))
	game.money += pay; game.sound.play("coin"); var words := "%s   ₹%d" % [["पूरा हुआ", "काँसे का पदक", "चाँदी का पदक", "सोने का पदक!"][m], int(pay)]; stop_run(); game.hud.say(clock(t), words + ("   •   नया रिकॉर्ड!" if was > 0.0 and t < was else ""), 5.0); if m: note("lap"); game.save_game()
func drop() -> void:
	var p: People.Person = run.who[run.i]
	if run.i == 0: load_boxes(); game.hud.say("पहला घर: " + run.pts[1].name, "", 3.0); game.sound.play("tap")
	else:
		var s := roundf(run.pay / 3.0 * (1.0 + 0.5 * clampf(game.job_time, 0.0, 1.0)) + 14.0); game.money += s; run.got += s; game.sound.play("coin"); game.hud.add_toast("₹%d" % int(s)); note("parcel")
	get_tree().create_timer(12.0).timeout.connect(func(): game.people.all.erase(p)); run.i += 1; game.path_t = 0.0
	if run.i >= run.pts.size(): var g: float = run.got; var fast: bool = run.t < run.limit * 0.6; run.who = []; stop_run(); game.money += 30.0 if fast else 0.0; game.hud.say("सब पार्सल पहुँच गए", "₹%d मिले%s" % [int(g + (30.0 if fast else 0.0)), ", जल्दी का इनाम ₹30" if fast else ""], 4.0); rise(); game.save_game()
	elif run.i > 1: game.hud.say("अगला घर: " + run.pts[run.i].name, "", 2.5)
func load_boxes() -> void:
	if game.ride == null or not game.world.kit.has("cartons"): return
	boxes = Ride.part(game.ride.body_vis, game.world.kit["cartons"][0], Color.WHITE, 0.4); var z: float = -0.78 if game.ride.kind == "auto" else game.ride.k.seat[2] - 0.45; boxes.position = Vector3(0, 0.62 if game.ride.kind == "auto" else 0.80, z); boxes.scale = Vector3.ONE * (0.62 if game.ride.kind == "auto" else 0.42)
# ------------------------------------------------------------------ goals of the day
func today() -> int: return int((Time.get_unix_time_from_system() + 19800.0) / 86400.0)
func new_day() -> void:
	var d := today(); if d == day and goals.size(): return
	streak = streak + 1 if d == day + 1 and goals.size() and goals.all(func(g): return g.n >= g.of) else 0; day = d; goals = []; var r := RandomNumberGenerator.new(); r.seed = d * 7919; var ks: Array = GOALS.keys()
	while goals.size() < 3: var k: String = ks[r.randi() % ks.size()]; if not goals.any(func(g): return g.k == k): goals.append({"k": k, "n": 0.0, "of": r.randi_range(GOALS[k][1], GOALS[k][2])})
func prize(g: Dictionary) -> int: return int(40 + GOALS[g.k][3] * g.of)
func words(g: Dictionary) -> String: return GOALS[g.k][0] % int(g.of)
func note(k: String, n := 1.0) -> void:
	new_day()
	for g in goals:
		if g.k != k or g.n >= g.of: continue
		g.n = minf(g.n + n, g.of); if g.n < g.of: continue
		game.money += prize(g); game.hud.add_toast("आज का काम पूरा: " + words(g)); game.hud.add_toast("₹%d इनाम" % prize(g)); game.sound.play("coin")
		if goals.all(func(x): return x.n >= x.of): var b := 200 + 50 * mini(streak, 6); game.money += b; game.hud.add_toast("तीनों काम पूरे! ₹%d" % b)
func moved(dt: float) -> void:
	if game.ride == null: km_at = Vector3.ZERO; return
	var p: Vector3 = game.ride.position; if km_at != Vector3.ZERO and p.distance_to(km_at) < 40.0 * dt + 1.0: km += p.distance_to(km_at) / 1000.0
	km_at = p; if km > 0.1: note("km", km); km = 0.0
# ------------------------------------------------------------------ workshop
func level(k: String, part: String) -> int: return int(up.get(k, {}).get(part, 0))
func cost(k: String, part: String) -> int: return int(round([350, 800, 1600][mini(level(k, part), 2)] * COST[k] / 10.0) * 10.0)
func improve(k: String, part: String) -> bool:
	if level(k, part) > 2 or game.money < cost(k, part): return false
	game.money -= cost(k, part); var u: Dictionary = up.get_or_add(k, {}); u[part] = level(k, part) + 1; game.sound.play("coin"); refit(k); return true
func paint(k: String) -> bool:
	if game.money < 50: return false
	game.money -= 50; var u: Dictionary = up.get_or_add(k, {}); u.col = (int(u.get("col", 0)) + 1) % COLS.size(); refit(k); return true
func refit(k: String) -> void:
	for r in game.rides: if r.kind == k: fit(r)
	game.save_game()
func fit(r: Ride) -> void:
	var b: Dictionary = Ride.KIND[r.kind]; r.k = b.duplicate(true); var e := level(r.kind, "engine"); r.k.power = b.power * (1.0 + 0.14 * e); r.k.top = b.top * (1.0 + 0.05 * e); r.bite = 1.0 + 0.09 * level(r.kind, "brake"); r.soft = pow(0.78, level(r.kind, "soft"))
	var c: String = COLS[int(up.get(r.kind, {}).get("col", 0))]; var m: MultiMeshInstance3D = r.body_vis.get_child(0); m.multimesh.set_instance_color(0, r.tint if c == "" else Color(c))
# ------------------------------------------------------------------ saving
func pack() -> Dictionary: return {"up": up, "best": best, "day": day, "goals": goals, "streak": streak}
func unpack(d: Dictionary) -> void:
	var u: Variant = d.get("up"); var b: Variant = d.get("best"); var g0: Variant = d.get("goals"); up = {}; best = {}; goals = []; day = int(num(d.get("day"))); streak = int(num(d.get("streak")))
	if u is Dictionary:
		for k in COST:
			if not u.get(k) is Dictionary: continue
			up[k] = {}; for p in PARTS: if num(u[k].get(p)) > 0.0: up[k][p] = clampi(int(num(u[k][p])), 0, 3)
			if num(u[k].get("col")) > 0.0: up[k].col = clampi(int(num(u[k].col)), 0, COLS.size() - 1)
	if b is Dictionary: for k in b: if num(b[k]) > 0.0: best[k] = num(b[k])
	if g0 is Array: goals = g0.filter(func(g): return g is Dictionary and GOALS.has(g.get("k", "")) and (g.get("n") is float or g.get("n") is int) and (g.get("of") is float or g.get("of") is int))
	new_day()
static func num(v: Variant) -> float: return float(v) if (v is float or v is int) and is_finite(v) else 0.0 # a saved number, 0 when it is something else
func wants(k: String) -> bool: return goals.any(func(g): return g.k == k and g.n < g.of)
