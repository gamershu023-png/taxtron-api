shader_type sky;
uniform sampler2D s_pano : filter_linear, repeat_enable;
uniform float turn = 0.0; uniform float gain = 1.0; uniform vec3 tint = vec3(1.0); uniform vec3 haze = vec3(0.6); uniform float haze_k = 0.5; uniform float soft = 0.0;   // the simple renderer has a hard film curve: paler sky
void sky() { vec3 d = EYEDIR; vec2 uv = vec2(fract(atan(d.x, -d.z) / TAU + 0.5 - turn / TAU), min(acos(clamp(d.y, -1.0, 1.0)) / PI, 0.492)); vec3 c = textureLod(s_pano, uv, 0.0).rgb; c = c * c * 6.0 * gain * tint; c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))) * vec3(1.05, 1.12, 1.25) + vec3(0.035, 0.065, 0.10) * gain, soft); float h = smoothstep(0.16, 0.0, EYEDIR.y); COLOR = mix(c, haze, h * haze_k); }
