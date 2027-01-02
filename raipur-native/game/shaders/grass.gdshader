shader_type spatial;
render_mode cull_disabled, depth_prepass_alpha;
// Dry grass round the camera: a square of tufts that repeats, so it is always here and costs one draw. The ground maps say where it may grow.
uniform sampler2D s_leaf : filter_linear_mipmap;
uniform sampler2D s_leafn : filter_linear_mipmap;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
uniform sampler2D s_sdf : filter_linear;
uniform sampler2D s_cover : filter_linear;
uniform sampler2D s_shade : filter_linear;
uniform float half_size = 520.0;
uniform float size = 40.0;
global uniform float g_wind;
global uniform float g_night;
varying float v_pool; varying float v_h; varying float v_ao; varying vec3 v_c;
void vertex() {
	vec4 r = INSTANCE_CUSTOM; vec2 cam = CAMERA_POSITION_WORLD.xz, p = r.xy * size; p += size * floor((cam - p) / size + 0.5); vec2 m = (p + half_size) / (2.0 * half_size);
	float road = (textureLod(s_sdf, m, 0.0).r - 0.5) * 8.0; vec4 cv = textureLod(s_cover, m, 0.0); float cell = fract(sin(dot(floor(p * 7.0), vec2(12.99, 78.23))) * 43758.5);
	float k = smoothstep(0.0, 0.25, cv.r * 1.05 + 0.10 + 2.2 * (cv.b - 0.5) + 0.35 * sin(p.x * 0.55 + 1.7 * sin(p.y * 0.31)) * sin(p.y * 0.63) - cell) * step(road, -2.3) * step(cv.g, 0.35) * step(textureLod(s_shade, m, 0.0).r, 0.72);   // not on roads, footpaths, paving or against walls
	k *= smoothstep(0.5, 0.36, distance(cam, p) / size) * mix(0.35, 1.15, r.z * r.z); float a = r.w * 6.283; mat2 rot = mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a)));
	v_h = clamp(VERTEX.y / 0.24, 0.0, 1.0); VERTEX.xz = rot * VERTEX.xz; NORMAL.xz = rot * NORMAL.xz; float t = TIME * 1.3; VERTEX *= k; VERTEX.xz += vec2(sin(t + p.x * 0.35), cos(t * 0.8 + p.y * 0.3)) * VERTEX.y * 0.10 * g_wind + p; if (k < 0.02) VERTEX = vec3(p.x, -5.0, p.y);
	v_pool = cv.a; v_ao = mix(0.55, 1.0, clamp(UV.y > 0.0 ? CUSTOM0.a : 1.0, 0.0, 1.0)); v_c = mix(vec3(0.44, 0.33, 0.17), vec3(0.24, 0.26, 0.10), smoothstep(0.35, 0.9, cv.r + 0.3 * (r.z - 0.5))) * mix(0.7, 1.15, fract(cell * 7.3));
}
void fragment() {
	vec4 c = lin(texture(s_leaf, UV)); vec2 dx = dFdx(UV) * 2048.0, dy = dFdy(UV) * 1024.0; float l = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 0.0001));
	ALPHA = clamp((c.a * (1.0 + max(l, 0.0) * 0.06) - 0.42) / max(fwidth(c.a), 0.0001) + 0.5, 0.0, 1.0); ALPHA_SCISSOR_THRESHOLD = 0.5;
	vec3 a = v_c * clamp(0.55 + 2.2 * c.g, 0.55, 1.5); ALBEDO = a * mix(0.62, 1.05, v_h); ROUGHNESS = 0.9; SPECULAR = 0.12; AO = mix(0.7, 1.0, v_h); AO_LIGHT_AFFECT = 0.4;
	NORMAL = normalize(mix(NORMAL, (VIEW_MATRIX * vec4(0.0, 1.0, 0.0, 0.0)).xyz, 0.75));
	BACKLIGHT = a * 0.35 * v_h; EMISSION = a * vec3(1.0, 0.74, 0.42) * v_pool * g_night * 2.2;
}
