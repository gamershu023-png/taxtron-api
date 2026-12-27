// A flat mirror (planar reflection): the scene is drawn a second time from below the ground, for ponds, rivers and wet roads. Only on strong computers.
import * as THREE from 'three';
import { U } from './geo.js';
export class Mirror {
  constructor(ren, scene, water, hide) {
    Object.assign(this, { ren, scene, water, hide }); this.cam = new THREE.PerspectiveCamera(); this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.m = new THREE.Matrix4(); this.p = new THREE.Plane(); this.q = new THREE.Vector4(); this.v = new THREE.Vector3(); this.t = new THREE.Vector3(); this.ball = new THREE.Sphere(); this.look = new THREE.Frustum(); this.pools = null;
  }
  /** Height of the mirror to draw now, or null: the wet road in the rain, otherwise water in front of the camera and not far. */
  level(cam, y) {
    if (U.wet.value > .5) return y; this.pools ||= (() => { const a = []; this.scene.traverse((o) => { if (o.isMesh && o.material === this.water) { o.geometry.boundingSphere || o.geometry.computeBoundingSphere(); a.push(o); } }); return a; })();
    this.look.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const o of this.pools) if (o.visible && o.parent) { this.ball.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (this.ball.distanceToPoint(cam.position) < 60 && this.look.intersectsSphere(this.ball)) return .05; } return null;
  }
  draw(cam, y) {
    const R = this.ren, C = this.cam, h = this.level(cam, y); U.refK.value = 0; U.refT.value = null; if (h === null || cam.position.y < h + .2) return false; const s = R.getDrawingBufferSize(new THREE.Vector2()), w = s.x >> 1, H = s.y >> 1; if (this.rt.width !== w || this.rt.height !== H) this.rt.setSize(w, H);
    const e = cam.position; cam.getWorldDirection(this.v); this.t.copy(e).add(this.v); C.position.set(e.x, 2 * h - e.y, e.z); C.up.set(0, 1, 0).applyQuaternion(cam.quaternion); C.up.y *= -1; C.up.negate(); this.t.y = 2 * h - this.t.y; C.lookAt(this.t); C.near = cam.near; C.far = Math.min(cam.far, 700); C.fov = cam.fov; C.aspect = cam.aspect; C.updateProjectionMatrix(); C.updateMatrixWorld();
    this.m.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(C.projectionMatrix).multiply(C.matrixWorldInverse); U.refM.value.copy(this.m);
    // nothing below the mirror may be seen in it: the near plane is laid along the ground (Lengyel's oblique clipping)
    const p = this.p.set(this.v.set(0, 1, 0), -h - .02).applyMatrix4(C.matrixWorldInverse), c = this.q.set(p.normal.x, p.normal.y, p.normal.z, p.constant), P = C.projectionMatrix.elements, qx = (Math.sign(c.x) + P[8]) / P[0], qy = (Math.sign(c.y) + P[9]) / P[5], qw = (1 + P[10]) / P[14]; c.multiplyScalar(2 / (c.x * qx + c.y * qy - c.z + c.w * qw)); P[2] = c.x; P[6] = c.y; P[10] = c.z + 1; P[14] = c.w; C.projectionMatrixInverse.copy(C.projectionMatrix).invert();
    const off = this.hide().filter((o) => o?.visible), sh = R.shadowMap.autoUpdate; for (const o of off) o.visible = false; R.shadowMap.autoUpdate = false; R.setRenderTarget(this.rt); R.render(this.scene, C); R.shadowMap.autoUpdate = sh; for (const o of off) o.visible = true; R.setRenderTarget(null); U.refT.value = this.rt.texture; U.refY.value = h; U.refK.value = 1; return true;
  }
  dispose() { U.refK.value = 0; U.refT.value = null; this.rt.dispose(); }
}
