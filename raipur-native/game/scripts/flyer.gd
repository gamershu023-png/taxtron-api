class_name Flyer extends Ride
## The small aeroplane. On the ground it rolls like the other vehicles; in the air it follows the thumbs: gas climbs, brake sinks, the steering banks it into a turn.
## It keeps a safe height by itself wherever there is no runway below, turns back before the map ends, and comes down softly on the runway.
var air := false; var vy := 0.0; var bank := 0.0; var nose := 0.0; var yaw := 0.0; var v := 0.0; var least := 0.0; var prop: Node3D; var field: Airfield; var home := false; var hold_t := 0.0
func make(kd: String, col: Color, world: World) -> Ride:
	super(kd, col, world); prop = Node3D.new(); prop.position = Vector3(0, 1.10, 3.99); body_vis.add_child(prop); part(prop, world.kit.plane_prop[0], Color.WHITE)
	var w := BoxShape3D.new(); w.size = Vector3(10.8, 0.3, 1.5); var c := CollisionShape3D.new(); c.shape = w; c.position = Vector3(0, 2.0, 0.1); add_child(c); return self
func height() -> float: return global_position.y
func _physics_process(dt: float) -> void:
	if not air:
		super(dt); gravity_scale = 1.0; if throttle > 0.0 and grounded > 0 and speed > 4.0: apply_central_force(global_basis.z * throttle * mass * 3.1)      # the propeller pulls, whatever the wheels do
		if driver and throttle > 0.2 and speed > 26.0 and global_basis.y.y > 0.9: air = true; yaw = atan2(global_basis.z.x, global_basis.z.z); v = speed; vy = 0.5; bank = 0.0; nose = 0.0; least = 0.0; hold_t = 1.2
		return
	var p := global_position; var h := p.y; var half: float = field.half + 170.0; hold_t -= dt; home = maxf(absf(p.x), absf(p.z)) > half or home and maxf(absf(p.x), absf(p.z)) > half - 120.0; var s := steer
	if home: s = clampf(wrapf(atan2(-p.x, -p.z) - yaw, -PI, PI) * 2.0, -1.0, 1.0)
	var fl := field.floor_at(p, yaw); least = move_toward(least, fl, dt * (9.0 if fl > least else 40.0))
	bank = lerpf(bank, s, 1.0 - exp(-dt * 2.6)); yaw = wrapf(yaw + bank * dt * 0.62 * clampf(h / 6.0, 0.15, 1.0), -PI, PI); v = move_toward(v, 44.0 if throttle > 0.1 else (27.0 if brake > 0.1 else 36.0), dt * (4.0 if throttle > 0.1 else 3.0))
	var want := 6.5 if throttle > 0.1 else (-5.5 if brake > 0.1 else 0.0)
	if want < 0.0 and h < 16.0: want = -maxf(1.3, h * 0.36)
	if h > 150.0: want = minf(want, 0.0)
	if h < least: want = maxf(want, minf(7.0, (least - h) * 0.7))
	elif least > 1.0 and h < least + 5.0 and want < 0.0: want *= clampf((h - least) / 5.0, 0.0, 1.0)
	vy = lerpf(vy, want, 1.0 - exp(-dt * 1.7)); nose = lerpf(nose, clampf(vy * 0.032, -0.14, 0.24) + (0.05 if brake > 0.1 and h < 9.0 else 0.0), 1.0 - exp(-dt * 3.0)); gravity_scale = 0.0
	global_basis = Basis(Vector3.UP, yaw) * Basis(Vector3.RIGHT, -nose) * Basis(Vector3(0, 0, 1), -bank * 0.62); angular_velocity = Vector3.ZERO; linear_velocity = Vector3(sin(yaw) * v, vy, cos(yaw) * v); speed = v; grounded = 0; slip = 0.0; bump = 0.0; steering = 0.0
	rev = lerpf(rev, 0.55 + 0.35 * throttle - 0.25 * brake, 0.05)
	if hold_t < 0.0 and vy < 0.0 and h < 0.16: air = false; gravity_scale = 1.0; linear_velocity = Vector3(sin(yaw), 0, cos(yaw)) * v; global_basis = Basis(Vector3.UP, yaw); bump = 0.4
func _process(dt: float) -> void:
	super(dt); prop.rotation.z += dt * (38.0 if driver else 0.0)
func lights(on: bool) -> void: super(on)
