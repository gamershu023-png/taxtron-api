class_name Sound extends Node
## Engine, horn, street sound and short effects.
var s := {}; var eng: AudioStreamPlayer; var amb: AudioStreamPlayer; var rain: AudioStreamPlayer; var skid: AudioStreamPlayer; var fx: Array = []; var kind := ""; var i := 0; var on := true
func _ready() -> void:
	for n in ["auto", "bike", "scooter", "car", "horn", "horn2", "bulb", "day", "night", "rain", "coin", "tap", "bell", "crash", "skid", "step", "wind", "chime", "train", "trainhorn", "dingdong", "plane", "roar", "mor", "whistle", "crack", "cheer"]:
		var a: AudioStreamWAV = load("res://data/snd/%s.wav" % n)
		if n in ["auto", "bike", "scooter", "car", "day", "night", "rain", "skid", "wind", "train", "plane"]: a.loop_mode = AudioStreamWAV.LOOP_FORWARD; a.loop_begin = 0; a.loop_end = int(a.get_length() * a.mix_rate)
		s[n] = a
	eng = player(-80); amb = player(-14); rain = player(-80); rain.stream = s.rain; rain.play(); skid = player(-80); skid.stream = s.skid; skid.play()
	for _k in 6: fx.append(player(-4))
	on = Q.setting("sound", true); AudioServer.set_bus_mute(0, not on)
func player(db: float) -> AudioStreamPlayer: var p := AudioStreamPlayer.new(); p.volume_db = db; add_child(p); return p
func play(n: String, db := -6.0, pitch := 1.0) -> void: var p: AudioStreamPlayer = fx[i]; i = (i + 1) % fx.size(); p.stream = s[n]; p.volume_db = db; p.pitch_scale = pitch; p.play()
func weather(t: String) -> void: amb.stream = s.night if t == "night" else s.day; amb.play(); rain.volume_db = -10.0 if t == "rain" else -80.0
func engine(r: Ride, dt: float) -> void:
	if r == null: eng.volume_db = move_toward(eng.volume_db, -80.0, dt * 90); skid.volume_db = -80.0; return
	if kind != r.kind: kind = r.kind; eng.stream = s[r.k.snd]; eng.volume_db = -20; eng.play()
	eng.pitch_scale = lerpf(0.62, 2.5, r.rev); eng.volume_db = lerpf(eng.volume_db, lerpf(-15.0, -7.0, clampf(r.throttle * 0.6 + r.rev * 0.5, 0, 1)), 0.15); skid.volume_db = linear_to_db(clampf((r.slip - 0.2) * 0.5, 0.0001, 0.35)) if absf(r.speed) > 2.0 else -80.0
func mute(m: bool) -> void: on = not m; Q.store("sound", on); AudioServer.set_bus_mute(0, m)
