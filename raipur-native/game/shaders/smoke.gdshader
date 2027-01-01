shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
// Smoke and steam over chimneys: every puff is one square of a single multimesh. Custom data: size, kind (0 smoke, 1 steam, 2 brown), age offset, turn.
uniform vec3 light = vec3(1.0); uniform float amount = 1.0; uniform sampler2D noise : filter_linear_mipmap, repeat_enable;
varying vec4 c; varying float age; varying float kind;
void vertex() {
	float size = INSTANCE_CUSTOM.x; kind = INSTANCE_CUSTOM.y; float speed = kind == 1.0 ? 0.045 : 0.06; age = fract(TIME * speed + INSTANCE_CUSTOM.z);
	vec3 at = MODEL_MATRIX[3].xyz; float rise = kind == 1.0 ? 52.0 : 34.0;
	at += vec3(1.0, 0.0, 0.35) * (age * age * 62.0 + age * 14.0) * (kind == 1.0 ? 0.8 : 1.3); at.y += rise * (1.0 - exp(-age * 2.2)); at.x += sin(age * 9.0 + INSTANCE_CUSTOM.w) * size * 0.25;
	float r = size * (0.55 + age * (kind == 1.0 ? 1.7 : 3.6)); float a = INSTANCE_CUSTOM.w + age * 0.8; vec2 q = mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a))) * VERTEX.xy * r;
	vec3 right = INV_VIEW_MATRIX[0].xyz, up = INV_VIEW_MATRIX[1].xyz; POSITION = PROJECTION_MATRIX * VIEW_MATRIX * vec4(at + right * q.x + up * q.y, 1.0);
	c = vec4(kind == 1.0 ? vec3(0.95) : kind == 2.0 ? vec3(0.55, 0.42, 0.34) : vec3(0.62, 0.60, 0.58), smoothstep(0.0, 0.08, age) * pow(1.0 - age, 1.4) * (kind == 1.0 ? 0.72 : 0.55));
}
void fragment() {
	vec2 p = UV * 2.0 - 1.0; float d = 1.0 - dot(p, p); float n = texture(noise, UV * 0.35 + vec2(c.a * 0.1, kind * 0.3)).r; float a = smoothstep(0.0, 0.75, d + (n - 0.5) * 0.9);
	ALBEDO = c.rgb * light * (0.78 + 0.35 * n + 0.15 * (1.0 - UV.y)); ALPHA = clamp(a * c.a * amount, 0.0, 1.0);
}
