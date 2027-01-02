shader_type spatial;
render_mode cull_disabled, specular_disabled;
// people far away in the stadium's seats: UV.x says which part of the body, INSTANCE_CUSTOM = phase, skin, trousers, liveliness
global uniform float g_night;
uniform float joy = 0.0;
varying vec3 c;
void vertex() {
	float w = INSTANCE_CUSTOM.x; float up = joy * step(1.0 - joy * 0.8, INSTANCE_CUSTOM.w);
	c = UV.x < 0.25 ? COLOR.rgb : UV.x < 0.5 ? mix(vec3(0.15, 0.075, 0.045), vec3(0.42, 0.24, 0.15), INSTANCE_CUSTOM.y) : UV.x < 0.75 ? vec3(0.02) : mix(vec3(0.03, 0.035, 0.05), vec3(0.25, 0.21, 0.16), INSTANCE_CUSTOM.z);
	VERTEX.y += up * (0.16 + 0.16 * abs(sin(TIME * 7.0 + w * 6.28)));
	if (UV.y > 0.5) { VERTEX.y += up * 0.62; VERTEX.x *= 1.0 - 0.15 * up; }
	VERTEX.x += 0.02 * sin(TIME * 0.9 + w * 30.0) * VERTEX.y;
}
void fragment() { ALBEDO = c; ROUGHNESS = 0.95; EMISSION = c * 0.55 * g_night; }
