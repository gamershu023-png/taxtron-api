class_name Guide extends Node
## Shows the first ride step by step: a ring round the button that is meant, and one sentence. It watches what the player does and never stops the game.
var game: Node; var step := 0; var held := 0.0; var from := ""; var t := 0.0
static func wanted(g: Node) -> bool: return not Q.setting("taught", false) and g.trips == 0 and (g.test.is_empty() or g.test.has("guide"))
func _process(dt: float) -> void:
	var h: Hud = game.hud; if not game.playing: h.tip = {}; return
	t += dt; var r: Ride = game.ride
	match step:
		0:
			h.tip = {"on": "stick", "text": "अँगूठा रखकर आगे खिसकाओ", "sub": "अपने ऑटो तक चलो, नक्शे पर नीला निशान"}
			if game.near_ride or r: next()
		1:
			if r == null and game.near_ride == null: step = 0; return
			h.tip = {"on": "enter", "text": "बैठो दबाओ", "sub": ""}
			if r: next()
		2:
			h.tip = {"on": "gas", "text": "गैस दबाकर रखो", "sub": ""}
			if r and r.speed > 2.5: next()
		3:
			h.tip = {"on": "steer", "text": {"pads": "बाएँ अँगूठे से मोड़ो", "wheel": "बाईं ओर अँगूठा रखकर खिसकाओ", "tilt": "फ़ोन झुकाकर मोड़ो"}[h.way], "sub": ""}
			if absf(h.turn) > 0.3: held += dt
			if held > 0.5: next()
		4:
			h.tip = {"on": "brake" if r and game.nearest().distance_to(game.me()) < 25.0 else "", "text": "नक्शे की पीली रेखा पर चलो", "sub": "पीली रोशनी में रुको, सवारी बैठ जाएगी"}
			if game.job.size(): next()
		5:
			h.tip = {"on": "", "text": "अब हरी रोशनी तक ले चलो", "sub": "जितना जल्दी और आराम से, उतना ज़्यादा पैसा"} if t < 9.0 else {}
			if game.trips > 0: done(); h.say("शाबाश! पहली सवारी पूरी", "चलाने का तरीका सेटिंग में बदल सकते हो", 6.0)
	if r == null and step in [2, 3, 4]: step = 0
func next() -> void: step += 1; t = 0.0; held = 0.0; game.sound.play("tap")
func done() -> void:
	game.hud.tip = {}; queue_free()
	if game.test.is_empty(): Q.store("taught", true)
