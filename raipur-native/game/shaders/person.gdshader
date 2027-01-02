shader_type spatial;
render_mode CULL;
// People: skinned here from a texture with one row of bone matrices per frame, so a whole crowd of one person is one draw.
// INSTANCE_CUSTOM = frame, other frame, blend, seed;  COLOR = first cloth colour, alpha = second colour (index / 15)
uniform sampler2D s_pose : filter_nearest, repeat_disable;
uniform sampler2D s_skin : filter_linear_mipmap;
uniform sampler2DArray s_alb : filter_linear_mipmap, repeat_enable;
uniform sampler2DArray s_nr : filter_linear_mipmap, repeat_enable;
uniform sampler2D s_cover : filter_linear_mipmap;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
global uniform float g_night;
#ifdef CLOSE
// close-up of two who talk: CUSTOM3 = movement of lids (upper half of the face) and lips (lower half)
uniform float u_talker = -1.0;
varying float v_age; varying vec3 v_r; varying vec3 v_rn;
#endif
varying flat vec2 v_l; varying vec3 v_c; varying float v_ao; varying flat vec3 v_c1; varying flat vec3 v_c2; varying flat float v_seed; varying vec3 v_w; varying float v_st;
const vec3 SEC[16] = { vec3(0.10,0.10,0.12), vec3(0.16,0.17,0.20), vec3(0.20,0.16,0.12), vec3(0.34,0.30,0.24), vec3(0.09,0.12,0.20), vec3(0.72,0.69,0.62), vec3(0.50,0.44,0.34), vec3(0.45,0.06,0.10), vec3(0.72,0.52,0.10), vec3(0.06,0.24,0.20), vec3(0.24,0.08,0.26), vec3(0.07,0.15,0.36), vec3(0.62,0.20,0.07), vec3(0.16,0.28,0.10), vec3(0.60,0.24,0.34), vec3(0.30,0.32,0.34) };
mat4 bone(int b, int f) { return transpose(mat4(texelFetch(s_pose, ivec2(b * 3, f), 0), texelFetch(s_pose, ivec2(b * 3 + 1, f), 0), texelFetch(s_pose, ivec2(b * 3 + 2, f), 0), vec4(0.0, 0.0, 0.0, 1.0))); }
mat4 body(float fr, ivec4 b, vec4 w) {
	int f = int(fr); float k = fract(fr); mat4 m = bone(b.x, f) * w.x + bone(b.y, f) * w.y;
#ifdef NORMALS
	m += bone(b.z, f) * w.z + bone(b.w, f) * w.w;
	m = m * (1.0 - k) + (bone(b.x, f + 1) * w.x + bone(b.y, f + 1) * w.y + bone(b.z, f + 1) * w.z + bone(b.w, f + 1) * w.w) * k;
#endif
	return m;
}
void vertex() {
	ivec4 b = ivec4(CUSTOM1 * 255.0 + 0.5); vec4 w = CUSTOM2;
#ifndef NORMALS
	w.xy /= w.x + w.y; w.zw = vec2(0.0);
#endif
	vec3 at = VERTEX;
#ifdef CLOSE
	if (dot(abs(CUSTOM3.xyz), vec3(1.0)) > 0.01) {
		float q = INSTANCE_CUSTOM.w, t = TIME + q * 31.0, c = fract(t / 3.7 + 0.13 * sin(floor(t / 3.7) * 2.4)), lid = smoothstep(0.0, 0.016, c) * smoothstep(0.050, 0.026, c);
		float say = abs(q - u_talker) < 0.002 ? 0.75 * clamp(0.38 + 0.42 * sin(TIME * 13.0) * sin(TIME * 5.3 + 1.0) + 0.25 * sin(TIME * 21.0), 0.0, 1.0) * smoothstep(-0.75, -0.35, sin(TIME * 1.9)) : 0.0;
		at += CUSTOM3.xyz * 0.03 * (CUSTOM3.w > 0.5 ? say : lid);
	}
	v_age = CUSTOM0.b; v_r = VERTEX; v_rn = NORMAL;
#endif
	mat4 m = body(INSTANCE_CUSTOM.x, b, w); if (INSTANCE_CUSTOM.z > 0.01) m = m * (1.0 - INSTANCE_CUSTOM.z) + body(INSTANCE_CUSTOM.y, b, w) * INSTANCE_CUSTOM.z;
	TANGENT = normalize(mat3(m) * normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL) + vec3(0.0001, 0.0, 0.0)));
	VERTEX = (m * vec4(at, 1.0)).xyz; NORMAL = normalize(mat3(m) * NORMAL); BINORMAL = normalize(cross(NORMAL, TANGENT)); v_l = UV2; v_st = CUSTOM0.r; v_c = pow(CUSTOM0.rgb, vec3(2.2)); v_ao = CUSTOM0.a; v_seed = INSTANCE_CUSTOM.w; v_c1 = pow(COLOR.rgb, vec3(2.2)); v_c2 = SEC[int(COLOR.a * 15.0 + 0.5)]; v_w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}
void fragment() {
	int l = int(v_l.x); vec2 pt = UV; vec3 a; float ro = 0.85, sp = 0.25; vec3 back = vec3(0.0); float s = v_seed;
#ifdef CLOSE
	if (l == 0) {
		vec3 tone = mix(vec3(0.27, 0.140, 0.080), vec3(0.120, 0.056, 0.031), fract(s * 5.13));
		if (fract(v_l.x) > 0.25) { // the eye: white with fine veins, iris with fibres and a dark ring
			vec2 e = UV; float d = length(e), an = atan(e.y, e.x); float ir = 1.0 - smoothstep(0.455, 0.485, d), pu = 1.0 - smoothstep(0.155, 0.185, d); float fib = 0.5 + 0.5 * sin(an * 37.0 + 3.0 * sin(an * 11.0)) * sin(d * 40.0 + an * 5.0);
			vec3 white = mix(vec3(0.43, 0.40, 0.37), vec3(0.34, 0.19, 0.15), smoothstep(0.55, 1.0, d) * 0.75) ; vec3 iris = mix(vec3(0.030, 0.012, 0.006), vec3(0.085, 0.034, 0.014), fib * smoothstep(0.46, 0.2, d)) * (1.0 - 0.75 * smoothstep(0.36, 0.47, d)) * (1.0 + 0.9 * smoothstep(0.15, -0.35, e.y));
			a = mix(white, iris, ir); a = mix(a, vec3(0.004), pu); a *= mix(0.35, 1.0, smoothstep(0.62, 0.18, e.y)); ro = 0.13; sp = 0.32;
		} else {
			vec4 t = texture(s_skin, UV); float grey = step(0.5, v_c.g), lip = max(0.0, t.b * 2.0 - 1.0), wr = max(0.0, 1.0 - t.b * 2.0) * mix(0.10, 1.0, clamp(v_age * 1.6, 0.0, 1.0));
			a = tone * (t.r * 2.0) * (1.0 - 0.42 * wr); a = mix(a, tone * vec3(1.18, 0.60, 0.60), lip * 0.80); a = mix(a, mix(vec3(0.020, 0.014, 0.011), vec3(0.22, 0.20, 0.18), grey), t.g * mix(0.50, 0.18, grey));
			ro = mix(0.50, 0.40, lip); sp = 0.45; back = tone * vec3(0.55, 0.13, 0.08);
			float h0 = t.a - 0.5 * wr; vec2 dx = dFdx(UV), dy = dFdy(UV); vec4 tx = texture(s_skin, UV + dx), ty = texture(s_skin, UV + dy); float ak = mix(0.10, 1.0, clamp(v_age * 1.6, 0.0, 1.0)) * 0.5;
			float hx = tx.a - ak * max(0.0, 1.0 - tx.b * 2.0) - h0, hy = ty.a - ak * max(0.0, 1.0 - ty.b * 2.0) - h0; if (abs(hx) + abs(hy) < 0.6) { vec3 px = dFdx(VERTEX), py = dFdy(VERTEX), n = normalize(NORMAL); vec3 r1 = cross(py, n), r2 = cross(n, px); float det = dot(px, r1); NORMAL = normalize(abs(det) * n - sign(det) * 0.0007 * (hx * r1 + hy * r2)); }
		}
	} else
#endif
	if (l == 0) {
		vec4 t = texture(s_skin, UV); vec3 tone = mix(vec3(0.27, 0.140, 0.080), vec3(0.120, 0.056, 0.031), fract(s * 5.13));
		if (fract(v_l.x) > 0.25) { a = vec3(t.r * t.r) * vec3(1.0, 0.90, 0.82); ro = 0.30; sp = 0.30; }
		else {
			float st = step(0.2, v_st) * t.a, grey = step(0.5, v_c.g); a = tone * (t.r * 2.0); a *= mix(vec3(1.0), vec3(1.10, 0.92, 0.88), t.b * 0.5); a = mix(a, tone * vec3(1.05, 0.62, 0.60), t.b * 0.75);
			a = mix(a, mix(vec3(0.016, 0.012, 0.010), vec3(0.45, 0.43, 0.40), grey), clamp(max(t.g, st) * 0.93, 0.0, 1.0)); ro = 0.52 + 0.2 * t.b * -1.0; sp = 0.4; back = vec3(0.10, 0.02, 0.01);
		}
	} else if (l == 8) { // one lock of hair: many fine hairs side by side, light running across them
		float f = UV.x * 420.0, k = 0.5 + 0.5 * sin(f) * sin(f * 0.37 + 2.0); a = v_c * (0.55 + 0.75 * k); ro = 0.44; sp = 0.42; back = v_c * 0.35;
	} else if (l == 9) { a = v_c; if (v_l.y > 2.5) { ro = 0.8; sp = 0.2; } else if (v_c.g > 0.2) { ro = 0.28; sp = 0.8; METALLIC = 0.85; } else { ro = 0.25; sp = 0.6; }
	} else if (l == 4) { float h = lin(texture(s_alb, vec3(UV * vec2(14.0, 1.4), 11.0))).g; a = v_c * (0.3 + 1.6 * h); ro = 0.62; sp = 0.3; }
	else if (l == 5) { a = v_c; ro = 0.45; sp = 0.45; if (v_l.y > 2.5) { a = v_c1; ro = 0.22; sp = 0.5; } }
	else {
		vec3 base = v_l.y > 1.5 ? v_c2 : (v_l.y > 0.5 ? v_c1 : v_c); 
#ifdef CLOSE
		if (l != 3) pt = abs(v_rn.y) > 0.86 ? v_r.xz : (abs(v_rn.x) > 0.80 ? vec2(v_r.z, v_r.y) : v_r.xy); pt *= 1.15;   // patterns lie flat on the body
		vec3 tw = pow(abs(v_rn), vec3(4.0)); tw /= tw.x + tw.y + tw.z; vec3 wv = lin(texture(s_alb, vec3(v_r.zy * 5.0, 13.0)) * tw.x + texture(s_alb, vec3(v_r.xz * 5.0, 13.0)) * tw.y + texture(s_alb, vec3(v_r.xy * 5.0, 13.0)) * tw.z).rgb; wv = mix(vec3(dot(wv, vec3(0.333))), vec3(0.62), 0.45);
#else
		vec3 wv = lin(texture(s_alb, vec3(UV * 5.0, 13.0))).rgb;
#endif
		 float px = max(fwidth(UV.x), fwidth(UV.y)); float fine = smoothstep(0.012, 0.003, px); a = base; vec3 alt = mix(v_c2, vec3(0.75, 0.70, 0.60), 0.35); int kind = int(fract(s * 7.7) * 4.0);
		if (l == 2) { vec2 g = fract(pt * 22.0); vec2 q = smoothstep(vec2(0.10), vec2(0.16), g) * smoothstep(vec2(0.42), vec2(0.36), g); float c = kind == 0 ? q.x : (kind == 1 ? max(q.x, q.y) * 0.5 + 0.5 * q.x * q.y : (kind == 2 ? 0.0 : q.x * q.y)); a = mix(a, alt * 0.8, c * 0.55 * fine + (1.0 - fine) * 0.12); }
		else if (l == 1) { if (kind > 1) { vec2 g = fract(pt * 16.0 + vec2(0.0, 0.5 * step(0.5, fract(pt.x * 8.0)))) - 0.5; a = mix(a, alt, smoothstep(0.20, 0.13, length(g)) * 0.7 * fine); } }
		else if (l == 3) { vec2 g = fract(pt * vec2(14.0, 14.0)) - 0.5; float mot = smoothstep(0.24, 0.16, abs(g.x) + abs(g.y)) * (kind == 0 ? 0.0 : 0.8) * fine; a = mix(a, v_c2 * 1.1, mot); float b = smoothstep(0.125, 0.115, pt.y); vec3 zari = vec3(0.62, 0.42, 0.10) * (0.7 + 0.5 * step(0.5, fract(pt.x * 40.0))); a = mix(a, mix(v_c2, zari, smoothstep(0.02, 0.03, abs(pt.y - 0.085)) < 0.5 ? 1.0 : 0.0), b); }
		else if (l == 6) { a = mix(vec3(0.05, 0.075, 0.13), vec3(0.14, 0.18, 0.25), fract(s * 3.3)) * (0.7 + 0.6 * wv.g); }
		a = mix(vec3(dot(a, vec3(0.3, 0.6, 0.1))), a, 0.82) * 0.86; a *= 0.72 + 0.42 * wv.g;
		if (l == 2 && v_l.y < 1.5) { float d = abs(UV.x); a *= 1.0 - 0.28 * smoothstep(0.004, 0.0, abs(d - 0.016)) * fine; vec2 bt = vec2(UV.x, (fract(UV.y / 0.095) - 0.5) * 0.095); a = mix(a, vec3(0.75, 0.72, 0.66), smoothstep(0.0062, 0.0045, length(bt)) * fine); }
#ifdef NORMALS
		
#ifdef CLOSE
		{ vec3 q = v_r + s * 3.0; float y = q.y, r = atan(v_r.x, v_r.z + 0.02); // soft creases, deeper where arm and body meet
		float w1 = sin(r * 5.0 + y * 21.0 + 2.2 * sin(y * 7.0 + r * 2.0)), w2 = sin(y * 46.0 - abs(v_r.x) * 60.0 + 2.5 * sin(r * 3.0)), w3 = sin(q.x * 90.0 + y * 34.0 + 2.0 * sin(y * 23.0)); float h0 = 0.0035 * pow(0.5 + 0.5 * w1, 2.0) + 0.0028 * pow(0.5 + 0.5 * w2, 3.0) * smoothstep(0.05, 0.16, abs(v_r.x)) + 0.0009 * w3 + wv.g * 0.0007 * fine;
		vec3 px = dFdx(VERTEX), py = dFdy(VERTEX), n = normalize(NORMAL), r1 = cross(py, n), r2 = cross(n, px); float det = dot(px, r1), hx = dFdx(h0), hy = dFdy(h0); NORMAL = normalize(abs(det) * n - sign(det) * (hx * r1 + hy * r2)); }
#else
		vec3 f1 = texture(s_nr, vec3(UV * vec2(1.9, 0.55) + s * 7.0, 2.0)).rgb, f2 = texture(s_nr, vec3(UV * 4.0, 13.0)).rgb; NORMAL_MAP = vec3((f1.rg - 0.5) * 1.5 + (f2.rg - 0.5) * 0.8 * fine + 0.5, 1.0); NORMAL_MAP_DEPTH = 1.0;
#endif
#endif
 back = a * 0.25; ro = 0.9; sp = 0.18;
	}
	float ao = mix(0.35, 1.0, v_ao); ao *= mix(0.72, 1.0, smoothstep(0.0, 0.7, v_w.y)); ALBEDO = a * mix(0.6, 1.0, v_ao); ROUGHNESS = ro; SPECULAR = sp; AO = ao; AO_LIGHT_AFFECT = 0.3; BACKLIGHT = back;
	EMISSION = a * vec3(1.0, 0.74, 0.42) * g_night * texture(s_cover, (v_w.xz + HALF) / (2.0 * HALF)).a * 1.3 * ao;
}
