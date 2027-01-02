shader_type spatial;
render_mode cull_disabled;
// The animals: legs, neck and tail move here, so that a whole herd is one draw. Fur, stripes, spots, scales and feathers are drawn by place on the body.
// INSTANCE_CUSTOM = step (turns), how much it walks 0..1, head (1 down to the grass, -1 up), lying 0..1;  COLOR = shade of this one
global uniform float g_night;
uniform vec3 joint[6]; uniform vec3 neck; uniform int kind = 0; uniform float lie = 0.4; uniform vec3 lf = vec3(0.0); uniform vec3 lh = vec3(0.0); uniform float graze = 1.0; uniform float stride = 0.42;
varying vec3 v_q; varying vec3 v_c; varying float v_a; varying float v_s; varying vec3 v_up; varying vec3 v_n0;
mat3 turn(float a) { float s = sin(a), c = cos(a); return mat3(vec3(1, 0, 0), vec3(0, c, s), vec3(0, -s, c)); }   // about the side axis; plus = the foot goes back
void bend(inout vec3 p, inout vec3 n, vec3 at, float a) { mat3 m = turn(a); p = m * (p - at) + at; n = m * n; }
void vertex() {
	v_q = VERTEX; v_n0 = NORMAL; v_c = CUSTOM0.rgb * (CUSTOM0.rgb * (CUSTOM0.rgb * 0.305306 + 0.682171) + 0.012523); v_a = CUSTOM0.a; v_s = INSTANCE_CUSTOM.x; vec3 p = VERTEX, n = NORMAL; float amp = INSTANCE_CUSTOM.y, rest = INSTANCE_CUSTOM.w, seed = COLOR.a * 40.0, T = TIME + seed;
	if (kind == 8 && UV2.y < -0.01 && UV2.y > -0.05) v_c = CUSTOM0.rgb;
	float leg = abs(UV.x);
	if (leg > 0.001 || UV.y > 0.001) {
		bool fore = UV.x > 0.0; int o = fore ? 0 : 3; float f = fract(INSTANCE_CUSTOM.x + (fore ? 0.25 : 0.0) + (p.x > 0.0 ? 0.5 : 0.0)), w = f * 6.2832;
		float sw = cos(w) * stride, lift = pow(max(0.0, -sin(w)), 1.5);      // the foot goes back on the ground for half the turn, then is lifted and swung to the front
		vec3 a = vec3(-sw * 0.85, 0.0, 0.0) * amp; a += (fore ? vec3(-0.35, 1.05, 0.55) : vec3(-0.45, 0.85, -0.55)) * lift * amp * (stride / 0.42);
		a = mix(a, fore ? lf : lh, rest);
		bend(p, n, joint[o + 2], a.z * UV2.x); bend(p, n, joint[o + 1], a.y * UV.y); bend(p, n, joint[o], a.x * leg);
	}
	if (UV2.y > 0.001) { float k = UV2.y; bend(p, n, neck, -(graze * max(INSTANCE_CUSTOM.z, 0.0) + min(INSTANCE_CUSTOM.z, 0.0) * 0.25 + 0.03 * sin(T * 0.9) + 0.05 * amp * sin(INSTANCE_CUSTOM.x * 12.566)) * k * -1.0); float y = 0.35 * sin(T * 0.37) * sin(T * 0.13 + 1.0) * (1.0 - max(INSTANCE_CUSTOM.z, 0.0)) * (1.0 - amp * 0.6) * k; vec3 d = p - neck; float s = sin(y), c = cos(y); p = neck + vec3(d.x * c + d.z * s, d.y, d.z * c - d.x * s); n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s); }
	if (UV2.y < -0.05 && kind != 8) { float k = -UV2.y; p.x += sin(T * 1.3 - k * 2.0) * k * k * (kind == 6 ? 0.25 * amp + 0.03 : 0.16); if (rest > 0.0 && kind != 6) { p.y = mix(p.y, max(p.y, lie + 0.05), rest * k); } }
	if (kind != 6) p += n * 0.004 * sin(T * 2.1) * step(0.3, VERTEX.y) * (1.0 - leg);      // breath
	p.y = mix(p.y, max(p.y - lie, 0.012), rest); p.y += amp * 0.012 * abs(sin(INSTANCE_CUSTOM.x * 6.2832));
	VERTEX = p; NORMAL = n; v_up = n;
}
float h1(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h1(i), h1(i + vec3(1, 0, 0)), f.x), mix(h1(i + vec3(0, 1, 0)), h1(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h1(i + vec3(0, 0, 1)), h1(i + vec3(1, 0, 1)), f.x), mix(h1(i + vec3(0, 1, 1)), h1(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void fragment() {
	vec3 c = v_c, q = v_q; float ao = v_a, r = 0.82, sp = 0.28, m = 0.0; vec3 n = normalize(v_up); if (!FRONT_FACING) n = n; NORMAL = normalize((VIEW_MATRIX * MODEL_MATRIX * vec4(n, 0.0)).xyz);
	float near = smoothstep(14.0, 3.0, -VERTEX.z);
	if (v_a < 0.03) { ao = 1.0; r = 0.06; sp = 0.6; vec3 o = vec3(abs(v_n0.x), v_n0.yz); c = mix(c * 0.8, vec3(0.004), smoothstep(0.90, 0.93, dot(o, normalize(vec3(0.72, 0.05, 0.69))))); c *= smoothstep(0.75, 0.2, v_n0.y); }                            // wet eye
	else if (v_a < 0.05) { ao = 0.9; r = 0.32; sp = 0.5; }                       // nose
	else if (v_a < 0.08) { ao = 0.9; r = 0.5; c *= 0.75 + 0.5 * noise(q * vec3(160.0, 30.0, 160.0)); }       // horn, claw, tooth
	else {
		vec3 a = vec3(abs(q.x), q.y, q.z);
		if (kind != 6 && kind != 8) { float fu = noise(q * vec3(330.0, 190.0, 70.0)) * 0.6 + noise(q * vec3(150.0, 90.0, 32.0)) * 0.4; c *= mix(1.0, 0.72 + 0.56 * fu, 0.35 + 0.65 * near); }
		vec3 h = vec3(0.0, 0.955, 0.80) + (a - vec3(0.0, 0.955, 0.80)) / 1.24;
		if (kind == 1) {                                                            // stripes of the white tiger
			float w = noise(a * vec3(7.0, 6.0, 9.0)) - 0.5, head = smoothstep(0.80, 0.90, q.z) * step(0.80, q.y), s, t;
			s = abs(sin((q.z + w * 0.16 + (q.y - 0.7) * 0.12) * 31.0 + 1.6 * w)); float thick = 0.46 * smoothstep(0.50, 0.72, q.y) * (0.45 + 0.9 * noise(a * vec3(9.0, 11.0, 5.0) + 3.0)); t = (1.0 - smoothstep(thick * 0.6, thick, s)) * smoothstep(0.24, 0.34, noise(a * vec3(7.0, 8.0, 15.0) + 11.0));
			float legs = 1.0 - smoothstep(0.50, 0.62, q.y); float s2 = abs(sin((q.y + w * 0.10) * 34.0)); t = mix(t, (1.0 - smoothstep(0.16, 0.36, s2)) * step(0.12, q.y) * smoothstep(0.38, 0.46, noise(vec3(a.x * 16.0, a.y * 7.0, a.z * 16.0) + 7.0)), legs);
			if (q.z < -0.84) t = 1.0 - smoothstep(0.30, 0.45, abs(sin((q.z * 0.7 - q.y * 1.1) * 22.0)));
			float d = length(vec2(h.x * 0.9, h.y - 0.985)); float s3 = abs(sin((d + w * 0.03) * 105.0)), side = smoothstep(0.045, 0.075, h.x) + smoothstep(1.03, 1.05, h.y); t = mix(t, (1.0 - smoothstep(0.22, 0.45, s3)) * clamp(side, 0.0, 1.0) * step(h.z, 1.03) * step(0.36, noise(a * 20.0)), head);
			c = mix(c, vec3(0.055, 0.045, 0.040), clamp(t, 0.0, 1.0) * 0.93);
			c = mix(c, vec3(0.03), smoothstep(0.022, 0.016, length((h - vec3(0.050, 1.000, 1.008)) * vec3(1.0, 1.35, 0.8))) * head);
			c = mix(c, vec3(0.05, 0.035, 0.03), smoothstep(0.006, 0.003, abs(h.y - 0.911)) * step(1.03, h.z));
		} else if (kind == 2) { float head = step(0.80, q.y) * step(0.9, q.z); c = mix(c, vec3(0.03, 0.02, 0.015), (smoothstep(0.022, 0.016, length((h - vec3(0.050, 1.000, 1.008)) * vec3(1.0, 1.35, 0.8))) + smoothstep(0.006, 0.003, abs(h.y - 0.911)) * step(1.03, h.z)) * head); }
		else if (kind == 3) {                                                       // white spots in rows along the chital's body
			float on = smoothstep(0.50, 0.58, q.y) * step(q.z, 0.40) * step(-0.47, q.z) * step(q.y, 0.9); vec2 g = vec2(q.z * 17.0 + 0.5 * floor((q.y + 0.05 * q.z) * 21.0), (q.y + 0.05 * q.z) * 21.0), i = floor(g), f = fract(g) - 0.5 - 0.3 * (vec2(h1(vec3(i, 1.0 + step(0.0, q.x))), h1(vec3(i, 5.0))) - 0.5);
			float d = length(f * vec2(0.9, 1.25)); c = mix(c, vec3(0.80, 0.74, 0.62), on * smoothstep(0.27, 0.19, d) * step(0.12, h1(vec3(i, 9.0))) * 0.92);
		} else if (kind == 6) {                                                     // plates of the crocodile
			float top = smoothstep(0.1, 0.5, n.y); vec2 u = vec2(a.x * 27.0, q.z * 21.0); vec2 f = abs(fract(u) - 0.5); float e = smoothstep(0.26, 0.5, max(f.x, f.y)) * top, nn = noise(q * vec3(70.0, 70.0, 48.0)); c *= mix(1.1, 0.55, e) * (0.55 + 0.6 * nn + 0.35 * noise(q * 9.0)); ao *= 1.0 - 0.35 * e; r = 0.45; sp = 0.4; NORMAL = normalize(NORMAL + (VIEW_MATRIX * vec4((fract(u.x) - 0.5) * 0.4 * top * near, 0.0, (fract(u.y) - 0.5) * 0.4 * top * near + (nn - 0.5) * 0.5 * near, 0.0)).xyz);
		} else if (kind == 8) {
			if (v_c.r > 0.99 && v_a > 0.99) {                                           // a feather of the train: v_c.g along, v_c.b across
				float t = v_c.g, x = (v_c.b - 0.5) * 2.0, bar = sin(t * 260.0 + abs(x) * 9.0); float eye = length(vec2(x * 0.9, (t - 0.885) * 12.5)); vec3 gr = mix(vec3(0.045, 0.16, 0.045), vec3(0.14, 0.17, 0.03), 0.5 + 0.5 * bar * near);
				c = mix(vec3(0.20, 0.15, 0.08), gr, smoothstep(0.05, 0.35, t)); c = mix(c, vec3(0.26, 0.16, 0.04), smoothstep(1.0, 0.86, eye)); c = mix(c, vec3(0.03, 0.26, 0.24), smoothstep(0.66, 0.58, eye)); c = mix(c, vec3(0.012, 0.02, 0.12), smoothstep(0.38, 0.32, length(vec2(x * 0.9, (t - 0.892) * 12.5))));
				if (t < 0.80 && abs(x) > 0.16 && fract(t * 34.0 + abs(x) * 1.2) > 0.72 || abs(x) > 1.0 - 0.25 * abs(bar) * step(t, 0.95)) discard;
				r = 0.38; m = 0.25; ao = 0.85;
			} else { float fe = abs(sin(q.y * 190.0 + abs(q.x) * 120.0)) * 0.5 + 0.5; c *= mix(1.0, fe * 1.15, near * 0.7); if (c.b > c.r * 1.8) { float v = pow(1.0 - abs(dot(NORMAL, VIEW)), 2.0); c = mix(c * 1.3, vec3(0.01, 0.20, 0.16), v * 0.6); m = 0.35; r = 0.36; } }
		}
		if (kind != 6 && kind != 8) { float v = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 3.0); c *= 1.0 + 0.5 * v; }
	}
	ALBEDO = c * COLOR.rgb * mix(0.45, 1.0, ao); ROUGHNESS = r; METALLIC = m; SPECULAR = sp; AO = ao; AO_LIGHT_AFFECT = 0.25;
}
