extends Node3D
var world: World
func _ready() -> void:
	world = World.new(); add_child(world); var t0 := Time.get_ticks_msec()
	await world.build(); print("loaded in ", Time.get_ticks_msec() - t0, " ms")
	var a := OS.get_cmdline_user_args()
	if a.has("--test"): add_child(load("res://scripts/test.gd").new())
