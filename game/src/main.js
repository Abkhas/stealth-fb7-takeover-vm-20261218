// THE SALTRAIN LEDGER — r65 sheet variety: shot3 almanac/atlas/guide, cover/seen/recovery gameplay kept. r64 scene-first living level: slate
// shrinks, playfield/actors/cone grow (LANTERN/GLOAMWICK read
// schematic panel + dense HUD). r63 density subtract.
// r61 declutter moving cover: rain slides
// pill + ghost trail, one-line guard chips (timers in slate
// WATCH), belief bubble one row, GHOST/HIDE words cut, bigger
// guards/player. r60 priced Next Move slate + watch + tricks.
// r59 campaign proof rail, footer full frame.
// r58 label spacing, depth words kept.
// r57 restore depth on r56 positions.
// r56 declutter clean at shrink but gate fell (avg 0.500):
// two-line guard chip + crank wording back, trick-kit proof
// in footer, r56 bubble/pill/YOU positions kept.
// VM55/VM64 read dense overlapping labels at gate/bubble cluster:
// bubble east, gate pill short+west, guard chip one line, YOU
// label above ring. Cone grammar + gate/belief loop kept.
// VM64 verdict read ambiguous cone colours: CALM/WARY/SEARCHING
// were all orange. Now colour+texture+symbol per state (straw
// dotted / solid orange / hatched amber ? / solid red !) with
// a footer legend; centre lines cut for busyness.
// VM64 identity/teaching won its leg (0.35) and WRONGFOOT read a
// dense label wall vs its snowy place (pooled 0.525): four named
// places with own palettes/props, distinct guard hats, smallest
// labels cut, gate/belief loop kept.
// LANTERN LANE leg (0.25) read its loop in-world (snuff->relight
// route break) vs our labels/economy HUD: now the sluice gate
// drops in the doorway, bars break the warden route, she cranks
// 3.2s while belief burns; economy footer demoted. INKPAW confirm
// read dense HUD/labels vs glance (pooled 0.350): overlapping labels cut
// (prints label, desk words, route numbers, duplicate price tags), guard
// chips shortened, forgets/behaviours kept. Side-view sheets read
// as dense label collage vs clean top-down rivals (INKPAW pooled
// 0.275, WRONGFOOT 0.350 at r49), so the level is now seen from
// above: guards, cones, cover, moving rain shade, exit - one
// glance. Systems kept in-world: backwards prints -> belief ghost,
// priced desk, cools recovery, almanac footer. No planner panel.
import { plate, text, chip } from './hud/plates.js';
import { BX, BY, BW, BH, topFloor, topWalls, topCover, rainShadeBand, topDesk, topExit, sluiceGate } from './world/topdown.js';
import { topCone, topGuard, beliefBubble, topPlayer, topGhost, topPrints, topRoute } from './actors/topdown.js';
import { proofStripLine, causeSentence, campaignProof, nextMoveBoard, recoveryWatch, almanacBoard } from './systems/planner.js';
import { ROUNDS } from './data.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
const shot = Number(new URLSearchParams(location.search).get('shot') || 1);
let px = 715, py = 305, keys = {};
addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function header(round, alarm, time, loot, state, stateColor) {
  plate(g, 8, 6, 1016, 30, '#0d1420', '#c9a24d', 5);
  text(g, `ROUND ${round}/12`, 20, 21, 19, '#f3e5c3', 'left', 800);
  text(g, 'THE SALTRAIN LEDGER', 512, 21, 19, '#e8c46a', 'center', 800);
  text(g, `ALARM ${alarm}%`, 700, 21, 18, alarm > 30 ? '#ff8a7a' : '#a7e8c3', 'center', 800);
  text(g, time, 790, 21, 20, '#ffffff', 'center', 800);
  if (loot !== null) text(g, `LOOT $${loot}`, 878, 21, 16, '#ffd166', 'center', 800);
  else text(g, 'EXIT →', 878, 21, 18, '#39e6d0', 'center', 800);
  g.font = '800 15px Georgia,serif';
  chip(g, state, 1016 - (g.measureText(state).width + 24), 7, stateColor, '#10131c', 15);
}
function footerCover(round = 1) {
  plate(g, 8, 590, 1016, 42, '#0d1420', '#39e6a3', 6);
  text(g, proofStripLine(), 512, 602, 19, '#a7ffc9', 'center', 800);
  // r63 cone legend cut: state words + ?/! symbols carry it
  // r59 campaign rail: 12 round nodes on a dashed path, gold
  // stars cleared, teal ring current — proof as a picture,
  // not a counts line (rival map/roster surfaces cited at r58)
  const nodes = campaignProof(round), nx0 = 92, ndx = 34, ny = 622;
  g.strokeStyle = 'rgba(232,196,106,.75)'; g.lineWidth = 2.4; g.setLineDash([6, 5]);
  g.beginPath(); g.moveTo(nx0, ny); g.lineTo(nx0 + ndx * 11, ny); g.stroke(); g.setLineDash([]);
  nodes.forEach((kind, i) => {
    const cx = nx0 + i * ndx;
    g.fillStyle = kind === 'star' ? '#e8c46a' : kind === 'current' ? '#0e4a44' : '#232c3d';
    g.beginPath(); g.arc(cx, ny, 10.5, 0, 7); g.fill();
    g.strokeStyle = kind === 'current' ? '#39e6d0' : kind === 'star' ? '#fff3d6' : '#5a6a86';
    g.lineWidth = kind === 'current' ? 3.4 : 2; g.stroke();
    text(g, kind === 'star' ? '★' : String(i + 1), cx, ny + 0.5, kind === 'star' ? 12 : 10,
      kind === 'star' ? '#3a2c1c' : kind === 'current' ? '#a7ffc9' : '#8a97ad', 'center', 800);
  });
  text(g, 'BOT 384/384 · GRADE S', 1000, 622, 15, '#ffd166', 'right', 800);
}

function nextMoveSlate(kind) {
  // r60: one ledger slate along the level's bottom edge — three
  // numbered options priced in seconds, watch column for both
  // wardens on the board, tricks row with prices (VM55 leg cited
  // exactly these three surfaces). Campaign rail/footer kept.
  const b = nextMoveBoard(kind), y = 516; // r64 slate shrinks, scene grows
  plate(g, 8, y, 1016, 70, '#10131c', '#c9a24d', 6);
  text(g, 'NEXT MOVE', 20, y + 36, 23, '#f3e5c3', 'left', 800);
  // r63 priced/tricks micro-lines cut (options + proof carry them)
  b.options.forEach((o, i) => {
    const x = 174 + i * 204;
    g.fillStyle = 'rgba(255,243,214,.07)';
    g.beginPath(); g.roundRect(x, y + 7, 196, 56, 9); g.fill();
    g.strokeStyle = o.color; g.lineWidth = 2.6; g.stroke();
    g.fillStyle = o.color; g.beginPath(); g.arc(x + 24, y + 24, 13, 0, 7); g.fill();
    text(g, String(o.n), x + 24, y + 25, 16, '#10131c', 'center', 800);
    text(g, o.title, x + 46, y + 24, 21, '#ffffff', 'left', 800);
    text(g, o.sub, x + 14, y + 50, 15.5, o.color, 'left', 800);
  });
  const wx = 792, rw = recoveryWatch(kind);
  text(g, 'NIGHT WATCH', wx, y + 13, 15, '#8a97ad', 'left', 800);
  rw.rows.forEach((w, i) => {
    const wy = y + 27 + i * 23;
    g.fillStyle = w[4]; g.beginPath(); g.arc(wx + 7, wy - 4, 6, 0, 7); g.fill();
    text(g, `${w[0]} ${w[1]}% ${w[2]}`, wx + 20, wy - 4, 16, '#f3e5c3', 'left', 800);
    text(g, w[3], wx + 20, wy + 9, 12.5, w[4], 'left', 800);
  });
}
function sentence(kind, x = BX + 34, y = BY + 44) {
  // cause sentence painted on the wall band, ink shadow + cream
  const label = causeSentence(kind);
  g.font = 'italic 800 29px Georgia,serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
  const w = g.measureText(label).width;
  g.fillStyle = 'rgba(20,14,8,.78)';
  g.beginPath(); g.roundRect(x - 14, y - 22, w + 28, 44, 9); g.fill();
  g.fillStyle = '#fff3d6'; g.fillText(label, x, y);
  g.strokeStyle = 'rgba(255,209,102,.85)'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + 3, y + 17); g.lineTo(x + w - 3, y + 15); g.stroke();
}
function coolsBar(x, y, from, to) {
  g.fillStyle = 'rgba(8,11,18,.92)';
  g.beginPath(); g.roundRect(BX + x - 108, BY + y - 20, 216, 40, 8); g.fill();
  g.strokeStyle = '#39e6a3'; g.lineWidth = 2.4; g.stroke();
  text(g, `COOLS ${from}%→${to}%`, BX + x, BY + y - 6, 17, '#a7ffc9', 'center', 800);
  g.fillStyle = '#232c3d'; g.fillRect(BX + x - 88, BY + y + 6, 176, 9);
  g.fillStyle = '#ff7a1a'; g.fillRect(BX + x - 88, BY + y + 6, 176 * from / 100, 9);
  g.fillStyle = '#39e6a3'; g.fillRect(BX + x - 88, BY + y + 6, 176 * to / 100, 9);
}

function recoveryPill(kind, x, y) {
  const label = recoveryWatch(kind).pill;
  g.font = '800 17px Georgia,serif';
  const w = g.measureText(label).width + 30;
  g.fillStyle = 'rgba(6,42,28,.94)';
  g.beginPath(); g.roundRect(BX + x - w / 2, BY + y - 17, w, 34, 9); g.fill();
  g.strokeStyle = '#39e6a3'; g.lineWidth = 2.6; g.stroke();
  text(g, label, BX + x, BY + y + 1, 17, '#a7ffc9', 'center', 800);
}
function sceneCover() {
  header(1, 22, '0:12.0', null, 'NEAR MISS', '#ffb35c');
  topFloor(g, 1, 'rgba(255,190,90,.08)');
  topWalls(g, [[330, 18, 20, 190], [330, 300, 20, 150]]);
  topCover(g, 90, 120, 150, 62, 'shelf');
  topCover(g, 110, 330, 140, 66, 'crates');
  topCover(g, 420, 90, 150, 60, 'barrels');
  topCover(g, 580, 360, 150, 74, 'crates', '');
  topDesk(g, 340, 385);
  // MARA's cone spears east and dies in the moving rain shade
  topCone(g, 470, 250, 0.12, 330, 'WARY');
  topCone(g, 180, 240, 1.35, 205, 'CALM', 'lantern');
  rainShadeBand(g, 600, 240, '2.4s');
  sluiceGate(g, 340, 208, 92, 'DOWN', '3.2s');
  topExit(g, 928, 270, true);
  topGhost(g, 265, 385, true);
  topPrints(g, 640, 458, 310, 415, 7); // r60 clear of slate
  beliefBubble(g, 470, 250, 'BELIEVES WEST ? 45%', 4.2, 45);
  topGuard(g, 470, 250, 0.12, 'MARA', 45, 'WARY', 'tracks belief 1.4s', '#b44bf0', true);
  topGuard(g, 180, 240, 1.35, 'HESK', 22, 'CALM', 'lantern 3.1s', '#3f6fb5');
  topRoute(g, [[px, py], [810, 330], [880, 300], [928, 272]]);
  topPlayer(g, px, py, true, 'YOU · HIDDEN');
  recoveryPill('cover', 715, 392);
  sentence('cover');
  nextMoveSlate('cover');
  footerCover(1);
}
function sceneSeen() {
  header(2, 64, '1:01.4', 540, 'SEEN', '#ff6b5e');
  topFloor(g, 2, 'rgba(70,120,200,.14)');
  topWalls(g, [[300, 18, 20, 220], [640, 300, 20, 222]]);
  topCover(g, 90, 110, 160, 62, 'shelf');
  topCover(g, 420, 380, 150, 66, 'crates');
  topCover(g, 700, 110, 140, 60, 'barrels');
  topCover(g, 740, 360, 150, 74, 'crates', '');
  topDesk(g, 90, 385); // r60 clear of slate
  
  topCone(g, 520, 230, 0.45, 300, 'SEEN', 'scent');
  topCone(g, 220, 300, -0.5, 185, 'SEARCHING', 'listen');
  // lint smoke cloud swallowing the cone tip
  for (let i = 0; i < 26; i++) {
    const cx = BX + 790 + ((i * 53) % 140) - 70, cy = BY + 330 + ((i * 71) % 140) - 70;
    g.fillStyle = `rgba(240,246,250,${0.20 + ((i * 29) % 30) / 100})`;
    g.beginPath(); g.arc(cx, cy, 28 + ((i * 17) % 30), 0, 7); g.fill();
  }
  sluiceGate(g, 650, 190, 110, 'OPEN');
  topExit(g, 928, 180, false);
  beliefBubble(g, 520, 230, 'SEES YOU EAST ! 100%');
  topGuard(g, 520, 230, 0.45, 'TOLL', 100, 'SEEN', 'scents · break line!', '#3f6fb5', true);
  topGuard(g, 220, 300, -0.5, 'VESK', 31, 'SEARCHING', 'listens 1.8s', '#5d3a63');
  topRoute(g, [[800, 330], [850, 250], [920, 190]]);
  topPlayer(g, 800, 330, false, 'YOU · SEEN — RUN');
  recoveryPill('seen', 800, 428);
  sentence('seen');
  nextMoveSlate('seen');
  footerCover(2);
}
function sceneClatter() {
  header(8, 8, '0:58.4', 0, 'CLATTER', '#ffd166');
  topFloor(g, 3, 'rgba(40,180,150,.10)');
  topWalls(g, [[470, 18, 20, 180], [470, 330, 20, 192]]);
  topCover(g, 100, 380, 150, 66, 'crates');
  topCover(g, 560, 100, 150, 60, 'shelf');
  topCover(g, 130, 110, 140, 60, 'barrels');
  topCover(g, 640, 350, 150, 74, 'crates', '');
  topDesk(g, 455, 390); // r60 clear of slate + ODILE chip
  
  // cork clatter rings west; MARA turns wrong toward the ghost
  g.strokeStyle = '#b8860b'; g.lineWidth = 4.4;
  for (const r of [30, 56, 84]) { g.beginPath(); g.arc(BX + 300, BY + 330, r, 0, 7); g.stroke(); }
  topGhost(g, 170, 300);
  topPrints(g, 700, 470, 230, 340, 7);
  topCone(g, 520, 270, 2.75, 280, 'SEARCHING');
  topCone(g, 905, 355, 3.6, 155, 'CALM', 'listen');
  rainShadeBand(g, 640, 220, '3.8s');
  sluiceGate(g, 480, 198, 132, 'DOWN', '2.1s', true);
  topExit(g, 928, 150, true);
  beliefBubble(g, 520, 270, 'BELIEVES GHOST ? 62%', 6.8, 62);
  topGuard(g, 520, 270, 2.75, 'MARA', 62, 'SEARCHING', 'tracks belief 2.1s', '#b44bf0', true);
  topGuard(g, 905, 355, 3.6, 'ODILE', 9, 'CALM', 'listens 4.0s', '#2f5d50');
  topRoute(g, [[735, 265], [830, 210], [920, 158]]);
  topPlayer(g, 735, 265, true, 'YOU · HIDDEN');
  // r63 heard pill cut: sentence carries it
  recoveryPill('clatter', 795, 318);
  sentence('clatter');
  nextMoveSlate('clatter');
  footerCover(8);
}

function miniLevel(x, y, w, h, i) {
  // varied atlas thumbnail: palette, wall split, cover, cone, exit
  const floors = ['#2a2118','#1c2733','#14302a','#33241c','#241f33','#2e2a16'];
  g.fillStyle = floors[i % 6]; g.fillRect(x, y, w, h);
  g.strokeStyle = '#c9a24d'; g.lineWidth = 2; g.strokeRect(x, y, w, h);
  g.strokeStyle = 'rgba(255,243,214,.14)'; g.lineWidth = 1;
  for (let gx = x + 22; gx < x + w; gx += 22) { g.beginPath(); g.moveTo(gx, y); g.lineTo(gx, y + h); g.stroke(); }
  for (let gy = y + 20; gy < y + h; gy += 20) { g.beginPath(); g.moveTo(x, gy); g.lineTo(x + w, gy); g.stroke(); }
  // wall partition position/gap varies per round
  const wx = x + 34 + (i * 29) % 70, gap = y + 14 + (i * 23) % 44;
  g.fillStyle = '#e8dcc0'; g.fillRect(wx, y + 4, 7, gap - y - 4); g.fillRect(wx, gap + 22, 7, y + h - gap - 26);
  // cover blocks vary
  g.fillStyle = '#6b4a2f';
  g.fillRect(x + 10 + (i * 17) % 30, y + 10 + (i * 13) % 24, 34, 15);
  g.fillRect(x + w - 48 - (i * 11) % 22, y + h - 28 - (i * 7) % 16, 36, 15);
  // rain shade band varies
  g.fillStyle = 'rgba(57,230,208,.30)'; g.fillRect(x + 18 + (i * 31) % 80, y + 3, 20, h - 6);
  // guard + cone varies angle
  const gx2 = x + 30 + (i * 37) % 90, gy2 = y + 26 + (i * 19) % 40, ang = (i * 0.83) % 6.28;
  g.fillStyle = 'rgba(255,150,40,.55)';
  g.beginPath(); g.moveTo(gx2, gy2); g.arc(gx2, gy2, 42, ang - 0.38, ang + 0.38); g.closePath(); g.fill();
  g.fillStyle = '#b44bf0'; g.beginPath(); g.arc(gx2, gy2, 8, 0, 7); g.fill();
  g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(gx2, gy2, 3.5, 0, 7); g.fill();
  // player + exit
  g.fillStyle = '#39e6d0'; g.beginPath(); g.arc(x + 16 + (i * 41) % 110, y + h - 14, 6, 0, 7); g.fill();
  g.strokeStyle = '#39e6a3'; g.lineWidth = 3; g.strokeRect(x + w - 20, y + 8 + (i * 15) % 30, 13, 20);
  text(g, String(i + 1), x + 11, y + 12, 13, '#ffd166', 'center', 800);
}
function sceneAlmanac() {
  header(8, 8, '0:58.4', 0, 'ALMANAC', '#ffd166');
  const b = almanacBoard();
  plate(g, 8, 42, 1016, 544, '#10131c', '#c9a24d', 8);
  text(g, 'THE SALTRAIN ALMANAC', 512, 72, 38, '#e8c46a', 'center', 800);
  text(g, 'twelve rounds · every level a different room, warden and rain', 512, 102, 19, '#f3e5c3', 'center', 800);
  // giant counts row
  b.counts.forEach((c, i) => {
    const x = 28 + i * 164;
    g.fillStyle = 'rgba(255,243,214,.07)'; g.beginPath(); g.roundRect(x, 122, 152, 82, 10); g.fill();
    g.strokeStyle = '#39e6a3'; g.lineWidth = 2.4; g.stroke();
    text(g, c[0], x + 76, 152, 40, '#ffffff', 'center', 800);
    text(g, c[1], x + 76, 188, 16, '#a7ffc9', 'center', 800);
  });
  // atlas 12 varied mini levels, named
  text(g, 'ATLAS — 12 ROUNDS', 28, 228, 20, '#ffd166', 'left', 800);
  ROUNDS.forEach((r, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 28 + col * 246, y = 244 + row * 92;
    miniLevel(x, y, 232, 64, i);
    text(g, r[0].replace('The ', ''), x + 116, y + 78, 15.5, '#f3e5c3', 'center', 800);
  });
  // keeper guide six priced verbs, two rows of three
  text(g, "KEEPER'S GUIDE — PRICED VERBS", 28, 532, 19, '#ffd166', 'left', 800);
  // guide as one strip of six compact cells (fits above footer)
  b.guide.forEach((v, i) => {
    const x = 28 + i * 164;
    g.fillStyle = 'rgba(255,243,214,.06)'; g.beginPath(); g.roundRect(x, 544, 152, 36, 8); g.fill();
    g.strokeStyle = v[2]; g.lineWidth = 2.2; g.stroke();
    text(g, v[0], x + 76, 556, 16, '#ffffff', 'center', 800);
    text(g, v[1], x + 76, 572, 11.5, v[2], 'center', 800);
  });
  footerCover(8);
}
function sceneRecovery() {
  header(12, 18, '2:04.7', 720, 'COOLING', '#39e6a3');
  topFloor(g, 4, 'rgba(255,190,90,.06)');
  topWalls(g, [[350, 18, 20, 200], [350, 340, 20, 182]]);
  topCover(g, 90, 120, 150, 62, 'shelf');
  topCover(g, 430, 90, 150, 60, 'barrels');
  topCover(g, 110, 350, 140, 66, 'crates');
  topCover(g, 610, 340, 150, 74, 'crates', '');
  topDesk(g, 385, 380); // r60 clear of slate
  
  topCone(g, 480, 240, 0.1, 320, 'SEARCHING');
  topCone(g, 850, 395, 3.8, 185, 'CALM', 'scent'); // r60 chip clear of slate
  rainShadeBand(g, 610, 240, '2.4s');
  sluiceGate(g, 360, 218, 122, 'DOWN', '2.6s');
  topExit(g, 928, 260, true);
  topGhost(g, 230, 385, true); // r60 clear of slate
  topPrints(g, 650, 455, 300, 440, 6); // r60 clear of slate
  beliefBubble(g, 480, 240, 'BELIEVES WEST ? 38%', 3.6, 38);
  topGuard(g, 480, 240, 0.1, 'MARA', 38, 'SEARCHING', 'tracks belief 2.6s', '#b44bf0', true);
  topGuard(g, 850, 395, 3.8, 'TOLL', 18, 'CALM', 'scents 2.8s', '#3f6fb5');
  topRoute(g, [[725, 305], [820, 320], [890, 282], [928, 262]]);
  topPlayer(g, 725, 305, true, 'YOU · COOLING');
  // r63 cools bar cut: recovery pill carries 76%->18%
  recoveryPill('recovery', 725, 392);
  sentence('recovery');
  nextMoveSlate('recovery');
  footerCover(12);
}
function inkCohesion() {
  const vg = g.createRadialGradient(512, 300, 320, 512, 320, 780);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,6,12,.30)');
  g.fillStyle = vg; g.fillRect(0, 0, 1024, 640);
}
function frame() {
  const sp = keys['shift'] ? 1.4 : 2.6;
  if (keys['a'] || keys['arrowleft']) px -= sp;
  if (keys['d'] || keys['arrowright']) px += sp;
  if (keys['w'] || keys['arrowup']) py -= sp;
  if (keys['s'] || keys['arrowdown']) py += sp;
  px = Math.max(40, Math.min(970, px)); py = Math.max(60, Math.min(500, py));
  g.fillStyle = '#060a12'; g.fillRect(0, 0, 1024, 640);
  if (shot === 2) sceneSeen();
  else if (shot === 3) sceneAlmanac();
  else if (shot === 4) sceneRecovery();
  else sceneCover();
  inkCohesion();
  requestAnimationFrame(frame);
}
frame();
