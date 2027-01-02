class_name Menu extends Control
## Loading screen, title, pause, garage, settings, credits.
var game: Node; var box: VBoxContainer; var bar: ProgressBar; var back: ColorRect; var head: Label; var tag: Label; var th := Theme.new(); var f1: Font = load("res://data/font/mukta.ttf"); var f2: Font = load("res://data/font/baloo.ttf")
func _ready() -> void:
	set_anchors_and_offsets_preset(PRESET_FULL_RECT); back = ColorRect.new(); back.set_anchors_and_offsets_preset(PRESET_FULL_RECT); back.color = Color(0.07, 0.05, 0.04, 1); add_child(back); th.default_font = f1; th.default_font_size = 24; theme = th
	for st in [["normal", Color(0.10, 0.07, 0.06, 0.78)], ["hover", Color(0.16, 0.11, 0.08, 0.85)], ["pressed", Color(0.85, 0.55, 0.10, 0.95)], ["disabled", Color(0.1, 0.1, 0.1, 0.5)], ["focus", Color(0, 0, 0, 0)]]: var s := StyleBoxFlat.new(); s.bg_color = st[1]; s.set_corner_radius_all(10); s.content_margin_left = 22; s.content_margin_right = 22; s.content_margin_top = 8; s.content_margin_bottom = 8; s.border_width_left = 4; s.border_color = Color(0.97, 0.72, 0.16, 0.9 if st[0] != "focus" else 0.0); th.set_stylebox(st[0], "Button", s)
	th.set_color("font_color", "Button", Hud.CREAM); var v := VBoxContainer.new(); v.anchor_left = 0.07; v.anchor_top = 0.08; v.anchor_bottom = 0.95; v.anchor_right = 0.48; v.add_theme_constant_override("separation", 10); add_child(v)
	head = Label.new(); head.text = "Chhattisgarh Grind"; head.add_theme_font_override("font", f2); head.add_theme_font_size_override("font_size", 66); head.add_theme_color_override("font_color", Color(0.98, 0.75, 0.2)); head.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.7)); head.add_theme_constant_override("outline_size", 12); v.add_child(head)
	tag = Label.new(); tag.text = "Raipuriha"; tag.add_theme_font_override("font", f2); tag.add_theme_font_size_override("font_size", 38); tag.add_theme_constant_override("outline_size", 8); tag.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.7)); v.add_child(tag); box = VBoxContainer.new(); box.add_theme_constant_override("separation", 10); v.add_child(box); bar = ProgressBar.new(); bar.custom_minimum_size = Vector2(380, 12); bar.show_percentage = false; box.add_child(bar)
func loading(p: float, _w: String) -> void: if is_instance_valid(bar): bar.value = p * 100
var front := false; var top := false      # the title, the pause menu
func wipe() -> void:
	game.note("page")
	top = false; front = false
	for c in box.get_children(): c.queue_free()
func button(t: String, f: Callable, off := false) -> Button:
	var b := Button.new(); b.text = t; b.custom_minimum_size = Vector2(330, 54); b.alignment = HORIZONTAL_ALIGNMENT_LEFT; b.disabled = off; b.size_flags_horizontal = SIZE_SHRINK_BEGIN; b.pressed.connect(func(): game.sound.play("tap"); f.call()); box.add_child(b); return b
func label(t: String, sz := 21, wide := 560) -> void: var l := Label.new(); l.text = t; l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; l.custom_minimum_size.x = wide; l.add_theme_font_size_override("font_size", sz); l.add_theme_constant_override("outline_size", 7); l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.75)); box.add_child(l)
func shut() -> void: hide(); get_tree().paused = false; game.play()
func small() -> void: head.add_theme_font_size_override("font_size", 46); tag.hide(); front = false
## the back button of the phone does what the last button of a page says
func go_back() -> void:
	if front: get_tree().quit()
	elif top: shut()
	else: for i in range(box.get_child_count() - 1, -1, -1): var b := box.get_child(i) as Button; if b and not b.is_queued_for_deletion(): b.pressed.emit(); return
func title() -> void:
	show(); wipe(); front = true; head.add_theme_font_size_override("font_size", 66); tag.show(); back.color = Color(0, 0, 0, 0.0); create_tween().tween_property(back, "color", Color(0.02, 0.01, 0.01, 0.18), 0.6).from(Color(0.07, 0.05, 0.04, 1)); button("खेलो", shut); button("कहानी" + ("   %d / %d" % [mini(game.story.open, Story.PARTS.size()), Story.PARTS.size()]), tale.bind(title)); if Cloud.note != "": label(Cloud.note, 24); Cloud.note = ""
	button("खिलाड़ी: " + {"budhru": "बुधारू", "sukwaro": "सुकवारो"}[game.hero], func(): game.hero = "sukwaro" if game.hero == "budhru" else "budhru"; game.dress(); game.save_game(); title()); button("सेटिंग", settings.bind(title)); button("नक्शा और श्रेय", credits)
func pause() -> void: game.playing = false; show(); wipe(); top = true; head.add_theme_font_size_override("font_size", 46); tag.hide(); back.color = Color(0.03, 0.02, 0.02, 0.55); button("जारी रखो", shut); button("कहानी", tale.bind(pause)); button("काम चुनो", jobs); button("गैरेज", garage); button("जगह बदलो", places); button("फ़ोटो खींचो", func(): hide(); game.photo.start()); button("सब संग खेलो" + ("   •   %d" % maxi(1, game.net.total) if game.net.live else ""), together); button("सड़क पर वापस लाओ", func(): game.dry(); shut()); button("सेटिंग", settings.bind(pause)); two()
## many buttons stand in two columns, so that the last one is on the screen of every phone
func two() -> void:
	var g := GridContainer.new(); g.columns = 2; g.add_theme_constant_override("h_separation", 14); g.add_theme_constant_override("v_separation", 10)
	for c in box.get_children(): if c is Button and not c.is_queued_for_deletion(): box.remove_child(c); g.add_child(c)
	box.add_child(g)
func places() -> void:
	wipe(); label("कहाँ चलें?   पहले संभाग चुनो")
	for i in World.DIVS.size():
		var n := 0; var here := false
		for p in World.all_places: if int(p.div) == i: n += 1; here = here or p.z == World.place
		button("%s संभाग   (%d जगह%s)" % [World.DIVS[i], n, ", यहीं हो" if here else ""], division.bind(i))
	button("वापस", pause)
func division(i: int) -> void:
	wipe(); label(World.DIVS[i] + " संभाग"); var sc := ScrollContainer.new(); sc.custom_minimum_size = Vector2(800, minf(430.0, size.y - 290.0)); sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED; box.add_child(sc)
	var g := GridContainer.new(); g.columns = 2; g.add_theme_constant_override("h_separation", 12); g.add_theme_constant_override("v_separation", 10); sc.add_child(g)
	for p in World.all_places:
		if int(p.div) != i: continue
		var b := button(p.hi if p.town == "" or p.town in p.hi else "%s, %s" % [p.hi, p.town], func(): game.travel({"to": p.z, "hi": p.hi}), p.z == World.place); b.reparent(g); b.custom_minimum_size.x = 385; b.clip_text = true; b.add_theme_font_size_override("font_size", 22); b.mouse_filter = Control.MOUSE_FILTER_PASS
	button("वापस", places)
func together() -> void:
	wipe(); var n: Net = game.net
	if not Net.on:
		label("खुला संसार", 26); label("जो लोग अभी यही जगह वेबसाइट पर या ऐप में खेल रहे हैं, वे सड़क पर दिखेंगे और तुम उन्हें। नाम खेल खुद देता है, कोई लिखी बात या फ़ोटो नहीं जाती। इंटरनेट चाहिए।", 20); label("नियम: किसी को परेशान मत करो। कोई करे तो उसके नाम पर दबाकर छुपाओ या शिकायत भेजो। 13 साल से छोटे बच्चे इसमें न आएँ।", 20)
		button("अंदर आओ", func(): n.enter(); shut(), not n.can()); privacy(); button("वापस", pause); return
	label("तुम्हारा नाम: " + (n.name_of(Net.nick) if n.live else "जुड़ रहे हैं..."), 24); label("कुल %d खिलाड़ी, पास में %d" % [maxi(1, n.total), n.near().size()])
	button("कुछ बोलो", talk, not n.live)
	for q in n.near().slice(0, 3): button(q[2], player.bind(q[1], q[2]))
	button("बाहर निकलो", func(): n.leave(); shut()); button("वापस", pause)
func online() -> void:
	wipe(); var c: Cloud = game.cloud; if c.busy: label("रुको..."); return
	if Cloud.note != "": label(Cloud.note, 22); Cloud.note = ""
	if c.code != "":
		label("तुम्हारा कोड", 20); label(c.code, 42); label("नए फ़ोन पर या वेबसाइट वाले खेल में यही कोड डालो। इसे किसी को मत देना।", 19)
		button("कोड कॉपी करो", func(): DisplayServer.clipboard_set(c.code); Cloud.note = "कॉपी हो गया।"; online()); button("ऑनलाइन कॉपी मिटाओ", func(): wait(c.remove)); button("वापस", pause); return
	label("पैसे और गाड़ियाँ ऑनलाइन बचती हैं। ईमेल या फ़ोन नंबर नहीं चाहिए, बस 12 अक्षर का कोड मिलता है।", 20); button("बचाओ और कोड लो", func(): wait(c.make))
	label("पहले से कोड है? उसका खेल इस फ़ोन के पैसे और गाड़ियों की जगह आ जाएगा।", 20); var e := LineEdit.new(); e.placeholder_text = "ABCD-EFGH-JKMN"; e.max_length = 20; e.custom_minimum_size = Vector2(330, 54); e.size_flags_horizontal = SIZE_SHRINK_BEGIN; box.add_child(e)
	button("यह खेल लाओ", func(): var s := e.text; bring(s)); button("वापस", pause)
func bring(s: String) -> void:
	wipe(); label("रुको...")
	if await game.cloud.fetch(s): get_tree().paused = false; get_tree().reload_current_scene()      # starts again with the saved game, its hero and vehicles
	else: online()
func wait(f: Callable) -> void: wipe(); label("रुको..."); await f.call(); if visible: online()
func player(i: int, who: String) -> void:
	wipe(); label(who, 28); button("छुपाओ", func(): game.net.hide_one(i); together())
	button("शिकायत भेजो", func(): OS.shell_open("mailto:bliss@belvoid.com?subject=" + "Chhattisgarh Grind: report a player".uri_encode() + "&body=" + ("Player: %s\nWhere: open world, %s\nTime: %s UTC\nWhat happened: " % [who, game.net.m.get("id", ""), Time.get_datetime_string_from_system(true, true)]).uri_encode())); label("मेल खुलेगा, भेजोगे तभी जाएगा।", 19); button("वापस", together)
func privacy() -> void: button("प्राइवेसी", func(): OS.shell_open("https://belvoid.com/privacy#raipur-game"))
func talk() -> void:
	show(); wipe(); head.add_theme_font_size_override("font_size", 46); tag.hide(); back.color = Color(0.03, 0.02, 0.02, 0.35); var g := GridContainer.new(); g.columns = 2; g.add_theme_constant_override("h_separation", 12); g.add_theme_constant_override("v_separation", 10); box.add_child(g)
	for i in game.net.web.shouts.size(): button(game.net.web.shouts[i], func(): shut(); game.net.shout(i)).reparent(g)
	button("वापस", shut)
## the list opens where the player stands in the story
func see(sc: ScrollContainer, b: Control) -> void:
	for i in 2: await get_tree().process_frame
	if is_instance_valid(b): sc.ensure_control_visible(b)
func tale(ret: Callable) -> void:
	wipe(); small(); var s: Story = game.story; if s.on: button("कहानी रोको, खुला घूमो", func(): s.quit(); shut())
	var sc := ScrollContainer.new(); sc.custom_minimum_size = Vector2(900, minf(380.0, size.y - 290.0)); sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED; box.add_child(sc); var g := GridContainer.new(); g.columns = 2; g.add_theme_constant_override("h_separation", 14); sc.add_child(g); var col: VBoxContainer
	for i in Story.PARTS.size(): # one column for a chapter
		for c in Story.CHAPTERS: if c[0] == i: col = VBoxContainer.new(); col.add_theme_constant_override("separation", 8); g.add_child(col); label(c[1], 24, 430); box.get_child(-1).reparent(col)
		var p: Dictionary = Story.PARTS[i]; var n: int = s.stars[i] if i < s.stars.size() else 0
		var b := button("%d.  %s   %s" % [i + 1, p.name, "★".repeat(n) + "☆".repeat(3 - n) if n > 0 else "" if i <= s.open else "(बंद)"], func(): shut(); s.begin(i), i > s.open); b.reparent(col); b.custom_minimum_size.x = 430; b.clip_text = true; b.add_theme_font_size_override("font_size", 22); b.mouse_filter = Control.MOUSE_FILTER_PASS
		if i == mini(s.open, Story.PARTS.size() - 1): see(sc, b)
	label("कहानी, लोग और जहाज़ काल्पनिक हैं।", 19); button("वापस", ret)
func jobs() -> void:
	wipe(); var x: Extra = game.extra; x.new_day(); label(x.rank_line(), 24, 900)
	if x.run.size(): button("यह काम छोड़ो, सवारी ढूँढो", func(): x.stop_run(); shut())
	for w in [["parcel", "पार्सल: 3 घर पहुँचाओ", x.parcels], ["lap", "चक्कर: समय की दौड़", x.lap]]:
		var no: String = x.ready_for(w[0]); button(w[1] + ("" if no == "" else "   (%s)" % no), func(): shut(); w[2].call(), no != "")
	var t: float = x.best.get("%s|%s" % [World.place, game.ride.kind if game.ride else "auto"], 0.0); if t > 0.0: label("यहाँ सबसे अच्छा चक्कर: " + Extra.clock(t))
	label("आज के 3 काम" + ("   •   %d दिन लगातार" % x.streak if x.streak > 0 else ""), 24)
	for g in x.goals: label("%s  %s   (%s / %d)   ₹%d" % ["✔" if g.n >= g.of else "•", x.words(g), str(snappedf(g.n, 0.1)) if g.k == "km" else str(int(g.n)), int(g.of), x.prize(g)], 21)
	button("वापस", pause)
func garage() -> void:
	wipe(); label("आपके पास ₹%d हैं" % int(game.money))
	for k in game.PRICE: var own: bool = k in game.owned; button("%s   %s" % [Ride.KIND[k].hi, "सुधारो और रंगो" if own else "₹%d" % game.PRICE[k]], open_or_buy.bind(k, own), not own and game.money < game.PRICE[k])
	button("वापस", pause)
func open_or_buy(k: String, own: bool) -> void:
	if own: workshop(k)
	elif game.buy(k): garage()
func workshop(k: String) -> void:
	wipe(); var x: Extra = game.extra; label("%s   •   ₹%d" % [Ride.KIND[k].hi, int(game.money)])
	for p in Extra.PARTS:
		var l := x.level(k, p); button("%s  %s   %s" % [Extra.PARTS[p], "●".repeat(l) + "○".repeat(3 - l), "पूरा" if l > 2 else "₹%d" % x.cost(k, p)], func(): x.improve(k, p); workshop(k), l > 2 or game.money < x.cost(k, p))
	button("रंग: %s   ₹50" % Extra.COL_HI[int(x.up.get(k, {}).get("col", 0))], func(): x.paint(k); workshop(k), game.money < 50)
	button("वापस", garage)
func settings(ret: Callable) -> void:
	back_to = ret; wipe(); small(); button("गाड़ी कैसे चलाओ", controls.bind(ret)); var n := {"low": "हल्का", "mid": "मध्यम", "high": "बढ़िया"}; button("ग्राफ़िक्स: " + n[Q.level], func(): Q.store("fixed", true); Q.set_level({"low": "mid", "mid": "high", "high": "low"}[Q.level]); settings(ret)); button("आवाज़: " + ("चालू" if game.sound.on else "बंद"), func(): game.sound.mute(game.sound.on); settings(ret)); button("समय बदलो", func(): game.next_time()); button("ऑनलाइन बचाओ", online); button("नक्शा और श्रेय", credits); button("वापस", ret)
var back_to: Callable
## the ways to drive; each tap shows the next one
func controls(ret: Callable) -> void:
	wipe(); small(); var h: Hud = game.hud; var w := {"pads": "दो बटन", "wheel": "स्टीयरिंग", "tilt": "फ़ोन झुकाओ"}; var sz: float = clampf(float(Q.setting("size", 1.0)), 0.8, 1.3)
	var put := func(k: String, v: Variant) -> void: Q.store(k, v); h.choose(); h.measure(); game.help = Q.setting("help", true) != false; controls(ret)
	button("मोड़ना: " + w[h.way], func(): put.call("drive", {"pads": "wheel", "wheel": "tilt", "tilt": "pads"}[h.way]))
	label({"pads": "बाएँ अँगूठे से ◀ ▶ दबाओ। अँगूठा उठाए बिना इधर से उधर खिसका सकते हो।", "wheel": "बाईं ओर कहीं भी अँगूठा रखो और बाएँ या दाएँ खिसकाओ।", "tilt": "फ़ोन को बाएँ या दाएँ झुकाओ। ब्रेक बाईं ओर, गैस दाईं ओर।"}[h.way], 20)
	button("अपने आप गैस: " + ("चालू" if h.auto_gas else "बंद"), func(): put.call("auto_gas", not h.auto_gas)); button("सड़क की मदद: " + ("चालू" if game.help else "बंद"), func(): put.call("help", not game.help))
	button("बटन: " + ("छोटे" if sz < 0.95 else "बड़े" if sz > 1.05 else "सामान्य"), func(): put.call("size", 1.0 if sz < 0.95 else 0.85 if sz > 1.05 else 1.2)); button("गैस का हाथ: " + ("बायाँ" if h.mirror else "दायाँ"), func(): put.call("mirror", not h.mirror))
	button("बटन की जगह बदलो", func(): back_to = ret; hide(); h.edit = true); button("वापस", settings.bind(ret))
func credits() -> void:
	wipe(); small(); label("यह खेल रायपुर (डीडी नगर, जयस्तंभ चौक, घड़ी चौक, तेलीबांधा तालाब, राम मंदिर वीआईपी रोड, बूढ़ा तालाब, रेलवे स्टेशन) भिलाई (ग्लोब चौक, जयंती स्टेडियम, पावर हाउस, मेन गेट, नंदिनी हवाई अड्डा) दुर्ग (बस स्टैंड, रेलवे स्टेशन, शिवनाथ नदी) बिलासपुर (नेहरू चौक और अरपा नदी) और बाकी 30 जिलों के मुख्य चौक के असली नक्शे पर बना है। घरों के सामने का रूप, रंग और ऊँचाई अंदाज़ से बनाई गई है। नंदिनी में रनवे असली है, हॉल, टावर और उड़ानें कल्पना हैं। दुकानों और कंपनियों के नाम मनगढ़ंत हैं।", 21, 940); label("यह खेल सरकार, रेलवे या किसी कंपनी का नहीं है और उनसे जुड़ा नहीं है।", 19, 940); label(game.world.zone.credit, 17, 940); label("Made with Godot Engine (MIT). Bodies: MakeHuman (CC0). Textures and skies: Poly Haven (CC0). Fonts: Mukta and Baloo 2 by Ek Type (OFL).", 17, 940); privacy(); button("वापस", title if not game.hud.visible or game.trips == 0 and game.clock == 0.0 else pause)
