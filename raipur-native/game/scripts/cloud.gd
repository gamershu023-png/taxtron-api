class_name Cloud extends Node
## Optional online copy of the game, the same one as the browser game's (api/_lib/game-save.js): coins, hero, vehicles, their parts and paint. The 12-character code is the only key.
## Both games use one copy. What this game doesn't know (the browser game's other vehicles, the hero's name and face) is kept as it came in `doc`.
## The browser game gives everyone a car; here it costs money, so a car counts as bought only when it has a paint of its own (cols.car).
const URL := "https://belvoid.com/api/game-save"; const LETTERS := "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; const MINE := ["auto", "scooter", "bike", "car"]; const PART := {"engine": "ups", "brake": "br", "soft": "so"}
var game: Node; var code := ""; var doc := {}; var sent := ""; var busy := false; static var note := ""; var t := 0.0
static func tidy(s: String) -> String: # "abcd efgh-jkmn" -> "ABCD-EFGH-JKMN", or "" when it can't be a code
	var o := ""
	for c in s.to_upper():
		if c in LETTERS: o += c
		elif not c in " -": return ""
	return "%s-%s-%s" % [o.substr(0, 4), o.substr(4, 4), o.substr(8, 4)] if o.length() == 12 else ""
func ask(o: Dictionary) -> Dictionary: # the answer, or {"no": why}
	var h := HTTPRequest.new(); h.timeout = 20.0; h.max_redirects = 0; h.body_size_limit = 20000; h.process_mode = Node.PROCESS_MODE_ALWAYS; add_child(h); var e := h.request(game.test.get("api", URL), ["Content-Type: application/json"], HTTPClient.METHOD_POST, JSON.stringify(o)); if e != OK: h.queue_free(); return {"no": "NET"}
	var r: Array = await h.request_completed; h.queue_free(); if r[0] != HTTPRequest.RESULT_SUCCESS: return {"no": "NET"}
	var j: Variant = JSON.parse_string(r[3].get_string_from_utf8()) if r[3].size() < 20000 else null; if r[1] == 200 and j is Dictionary: return j
	return {"no": str(j.get("code", "NET")) if j is Dictionary else "NET"}
func state() -> Dictionary:
	var d := doc.duplicate(true); d.c = int(maxf(0.0, game.money)); d.g = "f" if game.hero == "sukwaro" else "m"; var own: Array = d.get("own", []).filter(func(k): return not k in MINE); var cols: Dictionary = d.get("cols", {})
	for p in PART: if not d.has(PART[p]): d[PART[p]] = {}
	for k in MINE:
		if not k in game.owned: continue
		own.append(k); var i := int(game.extra.up.get(k, {}).get("col", 0))
		if i > 0: cols[k] = "#" + Extra.COLS[i]
		elif k == "car" and not cols.has("car"): cols.car = "#f2f2ee"
		elif k != "car" and Extra.COLS.has(str(cols.get(k, "#?")).substr(1)): cols.erase(k)
		for p in PART:
			var l: int = game.extra.level(k, p)
			if l > 0: d[PART[p]][k] = l
			else: d[PART[p]].erase(k)
	d.own = own; d.cols = cols; return d
static func neat(d: Dictionary) -> Dictionary: # the same with every field of the right kind; what this game doesn't know stays
	var o := d.duplicate(true); o.c = clampf(Extra.num(d.get("c")), 0.0, 1e7); o.g = "f" if str(d.get("g")) == "f" else "m"; o.own = d.own.filter(func(k): return k is String) if d.get("own") is Array else []
	for f in ["cols", "ups", "br", "so"]:
		if not d.has(f): continue
		o[f] = {}; if not d[f] is Dictionary: continue
		for k in d[f]:
			var v: Variant = d[f][k]
			if f == "cols" and v is String: o[f][k] = v
			elif f != "cols" and Extra.num(v) > 0.0: o[f][k] = clampi(int(Extra.num(v)), 0, 3)
	return o
func take(d: Dictionary) -> void: # the online copy becomes this phone's game
	d = neat(d); doc = d; game.money = clampf(Extra.num(d.get("c")), 0.0, 1e7); game.shown_money = game.money; game.hero = "sukwaro" if d.get("g") == "f" else "budhru"; var cols: Dictionary = d.get("cols", {}); var own: Array = ["auto"]; var up := {}
	for k in ["scooter", "bike", "car"]:
		if k in d.get("own", []) and (k != "car" or cols.has("car")): own.append(k)
	for k in own:
		var u := {}; var i := Extra.COLS.find(str(cols.get(k, "#?")).substr(1).to_lower())
		if i > 0: u.col = i
		for p in PART:
			var l := clampi(int(d.get(PART[p], {}).get(k, 0)), 0, 3)
			if l > 0: u[p] = l
		if u.size(): up[k] = u
	game.owned = own; game.extra.up = up
func says(r: Dictionary) -> String: return {"NO_SAVE": "इस कोड का कोई खेल नहीं मिला।", "BAD_ORIGIN": "ऑनलाइन बचाना इस ऐप के लिए अभी चालू नहीं है।", "RATE_LIMITED": "थोड़ी देर बाद फिर कोशिश करो।"}.get(r.no, "नहीं हुआ। इंटरनेट देखो और फिर कोशिश करो।")
func make() -> void:
	busy = true; var s := state(); var r := await ask({"do": "new", "d": s}); busy = false; if r.has("code") and tidy(str(r.code)) != "": code = tidy(r.code); doc = s; sent = JSON.stringify(s); note = "बच गया! यह कोड लिख लो या इसकी फ़ोटो ले लो।"; game.save_game()
	else: note = says(r if r.has("no") else {"no": ""})
func fetch(c: String) -> bool:
	c = tidy(c); if c == "": note = "कोड में 12 अक्षर और अंक होते हैं।"; return false
	busy = true; var r := await ask({"do": "get", "code": c}); busy = false; if not r.get("d") is Dictionary: note = says(r if r.has("no") else {"no": ""}); return false
	code = c; take(r.d); sent = JSON.stringify(state()); note = "तुम्हारा खेल वापस आ गया!"; game.save_game(); return true
func remove() -> void:
	busy = true; var r := await ask({"do": "del", "code": code}); busy = false; if r.has("ok") or r.get("no") == "NO_SAVE": code = ""; sent = ""; doc = {}; note = "ऑनलाइन कॉपी मिट गई। फ़ोन वाला खेल बचा है।"; game.save_game()
	else: note = says(r if r.has("no") else {"no": ""})
func push() -> void: # only after the player has turned it on, and only when something has changed
	if code == "" or busy: return
	var s := state(); var j := JSON.stringify(s); if j == sent: return
	busy = true; t = 0.0; var r := await ask({"do": "put", "code": code, "d": s}); busy = false; if r.has("ok"): sent = j; doc = s
	elif r.get("no") == "NO_SAVE": code = ""; game.save_game()
func _process(dt: float) -> void: t += dt; if t > 40.0: t = 0.0; push()
func pack() -> Dictionary: return {"code": code, "doc": doc, "sent": sent}
func unpack(d: Dictionary) -> void: code = tidy(str(d.get("code", ""))); doc = neat(d.doc) if d.get("doc") is Dictionary and d.doc.size() else {}; sent = str(d.get("sent", ""))
