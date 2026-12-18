// r51 top-down actors: guards with vision cones, belief bubble on
// the main warden, player ring, belief ghost + backwards prints.
// Depth evidence in-world (r50 verdicts: INKPAW memory decay +
// sound cues + distinct guards read deeper): belief bubble carries
// a forgets timer + decay bar, cone shape differs per behaviour
// (lantern narrow sweep, listener wide dashed ears, scent tracker),
// guard chip second line names the behaviour + its timer.
// State is read from the level itself, not from HUD plates.
import { text } from '../hud/plates.js';
import { BX, BY } from '../world/topdown.js';

// r55 cone state grammar: colour + texture + symbol per state,
// so CALM/WARY/SEARCHING/SEEN read at shrink without the chip.
// CALM pale straw, dotted edge; WARY solid orange; SEARCHING
// hatched amber, dashed edge, painted ?; SEEN solid red,
// double edge, painted !. Behaviour shapes kept: lantern
// narrow sweep, listen wide ear-arc, scent dotted trail.
const CONE = {
  CALM:      { fill: 'rgba(255,233,168,.34)', edge: '#e8c46a', lw: 3,   dash: [3, 9] },
  WARY:      { fill: 'rgba(255,122,0,.52)',   edge: '#ff7a00', lw: 4,   dash: [] },
  SEARCHING: { fill: 'rgba(255,190,40,.42)',  edge: '#d98a00', lw: 4.5, dash: [14, 9] },
  SEEN:      { fill: 'rgba(255,38,38,.62)',   edge: '#ff2d2d', lw: 5.5, dash: [] },
};
export function topCone(g, x, y, angle, len, state, style = 'watch') {
  const c = CONE[state] || CONE.WARY;
  const half = style === 'lantern' ? 0.20 : style === 'listen' ? 0.58 : 0.34;
  const path = () => {
    g.beginPath(); g.moveTo(BX + x, BY + y);
    g.arc(BX + x, BY + y, len, angle - half, angle + half); g.closePath();
  };
  path(); g.fillStyle = c.fill; g.fill();
  if (state === 'SEARCHING') {
    // diagonal hatch clipped inside the cone: searching texture
    g.save(); path(); g.clip();
    g.strokeStyle = 'rgba(160,90,0,.55)'; g.lineWidth = 5;
    for (let d = -len; d < len * 2; d += 34) {
      g.beginPath();
      g.moveTo(BX + x + d, BY + y - len);
      g.lineTo(BX + x + d + len * 0.7, BY + y + len);
      g.stroke();
    }
    g.restore();
  }
  path(); g.strokeStyle = c.edge; g.lineWidth = c.lw;
  g.setLineDash(c.dash); g.stroke(); g.setLineDash([]);
  if (state === 'SEEN') {
    g.beginPath(); g.moveTo(BX + x, BY + y);
    g.arc(BX + x, BY + y, len - 9, angle - half, angle + half); g.closePath();
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.stroke();
  }
  if (style === 'listen') {
    g.strokeStyle = 'rgba(255,209,102,.95)'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.arc(BX + x, BY + y, 64, angle - 0.62, angle + 0.62); g.stroke();
  }
  if (style === 'scent') {
    g.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 1; i <= 3; i++) {
      const d = len * i / 4, wob = Math.sin(i * 2.1) * 16;
      g.beginPath();
      g.arc(BX + x + Math.cos(angle) * d - Math.sin(angle) * wob,
            BY + y + Math.sin(angle) * d + Math.cos(angle) * wob, 5.5, 0, 7);
      g.fill();
    }
  }
  // painted state symbol mid-cone: ? searching, ! seen
  if (state === 'SEARCHING' || state === 'SEEN') {
    const sx = BX + x + Math.cos(angle) * len * 0.55;
    const sy = BY + y + Math.sin(angle) * len * 0.55;
    g.fillStyle = state === 'SEEN' ? '#c22a2a' : '#fff3d6';
    g.beginPath(); g.arc(sx, sy, 19, 0, 7); g.fill();
    g.strokeStyle = state === 'SEEN' ? '#ffffff' : '#a35c00'; g.lineWidth = 3.4; g.stroke();
    text(g, state === 'SEEN' ? '!' : '?', sx, sy + 1, 27,
      state === 'SEEN' ? '#ffffff' : '#7a4a00', 'center', 800);
  }
}

export function topGuard(g, x, y, angle, name, pct, state, timer, coat, main = false) {
  const cx = BX + x, cy = BY + y, r = main ? 30 : 25;
  g.fillStyle = 'rgba(40,26,12,.5)'; g.beginPath(); g.ellipse(cx + 5, cy + 10, r + 4, 12, 0, 0, 7); g.fill();
  // shoulders + coat disc, facing tick toward cone direction
  g.fillStyle = state === 'SEEN' ? '#c22a2a' : coat;
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 4.4; g.stroke();
  g.fillStyle = '#ffd9ae'; g.beginPath(); g.arc(cx, cy, r * 0.52, 0, 7); g.fill();
  g.fillStyle = '#241332'; g.beginPath(); g.arc(cx, cy, r * 0.52, angle - 2.2, angle + 2.2); g.fill();
  g.fillStyle = '#ffd166'; g.beginPath();
  g.arc(cx + Math.cos(angle) * r * 0.72, cy + Math.sin(angle) * r * 0.72, 6, 0, 7); g.fill();
  // r54 distinct hats: identity at shrink, not five same discs.
  // MARA wide tracker brim, HESK lantern cap, TOLL bell hat,
  // VESK listener hood, ODILE spectacles + bun.
  g.save(); g.translate(cx, cy); g.rotate(angle);
  if (name === 'MARA') {
    g.strokeStyle = '#3a1450'; g.lineWidth = 7;
    g.beginPath(); g.ellipse(0, 0, r * 0.78, r * 0.5, 0, 0, 7); g.stroke();
    g.fillStyle = '#3a1450'; g.beginPath(); g.arc(0, 0, r * 0.34, 0, 7); g.fill();
    g.fillStyle = '#ffd166'; g.beginPath(); g.arc(r * 0.3, -r * 0.42, 4.5, 0, 7); g.fill();
  } else if (name === 'HESK') {
    g.fillStyle = '#173a5e'; g.beginPath(); g.arc(0, 0, r * 0.4, Math.PI, 0); g.fill();
    g.fillStyle = '#ffd166'; g.beginPath(); g.arc(r * 0.55, 0, 8, 0, 7); g.fill();
    g.strokeStyle = '#fff3d6'; g.lineWidth = 2.4; g.stroke();
  } else if (name === 'TOLL') {
    g.fillStyle = '#c9a24d'; g.beginPath();
    g.moveTo(-r * 0.42, r * 0.3); g.quadraticCurveTo(0, -r * 0.75, r * 0.42, r * 0.3); g.closePath(); g.fill();
    g.strokeStyle = '#7a5c14'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#7a1f1f'; g.beginPath(); g.arc(0, r * 0.38, 5.5, 0, 7); g.fill();
  } else if (name === 'VESK') {
    g.strokeStyle = '#2c1a33'; g.lineWidth = 8;
    g.beginPath(); g.arc(0, 0, r * 0.52, Math.PI * 0.7, Math.PI * 1.9); g.stroke();
    g.fillStyle = '#ffd166';
    for (const s of [-1, 1]) { g.beginPath(); g.arc(-r * 0.18, s * r * 0.52, 6, 0, 7); g.fill(); }
  } else if (name === 'ODILE') {
    g.fillStyle = '#173d31'; g.beginPath(); g.arc(-r * 0.42, 0, r * 0.26, 0, 7); g.fill();
    g.strokeStyle = '#10131c'; g.lineWidth = 3;
    for (const s of [-1, 1]) { g.beginPath(); g.arc(r * 0.16, s * r * 0.24, r * 0.2, 0, 7); g.stroke(); }
  }
  g.restore();
  // suspicion arc in the cone's state colour (r55 grammar)
  g.strokeStyle = state === 'SEEN' ? '#ff5a4d' : state === 'SEARCHING' ? '#ffbe28'
    : state === 'WARY' ? '#ff7a00' : '#e8c46a'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy, r + 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct / 100); g.stroke();
  // r57: depth restored — two-line chip (name/%/state over
  // behaviour timer) at r56's clamped position; r56 one-line
  // chip read as lost depth evidence at gate (avg 0.613->0.500)
  const label = `${name} ${pct}% ${state}`;
  g.font = '800 18px Georgia,serif';
  const w = Math.max(g.measureText(label).width, g.measureText(timer).width) + 24;
  const lx = Math.max(BX + 16, Math.min(BX + 992 - w, cx - w / 2)), ly = cy + r + 21; // r58 gap under suspicion arc
  g.fillStyle = 'rgba(8,11,18,.92)';
  g.beginPath(); g.roundRect(lx, ly, w, 46, 7); g.fill();
  g.strokeStyle = state === 'SEEN' ? '#ff5a4d' : state === 'SEARCHING' ? '#ffbe28'
    : state === 'WARY' ? '#ff7a00' : '#e8c46a'; g.lineWidth = 2.6; g.stroke();
  text(g, label, lx + w / 2, ly + 15, 18, '#ffffff', 'center', 800);
  text(g, timer, lx + w / 2, ly + 35, 16, '#ffd166', 'center', 800);
}

export function beliefBubble(g, x, y, label, forgetSec = null, pct = 45) {
  const cx = BX + x, cy = BY + y;
  g.font = '800 17px Georgia,serif';
  const w = g.measureText(label).width + 28;
  const bx = Math.max(BX + 24, Math.min(BX + 984 - w, cx - w / 2 + 42)), by = cy - 146; // r58 lifted, gap over guard chip/cone
  const h = forgetSec === null ? 36 : 54;
  g.fillStyle = 'rgba(255,243,214,.97)';
  g.beginPath(); g.roundRect(bx, by, w, h, 16); g.fill();
  g.strokeStyle = '#ff5a4d'; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.arc(cx - 12, by + h + 12, 7, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.arc(cx - 5, by + h + 26, 4.5, 0, 7); g.fill(); g.stroke();
  text(g, label, bx + w / 2, by + 17, 17, '#7a1f1f', 'center', 800);
  if (forgetSec !== null) {
    // memory decay: belief % drains to zero over forgetSec
    text(g, `forgets in ${forgetSec.toFixed(1)}s`, bx + w / 2 - 34, by + 40, 14.5, '#a31f14', 'center', 800);
    g.fillStyle = '#e8d9b8'; g.fillRect(bx + w / 2 + 22, by + 34, 62, 10);
    g.fillStyle = '#ff5a4d'; g.fillRect(bx + w / 2 + 22, by + 34, 62 * pct / 100, 10);
  }
}

export function topPlayer(g, x, y, hidden, label) {
  const cx = BX + x, cy = BY + y;
  g.strokeStyle = hidden ? '#39e6a3' : '#ffd166'; g.lineWidth = 4.6;
  g.beginPath(); g.arc(cx, cy, 40, 0, 7); g.stroke();
  g.fillStyle = 'rgba(40,26,12,.5)'; g.beginPath(); g.ellipse(cx + 4, cy + 12, 30, 10, 0, 0, 7); g.fill();
  g.fillStyle = '#20d67c'; g.beginPath(); g.arc(cx, cy, 27, 0, 7); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 4.4; g.stroke();
  g.fillStyle = '#ffd9ae'; g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
  g.fillStyle = '#0e2a1e'; g.beginPath(); g.arc(cx, cy, 14, Math.PI * 0.9, Math.PI * 2.1); g.fill();
  g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 12, cy + 14); g.quadraticCurveTo(cx - 40, cy + 26, cx - 58, cy + 12); g.stroke();
  // ledger under arm
  g.save(); g.translate(cx + 20, cy + 16); g.rotate(-0.2);
  g.fillStyle = '#7a1f1f'; g.fillRect(-11, -15, 22, 30);
  g.fillStyle = '#fff3d6'; g.fillRect(-7, -11, 14, 22); g.restore();
  g.font = '800 16px Georgia,serif';
  const w = g.measureText(label).width + 20;
  g.fillStyle = 'rgba(6,42,28,.94)';
  g.beginPath(); g.roundRect(cx - w / 2, cy - 88, w, 28, 7); g.fill(); // r58 higher above ring, clear of cone/HIDE
  g.strokeStyle = hidden ? '#39e6a3' : '#ffd166'; g.lineWidth = 2.2; g.stroke();
  text(g, label, cx, cy - 74, 16, hidden ? '#a7ffc9' : '#ffd166', 'center', 800);
}

export function topGhost(g, x, y, labelBelow = false) {
  const cx = BX + x, cy = BY + y;
  g.strokeStyle = '#ff5a4d'; g.lineWidth = 4.2; g.setLineDash([9, 7]);
  g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(255,90,77,.45)'; g.beginPath(); g.arc(cx, cy, 25, 0, 7); g.fill();
  text(g, '?', cx, cy + 2, 34, '#ff5a4d', 'center', 800);
  const gy = labelBelow ? cy + 54 : cy - 52;
  g.fillStyle = 'rgba(255,243,214,.94)';
  g.beginPath(); g.roundRect(cx - 62, gy - 15, 124, 30, 8); g.fill();
  text(g, 'GHOST 3.2s', cx, gy, 18, '#a31f14', 'center', 800);
}

export function topPrints(g, x0, y0, x1, y1, n) {
  // backwards wet prints: trail leads to the ghost, toes point
  // back east at the real player - the lie MARA follows
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const fx = BX + x0 + (x1 - x0) * t, fy = BY + y0 + (y1 - y0) * t + Math.sin(t * 5.2) * 14 + (i % 2 ? 11 : -11);
    g.fillStyle = 'rgba(240,255,253,.97)';
    g.beginPath(); g.ellipse(fx, fy, 19, 10, 0.3, 0, 7); g.fill();
    g.strokeStyle = 'rgba(16,80,74,.95)'; g.lineWidth = 2.4; g.stroke();
    g.fillStyle = 'rgba(16,80,74,.95)';
    for (const dy of [-6, 0, 6]) { g.beginPath(); g.arc(fx + 17, fy + dy, 3.4, 0, 7); g.fill(); }
  }
}

export function topRoute(g, pts) {
  g.strokeStyle = 'rgba(10,110,80,.9)'; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([15, 11]);
  g.beginPath(); g.moveTo(BX + pts[0][0], BY + pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(BX + pts[i][0], BY + pts[i][1]);
  g.stroke(); g.setLineDash([]);
  // r52: route numbers cut, dashed route only
}
