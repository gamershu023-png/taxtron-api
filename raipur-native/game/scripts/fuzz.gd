extends Node
## Feeds broken data to everything that reads from outside: saved game, online copy, messages and positions of other players.
##   godot --headless --path . -- --test --keep --fuzz --zone=ddnagar      every "SCRIPT ERROR" in the output is a bug; the saved game of this computer is overwritten
var g: Node; var r := RandomNumberGenerator.new()
const KEYS := ["money", "hero", "owned", "trips", "phase", "zone", "x", "cloud", "up", "best", "day", "goals", "streak", "code", "doc", "sent", "c", "g", "own", "cols", "ups", "br", "so", "k", "i", "n", "l", "t", "on", "m", "why", "of", "auto", "car", "engine", "col", "story", "open", "stars", "heart"]
func thing(depth := 0) -> Variant:
	match r.randi() % (10 if depth < 3 else 7):
		0: return null
		1: return r.randf_range(-1e12, 1e12)
		2: return r.randi_range(-3, 40)
		3: return ["", "auto", "car", "hi", "in", "end", "ddnagar", "../x", "#e6b30f", "fare", "sukwaro"][r.randi() % 11]
		4: return r.randf() < 0.5
		5: return -1
		6: return NAN
		7, 8: return some(depth + 1, 0.15)
	var a := []; for i in r.randi() % 5: a.append(thing(depth + 1))
	return a
func some(depth := 1, share := 0.6) -> Dictionary:
	var d := {}
	for k in KEYS: if r.randf() < share: d[k] = thing(depth)
	return d
func _ready() -> void:
	g = get_parent(); r.seed = 7; await get_tree().create_timer(1.0).timeout; var n: Net = g.net; n.live = true
	for i in 3000:
		var d := some(); d.k = ["hi", "end", "in", "o", "n", "y"][i % 6]; n.heard(d); if i % 40 == 0: n.heard(thing())
		for j in r.randi() % 3: n.heard({"k": "in", "l": [[r.randi() % 9, [r.randi() % 12, 3, 5], "f"]]})
		var b := PackedByteArray(); b.resize(r.randi() % 120); for j in b.size(): b[j] = r.randi() % 256
		for o in range(0, b.size() - 25, 26):
			b.encode_u16(o, r.randi() % 9); b.encode_u8(o + 2, maxi(n.map, 0) if r.randf() < 0.8 else 200); b.encode_float(o + 7, r.randf_range(-900, 900)); b.encode_float(o + 11, r.randf_range(-900, 900))
		n.places(b); if i % 30 == 0: await get_tree().process_frame
	print("net done, others ", n.others.size()); n.live = false; for k in n.others.keys(): n.gone(k)
	for i in 1500: g.extra.unpack(some()); g.extra.pack(); g.cloud.unpack(some()); g.cloud.take(some()); JSON.stringify(g.cloud.state())
	print("online copy done")
	for i in 400:
		var f := FileAccess.open(g.SAVE, FileAccess.WRITE); var s := JSON.stringify(some()); f.store_string(s if i % 3 else s.substr(0, s.length() / 2)); f.close(); g.load_game(); assert(g.money >= 0.0 and "auto" in g.owned)
	g.money = 777.0; g.save_game(); g.money = 778.0; g.save_game(); var f := FileAccess.open(g.SAVE, FileAccess.WRITE); f.store_string("{\"money\": 9"); f.close(); g.money = 0.0; g.load_game(); print("after a broken file the money is ", g.money, " (777 expected)")
	g.hud.queue_redraw(); g.menu.garage(); g.menu.workshop("auto"); g.menu.together(); g.menu.jobs(); await get_tree().create_timer(0.5).timeout; print("fuzz done"); get_tree().quit()
