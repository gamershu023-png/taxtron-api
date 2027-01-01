shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never, shadows_disabled, fog_disabled, cull_disabled;
// Soft dark patch under vehicles and people, used only where real shadows are switched off.
void fragment() { vec2 d = abs(UV - 0.5) * 2.0; float k = clamp(1.0 - length(pow(d, vec2(1.5))), 0.0, 1.0); k = smoothstep(0.0, 0.55, k); ALBEDO = vec3(0.02, 0.017, 0.014); ALPHA = 0.6 * k; }
