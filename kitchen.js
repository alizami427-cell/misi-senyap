// Warm everyday Indonesian home kitchen 3D set (midnight stealth mode -> bright warm light switch reveal)
import * as THREE from 'three';
import { toonMat, bevelBox, addToonMesh } from './toon.js';
import { clamp, lerp } from '/core/lib.js';

function makeTileTexture(baseHex, altHex, lineHex, grid = 4) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const step = 256 / grid;
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? baseHex : altHex;
      ctx.fillRect(x * step, y * step, step, step);
    }
  }
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 3;
  for (let i = 0; i <= grid; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(256, i * step);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeClockCanvas() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  let lastSec = -1;
  function update(t) {
    const sec = Math.floor(t);
    if (sec === lastSec) return;
    lastSec = sec;

    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#f8f0df';
    ctx.beginPath();
    ctx.arc(128, 128, 120, 0, Math.PI * 2);
    ctx.fill();

    // Hour tick marks
    ctx.strokeStyle = '#231b14';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const r1 = i % 3 === 0 ? 86 : 96;
      ctx.lineWidth = i % 3 === 0 ? 8 : 4;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1);
      ctx.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108);
      ctx.stroke();
    }

    // Hour hand locked at 02:00
    const ha = (2 / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(ha) * 58, 128 + Math.sin(ha) * 58);
    ctx.stroke();

    // Minute hand near 12 (02:00 - 02:01)
    const ma = ((sec / 3600) * Math.PI * 2) - Math.PI / 2;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(ma) * 82, 128 + Math.sin(ma) * 82);
    ctx.stroke();

    // Ticking coral-red second hand
    const sa = ((sec % 60) / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#d44c3e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(128 - Math.cos(sa) * 16, 128 - Math.sin(sa) * 16);
    ctx.lineTo(128 + Math.cos(sa) * 92, 128 + Math.sin(sa) * 92);
    ctx.stroke();

    ctx.fillStyle = '#231b14';
    ctx.beginPath();
    ctx.arc(128, 128, 8, 0, Math.PI * 2);
    ctx.fill();
    tex.needsUpdate = true;
  }

  update(0);
  return { tex, update };
}

export function buildKitchen(scene) {
  const root = new THREE.Group();
  scene.add(root);

  // --- FLOOR (muted warm beige ceramic tiles) ---
  const floorTex = makeTileTexture('#d9ceb9', '#cfc2ab', '#b4a58d', 4);
  floorTex.repeat.set(6, 5);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 9),
    toonMat(0xffffff, { map: floorTex })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // --- WALLS (Cream plaster + tiled backsplash, zero harsh outlines on distant walls) ---
  const wallMat = toonMat(0xe7dbc6);
  const sideWallMat = toonMat(0xdfd1b8);
  const darkHallMat = toonMat(0x4b4744);

  // Back wall RIGHT of hallway doorway (x = -1.65 to +4.5)
  const backWallR = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.8, 0.20), wallMat);
  backWallR.position.set(1.45, 1.9, -1.75);
  backWallR.receiveShadow = true;
  root.add(backWallR);

  // Back wall LEFT of hallway doorway (x = -4.6 to -2.85)
  const backWallL = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.8, 0.20), wallMat);
  backWallL.position.set(-3.72, 1.9, -1.75);
  backWallL.receiveShadow = true;
  root.add(backWallL);

  // Header above hallway doorway (x = -2.85 to -1.65, y = 2.35 to 3.8)
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.45, 0.20), wallMat);
  doorHeader.position.set(-2.25, 3.07, -1.75);
  doorHeader.receiveShadow = true;
  root.add(doorHeader);

  // Side walls enclosing kitchen warmly
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.20, 3.8, 8.5), sideWallMat);
  leftWall.position.set(-3.35, 1.9, 1.2);
  leftWall.receiveShadow = true;
  root.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.20, 3.8, 8.5), sideWallMat);
  rightWall.position.set(3.25, 1.9, 1.2);
  rightWall.receiveShadow = true;
  root.add(rightWall);

  // --- HALLWAY DOORWAY (BACK-LEFT: x = -2.25, z = -1.65, Ibu's reveal!) ---
  const hallBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.2), darkHallMat);
  hallBack.position.set(-2.25, 1.6, -3.35);
  root.add(hallBack);
  const hallFloor = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), toonMat(0x6e665c));
  hallFloor.rotation.x = -Math.PI / 2;
  hallFloor.position.set(-2.25, 0.002, -2.55);
  root.add(hallFloor);

  // Warm wooden doorframe
  const woodDarkMat = toonMat(0x7c593c);
  addToonMesh(root, bevelBox(0.11, 2.38, 0.24, 0.02), woodDarkMat, { pos: [-2.84, 1.19, -1.65], outline: 0.008, softOutline: true });
  addToonMesh(root, bevelBox(0.11, 2.38, 0.24, 0.02), woodDarkMat, { pos: [-1.66, 1.19, -1.65], outline: 0.008, softOutline: true });
  addToonMesh(root, bevelBox(1.32, 0.12, 0.24, 0.02), woodDarkMat, { pos: [-2.25, 2.36, -1.65], outline: 0.008, softOutline: true });

  // Wall light switch right next to doorway (toggles at t = 32.98s CETEK!)
  const switchPlate = addToonMesh(root, bevelBox(0.11, 0.14, 0.03, 0.01), toonMat(0xf4ede0), {
    pos: [-1.52, 1.32, -1.64],
    outline: 0.004,
    softOutline: true,
  });
  const switchRocker = addToonMesh(switchPlate, bevelBox(0.038, 0.058, 0.03, 0.006), toonMat(0xe3d8c5), {
    pos: [0, 0, 0.012],
    rot: [-0.25, 0, 0],
    outline: 0.003,
  });

  // --- TILED BACKSPLASH BEHIND COUNTER ---
  const splashTex = makeTileTexture('#f2eadb', '#ebe0cc', '#cfc1a9', 6);
  splashTex.repeat.set(4, 1.4);
  const backsplash = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.05),
    toonMat(0xffffff, { map: splashTex })
  );
  backsplash.position.set(0.05, 1.38, -1.64);
  backsplash.receiveShadow = true;
  root.add(backsplash);

  // --- MIDNIGHT WINDOW ABOVE COUNTER (Moonlight + Crescent Moon) ---
  const winGroup = new THREE.Group();
  winGroup.position.set(-0.22, 1.98, -1.63);
  root.add(winGroup);
  // Deep indigo night sky panel
  const skyMat = new THREE.MeshBasicMaterial({ color: 0x1a2644 });
  const skyMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.84), skyMat);
  skyMesh.position.z = 0.005;
  winGroup.add(skyMesh);
  // Crescent moon & tiny stars
  const moonMesh = new THREE.Mesh(new THREE.CircleGeometry(0.10, 18), new THREE.MeshBasicMaterial({ color: 0xf6ebd2 }));
  moonMesh.position.set(0.24, 0.18, 0.01);
  winGroup.add(moonMesh);
  const moonCut = new THREE.Mesh(new THREE.CircleGeometry(0.088, 18), skyMat);
  moonCut.position.set(0.28, 0.21, 0.012);
  winGroup.add(moonCut);
  // Wooden window frame + muntins
  const winWood = toonMat(0x9a734f);
  addToonMesh(winGroup, bevelBox(1.18, 0.075, 0.09, 0.015), winWood, { pos: [0, 0.44, 0.03], outline: 0.006, softOutline: true });
  addToonMesh(winGroup, bevelBox(1.18, 0.085, 0.11, 0.015), winWood, { pos: [0, -0.44, 0.04], outline: 0.006, softOutline: true });
  addToonMesh(winGroup, bevelBox(0.075, 0.92, 0.09, 0.015), winWood, { pos: [-0.55, 0, 0.03], outline: 0.006, softOutline: true });
  addToonMesh(winGroup, bevelBox(0.075, 0.92, 0.09, 0.015), winWood, { pos: [0.55, 0, 0.03], outline: 0.006, softOutline: true });
  addToonMesh(winGroup, bevelBox(0.04, 0.84, 0.06, 0.01), winWood, { pos: [0, 0, 0.03], outline: 0.004, softOutline: true });
  addToonMesh(winGroup, bevelBox(1.08, 0.04, 0.06, 0.01), winWood, { pos: [0, 0.02, 0.03], outline: 0.004, softOutline: true });

  // Soft diagonal moonlight beam plane (visible only during midnight stealth mode)
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xa6c4ee,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const moonBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.2), beamMat);
  moonBeam.position.set(-0.20, 1.30, -0.90);
  moonBeam.rotation.set(0.55, 0.12, -0.18);
  root.add(moonBeam);

  // --- WALL CLOCK (02:00 with ticking second hand!) ---
  const clockRig = makeClockCanvas();
  const clockGroup = new THREE.Group();
  clockGroup.position.set(1.06, 2.02, -1.61);
  root.add(clockGroup);
  addToonMesh(clockGroup, new THREE.CylinderGeometry(0.24, 0.24, 0.065, 20), toonMat(0x8e6646), {
    rot: [Math.PI / 2, 0, 0],
    outline: 0.007,
    softOutline: true,
  });
  const clockFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.21, 20),
    new THREE.MeshBasicMaterial({ map: clockRig.tex })
  );
  clockFace.position.z = 0.036;
  clockGroup.add(clockFace);

  // --- OVERHEAD WOODEN SHELF / CABINET (left & right of window) ---
  const cabMat = toonMat(0x9a714c);
  addToonMesh(root, bevelBox(0.56, 0.055, 0.26, 0.012), cabMat, { pos: [-1.18, 1.88, -1.50], outline: 0.006, softOutline: true });
  // Spice jars on shelf (muted everyday warm tones)
  for (const [jx, jc] of [[-1.34, 0xc76b50], [-1.18, 0xd8b15a], [-1.02, 0x6f8b67]]) {
    addToonMesh(root, new THREE.CylinderGeometry(0.048, 0.048, 0.13, 10), toonMat(jc), { pos: [jx, 1.97, -1.49], outline: 0.005, softOutline: true });
    addToonMesh(root, new THREE.CylinderGeometry(0.052, 0.052, 0.03, 10), toonMat(0x5b4432), { pos: [jx, 2.045, -1.49], outline: 0.004, softOutline: true });
  }

  // --- KITCHEN COUNTER (x = -1.45 to +1.55, z = -1.65 to -0.83, height 0.90) ---
  const counterMat = toonMat(0x8e6847);
  const topStoneMat = toonMat(0xd9cab2);
  addToonMesh(root, bevelBox(3.04, 0.86, 0.80, 0.025), counterMat, { pos: [0.05, 0.43, -1.25], outline: 0.010, softOutline: true });
  addToonMesh(root, bevelBox(3.12, 0.065, 0.86, 0.02), topStoneMat, { pos: [0.05, 0.885, -1.23], outline: 0.009 });
  // Cabinet door seams & warm brass knobs
  for (const cx of [-0.95, -0.25, 0.45, 1.12]) {
    addToonMesh(root, bevelBox(0.60, 0.66, 0.03, 0.012), toonMat(0x9b7451), { pos: [cx, 0.44, -0.84], outline: 0.005, softOutline: true });
    addToonMesh(root, new THREE.SphereGeometry(0.024, 8, 8), toonMat(0x3a2d22), { pos: [cx + 0.18, 0.56, -0.81], outline: 0.004 });
  }

  // --- 2-BURNER GAS STOVE (Indonesian everyday stainless/grey stove) ---
  const stoveGroup = new THREE.Group();
  stoveGroup.position.set(-0.22, 0.92, -1.22);
  root.add(stoveGroup);
  addToonMesh(stoveGroup, bevelBox(0.96, 0.11, 0.54, 0.025), toonMat(0x82878c), { pos: [0, 0.055, 0], outline: 0.009 });
  addToonMesh(stoveGroup, bevelBox(0.90, 0.025, 0.48, 0.01), toonMat(0x52575c), { pos: [0, 0.115, 0], outline: 0.005 });
  // Front stove control knobs
  for (const kx of [-0.26, 0.26]) {
    addToonMesh(stoveGroup, new THREE.CylinderGeometry(0.032, 0.032, 0.035, 10), toonMat(0x2e2824), {
      pos: [kx, 0.055, 0.275],
      rot: [Math.PI / 2, 0, 0],
      outline: 0.005,
    });
  }
  // Burner grates
  for (const bx of [-0.24, 0.24]) {
    addToonMesh(stoveGroup, new THREE.TorusGeometry(0.125, 0.014, 6, 14), toonMat(0x302c2a), {
      pos: [bx, 0.135, 0],
      rot: [Math.PI / 2, 0, 0],
      outline: 0.004,
    });
  }

  // Animated blue-orange gas burner flame ring on right burner (bx = +0.24 -> world x = +0.02, z = -1.22)
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0.24, 0.145, 0);
  stoveGroup.add(flameGroup);
  const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0x3ec6ff });
  const flameTipMat = new THREE.MeshBasicMaterial({ color: 0xffa838 });
  const flames = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.055, 6), i % 3 === 0 ? flameTipMat : flameOuterMat);
    cone.position.set(Math.cos(a) * 0.088, 0.02, Math.sin(a) * 0.088);
    cone.rotation.z = -Math.cos(a) * 0.32;
    cone.rotation.x = Math.sin(a) * 0.32;
    flameGroup.add(cone);
    flames.push(cone);
  }
  const stoveFlameLight = new THREE.PointLight(0x52c4ff, 0.0, 2.2, 2);
  stoveFlameLight.position.set(0.02, 1.12, -1.16);
  root.add(stoveFlameLight);

  // --- ALUMINUM NOODLE POT on Right Burner (world x = +0.02, y = 1.055, z = -1.22) ---
  const potGroup = new THREE.Group();
  potGroup.position.set(0.02, 1.055, -1.22);
  root.add(potGroup);
  const aluMat = toonMat(0xcbd0d4);
  addToonMesh(potGroup, new THREE.CylinderGeometry(0.165, 0.155, 0.17, 16), aluMat, { pos: [0, 0.085, 0], outline: 0.008 });
  // Broth inside pot
  const brothMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.152, 16),
    new THREE.MeshBasicMaterial({ color: 0xe6bc6a })
  );
  brothMesh.rotation.x = -Math.PI / 2;
  brothMesh.position.y = 0.158;
  potGroup.add(brothMesh);
  // Dark Bakelite side handles
  for (const sx of [-1, 1]) {
    addToonMesh(potGroup, bevelBox(0.065, 0.032, 0.055, 0.01), toonMat(0x312a26), {
      pos: [sx * 0.185, 0.125, 0],
      outline: 0.005,
    });
  }

  // Rising chunky 3D cartoon steam puffs above pot
  const steamPuffs = [];
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xfdf8ec, transparent: true, opacity: 0.52 });
  for (let i = 0; i < 6; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.045 + (i % 3) * 0.012, 10, 8), steamMat.clone());
    potGroup.add(puff);
    steamPuffs.push(puff);
  }

  // --- THE INFAMOUS ALUMINUM POT LID (Wobbles on counter edge -> tumbles -> PRANG!! on floor!) ---
  const lidGroup = new THREE.Group();
  root.add(lidGroup);
  addToonMesh(lidGroup, new THREE.CylinderGeometry(0.155, 0.178, 0.042, 18), aluMat, { pos: [0, 0.021, 0], outline: 0.008 });
  addToonMesh(lidGroup, new THREE.SphereGeometry(0.034, 10, 8), toonMat(0x312a26), { pos: [0, 0.055, 0], outline: 0.006 });

  // --- COUNTER PROPS: ceramic bowl, chopsticks, mug, dish rack ---
  // Warm ceramic noodle bowl waiting beside stove
  addToonMesh(root, new THREE.CylinderGeometry(0.125, 0.075, 0.095, 14), toonMat(0xf4ecdc), { pos: [-0.92, 0.965, -1.12], outline: 0.007 });
  addToonMesh(root, new THREE.TorusGeometry(0.122, 0.009, 6, 16), toonMat(0x5e8c7a), { pos: [-0.92, 1.01, -1.12], rot: [Math.PI / 2, 0, 0], outline: 0.003 });
  // Second ceramic bowl (for Nadi!)
  addToonMesh(root, new THREE.CylinderGeometry(0.12, 0.072, 0.09, 14), toonMat(0xeddac0), { pos: [-1.18, 0.96, -1.24], outline: 0.007 });
  // Dish rack on far right of counter
  addToonMesh(root, bevelBox(0.36, 0.08, 0.34, 0.015), toonMat(0xb8c2ba), { pos: [1.26, 0.96, -1.26], outline: 0.006, softOutline: true });
  for (let i = 0; i < 3; i++) {
    addToonMesh(root, new THREE.CylinderGeometry(0.11, 0.11, 0.018, 12), toonMat(0xf2eadc), {
      pos: [1.18 + i * 0.075, 1.07, -1.26],
      rot: [0, 0, Math.PI / 2 - 0.18],
      outline: 0.005,
      softOutline: true,
    });
  }

  // --- CREAM-WHITE 2-DOOR REFRIGERATOR (right side: x = 2.15, z = -1.14, articulating door + warm spill light!) ---
  const fridgeGroup = new THREE.Group();
  fridgeGroup.position.set(2.15, 0, -1.14);
  fridgeGroup.rotation.y = -0.18;
  root.add(fridgeGroup);

  const fridgeBodyMat = toonMat(0xede6d8);
  const fridgeInnerMat = toonMat(0xfff5e0);
  // Main fridge cabinet box (hollowed appearance via front dark/bright interior panel)
  addToonMesh(fridgeGroup, bevelBox(0.84, 1.98, 0.74, 0.045), fridgeBodyMat, { pos: [0, 0.99, 0], outline: 0.011, softOutline: true });
  // Bright interior recessed face
  const innerFace = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.12), new THREE.MeshBasicMaterial({ color: 0xfff3d4 }));
  innerFace.position.set(0, 0.74, 0.372);
  fridgeGroup.add(innerFace);
  // Interior shelves & colorful food shapes (milk carton, green veggies, eggs)
  for (const sy of [0.46, 0.78, 1.06]) {
    const sh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.025, 0.06), toonMat(0xd5e3e6));
    sh.position.set(0, sy, 0.36);
    fridgeGroup.add(sh);
  }
  // Cute milk carton & bowl visible when fridge swings open
  addToonMesh(fridgeGroup, bevelBox(0.12, 0.22, 0.09, 0.015), toonMat(0x7cb6c4), { pos: [-0.18, 0.90, 0.35], outline: 0.004 });
  addToonMesh(fridgeGroup, bevelBox(0.16, 0.12, 0.09, 0.02), toonMat(0x7ca668), { pos: [0.14, 0.86, 0.35], outline: 0.004 });
  addToonMesh(fridgeGroup, bevelBox(0.18, 0.09, 0.09, 0.015), toonMat(0xe5b985), { pos: [-0.04, 0.53, 0.35], outline: 0.004 });

  // Upper freezer door (stays shut)
  addToonMesh(fridgeGroup, bevelBox(0.82, 0.56, 0.07, 0.025), toonMat(0xf4ede0), { pos: [0, 1.66, 0.39], outline: 0.009 });
  addToonMesh(fridgeGroup, bevelBox(0.035, 0.22, 0.045, 0.01), toonMat(0xb9b1a3), { pos: [-0.33, 1.62, 0.44], outline: 0.005 });

  // Articulating lower fridge door pivoted at its RIGHT hinge (x = +0.41, z = +0.37)
  const fridgeDoorPivot = new THREE.Group();
  fridgeDoorPivot.position.set(0.41, 0.72, 0.38);
  fridgeGroup.add(fridgeDoorPivot);
  addToonMesh(fridgeDoorPivot, bevelBox(0.82, 1.24, 0.075, 0.025), toonMat(0xf4ede0), { pos: [-0.41, 0, 0.02], outline: 0.010 });
  addToonMesh(fridgeDoorPivot, bevelBox(0.035, 0.32, 0.05, 0.01), toonMat(0xb9b1a3), { pos: [-0.74, 0.28, 0.07], outline: 0.005 });
  // Fridge magnets (two tiny colorful home notes!)
  addToonMesh(fridgeDoorPivot, bevelBox(0.11, 0.13, 0.012, 0.004), toonMat(0xf4df89), { pos: [-0.28, 0.24, 0.06], rot: [0, 0, 0.08], outline: 0.003 });
  addToonMesh(fridgeDoorPivot, bevelBox(0.09, 0.10, 0.012, 0.004), toonMat(0xe89a87), { pos: [-0.46, 0.16, 0.06], rot: [0, 0, -0.10], outline: 0.003 });

  // Real warm interior fridge spill PointLight!
  const fridgeLight = new THREE.PointLight(0xfff0c8, 0.0, 3.8, 1.6);
  fridgeLight.position.set(1.92, 1.05, -0.60);
  root.add(fridgeLight);

  // --- CEILING PENDANT LAMP (switches ON at CETEK t = 32.98s!) ---
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0.0, 3.15, -0.25);
  root.add(lampGroup);
  addToonMesh(lampGroup, new THREE.CylinderGeometry(0.018, 0.018, 0.7, 8), toonMat(0x302924), { pos: [0, 0.35, 0], outline: 0 });
  addToonMesh(lampGroup, new THREE.ConeGeometry(0.28, 0.20, 14, 1, true), toonMat(0xd9c5a2), { pos: [0, 0, 0], outline: 0.006, softOutline: true });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0x605b52 });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), bulbMat);
  bulbMesh.position.y = -0.06;
  lampGroup.add(bulbMesh);

  // --- DYNAMIC SCENE LIGHTING (Midnight Moonlit Stealth -> Bright Warm Indonesian Kitchen) ---
  const hemiLight = new THREE.HemisphereLight(0x88a8dc, 0x453b31, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xaec8f2, 1.35);
  keyLight.position.set(-2.2, 4.2, 2.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  keyLight.shadow.camera.left = -3.8;
  keyLight.shadow.camera.right = 3.8;
  keyLight.shadow.camera.top = 3.8;
  keyLight.shadow.camera.bottom = -2.2;
  keyLight.shadow.bias = -0.0012;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x98b4e6, 0.65);
  rimLight.position.set(2.4, 2.8, -2.5);
  scene.add(rimLight);

  const overheadPoint = new THREE.PointLight(0xfff0d4, 0.0, 9.5, 1.3);
  overheadPoint.position.set(0.0, 2.75, 0.15);
  scene.add(overheadPoint);

  // Update dynamic kitchen elements per frame (100% deterministic!)
  function update(t, state) {
    clockRig.update(t);

    // 1. Fridge door angle & warm spill light
    const fridgeOpen = clamp(state.fridgeOpen || 0, 0, 1);
    fridgeDoorPivot.rotation.y = fridgeOpen * 1.02; // swings smoothly open toward +z
    fridgeLight.intensity = fridgeOpen * 4.2;

    // 2. Stove flame & rising cartoon steam puffs
    const stoveOn = clamp(state.stoveOn || 0, 0, 1);
    flameGroup.visible = stoveOn > 0.02;
    stoveFlameLight.intensity = stoveOn * (1.5 + 0.25 * Math.sin(t * 28));
    if (flameGroup.visible) {
      for (let i = 0; i < flames.length; i++) {
        const f = flames[i];
        const flick = 0.82 + 0.30 * Math.sin(t * 22 + i * 1.7);
        f.scale.set(1, flick * stoveOn, 1);
      }
    }

    const steamAmt = clamp(state.steam || 0, 0, 1);
    for (let i = 0; i < steamPuffs.length; i++) {
      const p = steamPuffs[i];
      p.visible = steamAmt > 0.02;
      if (!p.visible) continue;
      const phase = ((t * 0.55 + i / steamPuffs.length) % 1);
      const ang = i * 2.1 + t * 1.2;
      p.position.set(
        Math.cos(ang) * (0.04 + phase * 0.07),
        0.18 + phase * 0.62,
        Math.sin(ang) * (0.04 + phase * 0.06)
      );
      const sc = (0.55 + Math.sin(phase * Math.PI) * 0.95) * steamAmt;
      p.scale.setScalar(sc);
      p.material.opacity = Math.sin(phase * Math.PI) * 0.45 * steamAmt;
    }

    // 3. Pot lid physics state (in-hand / perched on counter edge / wobbling / tumbling / floor crash!)
    const lid = state.lid;
    if (lid) {
      lidGroup.visible = lid.visible !== false;
      lidGroup.position.set(lid.pos[0], lid.pos[1], lid.pos[2]);
      lidGroup.rotation.set(lid.rot[0], lid.rot[1], lid.rot[2]);
    }

    // 4. Midnight stealth vs Warm Bright Kitchen Overhead Light (snaps ON at CETEK t = 32.98s!)
    const lightsOn = clamp(state.lightsOn || 0, 0, 1);
    switchRocker.rotation.x = lerp(-0.25, 0.25, lightsOn);
    bulbMat.color.setHex(lightsOn > 0.5 ? 0xfff8df : 0x5d584f);
    beamMat.opacity = lerp(0.085, 0.0, lightsOn);

    // Night palette: readable, rich moonlit cool-olive (NEVER pitch black!)
    // Day/Lamp palette: warm cozy cream-yellow Indonesian home kitchen
    hemiLight.color.setRGB(
      lerp(0.56, 1.00, lightsOn),
      lerp(0.68, 0.95, lightsOn),
      lerp(0.88, 0.86, lightsOn)
    );
    hemiLight.groundColor.setRGB(
      lerp(0.32, 0.62, lightsOn),
      lerp(0.28, 0.52, lightsOn),
      lerp(0.24, 0.40, lightsOn)
    );
    hemiLight.intensity = lerp(0.72, 1.50, lightsOn);

    keyLight.color.setRGB(
      lerp(0.68, 1.00, lightsOn),
      lerp(0.80, 0.94, lightsOn),
      lerp(0.98, 0.80, lightsOn)
    );
    keyLight.intensity = lerp(1.18, 2.10, lightsOn);

    rimLight.color.setRGB(
      lerp(0.60, 1.00, lightsOn),
      lerp(0.74, 0.92, lightsOn),
      lerp(0.95, 0.78, lightsOn)
    );
    rimLight.intensity = lerp(0.65, 0.45, lightsOn);

    overheadPoint.intensity = lerp(0.0, 4.8, lightsOn);

    // Background fog/clear matches mood seamlessly
    scene.background.setRGB(
      lerp(0.11, 0.55, lightsOn),
      lerp(0.14, 0.49, lightsOn),
      lerp(0.20, 0.40, lightsOn)
    );
  }

  return {
    root,
    potGroup,
    lidGroup,
    fridgeDoorPivot,
    update,
  };
}
