shader_type spatial;
render_mode cull_back;
#include "res://shaders/surf.gdshaderinc"
uniform sampler2D s_sdf : filter_linear_mipmap_anisotropic;
uniform sampler2D s_shade : filter_linear_mipmap;
uniform sampler2D s_cover : filter_linear_mipmap;
#ifdef BALLAST
uniform sampler2D s_ball : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D s_ball_n : filter_linear_mipmap, repeat_enable;
#endif
uniform float half_size = 520.0;
varying flat int v_l; varying vec3 v_col; varying vec3 v_w; varying flat float v_up;
void vertex() { v_l = int(UV2.y + 0.5); v_col = pow(CUSTOM0.rgb, vec3(2.2)); v_w = VERTEX; v_up = NORMAL.y;
	vec3 t = abs(NORMAL.y) < 0.72 ? normalize(cross(vec3(0.0, 1.0, 0.0), NORMAL)) : vec3(1.0, 0.0, 0.0); TANGENT = t; BINORMAL = normalize(cross(NORMAL, t)); }
void fragment() {
	vec2 m = (v_w.xz + half_size) / (2.0 * half_size); vec3 sh = texture(s_shade, m).rgb; vec4 cv = texture(s_cover, m); float ao = 1.0 - 0.72 * sh.r; vec3 a, nr; float ro; float sp = 0.3;
#ifdef BALLAST
	if (v_l == 16) {                                                                  // crushed stone under the tracks, oil and rust in places
		vec2 uv = v_w.xz * 0.42; a = lin(texture(s_ball, uv)).rgb; float big = lin(texture(s_alb, vec3(v_w.xz * 0.05, 2.0))).g;
		a *= mix(vec3(0.84, 0.77, 0.70), vec3(0.55, 0.50, 0.46), smoothstep(0.75, 0.5, big)); nr = vec3(0.5, 0.5, 0.9); ro = 0.95; sp = 0.15;
#ifdef NORMALS
		nr.rg = texture(s_ball_n, uv).rg;
#endif
	} else
#endif
	if (v_l == 17) {                                                                  // sand of a river bed: grains, small ripples, grass creeping in from the bank
		vec2 uv = v_w.xz; vec3 g, gn; tiled(15, uv * 0.8, vec3(1.0), g, gn); float big = lin(texture(s_alb, vec3(uv * 0.05, 2.0))).g; float l = dot(g, vec3(0.4, 0.4, 0.2));
		a = v_col * (0.78 + 1.1 * (l - 0.14)) * (0.80 + 0.45 * (big - 0.25)); float rip = sin(uv.x * 7.0 + 3.0 * sin(uv.y * 1.3 + big * 6.0) + uv.y * 2.0); float rk = smoothstep(-2.0, -4.0, v_w.y) * smoothstep(0.2, 0.5, big); a *= 1.0 + 0.07 * rip * rk; vec3 mid = lin(texture(s_alb, vec3(uv * 0.21, 2.0))).rgb; a *= 0.80 + 0.42 * smoothstep(0.15, 0.65, mid.g); a = mix(a, a * vec3(0.66, 0.62, 0.58), smoothstep(0.55, 0.30, big) * 0.55); rip *= 0.35 * rk * smoothstep(45.0, 8.0, distance(v_w, CAMERA_POSITION_WORLD)); a *= 0.86; nr = vec3(0.5 + 0.05 * rip, gn.g, 0.92); ro = 0.95; sp = 0.2;
		vec3 gr, gn2; tiled(6, uv, vec3(1.0), gr, gn2); a = mix(a, gr, smoothstep(-3.4, -0.6, v_w.y) * smoothstep(0.35, 0.75, big + 0.45 * l + 0.2) * 0.8);
	} else
	if (v_l > 0) { tiled(v_l, UV, v_col, a, nr); ro = nr.b; if (v_l == 4) a *= 0.8 + 0.5 * (cv.b - 0.4); if (abs(v_up) < 0.5) ao *= 0.7; if (v_l == 7) { vec3 rd, rn2; tiled(14, v_w.xz, vec3(0.42), rd, rn2); float wn = lin(texture(s_alb, vec3(v_w.xz * 0.11, 2.0))).g; a = mix(v_col * 0.72, rd, clamp(smoothstep(0.86, 0.66, wn) * 0.8 + sh.g * 0.35 + 0.12, 0.0, 0.92)); nr = rn2; ro = 0.8; } }
	else {
		float d = (texture(s_sdf, m).r - 0.5) * 8.0;                                     // metres inside the road's edge
		vec3 soil, sn, road, rn; vec2 uv = v_w.xz;
		tiled(15, uv, vec3(1.0), soil, sn); vec3 big = lin(texture(s_alb, vec3(uv * 0.037, 2.0))).rgb; soil *= 0.72 + 0.65 * (big.g - 0.35); soil = mix(soil, soil * vec3(1.08, 0.90, 0.76), smoothstep(0.45, 0.75, cv.b));
		vec3 gr, gn; tiled(6, uv, vec3(1.0), gr, gn); float gk = smoothstep(0.30, 0.62, cv.r + (sn.r - 0.5) * 0.9 + (big.r - 0.75) * 0.7); gr *= mix(vec3(1.0), vec3(0.72, 0.95, 0.55), smoothstep(0.7, 1.0, cv.r)); soil = mix(soil, gr, gk * (0.45 + 0.4 * sn.r)); sn = mix(sn, gn, gk);
		vec3 pv, pn; tiled(2, uv, vec3(0.50, 0.465, 0.41), pv, pn); float pk = smoothstep(0.35, 0.65, cv.g + (sn.g - 0.5) * 0.3); soil = mix(soil, pv, pk); sn = mix(sn, pn, pk);
		tiled(14, uv, vec3(1.0), road, rn); vec3 rb = lin(texture(s_alb, vec3(uv * 0.06, 2.0))).rgb;
		road = mix(road, vec3(0.115, 0.108, 0.098), 0.45) * (0.80 + 0.7 * (rb.g - 0.5)); road *= 1.0 - 0.20 * sh.g; road = mix(road, road * 0.72, smoothstep(0.72, 0.62, rb.r) * 0.6);
		float edge = smoothstep(1.5, 0.1, d + (rb.g - 0.7) * 1.6); road = mix(road, soil * 0.9, edge * 0.62 * (1.0 - 0.5 * sh.b));                     // dust lies along the edges
		float k = smoothstep(-0.10, 0.16, d + (rn.r - 0.5) * 0.5 + (big.g - 0.78) * 1.1 * (1.0 - sh.b)); a = mix(soil, road, k); nr = mix(sn, rn, k); ro = mix(0.95, nr.b * 0.95, k);
		float dash = 0.0;
#ifdef NORMALS
		float pud = g_wet * smoothstep(0.58, 0.70, 1.0 - big.g + 0.25 * sh.r) * (1.0 - gk); ro = mix(ro, 0.05, pud); nr = mix(nr, vec3(0.5, 0.5, 0.05), pud); a *= 1.0 - 0.45 * pud; sp = mix(0.3, 0.6, pud);
#endif
	}
	a *= 1.0 - 0.38 * g_wet; ro = mix(ro, ro * 0.45, g_wet);
	ALBEDO = a * mix(0.75, 1.0, ao); NORMAL_MAP = unpack_n(nr, 1.0) * 0.5 + 0.5; ROUGHNESS = ro; SPECULAR = sp; AO = ao; AO_LIGHT_AFFECT = 0.3; float lp = mix(cv.a, max(cv.a, 0.28) * 1.9, smoothstep(3.0, 5.5, v_w.y) * step(0.7, v_up)); EMISSION = a * vec3(1.0, 0.74, 0.42) * lp * g_night * 2.6;      // the deck of a flyover has only its own lamps
}
