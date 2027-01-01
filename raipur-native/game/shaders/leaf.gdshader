shader_type spatial;
render_mode cull_disabled, depth_prepass_alpha;
uniform sampler2D s_leaf : filter_linear_mipmap;
uniform sampler2D s_leafn : filter_linear_mipmap;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
global uniform float g_wind;
global uniform float g_night;
varying float v_ao; varying vec3 v_c;
void vertex() {
	v_ao = CUSTOM0.a; v_c = COLOR.rgb * CUSTOM0.rgb; vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float t = TIME * 1.3, a = clamp(VERTEX.y * 0.018, 0.0, 0.16) * g_wind;
	VERTEX += vec3(sin(t + w.x * 0.35), 0.35 * sin(t * 2.3 + w.z * 1.7), cos(t * 0.8 + w.z * 0.3)) * a + vec3(sin(t * 4.1 + w.x * 3.0 + w.y * 2.0)) * 0.012 * g_wind;
}
void fragment() {
	vec4 c = lin(texture(s_leaf, UV)); vec2 dx = dFdx(UV) * 2048.0, dy = dFdy(UV) * 1024.0; float l = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 0.0001));
	ALPHA = clamp((c.a * (1.0 + max(l, 0.0) * 0.28) - 0.42) / max(fwidth(c.a), 0.0001) + 0.5, 0.0, 1.0); ALPHA_SCISSOR_THRESHOLD = 0.5;
	ALBEDO = c.rgb * v_c * mix(0.5, 1.1, v_ao); ROUGHNESS = 0.62; SPECULAR = 0.25; AO = mix(0.35, 1.0, v_ao); AO_LIGHT_AFFECT = 0.45;
	if (!FRONT_FACING) NORMAL = -NORMAL;
	BACKLIGHT = c.rgb * vec3(0.55, 0.62, 0.20) * v_ao;
}
