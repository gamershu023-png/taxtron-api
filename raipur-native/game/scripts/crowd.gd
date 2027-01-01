class_name Crowd extends Node
## People who wait at fixed spots [x, z, yaw, height] (platforms, bus stand, market), only round the player.
var people: People; var at: Array = []; var here: Array = []; var rng := RandomNumberGenerator.new(); var t := 0.0; var busy := {}
func setup(p: People, spots: Array) -> void: people = p; at = spots; rng.seed = 5
func step(dt: float, me: Vector3) -> void:
	t += dt; var most: int = Q.q.people * 2
	for i in range(here.size() - 1, -1, -1):
		if here[i][0].distance_to(me) > 62.0: people.all.erase(here[i][1]); busy.erase(here[i][2]); here.remove_at(i)
	if here.size() >= most: return
	for _k in 12:
		var i: int = rng.randi() % at.size(); var c: Array = at[i]
		if busy.has(i): continue
		var p := Vector3(c[0], c[3] if c.size() > 3 else 0.15, c[1]); var d := p.distance_to(me)
		if d > 55.0 or t > 3.0 and d < 26.0: continue
		var q = people.add(people.info.people.keys()[rng.randi() % 8], rng); q.pos = p; q.yaw = c[2]; q.clip = ["idle", "idle", "phone", "talk"][rng.randi() % 4]; q.old = q.clip; busy[i] = true; here.append([p, q, i])
		if here.size() >= most: return
