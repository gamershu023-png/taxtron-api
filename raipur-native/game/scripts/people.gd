class_name People extends Node3D
## Draws every person in the game: one MultiMesh for each kind of person and detail level, filled anew each frame.
const DIR := "res://data/people/"
const CLOTH := ["c9d3dc", "e6e1d2", "8fb3cf", "b5433a", "3f6b8a", "d9b36a", "6f8f63", "7a4b6b", "e2c7b0", "385078", "a8552f", "c6c9b2", "9c2f4a", "2f7f78", "d98a3c", "ece9e4"]
const SAREE := ["b0243c", "d98a1e", "1f7a5c", "6a2a7c", "c2447a", "2a5ba8", "d8c24a", "8c1f2a", "3b8f8a", "e07a5f"]
const HELM := ["15161a", "b8bcc2", "8e1b22", "1d3f78", "c9c4b4", "2a2c30"]      # helmet colours
var info: Dictionary
var mm := {}                       # name -> [MultiMesh per lod]
var mats: ShaderMaterial; var near_mat: ShaderMaterial; var world: World
var all: Array[Person] = []
var stage := {}                   # while two talk: nobody else walks between them and the camera
class Person:
	var who := "budhru"; var pos := Vector3.ZERO; var yaw := 0.0; var clip := "idle"; var frame := 0.0; var old := "idle"; var oldframe := 0.0; var blend := 0.0; var rate := 1.0
	var c1 := Color.WHITE; var c2 := 0; var seed := 0.0; var basis := Basis.IDENTITY; var use_basis := false; var shown := true; var lodmin := 0; var helm := -1
	func play(c: String) -> void:
		if c == clip: return
		old = clip; oldframe = frame; clip = c; frame = 0.0; blend = 1.0
func setup(w: World) -> void:
	info = JSON.parse_string(FileAccess.get_file_as_string(DIR + "people.json")); var im := Image.create_from_data(int(info.cols), int(info.rows), false, Image.FORMAT_RGBAF, FileAccess.get_file_as_bytes(DIR + "poses.bin")); im.convert(Image.FORMAT_RGBAH)
	world = w; mats = w.mat("person.gdshader", {"s_pose": ImageTexture.create_from_image(im), "s_skin": load(DIR + "skin.png"), "s_alb": load("res://data/tex/surf_albedo.webp"), "s_nr": load("res://data/tex/surf_nr.webp"), "s_cover": load(w.dir + "cover.png")}); w.mats.person = mats
	var b := FileAccess.get_file_as_bytes(DIR + "people.bin")
	for k in info.people:
		var l := []
		for o in info.people[k].lods + [info.people[k].helmet]:
			var i := draws(mesh(b, int(o[0]), int(o[1]), int(o[2]), mats, false), 24); l.append(i.multimesh)
			if l.size() >= 3: i.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mm[k] = l
func mesh(b: PackedByteArray, p: int, n: int, c: int, mt: ShaderMaterial, close: bool) -> ArrayMesh:
	var a := []; a.resize(Mesh.ARRAY_MAX)
	a[Mesh.ARRAY_VERTEX] = b.slice(p, p + n * 12).to_vector3_array(); p += n * 12; a[Mesh.ARRAY_NORMAL] = b.slice(p, p + n * 12).to_vector3_array(); p += n * 12; a[Mesh.ARRAY_TEX_UV] = b.slice(p, p + n * 8).to_vector2_array(); p += n * 8; a[Mesh.ARRAY_TEX_UV2] = b.slice(p, p + n * 8).to_vector2_array(); p += n * 8
	for q in 4 if close else 3: a[Mesh.ARRAY_CUSTOM0 + q] = b.slice(p, p + n * 4); p += n * 4
	a[Mesh.ARRAY_INDEX] = b.slice(p, p + c * 4).to_int32_array(); var m := ArrayMesh.new(); var f := Mesh.ARRAY_CUSTOM_RGBA8_UNORM; var fl := f << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT | f << Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT | f << Mesh.ARRAY_FORMAT_CUSTOM2_SHIFT
	if close: fl |= Mesh.ARRAY_CUSTOM_RGBA8_SNORM << Mesh.ARRAY_FORMAT_CUSTOM3_SHIFT
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a, [], {}, fl); m.surface_set_material(0, mt); m.custom_aabb = AABB(Vector3(-1.2, -0.3, -1.2), Vector3(2.4, 2.6, 2.4)); return m
func draws(m: ArrayMesh, count: int) -> MultiMeshInstance3D:
	var x := MultiMesh.new(); x.transform_format = MultiMesh.TRANSFORM_3D; x.use_colors = true; x.use_custom_data = true; x.mesh = m; x.instance_count = count; x.visible_instance_count = 0; var i := MultiMeshInstance3D.new(); i.multimesh = x; i.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF; i.custom_aabb = AABB(Vector3(-600, -5, -600), Vector3(1200, 40, 1200)); add_child(i); return i
## the close-up mesh of one person, loaded when two start to talk
var close := {}
func near(who: String) -> MultiMesh:
	if close.has(who): return close[who]
	if near_mat == null: near_mat = world.mat("person.gdshader", {"s_pose": mats.get_shader_parameter("s_pose"), "s_skin": load(DIR + "face.png"), "s_alb": mats.get_shader_parameter("s_alb"), "s_nr": mats.get_shader_parameter("s_nr"), "s_cover": mats.get_shader_parameter("s_cover")}, "#define CLOSE\n"); world.mats.person_close = near_mat
	if not raw.has(who): fetch(who)
	if jobs.has(who): WorkerThreadPool.wait_for_task_completion(jobs[who]); jobs.erase(who)
	var c: Array = info.people[who].close; close[who] = draws(mesh(raw[who], int(c[0]), int(c[1]), int(c[2]), near_mat, true), 4).multimesh; raw[who] = PackedByteArray(); return close[who]
var raw := {}; var jobs := {}; var mine: Person = null
func fetch(who: String) -> void: raw[who] = FileAccess.get_file_as_bytes(DIR + who + ".close").decompress(int(info.people[who].close[3]), FileAccess.COMPRESSION_GZIP)
## true when the fine version may be drawn now; unpacks it in the background first, so nothing stutters
func fine(who: String) -> bool:
	if close.has(who): return true
	if not jobs.has(who): raw[who] = PackedByteArray(); jobs[who] = WorkerThreadPool.add_task(fetch.bind(who)); return false
	return WorkerThreadPool.is_task_completed(jobs[who])
func _exit_tree() -> void:
	for k in jobs: WorkerThreadPool.wait_for_task_completion(jobs[k])
func add(who: String, rng: RandomNumberGenerator) -> Person:
	var p := Person.new(); p.who = who; p.seed = rng.randf(); var fem: bool = who in ["sukwaro", "didi", "dadi"]
	p.c1 = Color(SAREE[rng.randi() % SAREE.size()] if fem else CLOTH[rng.randi() % CLOTH.size()]); p.c2 = rng.randi_range(7, 14) if fem else rng.randi_range(0, 6)
	if who == "dada": p.c1 = Color(["e9e4d8", "dcd6c6", "d8c7a8"][rng.randi() % 3]); p.c2 = [7, 12, 13][rng.randi() % 3]
	if who == "chhotu": p.c1 = Color("d9dde2"); p.c2 = 4
	p.frame = rng.randf() * 20.0; all.append(p); return p
func at(p: Person, clip: String, fr: float) -> float:
	var c: Array = info.clips[clip]; return info.people[p.who].index * info.frames + c[0] + clampf(fmod(fr, c[1]), 0.0, c[1] - 0.001)
func draw(dt: float, cam: Vector3) -> void:
	var n := {}; var nr := 7.0 if Q.level != "low" else 3.5; var md := 24.0 if Q.level != "low" else 14.0
	for k in mm: n[k] = [0, 0, 0, 0]
	for k in close: close[k].visible_instance_count = 0
	var spare: int = {"low": 0, "mid": 1}.get(Q.level, 2)      # strangers near the camera in the fine version
	for p in all:
		p.frame += dt * info.clips[p.clip][2] * p.rate; p.blend = maxf(0.0, p.blend - dt * 4.5)
		if not p.shown or stage.size() and not p in stage.who and Geometry3D.get_closest_point_to_segment(p.pos + Vector3(0, 1.3, 0), stage.a, stage.b).distance_to(p.pos + Vector3(0, 1.3, 0)) < 1.5: continue
		var d := cam.distance_to(p.pos); var l := maxi(p.lodmin, 0 if d < nr else (1 if d < md else 2)); var x: MultiMesh = mm[p.who][l]; var i: int = n[p.who][l]
		if i >= x.instance_count: continue
		var talk: bool = stage.size() > 0 and p in stage.who and d < 6.0
		if p.helm < 0 and (talk or stage.is_empty() and (p == mine and not p.use_basis and d < 7.0 and Q.level != "low" or d < 3.2 and spare > 0) and fine(p.who)):
			if not talk and p != mine: spare -= 1
			x = near(p.who); i = x.visible_instance_count; if i >= 4: continue
			x.visible_instance_count = i + 1
			near_mat.set_shader_parameter("u_talker", stage.get("say", p.seed) if talk else -1.0)
		else: n[p.who][l] = i + 1
		x.set_instance_transform(i, Transform3D(p.basis if p.use_basis else Basis(Vector3.UP, p.yaw), p.pos)); x.set_instance_color(i, Color(p.c1, p.c2 / 15.0)); x.set_instance_custom_data(i, Color(at(p, p.clip, p.frame), at(p, p.old, p.oldframe), p.blend, p.seed))
		if p.helm >= 0 and p.clip in ["moto", "scoot"] and d < 90.0:
			var j: int = n[p.who][3]; x = mm[p.who][3]; n[p.who][3] = j + 1; x.set_instance_transform(j, Transform3D(p.basis if p.use_basis else Basis(Vector3.UP, p.yaw), p.pos)); x.set_instance_color(j, Color(HELM[p.helm])); x.set_instance_custom_data(j, Color(at(p, p.clip, p.frame), at(p, p.old, p.oldframe), p.blend, p.seed))
	for k in mm:
		for l in 4: mm[k][l].visible_instance_count = n[k][l]
