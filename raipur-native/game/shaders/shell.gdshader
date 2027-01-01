shader_type spatial;
render_mode cull_back;
#include "res://shaders/surf.gdshaderinc"
varying flat int v_l; varying vec3 v_col; varying float v_top; varying vec3 v_w; varying flat float v_up;
void vertex() {
	v_l = int(UV2.y + 0.5); v_top = UV2.x; v_col = pow(CUSTOM0.rgb, vec3(2.2)); v_w = VERTEX; v_up = NORMAL.y;
	vec3 t = abs(NORMAL.y) < 0.72 ? normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL)) : vec3(1.0, 0.0, 0.0); TANGENT = t; BINORMAL = normalize(cross(NORMAL, t));
}
void fragment() {
	vec3 a, nr; tiled(v_l, UV, v_col, a, nr); float ro = nr.b, ao = 1.0;
	float n = texture(s_alb, vec3(v_w.xz * 0.021 + v_w.y * 0.013, 2.0)).g, streak = texture(s_alb, vec3(vec2((v_w.x + v_w.z) * 0.16, v_w.y * 0.012), 2.0)).r;
	if (abs(v_up) < 0.5) {
		float rain = smoothstep(2.4, 0.0, v_top) * smoothstep(0.80, 0.55, streak) * 0.75 + smoothstep(0.5, 0.0, v_top) * 0.35;      // black monsoon stains from the top edge
		a = mix(a, a * vec3(0.42, 0.40, 0.37), clamp(rain, 0.0, 0.8));
		float mud = smoothstep(1.0, 0.05, v_w.y + (n - 0.6) * 1.4); a = mix(a, vec3(0.20, 0.135, 0.085), mud * 0.5);                       // dust splashed up from the ground
		ao = mix(0.45, 1.0, smoothstep(0.0, 1.5, v_w.y)); a *= 0.90 + 0.25 * (n - 0.5);
	} else if (v_up > 0.5) { a *= 0.75 + 0.6 * (n - 0.45); ao = 0.9; } else ao = 0.55;
	ALBEDO = a; NORMAL_MAP = unpack_n(nr, 1.0) * 0.5 + 0.5; ROUGHNESS = ro; SPECULAR = 0.3; AO = ao; AO_LIGHT_AFFECT = 0.3;
}
