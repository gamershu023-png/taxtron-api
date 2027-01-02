class_name Ride extends RigidBody3D
## A vehicle that is really driven: one spring, one tyre and one raycast per wheel. Two-wheelers stand on four hidden wheels and lean for the eye.
const KIND := {
	"auto": {"hi": "ऑटो", "mass": 420.0, "r": 0.225, "w": [[0, 1.02], [-0.66, -0.74], [0.66, -0.74]], "box": [1.30, 1.15, 2.5, 0.95], "power": 1650.0, "top": 15.5, "grip": 0.95, "turn": 0.62, "seat": [0, 0.0, 0.20], "clip": "auto", "cam": [5.4, 2.1], "gears": 4, "snd": "auto"},
	"scooter": {"hi": "स्कूटी", "mass": 190.0, "r": 0.23, "w": [[-0.26, 0.62], [0.26, 0.62], [-0.26, -0.56], [0.26, -0.56]], "box": [0.55, 0.75, 1.7, 0.75], "power": 820.0, "top": 20.0, "grip": 1.0, "turn": 0.60, "seat": [0, 0.0, -0.30], "clip": "scoot", "cam": [4.2, 1.75], "gears": 1, "snd": "scooter", "lean": true},
	"bike": {"hi": "मोटरसाइकिल", "mass": 220.0, "r": 0.30, "w": [[-0.26, 0.64], [0.26, 0.64], [-0.26, -0.62], [0.26, -0.62]], "box": [0.55, 0.8, 1.9, 0.85], "power": 1350.0, "top": 27.0, "grip": 1.05, "turn": 0.55, "seat": [0, 0.0, -0.25], "clip": "moto", "cam": [4.4, 1.8], "gears": 4, "snd": "bike", "lean": true},
	"car": {"hi": "कार", "mass": 920.0, "r": 0.295, "w": [[-0.755, 1.17], [0.755, 1.17], [-0.755, -1.13], [0.755, -1.13]], "box": [1.55, 1.05, 3.5, 0.9], "power": 4200.0, "top": 30.0, "grip": 1.05, "turn": 0.58, "seat": [0.35, -0.2, -0.1], "clip": "auto", "cam": [6.2, 2.2], "gears": 5, "snd": "car"},
	"plane": {"hi": "छोटा जहाज़", "mass": 800.0, "r": 0.21, "w": [[0, 2.62], [-1.15, -0.42], [1.15, -0.42]], "box": [1.25, 1.25, 7.2, 1.30], "power": 9500.0, "top": 46.0, "grip": 1.0, "turn": 0.55, "seat": [0.25, 0.3, 0.3], "clip": "auto", "cam": [11.5, 3.6], "gears": 1, "snd": "plane", "whole": true}}
const SAG := 0.085
var kind := "auto"; var k: Dictionary; var throttle := 0.0; var brake := 0.0; var steer := 0.0; var hand := false; var steering := 0.0
var speed := 0.0; var lean := 0.0; var pitch_up := 0.0; var rev := 0.0; var gear := 1; var grounded := 0; var bump := 0.0; var slip := 0.0; var wet := 0.0
var wheels: Array = []; var body_vis: Node3D; var spin := 0.0; var tint := Color("e6b30f"); var lamp: SpotLight3D; var upside := 0.0; var driver: People.Person; var fare: People.Person; var bite := 1.0; var soft := 1.0      # better brakes and springs from the workshop
func make(kd: String, col: Color, world: World) -> Ride:
	kind = kd; k = KIND[kd]; tint = col; mass = k.mass; continuous_cd = true; center_of_mass_mode = RigidBody3D.CENTER_OF_MASS_MODE_CUSTOM; center_of_mass = Vector3(0, 0.34, 0.0); angular_damp = 0.6; can_sleep = false; collision_layer = 2; collision_mask = 1 | 2 | 4
	var phys := PhysicsMaterial.new(); phys.friction = 0.25; phys.bounce = 0.12; physics_material_override = phys
	var b := BoxShape3D.new(); b.size = Vector3(k.box[0], k.box[1], k.box[2]); var c := CollisionShape3D.new(); c.shape = b; c.position.y = k.box[3]; add_child(c)
	body_vis = Node3D.new(); add_child(body_vis); var whole: bool = k.has("lean") or k.has("whole")
	part(body_vis, world.kit[kd if whole else kd + "_body"][0], col)
	for w in k.w:
		var n := Node3D.new(); n.position = Vector3(w[0], k.r, w[1]); add_child(n); wheels.append({"n": n, "at": Vector3(w[0], 0, w[1]), "d": k.r + 0.22, "hit": false})
		if not whole: var m := part(n, world.kit[kd + "_wheel"][0], Color.WHITE); m.rotation.y = 0.0 if w[0] <= 0 else PI
	lamp = SpotLight3D.new(); lamp.position = Vector3(0, 0.85, k.box[2] * 0.5); lamp.rotation = Vector3(-0.12, PI, 0); lamp.spot_range = 38.0; lamp.spot_angle = 36.0; lamp.spot_attenuation = 0.7; lamp.light_energy = 15.0; lamp.light_color = Color(1, 0.86, 0.62); lamp.visible = false; add_child(lamp)
	return self
static func part(to: Node3D, mesh: Mesh, col: Color, variant := 0.0) -> MultiMeshInstance3D:
	var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = true; mm.use_custom_data = true; mm.mesh = mesh; mm.instance_count = 1; mm.set_instance_transform(0, Transform3D()); mm.set_instance_color(0, col); mm.set_instance_custom_data(0, Color(variant, 0.3, 0, 0)); var i := MultiMeshInstance3D.new(); i.multimesh = mm; to.add_child(i); return i
func _physics_process(dt: float) -> void:
	var sp := get_world_3d().direct_space_state; var up := global_basis.y; var fw := global_basis.z; speed = linear_velocity.dot(fw); var n: int = wheels.size(); var g := 9.8; var load_ := mass * g / n; var ks := load_ / SAG; var cd := 2.0 * 0.42 * sqrt(ks * mass / n)
	var lim: float = k.turn / (1.0 + absf(speed) * 0.115); steering = move_toward(steering, steer * lim, dt * (1.5 if absf(steer) > 0.05 else 2.6)); grounded = 0; var was := bump; bump = 0.0; slip = 0.0
	var mu: float = k.grip * (1.0 - 0.28 * wet); var drive := 0.0; var stop := brake
	if throttle > 0.0: drive = throttle * minf(k.power, k.power * 9.0 / maxf(absf(speed), 1.0) * 0.55) * clampf((k.top - speed) * 0.5, 0.0, 1.0)
	elif brake > 0.0 and speed < 0.6: drive = -brake * k.power * 0.45 * clampf((3.5 + speed), 0.0, 1.0); stop = 0.0
	if driver == null: drive = 0.0; stop = 1.0                                       # parked: the brake is on, nothing rolls away
	for i in n:
		var w: Dictionary = wheels[i]; var front: bool = w.at.z > 0; var o := to_global(w.at + Vector3(0, k.r + 0.22, 0)); var reach: float = k.r + 0.22 + SAG + 0.05; var q := PhysicsRayQueryParameters3D.create(o, o - up * reach, 1, [get_rid()]); var h := sp.intersect_ray(q); var d := reach; w.hit = not h.is_empty() and h.normal.y > 0.3
		if w.hit:
			d = o.distance_to(h.position); var p: Vector3 = h.position - global_position; var v := linear_velocity + angular_velocity.cross(p - global_basis * center_of_mass); var nn: Vector3 = h.normal if h.normal.y > 0.6 else Vector3.UP
			var comp: float = k.r + 0.22 + SAG - d; var f := maxf(0.0, ks * comp * (1.0 + maxf(0.0, comp - SAG) * 9.0) - cd * v.dot(up)); f = minf(f, load_ * 5.0); bump += absf(v.dot(up)) / n; grounded += 1
			var a := steering if front else 0.0; var wf := (fw * cos(a) + global_basis.x * sin(a)); wf = (wf - nn * wf.dot(nn)).normalized(); var ws := nn.cross(wf); var vs := v.dot(ws); var vf := v.dot(wf)
			var fx := 0.0
			if not front: fx += drive / (n - (1 if n == 3 else 2))
			var br := stop * bite * mass * 7.0 / n * (1.25 if front else 0.75) + mass * 0.10 / n + absf(vf) * mass * 0.008 / n
			if hand and not front: br += mass * 6.0 / n
			fx -= clampf(vf * mass / n / dt, -br, br); var fy := -vs * mass / n / dt * 0.55; var mx := mu * f * (0.55 if hand and not front else 1.0); var t := Vector2(fx, fy); if t.length() > mx: slip = maxf(slip, t.length() / mx - 1.0); t *= mx / t.length()
			apply_force(up * f + wf * t.x + ws * t.y, p)
		w.d = lerpf(w.d, d, 0.5)
	if k.has("lean"): var roll := angular_velocity.dot(fw); angular_velocity += fw * (clampf(up.cross(Vector3.UP).dot(fw) * 9.0, -6.0, 6.0) - roll) * 0.25      # the rider keeps the balance, also after a kerb or a knock
	if k.has("lean") and absf(fw.y) > 0.4: angular_velocity += global_basis.x * clampf(fw.y, -1.0, 1.0) * 20.0 * dt      # and does not ride up a wall
	apply_central_force(-linear_velocity * linear_velocity.length() * 0.45)
	var lat := speed * angular_velocity.y; lean = lerpf(lean, clampf(-lat / 9.8, -0.55, 0.55) if k.has("lean") else clampf(lat / 9.8 * 0.08, -0.06, 0.06), 0.14); pitch_up = lerpf(pitch_up, clampf((throttle - stop) * 0.03 * signf(speed + 0.1), -0.05, 0.03), 0.08)
	upside = upside + dt if up.y < 0.5 else 0.0
	if linear_velocity.length() > k.top + 5.0: linear_velocity = linear_velocity.normalized() * (k.top + 5.0)      # squeezed between a moving car and a wall: never thrown into the air
	if linear_velocity.y > 2.6: linear_velocity.y = 2.6
	if angular_velocity.length() > 6.0: angular_velocity = angular_velocity.normalized() * 6.0
	if upside > 2.0 or global_position.y < -12.0: global_transform = Transform3D(Basis(Vector3.UP, atan2(fw.x, fw.z)), global_position + Vector3(0, 1.0 - minf(0.0, global_position.y), 0)); linear_velocity = Vector3.ZERO; angular_velocity = Vector3.ZERO; upside = 0.0; reset_physics_interpolation()
	var per: float = k.top / k.gears; gear = clampi(int(absf(speed) / per) + 1, 1, k.gears); var into := clampf((absf(speed) - per * (gear - 1)) / per, 0.0, 1.0); var want := 0.25 * throttle + (0.30 + 0.70 * into if gear > 1 else into) * 0.85; rev = lerpf(rev, clampf(want, 0.0, 1.0), 0.12)
func _process(dt: float) -> void:
	spin += speed / k.r * dt; body_vis.transform = Transform3D(Basis(Vector3(0, 0, 1), lean) * Basis(Vector3(1, 0, 0), -pitch_up), Vector3.ZERO); body_vis.position.y = 0.0
	for w in wheels:
		var t: Node3D = w.n; t.position.y = k.r + 0.22 - (w.d - k.r); t.rotation = Vector3(spin, 0, 0); t.basis = Basis(Vector3.UP, steering if w.at.z > 0 else 0.0) * Basis(Vector3.RIGHT, spin)
func lights(on: bool) -> void: lamp.visible = on
## where somebody sits: the driver, or a passenger behind
func seat(back: bool) -> Transform3D:
	var t := get_global_transform_interpolated() * body_vis.transform
	if back: return t * Transform3D(Basis(), Vector3(0.22 if kind == "auto" else 0.0, 0.20 if kind == "auto" else 0.0, -0.78 if kind == "auto" else k.seat[2] - 0.42))
	return t * Transform3D(Basis(), Vector3(k.seat[0], k.seat[1], k.seat[2]))
