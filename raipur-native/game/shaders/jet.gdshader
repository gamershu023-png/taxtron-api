shader_type spatial;
render_mode cull_disabled, depth_draw_never, shadows_disabled, ambient_light_disabled, unshaded;
// one water jet: a card that turns to the camera, a thin stem that opens into falling spray
global uniform float g_night;
varying vec2 v_k;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
void vertex() {
	v_k = INSTANCE_CUSTOM.xy; vec3 at = MODEL_MATRIX[3].xyz; float sx = length(MODEL_MATRIX[0].xyz), sy = length(MODEL_MATRIX[1].xyz); sy *= 0.72 + 0.28 * sin(TIME * 0.7 + v_k.x * 9.0 + v_k.y * 3.0);
	vec3 d = normalize(vec3(CAMERA_POSITION_WORLD.x - at.x, 0.0, CAMERA_POSITION_WORLD.z - at.z)); vec3 s = vec3(d.z, 0.0, -d.x); VERTEX = (VIEW_MATRIX * vec4(at + s * VERTEX.x * sx + vec3(0.0, VERTEX.y * sy, 0.0), 1.0)).xyz; POSITION = PROJECTION_MATRIX * vec4(VERTEX, 1.0);
}
void fragment() {
	float y = 1.0 - UV.y; float x = abs(UV.x - 0.5) * 2.0; float stem = 0.07 + 0.10 * y; float up = smoothstep(stem, stem * 0.3, x);
	float wide = 0.16 + 0.8 * pow(sin(clamp(1.0 - y, 0.0, 1.0) * 1.57), 0.55) * (1.0 - 0.3 * (1.0 - y)); float fall = smoothstep(wide, wide * 0.4, x) * smoothstep(1.0, 0.86, y);
	float a = up * (0.55 + 0.45 * n2(vec2(UV.x * 30.0, y * 7.0 - TIME * 7.0))) * smoothstep(1.0, 0.9, y) + fall * 0.55 * smoothstep(0.35, 0.85, n2(vec2(UV.x * 22.0, y * 9.0 + TIME * 5.0 + v_k.x * 30.0)) * 0.7 + 0.3 * n2(vec2(UV.x * 60.0, y * 26.0 + TIME * 9.0)));
	vec3 glow = 0.5 + 0.5 * cos(TIME * 0.4 + v_k.y * 2.5 + vec3(0.0, 2.1, 4.2)); ALBEDO = mix(vec3(0.85, 0.9, 0.95), glow * (1.3 - 0.6 * y), g_night); ALPHA = clamp(a, 0.0, 1.0) * 0.8 * smoothstep(0.0, 0.04, y);
}
