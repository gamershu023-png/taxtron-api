shader_type spatial;
render_mode cull_back;
// People: skinned here from a texture with one row of bone matrices per frame, so a whole crowd of one person is one draw.
// INSTANCE_CUSTOM = frame, other frame, blend, seed;  COLOR = first cloth colour, alpha = second colour (index / 15)
uniform sampler2D s_pose : filter_nearest, repeat_disable;
uniform sampler2D s_skin : filter_linear_mipmap;
uniform sampler2DArray s_alb : filter_linear_mipmap, repeat_enable;
uniform sampler2DArray s_nr : filter_linear_mipmap, repeat_enable;
uniform sampler2D s_cover : filter_linear_mipmap;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
global uniform float g_night;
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
	mat4 m = body(INSTANCE_CUSTOM.x, b, w); if (INSTANCE_CUSTOM.z > 0.01) m = m * (1.0 - INSTANCE_CUSTOM.z) + body(INSTANCE_CUSTOM.y, b, w) * INSTANCE_CUSTOM.z;
	TANGENT = normalize(mat3(m) * normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL) + vec3(0.0001, 0.0, 0.0)));
	VERTEX = (m * vec4(VERTEX, 1.0)).xyz; NORMAL = normalize(mat3(m) * NORMAL); BINORMAL = normalize(cross(NORMAL, TANGENT)); v_l = UV2; v_st = CUSTOM0.r; v_c = pow(CUSTOM0.rgb, vec3(2.2)); v_ao = CUSTOM0.a; v_seed = INSTANCE_CUSTOM.w; v_c1 = pow(COLOR.rgb, vec3(2.2)); v_c2 = SEC[int(COLOR.a * 15.0 + 0.5)]; v_w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}
void fragment() {
	int l = int(v_l.x); vec3 a; float ro = 0.85, sp = 0.25; vec3 back = vec3(0.0); float s = v_seed;
	if (l == 0) {
		vec4 t = texture(s_skin, UV); vec3 tone = mix(vec3(0.27, 0.140, 0.080), vec3(0.120, 0.056, 0.031), fract(s * 5.13));
		if (fract(v_l.x) > 0.25) { a = vec3(t.r * t.r) * vec3(1.0, 0.90, 0.82); ro = 0.30; sp = 0.30; }
		else {
			float st = step(0.2, v_st) * t.a, grey = step(0.5, v_c.g); a = tone * (t.r * 2.0); a *= mix(vec3(1.0), vec3(1.10, 0.92, 0.88), t.b * 0.5); a = mix(a, tone * vec3(1.05, 0.62, 0.60), t.b * 0.75);
			a = mix(a, mix(vec3(0.016, 0.012, 0.010), vec3(0.45, 0.43, 0.40), grey), clamp(max(t.g, st) * 0.93, 0.0, 1.0)); ro = 0.52 + 0.2 * t.b * -1.0; sp = 0.4; back = vec3(0.10, 0.02, 0.01);
		}
	} else if (l == 4) { float h = lin(texture(s_alb, vec3(UV * vec2(14.0, 1.4), 11.0))).g; a = v_c * (0.3 + 1.6 * h); ro = 0.62; sp = 0.3; }
	else if (l == 5) { a = v_c; ro = 0.45; sp = 0.45; if (v_l.y > 2.5) { a = v_c1; ro = 0.22; sp = 0.5; } }
	else {
		vec3 base = v_l.y > 1.5 ? v_c2 : (v_l.y > 0.5 ? v_c1 : v_c); vec3 wv = lin(texture(s_alb, vec3(UV * 5.0, 13.0))).rgb; float px = max(fwidth(UV.x), fwidth(UV.y)); float fine = smoothstep(0.012, 0.003, px); a = base; vec3 alt = mix(v_c2, vec3(0.75, 0.70, 0.60), 0.35); int kind = int(fract(s * 7.7) * 4.0);
		if (l == 2) { vec2 g = fract(UV * 22.0); vec2 q = smoothstep(vec2(0.10), vec2(0.16), g) * smoothstep(vec2(0.42), vec2(0.36), g); float c = kind == 0 ? q.x : (kind == 1 ? max(q.x, q.y) * 0.5 + 0.5 * q.x * q.y : (kind == 2 ? 0.0 : q.x * q.y)); a = mix(a, alt * 0.8, c * 0.55 * fine + (1.0 - fine) * 0.12); }
		else if (l == 1) { if (kind > 1) { vec2 g = fract(UV * 16.0 + vec2(0.0, 0.5 * step(0.5, fract(UV.x * 8.0)))) - 0.5; a = mix(a, alt, smoothstep(0.20, 0.13, length(g)) * 0.7 * fine); } }
		else if (l == 3) { vec2 g = fract(UV * vec2(14.0, 14.0)) - 0.5; float mot = smoothstep(0.24, 0.16, abs(g.x) + abs(g.y)) * (kind == 0 ? 0.0 : 0.8) * fine; a = mix(a, v_c2 * 1.1, mot); float b = smoothstep(0.125, 0.115, UV.y); vec3 zari = vec3(0.62, 0.42, 0.10) * (0.7 + 0.5 * step(0.5, fract(UV.x * 40.0))); a = mix(a, mix(v_c2, zari, smoothstep(0.02, 0.03, abs(UV.y - 0.085)) < 0.5 ? 1.0 : 0.0), b); }
		else if (l == 6) { a = mix(vec3(0.05, 0.075, 0.13), vec3(0.14, 0.18, 0.25), fract(s * 3.3)) * (0.7 + 0.6 * wv.g); }
		a = mix(vec3(dot(a, vec3(0.3, 0.6, 0.1))), a, 0.82) * 0.86; a *= 0.72 + 0.42 * wv.g;
		if (l == 2 && v_l.y < 1.5) { float d = abs(UV.x); a *= 1.0 - 0.28 * smoothstep(0.004, 0.0, abs(d - 0.016)) * fine; vec2 bt = vec2(UV.x, (fract(UV.y / 0.095) - 0.5) * 0.095); a = mix(a, vec3(0.75, 0.72, 0.66), smoothstep(0.0062, 0.0045, length(bt)) * fine); }
#ifdef NORMALS
		vec3 f1 = texture(s_nr, vec3(UV * vec2(1.9, 0.55) + s * 7.0, 2.0)).rgb, f2 = texture(s_nr, vec3(UV * 4.0, 13.0)).rgb; NORMAL_MAP = vec3((f1.rg - 0.5) * 1.5 + (f2.rg - 0.5) * 0.8 * fine + 0.5, 1.0); NORMAL_MAP_DEPTH = 1.0;
#endif
 back = a * 0.25; ro = 0.9; sp = 0.18;
	}
	float ao = mix(0.35, 1.0, v_ao); ao *= mix(0.72, 1.0, smoothstep(0.0, 0.7, v_w.y)); ALBEDO = a * mix(0.6, 1.0, v_ao); ROUGHNESS = ro; SPECULAR = sp; AO = ao; AO_LIGHT_AFFECT = 0.3; BACKLIGHT = back;
	EMISSION = a * vec3(1.0, 0.74, 0.42) * g_night * texture(s_cover, (v_w.xz + HALF) / (2.0 * HALF)).a * 1.3 * ao;
}
