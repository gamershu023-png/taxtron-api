shader_type spatial;
render_mode cull_disabled;
// the national flag, 2:3, drawn from its rules: three equal bands, a navy wheel of 24 spokes in the white one
global uniform float g_night;
global uniform float g_wind;
uniform float gain = 0.9;
varying vec2 v_q;
float wave(vec2 q) { float k = smoothstep(0.0, 0.5, q.x); return k * (sin(q.x * 9.0 - TIME * 2.1 * g_wind + q.y * 1.3) * 1.7 + sin(q.x * 17.0 - TIME * 3.4 * g_wind - q.y * 2.0) * 0.55); }
void vertex() {
	v_q = UV; vec2 e = vec2(0.02, 0.0); float a = wave(UV); VERTEX.z += a; VERTEX.y -= UV.x * UV.x * 3.4 + 0.2 * a; VERTEX.x *= 0.96;
	NORMAL = normalize(vec3(-(wave(UV + e) - a) / (0.02 * 32.0), (wave(UV + e.yx) - a) / (0.02 * 21.3), 1.0));
}
vec3 lin3(vec3 c) { return pow(c, vec3(2.2)); }
void fragment() {
	vec3 c = v_q.y < 0.3333 ? vec3(1.0, 0.6, 0.2) : v_q.y < 0.6667 ? vec3(0.96) : vec3(0.07, 0.53, 0.03);
	vec2 p = (v_q - 0.5) * vec2(32.0, 21.3); float r = length(p) / 3.15; float w = fwidth(r) + 0.004; float s = 0.0;
	if (r < 1.05) { float a = fract(atan(p.y, p.x) / TAU * 24.0) - 0.5; float d = (0.5 - abs(a)) * TAU / 24.0 * r; s = max(smoothstep(w, -w, abs(r - 0.94) - 0.055), smoothstep(w, -w, r - 0.17)); s = max(s, smoothstep(w, -w, d - 0.022) * step(r, 0.95)); }
	c = mix(c, vec3(0.0, 0.0, 0.5), s); ALBEDO = lin3(c) * gain; ROUGHNESS = 0.85; SPECULAR = 0.05; if (!FRONT_FACING) NORMAL = -NORMAL;
	BACKLIGHT = ALBEDO * 0.45 * gain; EMISSION = ALBEDO * g_night * 0.16 / gain;
}
