// Original chunky beveled 3D toon character rigs for BIMA, NADI, and IBU
import * as THREE from 'three';
import { toonMat, bevelBox, addToonMesh } from './toon.js';
import { createFaceRig } from './face.js';

function makeDasterTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b85c4e';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle cream home-daster flower dots (100% original geometric pattern)
  ctx.fillStyle = '#f2e3cd';
  for (let y = 16; y < 256; y += 36) {
    for (let x = 18; x < 256; x += 36) {
      const ox = (Math.floor(y / 36) % 2) * 18;
      ctx.beginPath();
      ctx.arc((x + ox) % 256, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dfae86';
      ctx.beginPath();
      ctx.arc(((x + ox + 10) % 256), (y + 12) % 256, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2e3cd';
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Generic reusable blocky character rig builder with abduction-then-flexion shoulder order
function buildBlockyCharacter(cfg) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const skinMat = toonMat(cfg.skin);
  const hairMat = toonMat(cfg.hair);
  const topMat = cfg.topMap
    ? toonMat(0xffffff, { map: cfg.topMap })
    : toonMat(cfg.top);
  const bottomMat = toonMat(cfg.bottom);
  const footMat = toonMat(cfg.foot);
  const accentMat = toonMat(cfg.accent || cfg.top);

  const legH = cfg.legH || 0.44;
  const torsoH = cfg.torsoH || 0.50;
  const torsoW = cfg.torsoW || 0.42;
  const torsoD = cfg.torsoD || 0.28;
  const hipY = legH + 0.08;

  // --- LEGS / DASTER SKIRT ---
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  legL.position.set(-0.11, hipY, 0);
  legR.position.set(0.11, hipY, 0);
  body.add(legL, legR);

  if (cfg.isDaster) {
    // Cozy flared daster lower skirt + subtle peeking feet/slippers
    const skirtGeo = new THREE.CylinderGeometry(0.21, 0.29, legH + 0.08, 12);
    addToonMesh(body, skirtGeo, topMat, { pos: [0, hipY - (legH * 0.48), 0], outline: 0.011 });
    for (const side of [-1, 1]) {
      const grp = side < 0 ? legL : legR;
      addToonMesh(grp, bevelBox(0.13, 0.09, 0.20, 0.03), footMat, { pos: [0, -legH - 0.02, 0.03], outline: 0.009 });
    }
  } else {
    for (const side of [-1, 1]) {
      const grp = side < 0 ? legL : legR;
      addToonMesh(grp, bevelBox(0.16, legH * 0.68, 0.18, 0.04), bottomMat, { pos: [0, -legH * 0.34, 0], outline: 0.010 });
      addToonMesh(grp, bevelBox(0.125, legH * 0.34, 0.14, 0.03), cfg.shorts ? skinMat : bottomMat, { pos: [0, -legH * 0.78, 0], outline: 0.009 });
      addToonMesh(grp, bevelBox(0.145, 0.095, 0.22, 0.032), footMat, { pos: [0, -legH - 0.02, 0.03], outline: 0.009 });
    }
  }

  // --- TORSO ---
  const torso = new THREE.Group();
  torso.position.set(0, hipY, 0);
  body.add(torso);

  addToonMesh(torso, bevelBox(torsoW, torsoH, torsoD, 0.065), topMat, { pos: [0, torsoH * 0.5, 0], outline: 0.012 });

  // Outfit signature details
  if (cfg.role === 'bima') {
    // Cream crewneck collar trim on olive tee
    addToonMesh(torso, new THREE.CylinderGeometry(0.12, 0.135, 0.055, 14), accentMat, { pos: [0, torsoH + 0.005, 0.005], outline: 0.008 });
    // Small chest pocket on left side
    addToonMesh(torso, bevelBox(0.10, 0.10, 0.02, 0.008), toonMat(0x57654c), { pos: [0.10, torsoH * 0.65, torsoD * 0.5 + 0.006], outline: 0.005 });
  } else if (cfg.role === 'nadi') {
    // Hoodie kangaroo pocket + draped hood behind neck + cream drawstrings
    addToonMesh(torso, bevelBox(0.28, 0.14, 0.035, 0.014), toonMat(0xc39139), { pos: [0, 0.13, torsoD * 0.5 + 0.01], outline: 0.006 });
    addToonMesh(torso, bevelBox(0.32, 0.11, 0.16, 0.04), toonMat(0xc39139), { pos: [0, torsoH - 0.02, -0.09], rot: [0.22, 0, 0], outline: 0.008 });
    for (const sx of [-0.055, 0.055]) {
      addToonMesh(torso, bevelBox(0.02, 0.13, 0.018, 0.006), accentMat, { pos: [sx, torsoH - 0.08, torsoD * 0.5 + 0.012], outline: 0.004 });
    }
  } else if (cfg.role === 'ibu') {
    // Soft cream neckline trim on daster
    addToonMesh(torso, new THREE.CylinderGeometry(0.12, 0.135, 0.045, 14), accentMat, { pos: [0, torsoH + 0.002, 0.005], outline: 0.007 });
  }

  // --- NECK & HEAD ---
  const neck = new THREE.Group();
  neck.position.set(0, torsoH + 0.02, 0);
  torso.add(neck);
  addToonMesh(neck, new THREE.CylinderGeometry(0.075, 0.088, 0.09, 12), skinMat, { pos: [0, 0.035, 0], outline: 0.007 });

  const head = new THREE.Group();
  head.position.set(0, 0.07, 0);
  neck.add(head);

  const headW = cfg.headW || 0.43;
  const headH = cfg.headH || 0.41;
  const headD = cfg.headD || 0.39;
  addToonMesh(head, bevelBox(headW, headH, headD, 0.098, 4), skinMat, { pos: [0, headH * 0.5, 0], outline: 0.013 });

  // Rounded chunky ears
  for (const sx of [-1, 1]) {
    addToonMesh(head, bevelBox(0.06, 0.10, 0.075, 0.024), skinMat, {
      pos: [sx * (headW * 0.5 + 0.012), headH * 0.47, -0.01],
      outline: 0.008,
    });
  }

  // --- 2D EXPRESSIVE FACE DECAL PLANE (offset cleanly +0.022 ahead of front face; zero Z-fighting) ---
  const faceRig = createFaceRig({
    browColor: cfg.browColor || '#231b14',
    eyeScale: cfg.eyeScale || 1.0,
    lash: cfg.role === 'ibu',
  });
  const faceMat = new THREE.MeshBasicMaterial({
    map: faceRig.tex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const facePlane = new THREE.Mesh(new THREE.PlaneGeometry(headW * 0.88, headH * 0.86), faceMat);
  facePlane.position.set(0, headH * 0.49, headD * 0.5 + 0.018);
  facePlane.castShadow = false;
  facePlane.receiveShadow = false;
  facePlane.renderOrder = 2;
  head.add(facePlane);

  // --- HAIR (Distinct silhouettes for BIMA, NADI, IBU) ---
  if (cfg.role === 'bima') {
    // Back & top dome cap + dynamic swooping jambul tuft
    addToonMesh(head, bevelBox(headW + 0.045, 0.16, headD + 0.03, 0.06), hairMat, { pos: [0, headH - 0.025, -0.02], outline: 0.011 });
    addToonMesh(head, bevelBox(headW + 0.04, headH * 0.72, 0.15, 0.05), hairMat, { pos: [0, headH * 0.56, -headD * 0.44], outline: 0.010 });
    // Swooping front-right jambul
    addToonMesh(head, bevelBox(0.24, 0.13, 0.18, 0.048), hairMat, {
      pos: [0.07, headH + 0.05, 0.07],
      rot: [-0.15, -0.18, -0.24],
      outline: 0.010,
    });
    addToonMesh(head, bevelBox(0.14, 0.09, 0.13, 0.035), hairMat, {
      pos: [-0.11, headH + 0.025, 0.10],
      rot: [0.1, 0.12, 0.25],
      outline: 0.009,
    });
  } else if (cfg.role === 'nadi') {
    // Messy rounded bowl/bangs + two cute playful cowlick tufts
    addToonMesh(head, bevelBox(headW + 0.055, 0.16, headD + 0.05, 0.065), hairMat, { pos: [0, headH - 0.02, -0.01], outline: 0.011 });
    addToonMesh(head, bevelBox(headW + 0.045, headH * 0.78, 0.17, 0.055), hairMat, { pos: [0, headH * 0.54, -headD * 0.43], outline: 0.010 });
    // Rounded fringe puffs across forehead
    for (const [bx, by, bz, rz] of [[-0.12, headH - 0.075, 0.16, 0.18], [0.0, headH - 0.068, 0.17, -0.05], [0.12, headH - 0.075, 0.16, -0.20]]) {
      addToonMesh(head, bevelBox(0.14, 0.10, 0.09, 0.035), hairMat, { pos: [bx, by, bz], rot: [0.18, 0, rz], outline: 0.008 });
    }
    // Cute messy ahoge tuft on top
    addToonMesh(head, bevelBox(0.08, 0.12, 0.07, 0.026), hairMat, { pos: [-0.03, headH + 0.08, 0.01], rot: [0.12, 0, 0.28], outline: 0.008 });
  } else if (cfg.role === 'ibu') {
    // Neat parted hair + iconic high rounded cepol (bun) + warm wooden hairpin
    addToonMesh(head, bevelBox(headW + 0.05, 0.15, headD + 0.04, 0.06), hairMat, { pos: [0, headH - 0.025, -0.015], outline: 0.011 });
    addToonMesh(head, bevelBox(headW + 0.045, headH * 0.78, 0.18, 0.055), hairMat, { pos: [0, headH * 0.54, -headD * 0.42], outline: 0.010 });
    // Soft side bangs framing face
    for (const sx of [-1, 1]) {
      addToonMesh(head, bevelBox(0.11, 0.16, 0.10, 0.035), hairMat, {
        pos: [sx * (headW * 0.44), headH - 0.10, 0.13],
        rot: [0.1, sx * 0.18, -sx * 0.15],
        outline: 0.008,
      });
    }
    // Cepol bun on top-back
    addToonMesh(head, new THREE.SphereGeometry(0.125, 14, 12), hairMat, { pos: [0, headH + 0.085, -0.10], outline: 0.010 });
    // Wooden hair pin sticking cleanly through bun
    addToonMesh(head, new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), toonMat(0x9b643b), {
      pos: [0, headH + 0.095, -0.10],
      rot: [0.15, 0.2, Math.PI * 0.42],
      outline: 0.005,
    });
  }

  // --- ARMS (Euler ZXY: shoulder abduction Z first, then flexion X! Prevents X-crossing) ---
  function makeArm(side) {
    const sh = new THREE.Group();
    sh.rotation.order = 'ZXY';
    sh.position.set(side * (torsoW * 0.5 + 0.045), torsoH - 0.08, 0);
    torso.add(sh);

    // Sleeve cap
    addToonMesh(sh, bevelBox(0.14, 0.18, 0.15, 0.04), topMat, { pos: [side * 0.02, -0.07, 0], outline: 0.009 });
    // Forearm + sleeve
    const lowerMat = cfg.longSleeve ? topMat : skinMat;
    addToonMesh(sh, bevelBox(0.115, 0.20, 0.12, 0.038), lowerMat, { pos: [side * 0.02, -0.23, 0], outline: 0.009 });
    // Rounded cartoon mitten hand
    const hand = new THREE.Group();
    hand.position.set(side * 0.02, -0.35, 0.01);
    sh.add(hand);
    addToonMesh(hand, bevelBox(0.115, 0.115, 0.115, 0.042), skinMat, { outline: 0.009 });
    return { sh, hand };
  }

  const armL = makeArm(-1);
  const armR = makeArm(1);

  // Anchor right above head for world->screen comic effects (sweat drops, shock lines, sparkles)
  const headTopAnchor = new THREE.Object3D();
  headTopAnchor.position.set(0, headH + 0.12, 0.06);
  head.add(headTopAnchor);

  const sweatAnchor = new THREE.Object3D();
  sweatAnchor.position.set(headW * 0.54, headH * 0.72, headD * 0.42);
  head.add(sweatAnchor);

  const faceCenterAnchor = new THREE.Object3D();
  faceCenterAnchor.position.set(0, headH * 0.5, headD * 0.5 + 0.02);
  head.add(faceCenterAnchor);

  // Pose setter: blends smoothly without popping except intentional 1-frame reactions
  function setPose(p) {
    if (p.pos) root.position.set(p.pos[0], p.pos[1], p.pos[2]);
    if (p.rotY !== undefined) root.rotation.y = p.rotY;
    const bob = p.bob || 0;
    const crouch = p.crouch || 0;
    body.position.y = bob - crouch * 0.08;
    const sc = p.scalePulse || 1.0;
    body.scale.set(1 / Math.sqrt(sc), sc, 1 / Math.sqrt(sc));

    torso.rotation.set(p.torsoX || 0, p.torsoY || 0, p.torsoZ || 0);
    head.rotation.set(p.headX || 0, p.headY || 0, p.headZ || 0);

    // Shoulder abduction (z) then flexion (x)
    armL.sh.rotation.set(p.armLX || 0, p.armLY || 0, p.armLZ ?? 0.12);
    armR.sh.rotation.set(p.armRX || 0, p.armRY || 0, p.armRZ ?? -0.12);

    legL.rotation.x = p.legLX || 0;
    legR.rotation.x = p.legRX || 0;

    faceRig.draw({
      expr: p.expr || 'tense',
      talk: p.talk || 0,
      blink: p.blink || false,
      lookX: p.lookX || 0,
      lookY: p.lookY || 0,
      dread: p.dread || 0,
      blush: p.blush || 0,
      sparkle: p.sparkle || false,
    });
  }

  return {
    root,
    body,
    torso,
    head,
    armL,
    armR,
    legL,
    legR,
    faceRig,
    headTopAnchor,
    sweatAnchor,
    faceCenterAnchor,
    setPose,
  };
}

// --- PROPS ATTACHED TO CHARACTER HANDS ---
export function createNoodlePackMesh(colorHex = 0xe8a838) {
  const g = new THREE.Group();
  // Generic retro yellow-orange noodle pack with a simple bowl emblem (zero brand marks!)
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#' + colorHex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, 256, 192);
  // Warm red ribbon stripe
  ctx.fillStyle = '#c84b36';
  ctx.fillRect(0, 16, 256, 44);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '700 28px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MI KUAH', 128, 48);
  // Stylized bowl icon
  ctx.fillStyle = '#fff5e0';
  ctx.strokeStyle = '#231b14';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(128, 118, 42, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Wavy noodle lines
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(96, 108 - i * 9);
    ctx.quadraticCurveTo(112, 100 - i * 9, 128, 108 - i * 9);
    ctx.quadraticCurveTo(144, 116 - i * 9, 160, 108 - i * 9);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const packMat = toonMat(0xffffff, { map: tex });
  addToonMesh(g, bevelBox(0.24, 0.19, 0.06, 0.018), packMat, { outline: 0.008 });
  // Crimped top & bottom seal edges
  const sealMat = toonMat(0xdfa132);
  addToonMesh(g, bevelBox(0.245, 0.022, 0.025, 0.006), sealMat, { pos: [0, 0.10, 0], outline: 0.005 });
  addToonMesh(g, bevelBox(0.245, 0.022, 0.025, 0.006), sealMat, { pos: [0, -0.10, 0], outline: 0.005 });
  return g;
}

export function createEggMesh() {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.062, 14, 12);
  geo.scale(0.84, 1.16, 0.84);
  addToonMesh(g, geo, toonMat(0xdcb488), { outline: 0.007 });
  return g;
}

export function createSawiMesh() {
  const g = new THREE.Group();
  const stemMat = toonMat(0xdce8c2);
  const leafMat = toonMat(0x568c48);
  // Crisp bunch of green leafy sawi (bok choy / choy sum)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    const rx = Math.cos(a) * 0.032;
    const rz = Math.sin(a) * 0.032;
    addToonMesh(g, new THREE.CylinderGeometry(0.018, 0.022, 0.14, 8), stemMat, {
      pos: [rx, 0.02, rz],
      rot: [rz * 2.5, 0, -rx * 2.5],
      outline: 0.005,
    });
    addToonMesh(g, bevelBox(0.085, 0.13, 0.022, 0.012), leafMat, {
      pos: [rx * 1.9, 0.13, rz * 1.9],
      rot: [rz * 4.5, a, -rx * 4.5],
      outline: 0.006,
    });
  }
  // Tiny red kitchen rubber band holding the bunch
  addToonMesh(g, new THREE.TorusGeometry(0.044, 0.008, 6, 14), toonMat(0xc4483e), {
    pos: [0, -0.02, 0],
    rot: [Math.PI / 2, 0, 0],
    outline: 0.003,
  });
  return g;
}

export function createLadleMesh() {
  const g = new THREE.Group();
  const metal = toonMat(0xc9ced2);
  const handle = toonMat(0x3a322c);
  addToonMesh(g, new THREE.CylinderGeometry(0.012, 0.012, 0.32, 8), metal, { pos: [0, 0.12, 0], outline: 0.004 });
  addToonMesh(g, bevelBox(0.028, 0.10, 0.028, 0.009), handle, { pos: [0, -0.04, 0], outline: 0.004 });
  addToonMesh(g, new THREE.SphereGeometry(0.055, 10, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), metal, {
    pos: [0, 0.29, 0.03],
    rot: [0.4, 0, 0],
    outline: 0.004,
  });
  return g;
}

export function createCast() {
  const bima = buildBlockyCharacter({
    role: 'bima',
    skin: 0xdfa980,
    hair: 0x2b211b,
    top: 0x6b7a5e,       // olive-sage oversized tee
    accent: 0xefe5d2,    // cream collar
    bottom: 0xdfd3bc,    // cream shorts
    shorts: true,
    foot: 0x3b4248,      // dark stealth socks
    torsoH: 0.52,
    torsoW: 0.43,
    legH: 0.46,
    headW: 0.43,
    headH: 0.41,
  });

  const nadi = buildBlockyCharacter({
    role: 'nadi',
    skin: 0xe4b48e,
    hair: 0x33261e,
    top: 0xd4a246,       // warm muted mustard hoodie
    accent: 0xf4ead6,    // cream drawstrings
    bottom: 0x5e656e,    // warm slate pajama pants
    longSleeve: true,
    foot: 0xd9cdb8,      // cozy cream socks
    torsoH: 0.47,
    torsoW: 0.40,
    legH: 0.42,
    headW: 0.42,
    headH: 0.40,
    eyeScale: 1.06,
  });

  const ibu = buildBlockyCharacter({
    role: 'ibu',
    skin: 0xd5a27b,
    hair: 0x261d17,
    topMap: makeDasterTex(),
    accent: 0xf0e1ca,
    bottom: 0xb85c4e,
    isDaster: true,
    foot: 0x8d6e58,
    torsoH: 0.49,
    torsoW: 0.42,
    legH: 0.45,
    headW: 0.41,
    headH: 0.40,
  });

  // Attach props directly to character hands (toggled deterministically per time)
  const nadiPackL = createNoodlePackMesh(0xe8a838);
  nadiPackL.position.set(-0.02, -0.02, 0.10);
  nadiPackL.rotation.set(0.2, 0.2, 0.15);
  nadi.armL.hand.add(nadiPackL);

  const nadiPackR = createNoodlePackMesh(0xe29234);
  nadiPackR.position.set(0.02, -0.02, 0.10);
  nadiPackR.rotation.set(0.2, -0.2, -0.12);
  nadi.armR.hand.add(nadiPackR);

  const bimaLadle = createLadleMesh();
  bimaLadle.position.set(0.0, 0.0, 0.06);
  bimaLadle.rotation.set(1.1, 0, -0.2);
  bima.armR.hand.add(bimaLadle);

  const ibuEgg = createEggMesh();
  ibuEgg.position.set(0, 0.04, 0.06);
  ibu.armR.hand.add(ibuEgg);

  const ibuSawi = createSawiMesh();
  ibuSawi.position.set(0, 0.03, 0.06);
  ibuSawi.rotation.set(0.2, 0, 0.18);
  ibu.armL.hand.add(ibuSawi);

  return {
    bima,
    nadi,
    ibu,
    props: { nadiPackL, nadiPackR, bimaLadle, ibuEgg, ibuSawi },
  };
}
