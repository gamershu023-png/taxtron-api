class_name World extends Node3D
## Loads one baked zone: walls, ground, 100,000 kit parts as instances, wires, water, light and weather.
signal progress(part: float, what: String)
const KITDIR := "res://data/kit/"
static var all_places: Array = JSON.parse_string(FileAccess.get_file_as_string("res://data/places.json"))      # {z: folder, hi: name, town, div: division, hand: made by hand}
const DIVS := ["रायपुर", "दुर्ग", "बिलासपुर", "बस्तर", "सरगुजा"]
static var place := "ddnagar"            # which baked zone is shown
var dir := "res://data/%s/" % place
var zone: Dictionary
var kit := {}                      # name -> [Mesh lod0, Mesh lod1...]
var mats := {}
var sun: DirectionalLight3D
var env: Environment
var skymat: ShaderMaterial
var skies: Dictionary
var gl := RenderingServer.get_current_rendering_method() == "gl_compatibility"
const GLA := {"day": [Color(0.80, 0.88, 1.0), 1.0], "evening": [Color(0.92, 0.84, 0.86), 0.85], "night": [Color(0.50, 0.60, 0.95), 0.42], "rain": [Color(0.86, 0.92, 1.0), 1.7]}   # the simple renderer reads far too little shade light from the sky picture, so it gets a plain colour
var GLK := [1.35, 1.6, 1.7, 1.75]      # its shade light, sun, sky, exposure
var ranged: Array = []             # [node, class, lod] whose draw distance follows the graphics level
var time := "evening"
var rain: GPUParticles3D
## how far each kind is drawn: s small, m middle, l large, x always
const REACH := {"x": ["bw_up_a", "bw_up_b", "bw_up_c", "bw_low", "bw_frame", "bw_gate", "bw_roof", "bw_tower", "bw_front", "bw_name", "mana_hall", "mana_name", "mana_bridge", "mana_liner", "clock_small", "zoo_gate", "zoo_wheel", "zoo_name", "zoo_den", "zoo_aviary", "air_hall", "air_tower", "air_hangar", "air_gate", "air_name", "air_turbo", "sd_back", "sd_roof", "sd_flood", "sd_score", "sd_pav", "sd_name", "rammandir", "rm_gate", "mg_entry", "jtower", "bfurnace", "bstack", "bcool", "bmill", "bholder", "bgallery", "maingate", "ladle", "globe", "mandir_a", "mandir_b", "mandir_c", "shrine", "watertank", "stn_open", "dj_open", "dj_shut", "dj_end", "dj_mid", "dj_name", "stn_shut", "stn_end", "stn_mid", "stn_name"], "s": ["yard_tulsi", "yard_tulsi_b", "yard_water", "yard_wash", "yard_stove", "yard_chilli", "yard_line", "yard_slippers", "yard_rangoli", "yard_bench", "zoo_track", "zoo_edge", "air_seats", "air_trolley", "air_cone", "busboard", "trolley", "dropper", "meter", "pipe", "vent", "clothes", "pots", "steps", "crates", "chairs", "lpg", "board", "sacks", "cartons", "rebar", "junk", "dish", "ac", "dog", "bin", "handpump", "rubble", "awning", "charpai", "woodpile"], "l": ["mana_art", "hbar", "zoo_shelter", "zoo_station", "zoo_pavilion", "zoo_rail", "zoo_mesh", "zoo_rock_a", "zoo_rock_b", "zoo_rock_c", "zoo_swing", "zoo_slide", "zoo_merry", "air_jet", "air_plane", "air_mast", "air_sock", "air_edge", "air_papi", "air_fuel", "air_carts", "sd_goal", "sd_net", "rm_deep", "rm_wall", "mg_curtain", "mg_ribbon", "mg_panel", "mg_room", "mg_store", "mg_trim", "mg_fin", "mg_chiller", "nao_a", "nao_b", "nao_c", "chhatri", "jbulb", "pwall", "cstand", "bus", "minibus", "track", "pshed", "fobside", "fobroof", "fobcol", "ohe", "truss", "pboard", "coach_red", "coach_blue", "lamp_egg", "stall_a", "stall_b", "stall_c", "letters", "gdome", "nishan", "jetty", "boat_a", "boat_b", "boat_c", "chowkframe", "frameboard", "sky_bay", "sky_deck", "sky_roof", "sky_col", "signal", "tank", "tree_neem", "tree_peepal", "tree_ashoka", "tree_gulmohar", "tree_small", "palm", "pole", "tower", "lamp_tall", "mast", "transformer", "sign", "shop_a", "shop_b", "shop_c", "shop_shut", "win_grille", "win_slide", "win_wood", "win_grille_c", "win_slide_c", "win_wood_c", "door"], "f": ["crop_wheat", "crop_veg"], "w": ["weeds", "flowers", "tufts", "stones", "litter", "wickets"], "p": ["car", "auto", "cycle", "cow", "dog", "bike", "scooter", "thela_fruit", "thela_veg", "stall_a", "stall_b", "stall_c", "transformer"]}
const CASTS := ["bw_frame", "bw_gate", "bw_roof", "bw_tower", "bw_front", "mana_hall", "mana_bridge", "mana_liner", "mana_art", "clock_small", "hbar", "zoo_gate", "zoo_wheel", "zoo_den", "zoo_aviary", "zoo_shelter", "zoo_station", "zoo_pavilion", "zoo_rock_a", "zoo_rock_b", "zoo_rock_c", "zoo_swing", "zoo_slide", "zoo_merry", "air_hall", "air_tower", "air_hangar", "air_gate", "air_turbo", "air_jet", "air_plane", "air_fuel", "air_carts", "air_stairs", "sd_back", "sd_roof", "sd_pav", "sd_score", "rammandir", "rm_gate", "rm_wall", "rm_deep", "mg_entry", "jtower", "nao_a", "nao_b", "nao_c", "chhatri", "chhata", "aarti", "bfurnace", "bstack", "bcool", "bmill", "maingate", "ladle", "pwall", "cstand", "cycle", "bus", "minibus", "globe", "mandir_a", "mandir_b", "mandir_c", "shrine", "watertank", "pshed", "fobside", "fobroof", "fobcol", "ohe", "pboard", "stn_open", "dj_open", "dj_shut", "dj_end", "dj_mid", "dj_name", "stn_shut", "stn_end", "stn_mid", "coach_red", "coach_blue", "trolley", "lamp_egg", "prail", "stall_a", "stall_b", "stall_c", "table", "letters", "gdome", "nishan", "jetty", "jaistambh", "chowkframe", "frameboard", "clock", "sky_bay", "sky_deck", "sky_roof", "sky_col", "cwall_b", "cwall_c", "cwall_a", "park_bay", "tree_neem", "tree_peepal", "tree_ashoka", "tree_gulmohar", "tree_small", "palm", "shrub", "pole", "lamp_tall", "transformer", "tank", "awning", "rail_jali", "gumti", "thela_fruit", "thela_veg", "bike", "scooter", "auto", "car", "cow", "dog", "chairs", "bench", "clothes_roof", "bust", "mast", "barricade", "bin", "gate", "sign", "heater"]
var yard: Array = []
var reach := {}; var keep: Array = []

func shader(file: String, more := "") -> Shader:
	var code := FileAccess.get_file_as_string("res://shaders/" + file); var d := more + "#define HALF %.1f\n" % float(zone.half)
	if Q.q.normals: d += "#define NORMALS\n"
	if zone.has("rail"): d += "#define BALLAST\n"
	if Q.q.rooms: d += "#define ROOMS\n"
	code = code.replace("render_mode CULL;", "render_mode cull_disabled;" if more else "render_mode cull_back;"); var i := code.find("\n") + 1; var s := Shader.new(); s.code = code.substr(0, i) + d + code.substr(i); return s
func mat(file: String, par := {}, more := "") -> ShaderMaterial:
	var m := ShaderMaterial.new(); m.shader = shader(file, more); m.set_meta("file", file); m.set_meta("more", more)
	for k in par: m.set_shader_parameter(k, par[k])
	return m
func materials() -> void:
	var t := "res://data/tex/"; var sur := {"s_alb": load(t + "surf_albedo.webp"), "s_nr": load(t + "surf_nr.webp"), "s_sign": load(t + zone.game.signs + ".webp"), "s_goods": load(t + "goods.webp"), "s_cover": load(dir + "cover.png")}
	mats.g = mat("kit.gdshader", sur); mats.shell = mat("shell.gdshader", sur)
	mats.ground = mat("ground.gdshader", sur.merged({"s_sdf": load(dir + "sdf.png"), "s_shade": load(dir + "shade.png"), "s_cover": load(dir + "cover.png"), "half_size": float(zone.half)}).merged({"s_ball": load(t + "ballast.webp"), "s_ball_n": load(t + "ballast_n.webp")} if zone.has("rail") else {}))
	mats.leaf = mat("leaf.gdshader", {"s_leaf": load(t + "leaf.png"), "s_leafn": load(t + "leaf_n.webp"), "s_cover": load(dir + "cover.png")}); mats.wire = mat("wire.gdshader"); mats.water = mat("water.gdshader", {"s_n": load(t + "ripple_n.png")})
	for p in ["exterior_aircon_unit", "plastic_monobloc_chair_01", "plastic_crate_02", "small_lpg_tank", "cardboard_box_01", "standing_chalkboard_01"]: mats[p] = mat("prop.gdshader", {"s_tex": load(KITDIR + p + ".webp")})
func requality() -> void:
	for k in mats: mats[k].shader = shader(mats[k].get_meta("file"), mats[k].get_meta("more"))
	distances(); grass(); light(time)

static func mesh_from(v: PackedVector3Array, n: PackedVector3Array, uv: PackedVector2Array, uv2: PackedVector2Array, c: PackedByteArray, i: PackedInt32Array, mesh: ArrayMesh, m: Material) -> void:
	var a := []; a.resize(Mesh.ARRAY_MAX); a[Mesh.ARRAY_VERTEX] = v; a[Mesh.ARRAY_NORMAL] = n; a[Mesh.ARRAY_TEX_UV] = uv; a[Mesh.ARRAY_TEX_UV2] = uv2; a[Mesh.ARRAY_CUSTOM0] = c; a[Mesh.ARRAY_INDEX] = i
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a, [], {}, Mesh.ARRAY_CUSTOM_RGBA8_UNORM << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT); mesh.surface_set_material(mesh.get_surface_count() - 1, m)
func load_kit() -> void:
	for stem in ["kit", "yard"]: load_parts(stem)
func load_parts(stem: String) -> void:
	var b := FileAccess.get_file_as_bytes(KITDIR + stem + ".bin"); var ix: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(KITDIR + stem + ".json")); if stem == "yard": yard = ix.keys()
	for k in ix:
		var l := []
		for lod in ix[k].lods:
			var m := ArrayMesh.new()
			for s in lod:
				var o := int(s[1]); var n := int(s[2]); var c := int(s[3]); var p := o
				var v := b.slice(p, p + n * 12).to_vector3_array(); p += n * 12; var nn := b.slice(p, p + n * 12).to_vector3_array(); p += n * 12
				var uv := b.slice(p, p + n * 8).to_vector2_array(); p += n * 8; var u2 := b.slice(p, p + n * 8).to_vector2_array(); p += n * 8
				var col := b.slice(p, p + n * 4); p += n * 4; mesh_from(v, nn, uv, u2, col, b.slice(p, p + c * 4).to_int32_array(), m, mats.get(s[0], mats.g))
			l.append(m)
		kit[k] = l
## a packed file of this zone (tools/pack.py), read from front to back
class Pack:
	var b: PackedByteArray; var at := 0
	func _init(path: String) -> void: var r := FileAccess.get_file_as_bytes(path); b = r.slice(8).decompress(r.decode_u32(4), FileAccess.COMPRESSION_ZSTD)
	func get_32() -> int: at += 4; return b.decode_u32(at - 4)
	func get_buffer(n: int) -> PackedByteArray: at += n; return b.slice(at - n, at)
func cells(file: String, m: Material, shadow: bool, seen := "x") -> void:
	if not FileAccess.file_exists(dir + file): return
	var f := Pack.new(dir + file); var n := f.get_32()
	for _i in n:
		f.get_32(); f.get_32(); var nv := f.get_32(); var ni := f.get_32(); var me := ArrayMesh.new()
		var v := f.get_buffer(nv * 12).to_vector3_array(); var nn := f.get_buffer(nv * 12).to_vector3_array(); var uv := f.get_buffer(nv * 8).to_vector2_array(); var u2 := f.get_buffer(nv * 8).to_vector2_array(); var c := f.get_buffer(nv * 4)
		var ix := f.get_buffer(ni * 4).to_int32_array(); mesh_from(v, nn, uv, u2, c, ix, me, m); var o := MeshInstance3D.new(); o.mesh = me
		if not shadow: ground_faces.append(faces(v, ix))
		o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; if seen != "x": var at := me.get_aabb().get_center(); block(Vector2i(floori((at.x + zone.half) / zone.cell), floori((at.z + zone.half) / zone.cell)), seen, 1000).add_child(o)
		else: add_child(o)
		ranged.append([o, seen, 1000])
static func faces(v: PackedVector3Array, ix: PackedInt32Array) -> PackedVector3Array:
	var t := PackedVector3Array(); t.resize(ix.size())
	for j in ix.size(): t[j] = v[ix[j]]
	return t
## things one can bump into: radius and height, or a box
const SOLID := {"yard_tulsi": [0.6, 1.0, 0.6], "yard_tulsi_b": [0.6, 1.0, 0.6], "yard_water": [1.8, 0.9, 0.6], "yard_bench": [1.5, 0.5, 0.42], "pwall": [3.0, 2.6, 0.25], "cstand": [6.0, 1.0, 1.0], "bus": [2.5, 3.0, 9.9], "minibus": [2.15, 2.6, 7.0], "lamp_egg": [0.14, 3.0], "table": [0.45, 0.8], "nishan": [1.3, 3.0, 1.3], "cwall_a": [3.0, 1.9, 0.3], "cwall_b": [3.0, 1.8, 0.3], "cwall_c": [3.0, 1.9, 0.3], "nameboard": [2.6, 2.7, 0.2], "signal": [0.14, 3.0], "tree_neem": [0.24, 3.0], "tree_peepal": [0.45, 3.0], "tree_ashoka": [0.16, 3.0], "tree_gulmohar": [0.22, 3.0], "tree_small": [0.10, 2.0], "palm": [0.22, 3.0], "pole": [0.16, 3.0], "lamp_tall": [0.14, 3.0], "mast": [0.12, 3.0], "car": [1.55, 1.3, 3.5], "auto": [1.2, 1.5, 2.4], "bike": [0.5, 1.0, 1.7], "scooter": [0.5, 1.0, 1.6], "gumti": [1.7, 2.2, 1.4], "thela_fruit": [0.95, 1.2, 1.7], "thela_veg": [0.95, 1.2, 1.7], "bench": [1.5, 0.6, 0.5], "bin": [0.3, 1.0], "cow": [0.6, 1.3, 1.9], "transformer": [1.6, 2.5, 1.0], "barricade": [1.5, 1.0, 0.4], "handpump": [0.2, 1.2], "gate": [0.0, 0.0], "fence": [1.5, 1.1, 0.12], "bricks": [1.4, 0.5, 0.5], "bust": [1.2, 2.5, 1.2]}
var ground_faces: Array = []; var bumps: Array = []; var shops: Array = []
const LAMPS := {"lamp_egg": [3.1, 0.6], "lamp_arm": [7.0, 1.5], "lamp_tall": [8.6, 0.0]}      # height of the light, how far in front of the post
var shore_lamps: Array = []; var lamp_t := 0.0
## at night the water mirrors the lamps next to the viewer; they fade out at the end of the list, so that none jumps
func mirror(cam: Camera3D) -> void:
	var n: int = {"low": 6, "mid": 10}.get(Q.level, 16); var l: Array = []; var at := cam.global_position; var look := -cam.global_basis.z
	for p: Vector3 in shore_lamps: var d := p - at; var far := d.length(); if far < 420.0 and (far < 12.0 or d.dot(look) > far * 0.35): l.append([far, p])
	l.sort_custom(func(a, b): return a[0] < b[0]); var out := PackedVector4Array(); out.resize(16)
	for i in mini(n, l.size()): var p: Vector3 = l[i][1]; out[i] = Vector4(p.x, p.y, p.z, clampf((n - i) / (n * 0.35), 0.0, 1.0) * clampf((420.0 - l[i][0]) / 120.0, 0.0, 1.0))
	mats.water.set_shader_parameter("lamps", out); mats.water.set_shader_parameter("count", mini(n, l.size()))
func ashore(p: Vector3) -> bool:
	var at := Vector2(p.x, p.z)
	for w in zone.water:
		for i in range(0, w.size() - 3, 2): if Geometry2D.get_closest_point_to_segment(at, Vector2(w[i], w[i + 1]), Vector2(w[i + 2], w[i + 3])).distance_squared_to(at) < 2025.0: return true
	return false
## who may be at home in front of the doors: two on a bench, somebody at the tulsi plant, at the washing or at the clothes line. r is a random number of the thing. Crowd shows them.
var homes: Array = []
func home(k: String, x: Transform3D, r: float) -> void:
	var w := func(px: float, pz: float, turn: float, clip: String, who: Array) -> void: var p := x * Vector3(px, 0, pz); homes.append([p.x, p.z, x.basis.get_euler().y + turn, 0.0, clip, who])
	if k == "yard_bench":
		if r < 0.75: w.call(-0.42, 0.02, 0.12, "sit", ["dada", "chacha", "dadi"])
		if r > 0.35: w.call(0.42, 0.02, -0.12, "sit", ["dadi", "sukwaro", "chhotu", "kaka"])
	elif k.begins_with("yard_tulsi") and r < 0.4: w.call(0.0, 0.95, PI, "idle", ["didi", "sukwaro", "dadi"])
	elif k == "yard_line" and r < 0.45: w.call(r * 3.0 - 0.6, 0.55, PI, "idle", ["didi", "sukwaro"])
	elif k == "yard_slippers" and r < 0.16: w.call(0.3, 1.1, 0.5, "talk", ["didi", "bhaiya", "chacha"]); w.call(0.9, 1.9, 3.6, "talk", ["sukwaro", "budhru", "dadi"])
func items() -> void:
	for c in REACH:
		for k in REACH[c]: reach[k] = c
	var f := Pack.new(dir + "items.bin"); var n := f.get_32(); var far_ := {}; var more := 0; var f2: Pack = null
	if FileAccess.file_exists(dir + "yard.bin"): f2 = Pack.new(dir + "yard.bin"); more = f2.get_32()      # what stands in front of the doors, tools/yards.py
	for _i in n + more:
		if _i == n: f = f2
		var k: String = zone.kit[f.get_32()] if _i < n else yard[f.get_32()]; var sq := Vector2i(f.get_32(), 0); sq.y = f.get_32(); var c := f.get_32(); var buf := f.get_buffer(c * 80).to_float32_array(); var ms: Array = kit.get(k, [])
		if LAMPS.has(k) and zone.water.size():
			for i in c: var b := i * 20; var at: Vector3 = Vector3(buf[b + 3], LAMPS[k][0], buf[b + 11]) + Vector3(buf[b + 2], 0, buf[b + 10]).normalized() * LAMPS[k][1]; shore_lamps.append(at)
		if _i >= n: for i in c: var b := i * 20; var x := Transform3D(Basis(Vector3.UP, atan2(buf[b + 2], buf[b + 10])), Vector3(buf[b + 3], 0, buf[b + 11])); home(k, x, buf[b + 17])
		if SOLID.has(k) or k.begins_with("shop_"):
			for i in c:
				var b := i * 20; var t := Transform3D(Basis(Vector3.UP, atan2(buf[b + 2], buf[b + 10])), Vector3(buf[b + 3], buf[b + 7], buf[b + 11]))
				if k.begins_with("shop_"): shops.append([t, k])
				else: bumps.append([k, t]); if k == "signal": poles.append(t)
		var parts := [buf]
		if reach.get(k, "") == "p" and ms.size() > 1:                              # smaller squares: the engine measures the distance to the middle of a group
			var by := {}
			for i in c: var at := Vector2i(floori(buf[i * 20 + 3] / 24.0), floori(buf[i * 20 + 11] / 24.0)); by.get_or_add(at, []).append(i)
			parts = []; for at in by: var b := PackedFloat32Array(); for i in by[at]: b.append_array(buf.slice(i * 20, i * 20 + 20)); parts.append(b)
		if reach.get(k, "") == "l" and ms.size() > 1:
			var g := Vector2i(floori(sq.x / float(WIDE)), floori(sq.y / float(WIDE))); var h: Dictionary = far_.get_or_add(g, {}); if not h.has(k): h[k] = PackedFloat32Array()
			h[k].append_array(buf)
		for b: PackedFloat32Array in parts: for l in ms.size():
			var box := block(sq, reach.get(k, "m"), l if l else (1000 if ms.size() == 1 else 0))
			var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = true; mm.use_custom_data = true; mm.mesh = ms[l]; mm.instance_count = b.size() / 20; mm.buffer = b
			var o := MultiMeshInstance3D.new(); o.multimesh = mm; box.add_child(o); ranged.append([o, reach.get(k, "m"), l if l else (1000 if ms.size() == 1 else 0)])
			if l or not k in CASTS or reach.get(k, "") == "p" and ms.size() > 1: o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			if l and k in CASTS and reach.get(k, "") == "p": var sh := MultiMeshInstance3D.new(); sh.multimesh = mm; sh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY; block(sq, "p", 0).add_child(sh); ranged.append([sh, "p", 0])      # the light copy throws the shadow
	for g: Vector2i in far_:
		var s: float = zone.cell * WIDE; var o := Node3D.new(); o.visible = false; add_child(o); var mine := []; for k: String in far_[g]: var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = true; mm.use_custom_data = true; mm.mesh = kit[k][-1]; mm.instance_count = far_[g][k].size() / 20; mm.buffer = far_[g][k]; var i := MultiMeshInstance3D.new(); i.multimesh = mm; i.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; o.add_child(i)
		for x in WIDE: for y in WIDE: for l in [0, 1, 2]: var e: Variant = blocks.get([g * WIDE + Vector2i(x, y), "l", l]); if e != null: e[3] = true; mine.append(e)
		wide.append([o, Rect2(g.x * s - zone.half, g.y * s - zone.half, s, s), mine, false])
## Far away the houses' doors, windows and trees of 3 x 3 squares are one group for each kind: a third of the calls. [node, its ground, the blocks it stands for, in use]
const WIDE := 3
var wide: Array = []; var wide_from := 200.0; var wide_to := 400.0
func widen(at: Vector2) -> void:
	for w in wide:
		var r: Rect2 = w[1]; var d: float = at.distance_to(at.clamp(r.position, r.end)); var on: bool = d > wide_from + (0.0 if w[3] else 6.0)
		if on != w[3]: w[3] = on; for e in w[2]: e[3] = not on; e[0].visible = not on and at.distance_squared_to(e[1]) < e[2] * e[2]
		var see: bool = on and at.distance_to(r.get_center()) < wide_to; if w[0].visible != see: w[0].visible = see
## Things of one square that are seen from equally far hang on one node. Squares out of reach are switched off as a whole, so the engine does not go through ten thousand groups for every picture.
var blocks := {}; var order: Array = []; var turn := 0; var was := Vector3.INF
func block(sq: Vector2i, c: String, l: int) -> Node3D:
	var k := [sq, c, l]; if blocks.has(k): return blocks[k][0]
	var o := Node3D.new(); add_child(o); var s: float = zone.cell; var e := [o, Vector2((sq.x + 0.5) * s - zone.half, (sq.y + 0.5) * s - zone.half), 0.0, true]; blocks[k] = e; order.append(e); return o
func _process(_dt: float) -> void:
	var cam := get_viewport().get_camera_3d(); if cam == null or order.is_empty(): return
	var p := cam.global_position; var at := Vector2(p.x, p.z); if zone.has("game") and p.y > (4.8 if up else 6.2) != up: up = not up; distances()
	if time == "night" and shore_lamps.size():
		lamp_t -= _dt; if lamp_t <= 0.0: lamp_t = 0.1; mirror(cam)
	var n := order.size() if p.distance_squared_to(was) > 100.0 else order.size() / 16 + 1; was = p; widen(at)
	for _i in n:
		turn = (turn + 1) % order.size(); var e: Array = order[turn]; var on: bool = e[3] and at.distance_squared_to(e[1]) < e[2] * e[2]
		if e[0].visible != on: e[0].visible = on
var up := false      # the eye is on a flyover's deck or a roof: much more is in view at once, so small things end sooner
func distances() -> void:
	var q: Dictionary = Q.q; var k_ := clampf(1900.0 / maxf(zone.houses.size(), 1.0), 0.74, 1.0) * (0.66 if up else 1.0)      # in a crowded quarter houses hide what is behind them: small things are drawn less far
	var far := {"s": q.near * 0.8 * k_, "m": q.mid * 0.75 * k_, "l": q.far * 0.8, "w": q.weeds, "x": q.far * 1.3, "p": q.mid * 0.75 * k_, "f": maxf(q.weeds * 1.2, 66.0)}
	mats.water.set_shader_parameter("far", far.x)
	for r in ranged:
		var o: GeometryInstance3D = r[0]; var b := 0.0; var e: float = far[r[1]]
		var n: float = 45.0 if r[1] == "f" else q.near if r[1] != "p" else maxf(q.near * 0.5, 20.0)
		if r[1] == "x": n *= 1.7                                                   # landmarks keep their fine shape for longer, then the light one takes over
		if r[2] == 0: e = n
		elif r[2] == 1: b = n
		o.visibility_range_begin = b; o.visibility_range_end = e + (40.0 if r[1] == "x" and r[2] else 0.0); o.visibility_range_begin_margin = 0; o.visibility_range_end_margin = 0
	wide_from = maxf(q.near, q.shadow_far) + zone.cell * 0.2 + 8.0; wide_to = far.l
	for k in blocks: # as far as its things are seen, half a square to its corner, and some metres for the time until the next look
		var far_ := 0.0
		for o in blocks[k][0].get_children(): far_ = maxf(far_, o.visibility_range_end)
		blocks[k][2] = far_ + zone.cell * 0.71 + 24.0
	was = Vector3.INF
func wires() -> void:
	var f := Pack.new(dir + "wires.bin"); var n := f.get_32(); var k := f.get_32(); var p := f.get_buffer(n * k * 12).to_vector3_array(); var by := {}
	for i in n:
		var c := Vector2i((p[i * k].x + 520) / 130, (p[i * k].z + 520) / 130)
		if not by.has(c): by[c] = [PackedVector3Array(), PackedVector3Array(), PackedVector2Array(), PackedInt32Array()]
		var a: Array = by[c]
		for j in k:
			var q := p[i * k + j]; var d := (p[i * k + mini(j + 1, k - 1)] - p[i * k + maxi(j - 1, 0)]).normalized(); var b: int = a[0].size()
			a[0].append(q); a[0].append(q); a[1].append(d); a[1].append(d); a[2].append(Vector2(-1, 0)); a[2].append(Vector2(1, 0))
			if j < k - 1: a[3].append_array([b, b + 1, b + 2, b + 1, b + 3, b + 2])
	for c in by:
		var m := ArrayMesh.new(); var a := []; a.resize(Mesh.ARRAY_MAX); a[Mesh.ARRAY_VERTEX] = by[c][0]; a[Mesh.ARRAY_NORMAL] = by[c][1]; a[Mesh.ARRAY_TEX_UV] = by[c][2]; a[Mesh.ARRAY_INDEX] = by[c][3]; var col := PackedColorArray(); col.resize(by[c][0].size()); col.fill(Color.WHITE); a[Mesh.ARRAY_COLOR] = col
		m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a); m.surface_set_material(0, mats.wire); var o := MeshInstance3D.new(); o.mesh = m; o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(o); ranged.append([o, "m", 1000])
func water() -> void:
	shore_lamps = shore_lamps.filter(ashore)
	for w in zone.water:
		var p := PackedVector2Array(); for i in range(0, w.size() - 2, 2): p.append(Vector2(w[i], w[i + 1]))
		var t := Geometry2D.triangulate_polygon(p); var a := []; a.resize(Mesh.ARRAY_MAX); var v := PackedVector3Array(); for q in p: v.append(Vector3(q.x, -0.55 if zone.get("river") == null else zone.river.y, q.y))
		a[Mesh.ARRAY_VERTEX] = v; a[Mesh.ARRAY_INDEX] = t; var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a); var o := MeshInstance3D.new(); mats.water.render_priority = 0; o.mesh = m; o.material_override = mats.water; add_child(o)
func solids() -> void:
	var body := StaticBody3D.new(); add_child(body); var g := CollisionShape3D.new(); g.shape = WorldBoundaryShape3D.new(); g.position.y = (-1.6 if zone.get("dip") == null else -1.6 - zone.dip[4]) - (0.0 if zone.get("river") == null else zone.river.deep); body.add_child(g)
	for f in ground_faces: var gs := ConcavePolygonShape3D.new(); gs.set_faces(f); var go := CollisionShape3D.new(); go.shape = gs; body.add_child(go)
	ground_faces.clear(); var shapes := {}; var cell := {}
	for q in bumps:
		var k: String = q[0]; var a: Array = SOLID[k]; if a[1] == 0.0: continue
		if not shapes.has(k):
			if a.size() == 2: var s := CylinderShape3D.new(); s.radius = a[0]; s.height = a[1]; shapes[k] = s
			else: var s := BoxShape3D.new(); s.size = Vector3(a[0], a[1], a[2]); shapes[k] = s
		var c := Vector2i(int(q[1].origin.x + 600) / 80, int(q[1].origin.z + 600) / 80); if not cell.has(c): var nb := StaticBody3D.new(); add_child(nb); cell[c] = nb.get_rid(); keep.append(nb)
		PhysicsServer3D.body_add_shape(cell[c], shapes[k].get_rid(), q[1].translated_local(Vector3(0, a[1] / 2, 0)))
	keep.append(shapes)
	var by := {}
	for i in zone.houses.size():
		var h: Array = zone.houses[i]; var c := Vector2i(int(h[0] + 600) / 80, int(h[1] + 600) / 80); var n := h.size() / 2
		if not by.has(c): by[c] = PackedVector3Array()
		for j in n: var a := Vector3(h[j * 2], 0, h[j * 2 + 1]); var b := Vector3(h[(j * 2 + 2) % h.size()], 0, h[(j * 2 + 3) % h.size()]); var u := Vector3(0, zone.tops[i], 0); by[c].append_array([a, b, b + u, a, b + u, a + u])
	for c in by: var s := ConcavePolygonShape3D.new(); s.backface_collision = true; s.set_faces(by[c]); var o := CollisionShape3D.new(); o.shape = s; body.add_child(o)
	for q in zone.blocks: var bs := BoxShape3D.new(); bs.size = Vector3(q[3], q[5], q[4]); var bo := CollisionShape3D.new(); bo.shape = bs; bo.position = Vector3(q[0], q[5] / 2.0 + (q[6] if q.size() > 6 else 0.0), q[1]); bo.rotation.y = q[2]; body.add_child(bo)
	if zone.island < 1.0: return
	var cyl := CylinderShape3D.new(); cyl.radius = zone.island - 0.1; cyl.height = 2.4; var isl := CollisionShape3D.new(); isl.shape = cyl; isl.position.y = 0; body.add_child(isl)
## how far the road lies below the ground here (an underpass)
func low(p: Vector3) -> float:
	if zone.get("dip") == null: return 0.0
	var d: Array = zone.dip; var k := clampf((d[3] - Vector2(p.x - d[0], p.z - d[1]).length()) / (d[3] - d[2]), 0.0, 1.0); return -d[4] * k * k * (3.0 - 2.0 * k)
var hands: Array = []; var poles: Array = []
## the town clock: four dials that show Indian time
func clock_hands() -> void:
	if zone.clock == null: return
	var b := Basis(Vector3.UP, zone.clock[3]); var at := Vector3(zone.clock[0], zone.clock[1], zone.clock[2]); var bm := StandardMaterial3D.new(); bm.albedo_color = Color(0.04, 0.04, 0.045); bm.roughness = 0.5
	for i in 4:
		for j in 2:
			var m := BoxMesh.new(); m.size = [Vector3(0.085, 0.58, 0.02), Vector3(0.055, 0.86, 0.02)][j]; m.material = bm; var o := MeshInstance3D.new(); o.mesh = m; var piv := Node3D.new(); o.position = Vector3(0, [0.20, 0.32][j], 0); piv.add_child(o); add_child(piv); o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; o.visibility_range_end = 260.0
			var f := b * Basis(Vector3.UP, i * PI / 2); piv.transform = Transform3D(f, at + f * Vector3(0, 10.35, [1.255, 1.28][j])); hands.append([piv, f, j])
	tick()
static func india() -> float: return fposmod(Time.get_unix_time_from_system() + 19800.0, 86400.0)      # seconds since midnight in India
var stopped := false                                                               # the clock of Supela at the start of the second chapter
func tick() -> void:
	var s := 36660.0 if stopped else india()
	for h in hands: h[0].basis = h[1] * Basis(Vector3.BACK, -TAU * (fposmod(s / 43200.0, 1.0) if h[2] == 0 else fposmod(s / 3600.0, 1.0)))
var tufts: MultiMeshInstance3D
## dry grass round the camera, more of it on stronger phones
func grass() -> void:
	var n: Array = Q.q.grass
	if tufts == null:
		var rg := RandomNumberGenerator.new(); rg.seed = 4; var x := MultiMesh.new(); x.transform_format = MultiMesh.TRANSFORM_3D; x.use_custom_data = true; x.mesh = kit.tufts[1]; x.instance_count = 4200
		for i in 4200: x.set_instance_transform(i, Transform3D()); x.set_instance_custom_data(i, Color(rg.randf(), rg.randf(), rg.randf(), rg.randf()))
		tufts = MultiMeshInstance3D.new(); tufts.multimesh = x; tufts.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; tufts.custom_aabb = AABB(Vector3(-600, -2, -600), Vector3(1200, 6, 1200)); add_child(tufts)
		mats.grass = mat("grass.gdshader", {"s_leaf": mats.leaf.get_shader_parameter("s_leaf"), "s_sdf": mats.ground.get_shader_parameter("s_sdf"), "s_cover": mats.ground.get_shader_parameter("s_cover"), "s_shade": mats.ground.get_shader_parameter("s_shade"), "half_size": float(zone.half)}); tufts.material_override = mats.grass
	tufts.multimesh.mesh = kit.tufts[1 if Q.level == "low" else 0]; tufts.visible = n[0] > 0; tufts.multimesh.visible_instance_count = n[0]; mats.grass.set_shader_parameter("size", float(n[1]))
const SKY := {"day": [0.9, 48.0, 1.9, Color(1, 0.95, 0.87), 1.15], "evening": [-1.25, 20.0, 2.1, Color(1, 0.76, 0.52), 0.8], "night": [0.5, 55.0, 0.22, Color(0.62, 0.74, 1), 0.6], "rain": [0.9, 50.0, 0.35, Color(0.9, 0.95, 1), 1.0]}
var floods: Array[OmniLight3D] = []
## warm lamps at the foot of the landmark, only at night: two across the corners reach all four sides
func flood(on: bool) -> void:
	var g: Array = zone.game.get("flood", [])
	if floods.is_empty(): for p in g: var o := OmniLight3D.new(); o.position = Vector3(p[0], p[1], p[2]); o.omni_range = p[3]; o.light_color = Color(1, 0.80, 0.55); o.light_energy = p[4]; o.light_color = Color(p[5]) if p.size() > 5 else o.light_color; o.omni_attenuation = 1.1; o.shadow_enabled = false; o.light_specular = 0.2; add_child(o); floods.append(o)
	for o in floods: o.visible = on
## smoke and steam over the steel plant: one multimesh for all chimneys
func smoke() -> void:
	if zone.get("smoke") == null: return
	var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_custom_data = true; var q := QuadMesh.new(); q.size = Vector2(2, 2); mm.mesh = q; var per := 12 if Q.level != "low" else 7; mm.instance_count = zone.smoke.size() * per; var i := 0
	for c in zone.smoke:
		for k in per: mm.set_instance_transform(i, Transform3D(Basis(), Vector3(c[0], c[1], c[2]))); mm.set_instance_custom_data(i, Color(c[3], c[4], (k + 0.37 * (i % 3)) / per, i * 2.4)); i += 1
	var fn := FastNoiseLite.new(); fn.frequency = 0.05; fn.fractal_octaves = 3; var im := fn.get_seamless_image(64, 64); im.generate_mipmaps(); mats.smoke = mat("smoke.gdshader", {"noise": ImageTexture.create_from_image(im)})
	var o := MultiMeshInstance3D.new(); o.multimesh = mm; o.material_override = mats.smoke; o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; o.custom_aabb = AABB(Vector3(-900, 0, -900), Vector3(1800, 300, 1800)); add_child(o)
## the lake's big flag on its 82 m pole and the fountain
func lake() -> void:
	if zone.get("lake") == null: return
	var far := 2000.0
	if zone.lake.flag != null:
		var p := Vector3(zone.lake.flag[0], zone.lake.flag[1], zone.lake.flag[2]); var c := CylinderMesh.new(); c.height = 82.0; c.bottom_radius = 0.75; c.top_radius = 0.28; c.radial_segments = 20; c.rings = 1; var pm := StandardMaterial3D.new(); pm.albedo_color = Color(0.78, 0.79, 0.80); pm.roughness = 0.42; pm.metallic = 0.5; c.material = pm
		var o := MeshInstance3D.new(); o.mesh = c; o.position = p + Vector3(0, 41, 0); o.visibility_range_end = far; add_child(o)
		var b := MeshInstance3D.new(); var s := SphereMesh.new(); s.radius = 0.55; s.height = 1.1; s.radial_segments = 16; s.rings = 8; var gm := StandardMaterial3D.new(); gm.albedo_color = Color(0.85, 0.62, 0.15); gm.metallic = 0.8; gm.roughness = 0.3; s.material = gm; b.mesh = s; b.position = p + Vector3(0, 82.4, 0); add_child(b)
		var f := MeshInstance3D.new(); var pl := PlaneMesh.new(); pl.size = Vector2(32, 21.3); pl.orientation = PlaneMesh.FACE_Z; pl.subdivide_width = 40; pl.subdivide_depth = 14; pl.center_offset = Vector3(16.3, 0, 0); f.mesh = pl; mats.flag = mat("flag.gdshader", {"gain": 0.38 if RenderingServer.get_current_rendering_method() == "gl_compatibility" else 0.9}); f.material_override = mats.flag; f.position = p + Vector3(0, 70.6, 0); f.rotation.y = -0.74; f.custom_aabb = AABB(Vector3(-1, -16, -8), Vector3(36, 32, 16)); add_child(f)
	var jets := MultiMesh.new(); jets.transform_format = MultiMesh.TRANSFORM_3D; jets.use_custom_data = true; var q := QuadMesh.new(); q.size = Vector2(1, 1); q.center_offset = Vector3(0, 0.5, 0); jets.mesh = q; var at := Vector3(zone.lake.fountain[0], -0.55, zone.lake.fountain[1]); var rows := [[1, 0.0, 22.0, 5.0], [8, 6.0, 11.0, 2.9], [16, 12.0, 6.0, 2.1]]; var n := 0
	for r in rows: n += r[0]
	jets.instance_count = n; var i := 0
	for r in rows:
		for k in int(r[0]): var a: float = TAU * k / r[0]; jets.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3(r[3], r[2], 1)), at + Vector3(sin(a) * r[1], 0, cos(a) * r[1]))); jets.set_instance_custom_data(i, Color(float(i) / n, r[1] / 12.0, 0, 0)); i += 1
	var jo := MultiMeshInstance3D.new(); jo.multimesh = jets; mats.jet = mat("jet.gdshader", {}); mats.jet.render_priority = 1; jo.material_override = mats.jet; jo.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; jo.custom_aabb = AABB(at - Vector3(18, 1, 18), Vector3(36, 26, 36)); jo.visibility_range_end = 420.0; add_child(jo)
func light(t: String) -> void:
	flood(t == "night"); if mats.has("smoke"): var w: Vector3 = {"day": Vector3(1.0, 1.0, 1.0), "evening": Vector3(1.0, 0.74, 0.52), "night": Vector3(0.10, 0.085, 0.085), "rain": Vector3(0.55, 0.57, 0.60)}[t]; mats.smoke.set_shader_parameter("light", w)
	time = t; var s: Array = SKY[t]; var q: Dictionary = Q.q
	if sun == null:
		sun = DirectionalLight3D.new(); add_child(sun); var we := WorldEnvironment.new(); env = Environment.new(); we.environment = env; add_child(we); skymat = ShaderMaterial.new(); skymat.shader = load("res://shaders/sky.gdshader"); var sk := Sky.new(); sk.sky_material = skymat; env.sky = sk; env.background_mode = Environment.BG_SKY; skies = JSON.parse_string(FileAccess.get_file_as_string("res://data/sky/skies.json"))
	env.sky.radiance_size = {64: Sky.RADIANCE_SIZE_64, 128: Sky.RADIANCE_SIZE_128, 256: Sky.RADIANCE_SIZE_256}[q.sky]; env.sky.process_mode = Sky.PROCESS_MODE_QUALITY
	sun.rotation = Vector3(-deg_to_rad(s[1]), -s[0], 0) ; sun.light_energy = s[2]; sun.light_color = s[3]; sun.shadow_enabled = q.shadow_far > 1.0; sun.directional_shadow_mode = q.splits; sun.directional_shadow_max_distance = q.shadow_far; sun.directional_shadow_blend_splits = false; sun.shadow_bias = 0.06; sun.shadow_normal_bias = 2.2; sun.shadow_blur = 1.0; sun.light_angular_distance = 0.0; sun.directional_shadow_fade_start = 0.8
	# the light shines along -z, so the sun stands at +z turned by the same angle: picture middle goes there
	var hz: Array = skies[t].horizon; var hc := Color(hz[0], hz[1], hz[2]); if t == "evening": hc = Color(0.78, 0.62, 0.47)
	if t == "day": hc = Color(0.62, 0.66, 0.70)
	if t == "night": hc = Color(0.05, 0.055, 0.075)
	skymat.set_shader_parameter("s_pano", load("res://data/sky/%s.webp" % t)); var d := sun.basis.z; skymat.set_shader_parameter("turn", atan2(d.x, -d.z)); skymat.set_shader_parameter("gain", s[4]); skymat.set_shader_parameter("haze", Vector3(hc.r, hc.g, hc.b)); skymat.set_shader_parameter("haze_k", 0.75)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; env.ambient_light_energy = {"day": 1.55, "evening": 1.6, "night": 2.6, "rain": 1.9}[t]; env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_ACES; env.tonemap_exposure = {"day": 0.95, "evening": 1.05, "night": 1.5, "rain": 1.0}[t]; env.tonemap_white = 6.0
	if gl: env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; env.ambient_light_color = GLA[t][0]; env.ambient_light_energy = GLA[t][1] * GLK[0]; env.tonemap_mode = Environment.TONE_MAPPER_REINHARDT; env.tonemap_white = 1.25; sun.light_energy *= GLK[1]; skymat.set_shader_parameter("gain", s[4] * GLK[2] * (0.75 if t == "evening" else 1.0)); env.tonemap_exposure *= GLK[3] * (0.66 if t == "evening" else 1.0) * 0.9
	if gl and t != "night": hc = hc * 1.25
	if gl: skymat.set_shader_parameter("soft", 0.42 if t != "night" else 0.0); skymat.set_shader_parameter("haze", Vector3(hc.r, hc.g, hc.b) * (0.8 if t != "night" else 1.0))
	if mats.has("water"):
		for k in ["s_pano", "turn", "gain", "haze", "soft"]: mats.water.set_shader_parameter("s_sky" if k == "s_pano" else k, skymat.get_shader_parameter(k) if skymat.get_shader_parameter(k) != null else 0.0)
		var sh: Vector3 = {"day": Vector3(0.20, 0.21, 0.17), "evening": Vector3(0.20, 0.15, 0.11), "night": Vector3(0.016, 0.016, 0.020), "rain": Vector3(0.16, 0.17, 0.17)}[t]; mats.water.set_shader_parameter("shore", sh); mats.water.set_shader_parameter("body", sh * Vector3(0.24, 0.34, 0.24) if t != "night" else Vector3(0.007, 0.012, 0.016)); mats.water.set_shader_parameter("count", 0)
	if mats.has("g"):
		for k in ["s_pano", "turn", "gain", "haze"]: mats.g.set_shader_parameter(k, skymat.get_shader_parameter(k)); mats.ground.set_shader_parameter(k, skymat.get_shader_parameter(k))
		for m: ShaderMaterial in [mats.g, mats.ground]: m.set_shader_parameter("across", {"day": Vector3(0.36, 0.35, 0.32), "evening": Vector3(0.42, 0.32, 0.22), "night": Vector3(0.02, 0.018, 0.018), "rain": Vector3(0.20, 0.21, 0.22)}[t])
	env.fog_enabled = true; env.fog_light_color = hc; env.fog_density = q.fog * (2.2 if t == "rain" else 1.0) * (0.6 if gl else 1.0); env.fog_sun_scatter = 0.25 if t == "evening" else 0.05; env.fog_sky_affect = 0.0; env.fog_aerial_perspective = 0.0
	env.glow_enabled = q.glow; env.glow_intensity = 0.5; env.glow_bloom = 0.02; env.glow_hdr_threshold = 1.2; env.glow_blend_mode = Environment.GLOW_BLEND_MODE_ADDITIVE
	env.adjustment_enabled = not gl; env.adjustment_contrast = 1.0; env.adjustment_saturation = 0.97
	RenderingServer.global_shader_parameter_set("g_night", {"day": 0.0, "evening": 0.12, "night": 1.0, "rain": 0.25}[t]); RenderingServer.global_shader_parameter_set("g_wet", 1.0 if t == "rain" else 0.0); RenderingServer.global_shader_parameter_set("g_wind", 1.6 if t == "rain" else 0.8)
func build() -> void:
	hide()
	zone = JSON.parse_string(FileAccess.get_file_as_string(dir + "zone.json"))
	for st in [[0.08, "materials", materials], [0.2, "kit", load_kit], [0.35, "houses", cells.bind("shell.bin", null, true)], [0.5, "ground", cells.bind("ground.bin", null, false)], [0.6, "street", items], [0.85, "wires", wires], [0.9, "water", water], [0.95, "solid", solids]]:
		progress.emit(st[0], st[1]); await get_tree().process_frame
		if st[1] == "houses": cells("shell.bin", mats.shell, true); cells("deco.bin", mats.shell, true, "l")
		elif st[1] == "ground": cells("ground.bin", mats.ground, false)
		else: st[2].call()
	clock_hands(); lake(); smoke(); grass(); light(time); distances(); show(); progress.emit(1.0, "")
