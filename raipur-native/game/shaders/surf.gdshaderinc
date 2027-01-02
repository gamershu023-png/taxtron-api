// The one street material: 16 tiled surfaces in a texture array, tinted per corner, plus signs, goods, glass, lights and metal.
uniform sampler2DArray s_alb : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2DArray s_nr : filter_linear_mipmap, repeat_enable;
uniform sampler2D s_sign : filter_linear_mipmap_anisotropic;
uniform sampler2D s_goods : filter_linear_mipmap, repeat_enable;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
global uniform float g_night;
global uniform float g_wet;
//                        plaster worn conc brick paver stone grass paint rust wood corr bark shut cloth asph soil
const float TILE[16] = { 0.40, 0.28, 0.33, 0.66, 0.75, 0.50, 0.33, 0.50, 0.60, 0.70, 0.62, 0.90, 0.62, 2.0, 0.25, 0.25 };
float hash1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void tiled(int l, vec2 uv, vec3 tint, out vec3 alb, out vec3 nr) {
	vec3 c = vec3(uv * TILE[l], float(l));
	alb = lin(texture(s_alb, c)).rgb * tint;
#ifdef NORMALS
	nr = texture(s_nr, c).rgb;
#else
	nr = vec3(0.5, 0.5, 0.82);
#endif
}
vec3 unpack_n(vec3 nr, float k) { vec2 n = (nr.rg * 2.0 - 1.0) * k; return vec3(n, sqrt(max(0.05, 1.0 - dot(n, n)))); }
// a room behind a window pane: floor, walls, curtain and a lamp after dark, without any geometry
vec3 room(vec2 uv, vec3 vt, float seed, out vec3 glow) {
	vec3 wall = mix(vec3(0.60, 0.52, 0.40), vec3(0.42, 0.52, 0.54), fract(seed * 7.3)); vec3 col;
#ifdef ROOMS
	vec3 p = vec3(uv, 0.0); vec3 d = normalize(vt); vec3 inv = 1.0 / (d + sign(d) * 0.0001);
	vec3 t = max((vec3(0.0, 0.0, -1.3) - p) * inv, (vec3(1.0, 1.0, -1.3) - p) * inv); float k = min(min(t.x, t.y), t.z); vec3 h = p + d * k;
	col = wall * (0.30 + 0.35 * (1.0 + h.z / 1.3)); if (k == t.y) col = h.y < 0.5 ? vec3(0.22, 0.18, 0.14) : vec3(0.5);
#else
	col = wall * (0.25 + 0.3 * uv.y);
#endif
	float cu = fract(seed * 3.71); vec3 cc = mix(vec3(0.60, 0.20, 0.13), mix(vec3(0.16, 0.33, 0.42), vec3(0.72, 0.62, 0.38), step(0.5, fract(seed * 5.1))), step(0.35, fract(seed * 2.3)));
	float fold = 0.75 + 0.25 * sin(uv.x * 46.0 + seed * 20.0); float shut = cu < 0.35 ? 1.0 : step(uv.x, 0.30 * cu) + step(1.0 - 0.30 * cu, uv.x);
	col = mix(col, cc * fold * 0.55, clamp(shut, 0.0, 1.0)); col *= 0.35 + 0.65 * smoothstep(1.02, 0.75, uv.y) * smoothstep(-0.02, 0.12, uv.x) * smoothstep(1.02, 0.88, uv.x);
	float on = step(0.52, fract(seed * 11.7)); glow = col * vec3(1.0, 0.72, 0.40) * on * 2.6; return col * 0.85;
}
