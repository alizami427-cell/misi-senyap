// Procedural 2D expressive face rig on a 512x512 CanvasTexture for Blocky Toon 3D Shorts
import * as THREE from 'three';

const INK = '#231b14';

export function createFaceRig(opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const style = {
    browColor: opts.browColor || '#231b14',
    blushColor: opts.blushColor || 'rgba(232, 118, 102, 0.36)',
    eyeScale: opts.eyeScale || 1.0,
    lash: !!opts.lash,
    ...opts,
  };

  let lastKey = '';

  function draw(state) {
    const expr = state.expr || 'tense';
    const talk = Math.round((state.talk || 0) * 12) / 12;
    const blink = state.blink ? 1 : 0;
    const lookX = Math.round((state.lookX || 0) * 10) / 10;
    const lookY = Math.round((state.lookY || 0) * 10) / 10;
    const dread = Math.round((state.dread || 0) * 10) / 10;
    const blush = Math.round((state.blush || 0) * 10) / 10;
    const sparkle = state.sparkle ? 1 : 0;

    const key = `${expr}|${talk}|${blink}|${lookX}|${lookY}|${dread}|${blush}|${sparkle}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.clearRect(0, 0, 512, 512);

    // Soft feathered dread shadow on forehead for shock/panic beats (no hard rectangle seam)
    if (dread > 0.01) {
      ctx.save();
      const rg = ctx.createRadialGradient(256, 75, 25, 256, 110, 215);
      rg.addColorStop(0, `rgba(40, 58, 96, ${0.42 * dread})`);
      rg.addColorStop(0.55, `rgba(48, 68, 108, ${0.22 * dread})`);
      rg.addColorStop(1, 'rgba(48, 68, 108, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(24, 16, 464, 240);

      // Subtle vertical manga dread lines feathered cleanly inside forehead
      ctx.strokeStyle = `rgba(35, 27, 20, ${0.32 * dread})`;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      for (let x = 96; x <= 416; x += 28) {
        const edgeFade = 1.0 - Math.abs(x - 256) / 195;
        const len = (42 + ((x * 17) % 38)) * Math.max(0.3, edgeFade);
        ctx.beginPath();
        ctx.moveTo(x, 38);
        ctx.lineTo(x, 38 + len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Cheek blush (guilty, warm smile, happy relief, pout)
    const blushAmt = Math.max(
      blush,
      expr === 'guilty' ? 0.85 :
      expr === 'pout' ? 0.65 :
      expr === 'warm' || expr === 'sparkle' || expr === 'excited' ? 0.55 :
      expr === 'stammer' ? 0.45 : 0
    );
    if (blushAmt > 0.02) {
      ctx.save();
      ctx.globalAlpha = blushAmt;
      ctx.fillStyle = style.blushColor;
      for (const cx of [126, 386]) {
        ctx.beginPath();
        ctx.ellipse(cx, 312, 42, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const eyeY = 236;
    const lx = 166;
    const rx = 346;
    const es = style.eyeScale;

    // --- EYES ---
    if (blink || expr === 'brace') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (expr === 'brace') {
        // Scrunched tight > < eyes bracing for Mom's lecture!
        ctx.beginPath();
        ctx.moveTo(lx - 38, eyeY - 24);
        ctx.lineTo(lx + 24, eyeY);
        ctx.lineTo(lx - 38, eyeY + 24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(rx + 38, eyeY - 24);
        ctx.lineTo(rx - 24, eyeY);
        ctx.lineTo(rx + 38, eyeY + 24);
        ctx.stroke();
      } else {
        // Friendly curved blink
        for (const cx of [lx, rx]) {
          ctx.beginPath();
          ctx.arc(cx, eyeY + 8, 34 * es, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        }
      }
    } else if (expr === 'warm' || expr === 'guilty_squint') {
      // Warm happy curved closed/smiling eyes (Mom's gentle twist smile)
      ctx.strokeStyle = INK;
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      for (const cx of [lx, rx]) {
        ctx.beginPath();
        ctx.arc(cx, eyeY + 14, 34 * es, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      }
    } else if (expr === 'shock') {
      // Huge white sclera + tiny trembling dot pupils!
      for (const cx of [lx, rx]) {
        ctx.fillStyle = '#fffdf8';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.ellipse(cx, eyeY, 46 * es, 52 * es, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(cx + lookX * 14, eyeY + lookY * 10, 9.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (expr === 'panic' || expr === 'stammer') {
      // Big expressive cartoon sclera with small pupils & specular glint
      const rX = (expr === 'panic' ? 44 : 40) * es;
      const rY = (expr === 'panic' ? 48 : 42) * es;
      for (const cx of [lx, rx]) {
        ctx.fillStyle = '#fffdf8';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.ellipse(cx, eyeY, rX, rY, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const px = cx + lookX * 16;
        const py = eyeY + lookY * 12;
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(px, py, expr === 'panic' ? 14 : 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px - 5, py - 5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (expr === 'stern') {
      // Ibu's deadly calm half-lidded eyes
      for (const cx of [lx, rx]) {
        ctx.save();
        ctx.fillStyle = '#fffdf8';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.ellipse(cx, eyeY + 4, 38 * es, 32 * es, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.clip();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(cx + lookX * 14, eyeY + 8 + lookY * 8, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx + lookX * 14 - 5, eyeY + 3 + lookY * 8, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Heavy flat upper eyelid line
        ctx.fillStyle = '#d5a27b';
        ctx.fillRect(cx - 42, eyeY - 36, 84, 32);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 40, eyeY - 4);
        ctx.lineTo(cx + 40, eyeY - 4);
        ctx.stroke();
        if (style.lash) {
          const dir = cx === lx ? -1 : 1;
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(cx + dir * 38, eyeY - 4);
          ctx.lineTo(cx + dir * 50, eyeY - 12);
          ctx.stroke();
        }
      }
    } else if (expr === 'sparkle' || sparkle) {
      // Big joyful eyes with 4-point cartoon sparkle highlights!
      for (const cx of [lx, rx]) {
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.ellipse(cx + lookX * 10, eyeY, 34 * es, 38 * es, 0, 0, Math.PI * 2);
        ctx.fill();
        // Big golden-white 4-point star
        drawStar4(ctx, cx + lookX * 10 - 7, eyeY - 8, 18, 6, '#fff8d6');
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx + lookX * 10 + 13, eyeY + 13, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Classic bold blocky-toon glossy dark oval eyes (tense, excited, shush, guilty, pout, proud, smug)
      const hMul = (expr === 'tense' || expr === 'smug') ? 0.82 : (expr === 'excited' ? 1.12 : 1.0);
      const wMul = expr === 'excited' ? 1.05 : 1.0;
      for (const cx of [lx, rx]) {
        const ex = cx + lookX * 14;
        const ey = eyeY + lookY * 10;
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 30 * es * wMul, 35 * es * hMul, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp double specular catchlights
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex - 9, ey - 10, 9.5 * es, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex + 9, ey + 9, 4.5 * es, 0, Math.PI * 2);
        ctx.fill();

        if (style.lash) {
          const dir = cx === lx ? -1 : 1;
          ctx.strokeStyle = INK;
          ctx.lineWidth = 8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ex + dir * 24, ey - 14);
          ctx.lineTo(ex + dir * 38, ey - 22);
          ctx.stroke();
        }
      }
    }

    // --- EYEBROWS (checked carefully: angry tilts IN-DOWN, worried/guilty tilts IN-UP!) ---
    ctx.strokeStyle = style.browColor;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    const browY = 166;
    if (expr === 'tense' || expr === 'shush' || expr === 'pout') {
      // Furrowed focused/annoyed brows (inner edge lower, outer edge higher)
      const tilt = expr === 'shush' ? 20 : 14;
      ctx.beginPath();
      ctx.moveTo(lx - 42, browY - tilt * 0.6);
      ctx.lineTo(lx + 34, browY + tilt);
      ctx.moveTo(rx + 42, browY - tilt * 0.6);
      ctx.lineTo(rx - 34, browY + tilt);
      ctx.stroke();
    } else if (expr === 'guilty' || expr === 'stammer' || expr === 'brace') {
      // Worried/guilty brows (inner edge HIGHER, outer edge LOWER)
      const tilt = expr === 'brace' ? 22 : 16;
      ctx.beginPath();
      ctx.moveTo(lx - 42, browY + tilt);
      ctx.lineTo(lx + 32, browY - tilt * 0.7);
      ctx.moveTo(rx + 42, browY + tilt);
      ctx.lineTo(rx - 32, browY - tilt * 0.7);
      ctx.stroke();
    } else if (expr === 'panic' || expr === 'shock') {
      // Sky-high arched panic brows!
      ctx.beginPath();
      ctx.arc(lx, browY + 8, 38, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, browY + 8, 38, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (expr === 'stern') {
      // Calm, flat, slightly disapproving brows
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(lx - 44, browY + 8);
      ctx.lineTo(lx + 34, browY + 14);
      ctx.moveTo(rx + 44, browY + 8);
      ctx.lineTo(rx - 34, browY + 14);
      ctx.stroke();
    } else if (expr === 'smug' || expr === 'proud') {
      // Confident asymmetric brow raise
      ctx.beginPath();
      ctx.arc(lx, browY + 26, 40, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, browY + 10, 40, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
    } else {
      // Cheerful arched brows (excited, warm, sparkle)
      ctx.beginPath();
      ctx.arc(lx, browY + 22, 36, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, browY + 22, 36, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
    }

    // --- TINY SUBTLE NOSE ---
    ctx.strokeStyle = 'rgba(72, 46, 28, 0.35)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(256, 288, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // --- MOUTH (reactive to acoustic voice envelope `talk` 0..1!) ---
    const my = 352;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (expr === 'shock') {
      // Wavy pale shocked open gasp
      ctx.fillStyle = '#5c1f24';
      ctx.beginPath();
      ctx.ellipse(256, my + 8, 34, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d96b6b';
      ctx.beginPath();
      ctx.ellipse(256, my + 32, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (expr === 'panic' || (expr === 'shush' && talk > 0.15)) {
      // Wide shouting/panicked D-mouth scaling with voice amplitude
      const h = 22 + talk * 38;
      const w = 44 + talk * 16;
      ctx.fillStyle = '#662126';
      ctx.beginPath();
      ctx.ellipse(256, my + 6, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Upper teeth strip
      ctx.fillStyle = '#fffdf8';
      ctx.beginPath();
      ctx.roundRect(256 - w * 0.65, my + 6 - h + 4, w * 1.3, Math.min(18, h * 0.45), 6);
      ctx.fill();
      // Tongue
      ctx.fillStyle = '#e07272';
      ctx.beginPath();
      ctx.ellipse(256, my + 6 + h * 0.52, w * 0.52, Math.max(8, h * 0.28), 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (expr === 'stammer' || expr === 'guilty') {
      if (talk > 0.14) {
        // Nervous wobbly open oval mouth
        const h = 14 + talk * 28;
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.ellipse(256, my + 4, 34 + talk * 8, h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Squiggly nervous smile/grimace
        ctx.beginPath();
        ctx.moveTo(212, my + 6);
        ctx.quadraticCurveTo(226, my - 10, 240, my + 6);
        ctx.quadraticCurveTo(256, my + 20, 272, my + 6);
        ctx.quadraticCurveTo(286, my - 10, 300, my + 6);
        ctx.stroke();
      }
    } else if (expr === 'excited' || expr === 'sparkle' || expr === 'warm' || expr === 'proud' || expr === 'smug') {
      if (talk > 0.12) {
        // Cheerful speaking D-smile
        const h = 16 + talk * 36;
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.moveTo(206, my - 8);
        ctx.lineTo(306, my - 8);
        ctx.quadraticCurveTo(306, my - 8 + h * 1.65, 256, my - 8 + h * 1.65);
        ctx.quadraticCurveTo(206, my - 8 + h * 1.65, 206, my - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e27474';
        ctx.beginPath();
        ctx.ellipse(256, my - 8 + h * 1.2, 26, Math.max(8, h * 0.34), 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (expr === 'smug') {
        // Mischievous asymmetric smirk
        ctx.beginPath();
        ctx.moveTo(222, my + 4);
        ctx.quadraticCurveTo(264, my + 16, 302, my - 10);
        ctx.stroke();
      } else {
        // Warm happy open smile arc
        ctx.beginPath();
        ctx.arc(256, my - 14, 42, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
      }
    } else if (expr === 'pout') {
      if (talk > 0.14) {
        const h = 12 + talk * 24;
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.ellipse(256, my + 8, 28 + talk * 8, h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Cute downturned pout
        ctx.beginPath();
        ctx.arc(256, my + 32, 32, Math.PI * 1.22, Math.PI * 1.78);
        ctx.stroke();
      }
    } else if (expr === 'stern') {
      if (talk > 0.12) {
        const h = 10 + talk * 24;
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.ellipse(256, my + 4, 30 + talk * 10, h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Flat unamused Mom line
        ctx.beginPath();
        ctx.moveTo(222, my + 6);
        ctx.lineTo(290, my + 4);
        ctx.stroke();
      }
    } else if (expr === 'brace') {
      // Clenched worried grimace
      ctx.fillStyle = '#fffdf8';
      ctx.beginPath();
      ctx.roundRect(212, my - 6, 88, 28, 12);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(216, my + 8);
      ctx.lineTo(296, my + 8);
      ctx.stroke();
    } else {
      // Tense whisper / shush closed or reactive oval mouth
      if (talk > 0.10) {
        const h = 11 + talk * 28;
        const w = 22 + talk * 18;
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.ellipse(256, my + 2, w, h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (expr === 'shush') {
        // Tight pursed "o" whisper mouth
        ctx.fillStyle = '#662126';
        ctx.beginPath();
        ctx.arc(256, my + 4, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(224, my + 6);
        ctx.quadraticCurveTo(256, my - 2, 288, my + 6);
        ctx.stroke();
      }
    }

    tex.needsUpdate = true;
  }

  draw({ expr: 'tense', talk: 0 });
  return { tex, draw };
}

function drawStar4(ctx, cx, cy, outerR, innerR, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
