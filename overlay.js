// 2D Overlay for Blocky Toon 3D Shorts: Speaker-Tag Pill, Pop-In Captions, Safe-Zone Badges & World-Tracked Comic FX
import { clamp, seg, eo, back } from '/core/lib.js';
import { SPEAKERS } from './timeline.js';

const INK = '#231b14';

// Brightened high-contrast highlight variants so accented words pop cleanly inside dark stroke
const HI_COLORS = {
  BIMA: '#5cf2e6',
  NADI: '#ffd052',
  IBU:  '#ff7a7a',
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawSpeakerIcon(ctx, cx, cy, s, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = s * 0.14;
  ctx.lineCap = 'round';
  // Speaker cone
  ctx.beginPath();
  ctx.moveTo(-s * 0.42, -s * 0.18);
  ctx.lineTo(-s * 0.18, -s * 0.18);
  ctx.lineTo(s * 0.08, -s * 0.42);
  ctx.lineTo(s * 0.08, s * 0.42);
  ctx.lineTo(-s * 0.18, s * 0.18);
  ctx.lineTo(-s * 0.42, s * 0.18);
  ctx.closePath();
  ctx.fill();
  // Sound wave arcs
  ctx.beginPath();
  ctx.arc(s * 0.12, 0, s * 0.24, -0.7, 0.7);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(s * 0.12, 0, s * 0.42, -0.75, 0.75);
  ctx.stroke();
  ctx.restore();
}

function drawSweatDrop(ctx, x, y, age, scale = 1.0) {
  const pop = back(clamp(age / 0.18), 1.8);
  const slide = clamp(age * 28, 0, 34);
  const r = 24 * scale * pop;
  if (r <= 1) return;
  ctx.save();
  ctx.translate(x, y + slide);
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.45);
  ctx.bezierCurveTo(r * 0.9, -r * 0.2, r * 1.05, r * 0.9, 0, r * 1.0);
  ctx.bezierCurveTo(-r * 1.05, r * 0.9, -r * 0.9, -r * 0.2, 0, -r * 1.45);
  ctx.closePath();
  ctx.fillStyle = '#5cc8ff';
  ctx.fill();
  ctx.lineWidth = 5.5 * scale;
  ctx.strokeStyle = INK;
  ctx.stroke();
  // Crisp white specular glint
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(-r * 0.26, r * 0.22, r * 0.18, r * 0.34, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawShockLines(ctx, x, y, age) {
  const fade = 1.0 - clamp((age - 0.35) / 0.65);
  if (fade <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = fade * 0.92;
  ctx.translate(x, y);
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + 0.15;
    const r0 = 155 + (i % 2) * 28;
    const r1 = 235 + ((i * 37) % 55) + age * 40;
    ctx.lineWidth = i % 2 === 0 ? 7 : 4.5;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStarburstWord(ctx, x, y, word, age, fillHex, accentHex, maxDur = 0.55) {
  if (age < 0 || age > maxDur) return;
  const pop = back(clamp(age / 0.14), 1.9);
  const fade = age > maxDur - 0.14 ? 1 - (age - (maxDur - 0.14)) / 0.14 : 1;
  ctx.save();
  ctx.globalAlpha = clamp(fade, 0, 1);
  ctx.translate(x, y);
  ctx.scale(pop, pop);
  ctx.rotate(-0.08);

  // Jagged comic starburst polygon
  const spikes = 14;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 156 : 102;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const px = Math.cos(a) * r * 1.25;
    const py = Math.sin(a) * r * 0.72;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fillHex;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.font = '700 66px "Lilita One", Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 12;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.strokeText(word, 0, 4);
  ctx.fillStyle = accentHex;
  ctx.fillText(word, 0, 4);
  ctx.restore();
}

function drawSparkles(ctx, x, y, t, age) {
  const pop = eo(clamp(age / 0.25));
  ctx.save();
  ctx.translate(x, y);
  const offsets = [
    [-130, -85, 24, 0.0],
    [138, -65, 20, 1.3],
    [-95, 58, 16, 2.4],
    [118, 46, 22, 0.8],
  ];
  for (const [ox, oy, rad, ph] of offsets) {
    const pulse = (0.72 + 0.34 * Math.sin(t * 7.5 + ph)) * pop;
    const r = rad * pulse;
    ctx.save();
    ctx.translate(ox, oy + Math.sin(t * 4.5 + ph) * 8);
    ctx.fillStyle = '#ffe566';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 === 0 ? r : r * 0.34;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// Compute screen-safe editorial badges (also returned by window.TEXTS for readcheck.mjs!)
export function getGraphicTexts(t, W, H) {
  const list = [];
  // Opening top-left stealth badge (t = 0.00 - 3.28s, duration 3.28s > 2.57s readcheck min!)
  if (t >= 0.0 && t <= 3.28) {
    list.push({
      id: 'opening-badge',
      text: '02:00 · MISI SENYAP',
      x0: Math.round(W * 0.065),
      y0: Math.round(H * 0.060),
      x1: Math.round(W * 0.495),
      y1: Math.round(H * 0.095),
    });
  }
  // Closing echo badge (t = 56.20 - 59.40s, duration 3.20s > 2.43s readcheck min!)
  if (t >= 56.20 && t <= 59.40) {
    list.push({
      id: 'closing-badge',
      text: 'MISI DI-UPGRADE',
      x0: Math.round(W * 0.27),
      y0: Math.round(H * 0.040),
      x1: Math.round(W * 0.73),
      y1: Math.round(H * 0.076),
    });
  }
  // Brief comic onomatopoeia (not meant to be read slowly: pass: true)
  if (t >= 18.85 && t <= 19.35) {
    list.push({ id: 'sfx-kress', text: 'KRESS!', x0: 320, y0: 600, x1: 760, y1: 760, pass: true });
  }
  if (t >= 31.78 && t <= 32.32) {
    list.push({ id: 'sfx-prang', text: 'PRANG!!', x0: 260, y0: 420, x1: 820, y1: 620, pass: true });
  }
  if (t >= 32.98 && t <= 33.48) {
    list.push({ id: 'sfx-cetek', text: 'CETEK!', x0: 290, y0: 320, x1: 790, y1: 490, pass: true });
  }
  return list;
}

export function drawOverlay(ctx, W, H, t, state, anchors) {
  ctx.clearRect(0, 0, W, H);
  const s = W / 1080;

  // --- 1. WORLD-TRACKED COMIC FX ---
  for (const item of state.fx || []) {
    const age = t - item.t0;
    if (age < 0) continue;
    const anc = anchors[item.who];
    if (!anc) continue;

    if (item.type === 'sweat') {
      drawSweatDrop(ctx, anc.sweat.x, anc.sweat.y, age, s);
    } else if (item.type === 'shock_lines') {
      drawShockLines(ctx, anc.face.x, anc.face.y, age);
    } else if (item.type === 'kress') {
      drawStarburstWord(ctx, W * 0.28, H * 0.54, 'KRESS!', age, '#fff6d8', '#f59e0b', 0.48);
    } else if (item.type === 'prang') {
      drawStarburstWord(ctx, W * 0.50, H * 0.19, 'PRANG!!', age, '#ffe366', '#ef4444', 0.54);
    } else if (item.type === 'cetek') {
      drawStarburstWord(ctx, W * 0.50, H * 0.15, 'CETEK!', age, '#fffef2', '#f59e0b', 0.48);
    } else if (item.type === 'sparkles') {
      drawSparkles(ctx, anc.face.x, anc.face.y - 25 * s, t, age);
    }
  }

  // --- 2. OPENING & CLOSING EDITORIAL PILL BADGES (TOP SAFE ZONE) ---
  if (t >= 0.0 && t <= 3.28) {
    const alpha = t > 2.95 ? 1 - seg(t, 2.95, 3.28) : 1.0;
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    const bx = W * 0.065;
    const by = H * 0.060;
    const bw = W * 0.43;
    const bh = H * 0.035;
    drawRoundRect(ctx, bx, by, bw, bh, bh * 0.5);
    ctx.fillStyle = 'rgba(26, 28, 36, 0.84)';
    ctx.fill();
    ctx.lineWidth = 4 * s;
    ctx.strokeStyle = '#1fb6aa';
    ctx.stroke();

    // Little pulsing teal recording dot
    ctx.fillStyle = '#1fb6aa';
    ctx.beginPath();
    ctx.arc(bx + 28 * s, by + bh * 0.5, 8 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `700 ${Math.round(28 * s)}px Fredoka, sans-serif`;
    ctx.fillStyle = '#f8f2e4';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('02:00 · MISI SENYAP', bx + 48 * s, by + bh * 0.5 + 1);
    ctx.restore();
  }

  if (t >= 56.20 && t <= 59.40) {
    const pop = back(seg(t, 56.20, 56.45), 1.6);
    ctx.save();
    const cx = W * 0.5;
    const cy = H * 0.058;
    const bw = W * 0.46;
    const bh = H * 0.036;
    ctx.translate(cx, cy);
    ctx.scale(pop, pop);
    drawRoundRect(ctx, -bw / 2, -bh / 2, bw, bh, bh * 0.5);
    ctx.fillStyle = '#1fb6aa';
    ctx.fill();
    ctx.lineWidth = 6 * s;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.font = `700 ${Math.round(34 * s)}px Fredoka, sans-serif`;
    ctx.fillStyle = '#fffdf8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MISI DI-UPGRADE', 0, 2);
    ctx.restore();
  }

  // --- 3. SPEAKER-TAG PILL + POP-IN CAPTIONS (SAFE ZONE y = 66% - 76%, CLEAR OF BOTTOM 18%!) ---
  const cap = state.caption;
  if (cap) {
    const sp = SPEAKERS[cap.speaker];
    const age = t - cap.t0;
    const pop = age < 0.15 ? 0.84 + 0.16 * back(age / 0.15, 2.0) : 1.0;

    ctx.save();
    const centerX = W * 0.5;
    const pillY = H * 0.678;
    const textY = H * 0.735;

    // A) Colored Speaker-Tag Pill Badge
    ctx.save();
    ctx.translate(centerX, pillY);
    ctx.scale(pop, pop);
    ctx.font = `700 ${Math.round(32 * s)}px Fredoka, sans-serif`;
    const nameW = ctx.measureText(sp.name).width;
    const pillW = nameW + 86 * s;
    const pillH = 54 * s;

    // Soft offset shadow
    drawRoundRect(ctx, -pillW / 2 + 4 * s, -pillH / 2 + 6 * s, pillW, pillH, pillH / 2);
    ctx.fillStyle = 'rgba(35, 27, 20, 0.48)';
    ctx.fill();

    // Pill body
    drawRoundRect(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);
    ctx.fillStyle = sp.color;
    ctx.fill();
    ctx.lineWidth = 5.5 * s;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Crisp speaker icon + uppercase speaker name
    drawSpeakerIcon(ctx, -pillW / 2 + 34 * s, 0, 24 * s, '#fffdf8');
    ctx.fillStyle = '#fffdf8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(sp.name, -pillW / 2 + 58 * s, 2 * s);
    ctx.restore();

    // B) Bold Outlined Pop-In Dialogue Text (1-3 words, auto-wrapped max 2 lines inside safe width!)
    ctx.save();
    ctx.translate(centerX, textY);
    const textScale = pop * (cap.punch ? 1.07 : 1.0);
    ctx.scale(textScale, textScale);

    const fontSize = Math.round((cap.text.length > 20 ? 60 : 70) * s);
    ctx.font = `700 ${fontSize}px Fredoka, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    // Word-wrap nicely within W * 0.78 (keeping clear of right-side Shorts UI icon strip!)
    const maxW = W * 0.76;
    const words = cap.text.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(cand).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = cand;
      }
    }
    if (cur) lines.push(cur);

    const lineH = fontSize * 1.18;
    const hiTarget = (cap.hi || '').toLowerCase();

    for (let li = 0; li < lines.length; li++) {
      const lineStr = lines[li];
      const ly = li * lineH;
      const tokens = lineStr.split(' ');
      const spaceW = ctx.measureText(' ').width;
      const totalW = ctx.measureText(lineStr).width;
      let curX = -totalW / 2;

      for (let ti = 0; ti < tokens.length; ti++) {
        const tok = tokens[ti];
        const isHi = hiTarget && (
          tok.toLowerCase().includes(hiTarget) ||
          hiTarget.split(' ').some(part => part.length > 2 && tok.toLowerCase().includes(part))
        );

        // Warm drop shadow
        ctx.lineWidth = Math.round(16 * s);
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(35, 27, 20, 0.65)';
        ctx.strokeText(tok, curX + 4 * s, ly + 6 * s);

        // Crisp dark espresso stroke
        ctx.lineWidth = Math.round(15 * s);
        ctx.strokeStyle = INK;
        ctx.strokeText(tok, curX, ly);

        // Bright fill (speaker accent for highlight word, warm white otherwise)
        ctx.fillStyle = isHi ? HI_COLORS[cap.speaker] : '#fffdf8';
        ctx.fillText(tok, curX, ly);

        curX += ctx.measureText(tok).width + spaceW;
      }
    }
    ctx.restore();
    ctx.restore();
  }
}
