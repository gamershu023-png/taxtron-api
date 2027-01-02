extends Node
## Takes pictures from fixed places:  -- --test --q=high --shots=chowk,lane --time=day --out=/tmp
const S := {"chowk": [-26, 1.7, 30, 0, 2.5, 0], "south": [-9, 2.2, 62, -2, 3, 0], "west": [-60, 1.7, 3, -95, 2.6, 2], "shops": [-38, 1.6, 4, -47, 1.9, -8], "lane": [60, 1.7, -98, 128, 2, -105], "lane2": [-250, 1.7, 150, -230, 2, 90], "east": [60, 1.7, 36, 120, 3, 33], "air": [-60, 45, 90, 10, 0, -10], "roof": [30, 14, 60, 100, 5, 30], "pond": [90, 2.5, 430, 180, 0, 440], "park": [5, 1.7, -60, 40, 2, -80], "line": [-45.6, 1.5, 6.4, -45.6, 0.95, 1], "face": [-46.9, 1.50, 2.7, -46.9, 1.36, 1], "face2": [-44.0, 1.50, 2.7, -44.0, 1.36, 1], "bust": [4.6, 2.7, 1.3, 0, 2.5, 0], "bust2": [17, 2.2, 5, 0, 2.3, 0], "close": [-44.5, 1.6, -3.5, -47, 1.7, -9]}
func _ready() -> void:
	if get_parent().test.has("faces"):                                             # --faces=x_z : everybody stands in a row there, looking south
		var f: PackedStringArray = get_parent().test.faces.split("_"); var i := 0; var pp: People = get_parent().people
		for k in pp.info.people: var q: People.Person = pp.add(k, RandomNumberGenerator.new()); q.pos = Vector3(float(f[0]) + i * 0.75, get_parent().ground(Vector3(float(f[0]) + i * 0.75, 0, float(f[1]))), float(f[1])); q.play("talk"); i += 1
	var o := {"shots": "chowk", "time": "evening", "out": "/tmp"}
	for a in Q.args():
		var p := a.trim_prefix("--").split("="); if p.size() == 2: o[p[0]] = p[1]
	var c := Camera3D.new(); add_child(c); c.make_current(); c.fov = 62; c.far = 1500; c.near = 0.15
	var pp: People = get_parent().people; var rng := RandomNumberGenerator.new(); rng.seed = 4
	if o.has("line"):
		var names: Array = pp.info.people.keys(); var ck: Array = o.line.split("+")
		for i in names.size() * ck.size(): var q := pp.add(names[i % names.size()], rng); q.pos = Vector3(-49.0 + (i % names.size()) * 0.95, 0.0, 1.0 - (i / names.size()) * 1.5); q.yaw = float(o.get("yaw", "0.3")); q.clip = ck[i / names.size()]; q.frame = float(o.get("f", "6")); q.lodmin = int(o.get("lod", "0"))
	if o.has("close"):                                                            # --close=x_z : one portrait of each person, as in the story's talks (--look=0.9_15: distance and side in degrees)
		var f: PackedStringArray = o.close.split("_"); var lk: PackedStringArray = str(o.get("look", "0.95_12")).split("_"); var g := Vector3(float(f[0]), 0, float(f[1])); g.y = get_parent().ground(g); get_parent().world.light(o.time); c.fov = 34; c.near = 0.05; var i := 0
		for k in str(o.get("only", ",".join(pp.info.people.keys()))).split(","):
			var q := pp.add(k, rng); q.pos = g; q.yaw = float(o.get("yaw", "0")); q.clip = "talk"; q.frame = 8.0; q.seed = 0.1 + 0.17 * (i % 5); pp.stage = {"a": g + Vector3(0, 9, 0), "b": g + Vector3(0, 9, 1), "who": [q]}; i += 1
			var sk: Array = {"tara": ["8fc1e8", 5], "kaka": ["d8c7a0", 7], "dadi": ["a8323c", 9], "dada": ["e9e4d8", 12]}.get(k, []); if sk.size(): q.c1 = Color(sk[0]); q.c2 = sk[1]
			var h: float = pp.info.people[k].height - float(o.get("down", "0.12")); var an := q.yaw + deg_to_rad(float(lk[1])); c.position = g + Vector3(sin(an), 0, cos(an)) * float(lk[0]) + Vector3(0, h + 0.03, 0); c.look_at(g + Vector3(0, h, 0)); pp.draw(0.0, c.position)
			for j in 3: await get_tree().process_frame
			await RenderingServer.frame_post_draw
			get_viewport().get_texture().get_image().save_jpg("%s/close-%s.jpg" % [o.out, k], 0.93); pp.all.erase(q); print(k, " draws ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), " tris ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME), " vram ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_VIDEO_MEM_USED) / 1048576)
		get_tree().quit(); return
	var tr: Traffic = null; if o.has("traffic"): tr = Traffic.new(); get_parent().add_child(tr); tr.setup(get_parent().world, pp)     # --traffic=12 : seconds of traffic before each picture
	for t in o.time.split(","):
		get_parent().world.light(t)
		for s in o.shots.split(","):
			var v: Array = S[s] if S.has(s) else Array(s.split("_")).map(func(x): return float(x)); c.position = Vector3(v[0], v[1], v[2]); c.look_at(Vector3(v[3], v[4], v[5]))
			if get_parent().trains: for i in int(float(o.get("skip", "4")) * 10.0): get_parent().trains.step(0.1, c.position)
			if get_parent().garden: for i in int(float(o.get("skip", "4")) * 20.0): get_parent().garden.step(0.05, c.position)
			if get_parent().garden: get_parent().garden.draw(c.position)
			if get_parent().crowd: for i in 8: get_parent().crowd.step(0.1, c.position)
			if get_parent().homes: get_parent().homes.t = 0.0; for i in 60: get_parent().homes.step(0.01, c.position)
			if get_parent().trains: get_parent().trains.draw(c.position)
			if tr:
				tr.me = c.position - c.basis.z * -6.0; tr.me_r = -2.0
				for i in int(float(o.traffic) * 30.0): tr.step(1.0 / 30.0)
				tr.draw(c.position)
			pp.draw(0.0, c.position)
			for i in 3: await get_tree().process_frame
			await RenderingServer.frame_post_draw
			get_viewport().get_texture().get_image().save_jpg("%s/%s-%s-%s.jpg" % [o.out, Q.level, t, s], 0.92)
			print(s, " draws ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), " tris ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME), " vram ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_VIDEO_MEM_USED) / 1048576)
	get_tree().quit()
