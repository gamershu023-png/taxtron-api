shader_type spatial;
uniform sampler2D s_sky : filter_linear_mipmap;
uniform float far = 700.0;
varying vec3 v_w;
void vertex() { v_w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
float w(vec2 p) { return sin(p.x * 1.7 + TIME * 0.9) + sin(p.y * 2.3 - TIME * 1.1) + sin((p.x + p.y) * 3.1 + TIME * 1.7) * 0.5 + sin((p.x * 0.8 - p.y) * 5.3 - TIME * 2.0) * 0.3; }
void fragment() { if (distance(v_w, CAMERA_POSITION_WORLD) > far) discard; vec2 p = v_w.xz; float e = 0.15; vec3 n = normalize(vec3((w(p) - w(p + vec2(e, 0.0))) * 0.05, 1.0, (w(p) - w(p + vec2(0.0, e))) * 0.05)); NORMAL = normalize((VIEW_MATRIX * vec4(n, 0.0)).xyz); ALBEDO = vec3(0.05, 0.075, 0.045); ROUGHNESS = 0.16; SPECULAR = 0.42; METALLIC = 0.0; }
