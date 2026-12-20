// Cel-shading & smoothed inverted-hull outline helpers for Blocky Toon 3D Shorts
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const INK_HEX = 0x231b14;

let _gradTex = null;
export function getToonGrad() {
  if (_gradTex) return _gradTex;
  // Crisp 3-step nearest-neighbor shadow bands (warm lifted darks, never crushed black)
  const data = new Uint8Array([
    132, 132, 132, 255,
    202, 202, 202, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  _gradTex = tex;
  return tex;
}

export function toonMat(color, opts = {}) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGrad(),
    ...opts,
  });
}

export const OUTLINE_MAT = new THREE.MeshBasicMaterial({
  color: INK_HEX,
  side: THREE.BackSide,
});

export const SOFT_OUTLINE_MAT = new THREE.MeshBasicMaterial({
  color: 0x3b3027,
  side: THREE.BackSide,
});

// Expand geometry smoothly along averaged vertex normals so beveled seams never crack
export function expandGeo(srcGeo, thickness) {
  const g = srcGeo.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position;
  const nrm = g.attributes.normal;
  const map = new Map();
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
    let acc = map.get(key);
    if (!acc) {
      acc = [0, 0, 0];
      map.set(key, acc);
    }
    acc[0] += nrm.getX(i);
    acc[1] += nrm.getY(i);
    acc[2] += nrm.getZ(i);
  }
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
    const acc = map.get(key);
    const len = Math.hypot(acc[0], acc[1], acc[2]) || 1;
    pos.setXYZ(
      i,
      pos.getX(i) + (acc[0] / len) * thickness,
      pos.getY(i) + (acc[1] / len) * thickness,
      pos.getZ(i) + (acc[2] / len) * thickness
    );
  }
  pos.needsUpdate = true;
  return g;
}

export function bevelBox(w, h, d, r = 0.032, segs = 3) {
  const rr = Math.min(r, w * 0.45, h * 0.45, d * 0.45);
  return new RoundedBoxGeometry(w, h, d, segs, rr);
}

export function addToonMesh(parent, geo, mat, {
  outline = 0.011,
  softOutline = false,
  pos = null,
  rot = null,
  scale = null,
  cast = true,
  receive = true,
} = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  if (scale) m.scale.set(scale[0], scale[1], scale[2]);
  if (outline > 0) {
    const o = new THREE.Mesh(expandGeo(geo, outline), softOutline ? SOFT_OUTLINE_MAT : OUTLINE_MAT);
    o.castShadow = false;
    o.receiveShadow = false;
    m.add(o);
  }
  parent.add(m);
  return m;
}
