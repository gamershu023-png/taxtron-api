shader_type spatial;
render_mode cull_disabled, unshaded, shadows_disabled;
void vertex() { // ribbons that face the camera and never get thinner than about a pixel
	vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; vec3 v = CAMERA_POSITION_WORLD - w; float d = length(v); vec3 s = normalize(cross(NORMAL, v)); VERTEX += s * UV.x * max(0.011, d * 0.00055); COLOR.a = clamp(0.011 / (d * 0.00055), 0.25, 1.0);
}
void fragment() { ALBEDO = vec3(0.018); ALPHA = COLOR.a; }
