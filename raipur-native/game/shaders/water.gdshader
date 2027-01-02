shader_type spatial;
render_mode ambient_light_disabled, shadows_disabled;
// lakes and rivers: the sky picture itself is mirrored in small waves, the houses on the shore as a soft dark band, lamps as long shaking lines
uniform sampler2D s_sky : filter_linear, repeat_enable;
uniform sampler2D s_n : filter_linear_mipmap, repeat_enable;
uniform float far = 700.0;
uniform float turn = 0.0; uniform float gain = 1.0; uniform vec3 haze = vec3(0.6); uniform float soft = 0.0; uniform vec3 shore = vec3(0.2); uniform vec3 body = vec3(0.02);
uniform vec4 lamps[16]; uniform int count = 0;
global uniform float g_night; global uniform float g_wet;
varying vec3 v_w;
void vertex() { v_w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
vec3 sky(vec3 d) { vec2 uv = vec2(fract(atan(d.x, -d.z) / TAU + 0.5 - turn / TAU), 0.001 + min(acos(clamp(d.y, -1.0, 1.0)) / PI, 0.492) * 2.0); vec3 c = textureLod(s_sky, uv, 0.0).rgb; c = min(c * c * 6.0, vec3(2.5)) * gain; c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))) * vec3(1.05, 1.12, 1.25) + vec3(0.035, 0.065, 0.10) * gain, soft); return mix(c, haze, smoothstep(0.16, 0.0, d.y) * 0.75); }
void fragment() {
	vec3 e = CAMERA_POSITION_WORLD - v_w; float dist = length(e); if (dist > far) discard; e /= dist;
	vec2 p = v_w.xz; vec2 a = texture(s_n, p * 0.083 + TIME * vec2(0.011, 0.007)).xy + texture(s_n, mat2(vec2(0.80, 0.60), vec2(-0.60, 0.80)) * p * 0.221 - TIME * vec2(0.019, -0.012)).xy - 1.0;
	float calm = texture(s_n, p * 0.0061 + TIME * 0.0006).x; a *= mix(0.16, 0.52, smoothstep(0.40, 0.62, calm)) * (1.0 + 0.8 * g_wet);
	a *= 1.0 / (1.0 + dist * 0.006);
	vec3 n = normalize(vec3(a.x, 1.0, a.y)); vec3 r = reflect(-e, n); r.y = abs(r.y) + 0.012; r = normalize(r); float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, e), 0.0, 1.0), 5.0); f = min(f, 0.82);
	vec3 c = mix(sky(r), shore, smoothstep(0.125, 0.03, r.y) * 0.72); vec3 l = vec3(0.0);
	for (int i = 0; i < count; i++) { vec3 h = lamps[i].xyz - v_w; float d = length(h); h = h / d + e; vec2 t = h.xz / h.y - a; l += exp(-dot(t, t) * 260.0) * lamps[i].w * smoothstep(0.0, 6.0, d) / (1.0 + d * 0.010) * vec3(1.0, 0.70, 0.38); }
	NORMAL = normalize((VIEW_MATRIX * vec4(n, 0.0)).xyz); ALBEDO = vec3(0.035, 0.055, 0.035); ROUGHNESS = 0.13; SPECULAR = 0.42; METALLIC = 0.0;
	EMISSION = c * f + body * (1.0 - f) + l * (0.25 + 0.75 * f) * 1.25;
}
