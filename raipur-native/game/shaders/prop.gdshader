shader_type spatial;
uniform sampler2D s_tex : filter_linear_mipmap, repeat_enable;
vec4 lin(vec4 c) { return vec4(c.rgb * (c.rgb * (c.rgb * 0.305306 + 0.682171) + 0.012523), c.a); }   // done here and not by the sampler: some phones and the emulator skip it for compressed pictures
uniform float metal = 0.0; uniform float rough = 0.6; uniform vec3 tint = vec3(1.0);
varying float v_ao;
void vertex() { v_ao = CUSTOM0.a; }
void fragment() { vec3 c = lin(texture(s_tex, UV)).rgb * tint; ALBEDO = c * mix(0.6, 1.0, v_ao); ROUGHNESS = rough; METALLIC = metal; AO = v_ao; }
