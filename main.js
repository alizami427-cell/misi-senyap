// Main deterministic renderer for 'Misi Senyap: Masak Tengah Malam' (1080x1920, 24fps)
import * as THREE from 'three';
import { DUR, FPS, EV, evaluateScene } from './timeline.js';
import { buildKitchen } from './kitchen.js';
import { createCast } from './characters.js';
import { makeFastDof } from './dof.js';
import { drawOverlay, getGraphicTexts } from './overlay.js';

const params = new URLSearchParams(location.search);
const FAST_TEXT_ONLY = params.get('fast') === '1';

const W = window.innerWidth || 1080;
const H = window.innerHeight || 1920;

const ovCanvas = document.getElementById('ov');
ovCanvas.width = W;
ovCanvas.height = H;
ovCanvas.style.width = `${W}px`;
ovCanvas.style.height = `${H}px`;
const ovCtx = ovCanvas.getContext('2d');

window.DUR = DUR;
window.EV = EV;
window.TEXTS = (t) => getGraphicTexts(t, W, H);

let voiceEnvArr = [];
let renderer = null;
let scene = null;
let camera = null;
let post = null;
let kitchen = null;
let cast = null;

function getVoiceLevel(t) {
  if (!voiceEnvArr.length) return 0;
  const idx = Math.max(0, Math.min(voiceEnvArr.length - 1, Math.round(t * FPS)));
  return voiceEnvArr[idx] || 0;
}

// Single World -> Screen projection function for all character-tracked 2D comic overlays
const _v = new THREE.Vector3();
function projectAnchor(obj, cam) {
  obj.getWorldPosition(_v);
  _v.project(cam);
  return {
    x: (_v.x * 0.5 + 0.5) * W,
    y: (-_v.y * 0.5 + 0.5) * H,
  };
}

function init3D() {
  if (FAST_TEXT_ONLY) return;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    // Graceful fallback when readcheck runs with gl: false
    return;
  }
  renderer.setSize(W, H, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = `${W}px`;
  renderer.domElement.style.height = `${H}px`;
  document.getElementById('stage').appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c2333);

  camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 25);
  camera.position.set(0, 1.38, 2.2);

  kitchen = buildKitchen(scene);
  cast = createCast();
  scene.add(cast.bima.root, cast.nadi.root, cast.ibu.root);

  post = makeFastDof(renderer, scene, camera, W, H);
}

window.render = (t) => {
  const voiceLevel = getVoiceLevel(t);
  const state = evaluateScene(t, voiceLevel);

  let anchors = {
    bima: { face: { x: W * 0.5, y: H * 0.38 }, sweat: { x: W * 0.65, y: H * 0.30 } },
    nadi: { face: { x: W * 0.5, y: H * 0.38 }, sweat: { x: W * 0.65, y: H * 0.30 } },
    ibu:  { face: { x: W * 0.5, y: H * 0.38 }, sweat: { x: W * 0.65, y: H * 0.30 } },
  };

  if (renderer && scene && camera && post && kitchen && cast) {
    // Update kitchen props & midnight/daylight shift
    kitchen.update(t, state.kitchen);

    // Update character poses & acoustic expressions
    cast.bima.setPose(state.bima);
    cast.nadi.setPose(state.nadi);
    cast.ibu.setPose(state.ibu);

    // Update hand-held prop visibility
    cast.props.nadiPackL.visible = !!state.propsVis.nadiPackL;
    cast.props.nadiPackR.visible = !!state.propsVis.nadiPackR;
    cast.props.bimaLadle.visible = !!state.propsVis.bimaLadle;
    cast.props.ibuEgg.visible    = !!state.propsVis.ibuEgg;
    cast.props.ibuSawi.visible   = !!state.propsVis.ibuSawi;

    // Update camera & DoF focus/mood grade
    camera.position.set(state.camera.pos[0], state.camera.pos[1], state.camera.pos[2]);
    camera.lookAt(state.camera.look[0], state.camera.look[1], state.camera.look[2]);
    camera.updateMatrixWorld(true);
    scene.updateMatrixWorld(true);

    post.dof.focus = state.camera.focus;
    post.dof.aper = state.camera.aper;
    post.dof.maxCoc = 11.5;
    post.dof.nightMix = state.grade.nightMix;
    post.dof.vigAmt = state.grade.vigAmt;
    post.dof.flash = state.grade.flash;
    post.dof.sat = state.grade.sat;

    post.render();

    // Project 3D anchors into 2D overlay pixel coordinates
    anchors = {
      bima: {
        face: projectAnchor(cast.bima.faceCenterAnchor, camera),
        sweat: projectAnchor(cast.bima.sweatAnchor, camera),
      },
      nadi: {
        face: projectAnchor(cast.nadi.faceCenterAnchor, camera),
        sweat: projectAnchor(cast.nadi.sweatAnchor, camera),
      },
      ibu: {
        face: projectAnchor(cast.ibu.faceCenterAnchor, camera),
        sweat: projectAnchor(cast.ibu.sweatAnchor, camera),
      },
    };
  }

  drawOverlay(ovCtx, W, H, t, state, anchors);
};

async function boot() {
  init3D();
  try {
    const res = await fetch('audio/voice_env.json');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.env)) voiceEnvArr = data.env;
    }
  } catch (e) {
    // Non-fatal fallback
  }
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  window.render(0);
  window.READY = true;
}

boot();
