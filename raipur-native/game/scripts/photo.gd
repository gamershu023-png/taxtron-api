class_name Photo extends Control
## Photo mode: the world goes on, the camera is free. One finger turns, two fingers zoom and lift. Saves into the phone's Pictures folder, which needs no permission from Android 11 on.
var game: Node; var yaw := 0.0; var pitch := -0.2; var dist := 6.0; var lift := 0.0; var on := {}; var bare := 0; var note := ""; var note_t := 0.0
const LABELS := ["खींचो", "समय बदलो", "वापस"]
func _ready() -> void: set_anchors_and_offsets_preset(PRESET_FULL_RECT); mouse_filter = MOUSE_FILTER_IGNORE; hide()
func start() -> void:
	yaw = game.cam_yaw; pitch = -0.2; dist = (game.ride.k.cam[0] if game.ride else 3.4) * 1.2; lift = 0.0; on = {}; note = ""; show(); game.hud.visible = false
func stop() -> void: hide(); game.hud.visible = true; game.menu.pause()
func spots() -> Array:
	var s: Vector4 = game.hud.safe; return range(3).map(func(i): return Rect2(size.x - 236 - s.z, size.y - 84 - s.w - (2 - i) * 76, 206, 62))
func _input(e: InputEvent) -> void:
	if not visible: return
	if e is InputEventScreenTouch:
		if e.pressed:
			for i in 3: if spots()[i].has_point(e.position): [snap, game.next_time, stop][i].call(); get_viewport().set_input_as_handled(); return
			on[e.index] = e.position
		else: on.erase(e.index)
	elif e is InputEventScreenDrag and on.has(e.index):
		if on.size() == 1: yaw -= e.relative.x * 0.005; pitch = clampf(pitch - e.relative.y * 0.004, -1.35, 0.35)
		else:
			var other: Vector2 = on.values()[0] if on.keys()[0] != e.index else on.values()[1]; var was := other.distance_to(on[e.index]); var now := other.distance_to(e.position)
			if now > 20.0: dist = clampf(dist * was / now, 1.6, 45.0)
			lift = clampf(lift + e.relative.y * dist * 0.0006, -0.8, 14.0)
		on[e.index] = e.position
func aim(cam: Camera3D) -> void:
	var c: Vector3 = game.me() + Vector3(0, 1.1 + lift, 0); var d := Vector3(0, 0, 1).rotated(Vector3.RIGHT, pitch).rotated(Vector3.UP, yaw)
	var q := PhysicsRayQueryParameters3D.create(c, c + d * (dist + 0.3), 1, game.rides.map(func(r): return r.get_rid()) + [game.me_walk.get_rid()]); var hit: Dictionary = game.get_world_3d().direct_space_state.intersect_ray(q)
	cam.position = c + d * (dist if hit.is_empty() else maxf(0.8, c.distance_to(hit.position) - 0.3)); cam.position.y = maxf(cam.position.y, 0.3); cam.look_at(c); cam.fov = 50
func snap() -> void:
	if bare: return
	bare = 1; queue_redraw(); await get_tree().process_frame; await RenderingServer.frame_post_draw; await RenderingServer.frame_post_draw; var im := get_viewport().get_texture().get_image(); bare = 0
	var d: String = game.test.get("out", OS.get_system_dir(OS.SYSTEM_DIR_PICTURES)) + "/Chhattisgarh Grind"; DirAccess.make_dir_recursive_absolute(d)
	var ok := im != null and im.save_jpg("%s/%s.jpg" % [d, Time.get_datetime_string_from_system().replace(":", "-")], 0.93) == OK
	note = "फ़ोटो गैलरी में है" if ok else "सहेज नहीं सके। फ़ोन का स्क्रीनशॉट लो।"; note_t = 3.5 if ok else 6.0; bare = 0 if ok else -240; game.sound.play("tap")
func _process(dt: float) -> void:
	if not visible: return
	note_t -= dt; if bare < 0: bare += 1
	queue_redraw()
func _draw() -> void:
	var h: Hud = game.hud; if bare == 1: return
	if note_t > 0.0: h_text(h.f1, Vector2(size.x * 0.5, 70), note, 30, Hud.GOLD)
	if bare < 0: return                                                          # the buttons stay away for the screenshot of the phone
	for i in 3: var r: Rect2 = spots()[i]; draw_rect(r, Hud.INK); draw_rect(r, Hud.GOLD, false, 2.5); h_text(h.f1, r.get_center() + Vector2(0, 9), LABELS[i], 26, Hud.CREAM)
func h_text(f: Font, p: Vector2, t: String, sz: int, c: Color) -> void: var l := f.get_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x; draw_string_outline(f, p - Vector2(l / 2, 0), t, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, 6, Color(0, 0, 0, 0.6)); draw_string(f, p - Vector2(l / 2, 0), t, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, c)
