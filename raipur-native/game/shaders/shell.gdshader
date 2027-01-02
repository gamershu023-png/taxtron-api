shader_type spatial;
render_mode cull_back;
#include "res://shaders/surf.gdshaderinc"
uniform sampler2D s_cover : filter_linear_mipmap;
float soft1(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i), hash1(i + vec2(1.0, 0.0)), f.x), mix(hash1(i + vec2(0.0, 1.0)), hash1(i + vec2(1.0, 1.0)), f.x), f.y); }
varying flat int v_l; varying vec3 v_col; varying float v_top; varying vec3 v_w; varying flat float v_up;
void vertex() {
	v_l = int(UV2.y + 0.5); v_top = UV2.x; v_col = pow(CUSTOM0.rgb, vec3(2.2)); v_w = VERTEX; v_up = NORMAL.y;
	vec3 t = abs(NORMAL.y) < 0.72 ? normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL)) : vec3(1.0, 0.0, 0.0); TANGENT = t; BINORMAL = normalize(cross(NORMAL, t));
}
void fragment() {
	vec3 a, nr; tiled(v_l, UV, v_col, a, nr); if (v_l == 1) { vec3 a2, n2; tiled(0, UV, v_col, a2, n2); float wk = smoothstep(0.60, 0.80, lin(texture(s_alb, vec3(v_w.xz * 0.045 + v_w.y * vec2(0.06, 0.05), 2.0))).g) * 0.75; a = mix(a, a2, 0.25 + wk); nr = mix(nr, n2, 0.25 + wk); } float ro = nr.b, ao = 1.0;
	float n = lin(texture(s_alb, vec3(v_w.xz * 0.021 + v_w.y * 0.013, 2.0))).g, streak = lin(texture(s_alb, vec3(vec2((v_w.x + v_w.z) * 0.16, v_w.y * 0.012), 2.0))).r;
	if (abs(v_up) < 0.5) {
		float rain = smoothstep(2.4, 0.0, v_top) * smoothstep(0.80, 0.55, streak) * 0.55 + smoothstep(0.35, 0.0, v_top) * 0.22;      // black monsoon stains from the top edge
		float al = dot(v_w.xz, vec2(1.0, 0.93)), fine = soft1(vec2(al * 5.5, v_w.y * 0.22)) * 0.6 + soft1(vec2(al * 15.0, v_w.y * 0.5 + 9.0)) * 0.4, run = 0.5 + 5.5 * pow(soft1(vec2(al * 0.8, 3.0)), 2.5);      // thin runs of very different length
		rain += smoothstep(run, run * 0.25, v_top) * smoothstep(0.44, 0.72, fine) * 0.62 * smoothstep(-0.1, 0.4, run - 0.7);
		a = mix(a, a * vec3(0.42, 0.40, 0.37), clamp(rain, 0.0, 0.8));
		float damp = smoothstep(0.5 + 1.3 * soft1(vec2(al * 0.55, 7.0)), 0.0, v_w.y) * (0.4 + 0.6 * fine); a = mix(a, a * vec3(0.66, 0.64, 0.58), damp * 0.6);
		float mud = smoothstep(1.0, 0.05, v_w.y + (n - 0.6) * 1.4); a = mix(a, vec3(0.20, 0.135, 0.085), mud * 0.38);                       // dust splashed up from the ground
		ao = mix(0.45, 1.0, smoothstep(0.0, 1.5, v_w.y)); a *= 0.90 + 0.25 * (n - 0.5);
	} else if (v_up > 0.5) { a *= 0.75 + 0.6 * (n - 0.45); ao = 0.9; } else ao = 0.55;
	ALBEDO = a; NORMAL_MAP = unpack_n(nr, 1.0) * 0.5 + 0.5; ROUGHNESS = ro; SPECULAR = 0.3; AO = ao; AO_LIGHT_AFFECT = 0.3; EMISSION = a * vec3(1.0, 0.74, 0.42) * g_night * texture(s_cover, (v_w.xz + HALF) / (2.0 * HALF)).a * smoothstep(8.5, 1.5, v_w.y) * 1.5;
}
