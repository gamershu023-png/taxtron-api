shader_type spatial;
uniform sampler2D s_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform float metal = 0.0; uniform float rough = 0.6; uniform vec3 tint = vec3(1.0);
varying float v_ao;
void vertex() { v_ao = CUSTOM0.a; }
void fragment() { vec3 c = texture(s_tex, UV).rgb * tint; ALBEDO = c * mix(0.6, 1.0, v_ao); ROUGHNESS = rough; METALLIC = metal; AO = v_ao; }
