class_name Walker extends CharacterBody3D
## The player on foot.
var p: People.Person; var move := Vector2.ZERO; var run := false; var cam_yaw := 0.0; var yaw := 0.0
func _init() -> void:
	var c := CollisionShape3D.new(); var s := CapsuleShape3D.new(); s.radius = 0.28; s.height = 1.7; c.shape = s; c.position.y = 0.85; add_child(c); collision_layer = 4; collision_mask = 1 | 2; floor_max_angle = deg_to_rad(66); floor_snap_length = 0.25
func _physics_process(dt: float) -> void:
	var w := Vector3(move.x, 0, move.y).rotated(Vector3.UP, cam_yaw); var l := minf(1.0, w.length()); var info: Dictionary = (get_parent().people as People).info.people[p.who]; var top: float = info.run if run or l > 0.92 else info.walk * 1.25; var v := w.normalized() * (top if l > 0.12 else 0.0)
	velocity.x = move_toward(velocity.x, v.x, dt * 14.0); velocity.z = move_toward(velocity.z, v.z, dt * 14.0); velocity.y -= 18.0 * dt
	move_and_slide(); if global_position.y < -12.0: global_position.y = 1.0
	var f := Vector2(velocity.x, velocity.z).length()
	if f > 0.2: yaw = lerp_angle(yaw, atan2(velocity.x, velocity.z), 1.0 - exp(-dt * 10.0))
	if f < 0.15: p.play("idle"); p.rate = 1.0
	elif f < info.walk * 1.5: p.play("walk"); p.rate = f / info.walk
	else: p.play("run"); p.rate = f / info.run
func _process(_dt: float) -> void: p.pos = get_global_transform_interpolated().origin; p.yaw = yaw
