extends Node
## Graphics levels. "auto" looks at the phone once, then the game measures itself and steps down when it is slow.
signal changed
const LEVELS := {
	"low": {"scale": 0.72, "normals": false, "rooms": false, "shadow": 1024, "splits": 0, "shadow_far": 38.0, "msaa": 0, "near": 38.0, "mid": 100.0, "far": 320.0, "fog": 0.0036, "glow": false, "cars": 8, "people": 8, "lamps": 0, "fps": 30, "grass": [700, 24.0], "weeds": 30.0, "sky": 64},
	"mid": {"scale": 0.85, "normals": true, "rooms": false, "shadow": 2048, "splits": 1, "shadow_far": 75.0, "msaa": 1, "near": 60.0, "mid": 170.0, "far": 520.0, "fog": 0.0022, "glow": true, "cars": 16, "people": 18, "lamps": 2, "fps": 60, "grass": [2000, 38.0], "weeds": 55.0, "sky": 128},
	"high": {"scale": 1.0, "normals": true, "rooms": true, "shadow": 4096, "splits": 2, "shadow_far": 130.0, "msaa": 2, "near": 95.0, "mid": 260.0, "far": 900.0, "fog": 0.0016, "glow": true, "cars": 26, "people": 32, "lamps": 5, "fps": 60, "grass": [4200, 54.0], "weeds": 90.0, "sky": 256}}
var LITE: Dictionary = LEVELS.low.merged({"scale": 0.55, "shadow": 512, "shadow_far": 0.0, "near": 26.0, "mid": 75.0, "far": 240.0, "fog": 0.0042, "cars": 5, "people": 5, "weeds": 12.0, "grass": [0, 20.0]}, true)
var level := "mid"
var lite := false                   # below "low": for phones that stay slow there
var cfg := ConfigFile.new()
var q: Dictionary:
	get: return LITE if lite and level == "low" else LEVELS[level]
## Switches for tests (--test --zone=...). The store version has none: on Android another app can start this one with words of its own.
func args() -> PackedStringArray: return OS.get_cmdline_user_args() if OS.is_debug_build() else PackedStringArray()
func _ready() -> void:
	cfg.load("user://settings.cfg")
	level = str(cfg.get_value("gfx", "level", "")); if not LEVELS.has(level): level = ""
	for a in args():
		if a.begins_with("--q="): level = a.substr(4)
	lite = cfg.get_value("gfx", "lite", false) is bool and cfg.get_value("gfx", "lite", false) or args().has("--lite")
	if level == "": level = guess()
	apply()
func guess() -> String:
	var ram: float = OS.get_memory_info().get("physical", 0) / 1073741824.0
	if RenderingServer.get_current_rendering_method() == "gl_compatibility": return "low"
	if ram > 0 and ram < 5.0 or OS.get_processor_count() < 8: return "low"
	return "high" if ram > 9.0 else "mid"
func set_level(l: String, light := false) -> void:
	level = l; lite = light; cfg.set_value("gfx", "lite", light); cfg.set_value("gfx", "level", l); cfg.save("user://settings.cfg"); apply(); changed.emit()
func setting(k: String, d: Variant) -> Variant: return cfg.get_value("play", k, d)
func store(k: String, v: Variant) -> void: cfg.set_value("play", k, v); cfg.save("user://settings.cfg")
func apply() -> void:
	var v := get_viewport(); v.scaling_3d_scale = q.scale; v.msaa_3d = q.msaa; v.positional_shadow_atlas_size = 0
	RenderingServer.directional_shadow_atlas_set_size(q.shadow, true); Engine.max_fps = q.fps
	if args().has("--test"): Engine.max_fps = 0
