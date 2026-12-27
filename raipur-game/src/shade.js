// Shadows of the sun with a soft edge that grows with the distance to what throws it: sharp at a pole's foot, soft at the top of a building's shadow.
import * as THREE from 'three';
/** find: looks for what stands in the way; taps: looks for the edge. Replaces three.js's plain shadow lookup. */
export function softShadows(find, taps) {
  const c = THREE.ShaderChunk, a = c.shadowmap_pars_fragment, i = a.lastIndexOf('float getShadow( sampler2D shadowMap,'), j = a.indexOf('#endif', a.indexOf('return mix( 1.0, shadow, shadowIntensity );', i)); if (i < 0 || j < 0) return false;
  c.shadowmap_pars_fragment = a.slice(0, i) + `float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 p = shadowCoord.xyz / shadowCoord.w, dx = dFdx(p), dy = dFdy(p); p.z += shadowBias; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1. || p.z > 1.) return 1.;
    float det = dx.x * dy.y - dx.y * dy.x; vec2 sl = abs(det) > 1e-14 ? vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det : vec2(0.); sl = clamp(sl, vec2(-1.6), vec2(1.6));
    float a = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.2832, px = 1. / shadowMapSize.x, R = px * shadowMapSize.x * shadowRadius, b = 0., n = 0.;
    for (int i = 0; i < ${find}; i++) { float q = sqrt((float(i) + .5) / ${find}.) * R, g = a + float(i) * 2.39996; vec2 o = vec2(cos(g), sin(g)) * q; float z = textureLod(shadowMap, p.xy + o, 0.).r, e = p.z + dot(o, sl) - px * .35; if (z < e) { b += e - z; n += 1.; } }
    if (n < .5) return 1.; float r = clamp(b / n * shadowRadius * 14., px * 1.3, R), s = 0.;
    for (int i = 0; i < ${taps}; i++) { float q = sqrt((float(i) + .5) / ${taps}.) * r, g = a + 1.3 + float(i) * 2.39996; vec2 o = vec2(cos(g), sin(g)) * q; s += step(p.z + dot(o, sl) - px * .35, textureLod(shadowMap, p.xy + o, 0.).r); }
    vec2 f = abs(p.xy - .5) * 2.; return mix(1., mix(s / ${taps}., 1., smoothstep(.9, 1., max(f.x, f.y))), shadowIntensity); }
  ` + a.slice(j); return true;
}
/** Light of the photographed sky (HDRI) on every lit material: nine colours that say how bright it is from each side. Works on the lightest phones too. */
const sh = Array.from({ length: 9 }, () => new THREE.Vector3()), B = 'vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );';
/** All nine colours on Ultra; the four most important ones elsewhere. */
export const fineSky = () => { THREE.ShaderChunk.lights_pars_begin = '#define SKY_FINE\n' + THREE.ShaderChunk.lights_pars_begin; };
export const skyLight = (list, k) => sh.forEach((v, i) => v.fromArray(list[i]).multiplyScalar(k));
export const hasSkyLight = (() => {
  const c = THREE.ShaderChunk; if (!c.lights_fragment_begin.includes(B)) return false; for (const k of ['lambert', 'phong', 'toon', 'standard', 'physical']) THREE.ShaderLib[k].uniforms.skySH = { value: sh };
  c.lights_pars_begin += `\nuniform vec3 skySH[9]; vec3 skyIrr(vec3 n){ vec3 c = skySH[0] * .886227 + 1.023328 * (skySH[1] * n.y + skySH[2] * n.z + skySH[3] * n.x);
#ifdef SKY_FINE
c += .858086 * (skySH[4] * n.x * n.y + skySH[5] * n.y * n.z + skySH[7] * n.x * n.z) + skySH[6] * (.743125 * n.z * n.z - .247708) + .429043 * skySH[8] * (n.x * n.x - n.y * n.y);
#endif
return max(vec3(0.), c); }\n`;
  c.lights_fragment_begin = c.lights_fragment_begin.replace(B, B + '\nirradiance += skyIrr( ( vec4( geometryNormal, 0. ) * viewMatrix ).xyz );'); return true;
})();
