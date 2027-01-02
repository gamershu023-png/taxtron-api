shader_type spatial;
render_mode cull_disabled, depth_prepass_alpha;
uniform sampler2D s_leaf : filter_linear_mipmap;
uniform sampler2D s_leafn : filter_linear_mipmap;
uniform sampler2D s_cover : filter_linear;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
global uniform float g_wind;
global uniform float g_night;
varying float v_pool; varying float v_ao; varying vec3 v_c;
void vertex() {
	v_ao = CUSTOM0.a; vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; v_pool = g_night * textureLod(s_cover, (w.xz + HALF) / (2.0 * HALF), 0.0).a * smoothstep(7.5, 1.0, w.y); float cl = sin(w.x * 1.9 + 1.3 * sin(w.y * 1.4)) * sin(w.y * 2.3 + w.z * 0.7) * sin(w.z * 1.7 + 0.8); v_c = COLOR.rgb * CUSTOM0.rgb * (1.0 + 0.34 * cl) * mix(vec3(1.0), vec3(1.14, 1.02, 0.78), clamp(0.5 + cl, 0.0, 1.0) * 0.5); float t = TIME * 1.3, a = clamp(VERTEX.y * 0.018, 0.0, 0.16) * g_wind;
	VERTEX += vec3(sin(t + w.x * 0.35), 0.35 * sin(t * 2.3 + w.z * 1.7), cos(t * 0.8 + w.z * 0.3)) * a + vec3(sin(t * 4.1 + w.x * 3.0 + w.y * 2.0)) * 0.012 * g_wind;
}
void fragment() {
	vec4 c = lin(texture(s_leaf, UV)); vec2 dx = dFdx(UV) * 2048.0, dy = dFdy(UV) * 1024.0; float l = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 0.0001));
	vec3 fn = normalize(cross(dFdx(VERTEX), dFdy(VERTEX))); float side = smoothstep(0.06, 0.34, abs(dot(fn, VIEW)));      // a cluster seen from its edge would be a spike: thin it out
	ALPHA = clamp((c.a * (1.0 + max(l, 0.0) * 0.13) * mix(0.35, 1.0, side) - 0.42) / max(fwidth(c.a), 0.0001) + 0.5, 0.0, 1.0); ALPHA_SCISSOR_THRESHOLD = 0.5;
	float lum = dot(c.rgb, vec3(0.3, 0.6, 0.1)); vec3 g = c.rgb * clamp(0.45 + lum * 5.5, 0.5, 1.5); ALBEDO = g * v_c * mix(0.28, 1.12, v_ao * v_ao); ROUGHNESS = 0.62; SPECULAR = 0.25; AO = mix(0.2, 1.0, v_ao); AO_LIGHT_AFFECT = 0.45;
	EMISSION = ALBEDO * vec3(1.0, 0.74, 0.42) * v_pool * 1.3;
	if (!FRONT_FACING) NORMAL = -NORMAL;
	BACKLIGHT = c.rgb * vec3(0.55, 0.62, 0.20) * v_ao;
}
