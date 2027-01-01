shader_type spatial;
render_mode cull_back, specular_disabled;
// The country beyond the map, seen from the aeroplane: parcels of fields, hedges and dry land. Only a big flat sheet.
varying vec2 w;
float h1(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float no(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
void vertex() { w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xz; }
void fragment() {
	vec2 q = mat2(vec2(0.90, 0.43), vec2(-0.43, 0.90)) * w + 22.0 * vec2(no(w * 0.004), no(w * 0.004 + 9.0)); float row = floor(q.y / 64.0); vec2 c = vec2(floor((q.x + h1(vec2(row, 3.0)) * 90.0) / 88.0), row); vec2 f = vec2(fract((q.x + h1(vec2(row, 3.0)) * 90.0) / 88.0) * 88.0, fract(q.y / 64.0) * 64.0);
	float k = h1(c + 7.0), px = max(fwidth(q.x), fwidth(q.y)); vec3 a = vec3(0.155, 0.125, 0.045);
	if (k > 0.45) a = vec3(0.100, 0.120, 0.035); if (k > 0.66) a = vec3(0.125, 0.065, 0.035); if (k > 0.80) a = vec3(0.060, 0.100, 0.026); if (k > 0.92) a = vec3(0.210, 0.165, 0.085);
	a = mix(vec3(0.130, 0.112, 0.040), a, smoothstep(0.30, 0.55, no(w * 0.0035 + 40.0)) * 0.85); a *= 0.86 + 0.28 * no(w * 0.05);
	float e = min(min(f.x, 88.0 - f.x), min(f.y, 64.0 - f.y)); a = mix(a, vec3(0.040, 0.062, 0.020), (1.0 - smoothstep(1.2, 2.2 + px, e)) * 0.7 * step(0.35, no(w * 0.03)) * smoothstep(14.0, 4.0, px));
	ALBEDO = a; ROUGHNESS = 1.0;
}
