shader_type sky;
uniform sampler2D s_pano : filter_linear, repeat_enable;      // the upper half of the sky
uniform float turn = 0.0; uniform float gain = 1.0; uniform vec3 tint = vec3(1.0); uniform vec3 haze = vec3(0.6); uniform float haze_k = 0.5; uniform float soft = 0.0;   // the simple renderer has a hard film curve: paler sky
global uniform float g_night;
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
// one star in some cells of a cube around us, a few pixels wide, weaker near the haze
vec3 stars(vec3 d) {
	vec3 a = abs(d); vec2 f; float s; if (a.y > a.x && a.y > a.z) { f = d.xz / a.y; s = 1.0; } else if (a.x > a.z) { f = d.yz / a.x; s = 2.0 + step(0.0, d.x); } else { f = d.xy / a.z; s = 4.0 + step(0.0, d.z); }
	f *= 46.0; vec2 i = floor(f); float h = hash(vec3(i, s * 17.0)); if (h < 0.72) return vec3(0.0);
	vec2 o = 0.25 + 0.5 * vec2(hash(vec3(i, s + 31.0)), hash(vec3(i, s + 67.0))); float b = pow((h - 0.72) / 0.28, 5.0); float r = length(fract(f) - o);
	return mix(vec3(1.0, 0.86, 0.72), vec3(0.78, 0.88, 1.0), fract(h * 91.0)) * smoothstep(0.045 + 0.035 * b, 0.0, r) * (0.22 + 1.6 * b) * smoothstep(0.04, 0.45, d.y);
}
void sky() { vec3 d = EYEDIR; vec2 uv = vec2(fract(atan(d.x, -d.z) / TAU + 0.5 - turn / TAU), 0.001 + min(acos(clamp(d.y, -1.0, 1.0)) / PI, 0.492) * 2.0); vec3 c = textureLod(s_pano, uv, 0.0).rgb; c = c * c * 6.0 * gain * tint; c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))) * vec3(1.05, 1.12, 1.25) + vec3(0.035, 0.065, 0.10) * gain, soft); if (g_night > 0.5 && !AT_CUBEMAP_PASS) c += stars(d) * 0.55; float h = smoothstep(0.16, 0.0, EYEDIR.y); COLOR = mix(c, haze, h * haze_k); }
