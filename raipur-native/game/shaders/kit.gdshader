shader_type spatial;
render_mode cull_back;
#include "res://shaders/surf.gdshaderinc"
uniform sampler2D s_cover : filter_linear_mipmap;
uniform float lights = 1.0;      // lamps that are on by day too
varying flat int v_l; varying flat float v_tint; varying vec3 v_col; varying float v_ao; varying flat vec2 v_cus; varying vec3 v_vt; varying vec3 v_w;
void vertex() {
	v_l = int(UV2.x + 0.5); v_tint = UV2.y; v_cus = INSTANCE_CUSTOM.xy; v_ao = v_l == 15 ? 0.85 : CUSTOM0.a;      // a sign is one flat face inside its frame: corner shade would blacken all of it
	vec3 c = CUSTOM0.rgb; v_col = pow(c, vec3(2.2)) * (v_tint == 1.0 ? pow(COLOR.rgb, vec3(2.2)) : vec3(1.0));
	vec3 t = abs(NORMAL.y) < 0.72 ? normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL)) : vec3(1.0, 0.0, 0.0); TANGENT = t; BINORMAL = normalize(cross(NORMAL, t));
	if (v_l == 14) { vec3 cam = (inverse(MODEL_MATRIX) * vec4(CAMERA_POSITION_WORLD, 1.0)).xyz; v_vt = VERTEX - cam; }
	vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; v_w = w;
}
void fragment() {
	vec3 a = v_col, nr = vec3(0.5, 0.5, 0.6), e = vec3(0.0); float ro = 0.8, me = 0.0, sp = 0.4, nk = 1.0;
	if (v_l < 14) { tiled(v_l, UV, v_col, a, nr); ro = nr.b; if (v_l == 7) ro = 0.45; if (v_l == 10 || v_l == 12) { me = 0.35; ro *= 0.75; }
		float low = smoothstep(0.9, 0.0, v_w.y); a *= 1.0 - 0.22 * low * v_ao; }
	else if (v_l == 14) { a = room(UV, v_vt * vec3(1.0, 1.0, 1.0), v_cus.y + v_cus.x * 0.13, e); e *= g_night; ro = 0.06; sp = 0.6; nk = 0.0; }
	else if (v_l == 15) { float i = v_cus.x; vec2 o = vec2(mod(i, 4.0), floor(i / 4.0)); a = lin(texture(s_sign, (o + clamp(UV, 0.004, 0.996)) / vec2(4.0, 12.0))).rgb; e = a * g_night * 1.15; ro = 0.4; nk = 0.0; }
	else if (v_l == 16) { float k = v_tint == 2.0 ? 0.25 + g_night * 1.2 : g_night; a = v_col * 0.8; e = v_col * k * 5.0 * lights; ro = 0.2; nk = 0.0; }
	else if (v_l == 17) { a = lin(texture(s_goods, vec2(UV.x, 1.0 - UV.y))).rgb * v_col; ro = 0.45; nk = 0.0; e = a * g_night * 0.9; }
	else if (v_l == 18) { me = 0.85; ro = 0.28; nk = 0.0; }
	else if (v_l == 19) { ro = 0.88; nk = 0.0; }
	else if (v_l == 20) { ro = 0.22; sp = 0.6; nk = 0.0; me = 0.1; }
	else if (v_l == 21) { ro = 0.05; sp = 0.75; nk = 0.0; }
	if (v_cus.x > 90.0) e += a * vec3(1.0, 0.70, 0.38) * g_night * 0.30 * smoothstep(40.0, 4.0, v_w.y) * (0.55 + 0.45 * v_ao);      // a landmark with flood lights
	e += a * vec3(1.0, 0.74, 0.42) * g_night * texture(s_cover, (v_w.xz + HALF) / (2.0 * HALF)).a * smoothstep(8.5, 1.5, v_w.y) * 1.3 * v_ao;
	ALBEDO = a * mix(0.55, 1.0, v_ao); NORMAL_MAP = nk > 0.0 ? unpack_n(nr, 1.0) * 0.5 + 0.5 : vec3(0.5, 0.5, 1.0); NORMAL_MAP_DEPTH = nk; ROUGHNESS = ro; METALLIC = me; SPECULAR = sp; EMISSION = e; AO = v_ao; AO_LIGHT_AFFECT = 0.25;
}
