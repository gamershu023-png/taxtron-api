class_name Crowd extends Node
## People who wait at fixed spots [x, z, yaw, height, what they do, who it may be] (platforms, bus stand, market), only round the player.
var people: People; var at: Array = []; var here: Array = []; var rng := RandomNumberGenerator.new(); var t := 0.0; var busy := {}; var share := 2.0; var inside := false
func setup(p: People, spots: Array) -> void: people = p; at = spots; rng.seed = 5
func step(dt: float, me: Vector3) -> void:
	t += dt; var most: int = int(Q.q.people * share)
	if inside:            # nobody sits before the door in the rain
		for h in here: people.all.erase(h[1])
		here.clear(); busy.clear(); t = 0.0; return
	for i in range(here.size() - 1, -1, -1):
		if here[i][0].distance_to(me) > 62.0: people.all.erase(here[i][1]); busy.erase(here[i][2]); here.remove_at(i)
	if here.size() >= most: return
	for _k in 12:
		var i: int = rng.randi() % at.size(); var c: Array = at[i]
		if busy.has(i): continue
		var p := Vector3(c[0], c[3] if c.size() > 3 else 0.15, c[1]); var d := p.distance_to(me)
		if d > 55.0 or t > 3.0 and d < 26.0: continue
		var q = people.add(c[5][rng.randi() % c[5].size()] if c.size() > 5 else people.info.people.keys()[rng.randi() % 8], rng); q.pos = p; q.yaw = c[2]; q.clip = c[4] if c.size() > 4 else ["idle", "idle", "phone", "talk"][rng.randi() % 4]; q.old = q.clip; busy[i] = true; here.append([p, q, i])
		if here.size() >= most: return
