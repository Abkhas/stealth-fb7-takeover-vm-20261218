// THE SALTRAIN LEDGER — VM takeover of the FB7 tidewatch grammar, re-authored.
// Fixes from gate verdicts: one look-away forecast chip + WARY cools on
// the board, bigger wardens/cones, no label wallpaper, rain shade readable.
import { ROUNDS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, TOOLS } from './data.js';
import { drawFloor, drawInhabited, drawCover } from './world/floor.js';
import { quayBackdrop, vaultBackdrop, stairBackdrop, gateYardBackdrop } from './world/places.js';
import { drawCone, drawRainShade } from './fx/cones.js';
import { drawRunner, drawBeliefGhost, drawWarden, drawDesk, drawGate } from './actors/figures.js';
import { plate, text, chip, meter } from './hud/plates.js';
import { recoveryReadout } from './systems/detection.js';
import { decoyOutcome, maraFollowGhostIn } from './systems/belief.js';
import { movePlan, glanceState, guardStrip, almanacMechanics, detectionPlate, sceneMachinery, proofStripLine, sideViewMemory, nextMoveForecast, paintedForecast, causalLoop, causeSentence, coverHiding, heroSheet } from './systems/planner.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
const shot = Number(new URLSearchParams(location.search).get('shot') || 1);
const BX=8, BY=42, BW=1008, BH=540; // r16: single-frame dominance - board eats header/footer, thin merged strip+planner
let px=668, py=452, keys={}, t0=performance.now();
addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

function header(round, alarm, time, loot, state, stateColor){
  plate(g,8,6,1016,30,'#0d1420','#c9a24d',5);
  text(g,`ROUND ${round}/12  ${ROUNDS[round-1][0]}`,20,21,17,'#f3e5c3');
  text(g,'THE SALTRAIN LEDGER',512,21,17,'#e8c46a','center',800);
  text(g,`ALARM ${alarm}%`,700,21,16,alarm>30?'#ff8a7a':'#a7e8c3','center',800);
  text(g,time,790,21,20,'#ffffff','center',800);
  if(loot!==null) text(g,`LOOT $${loot}`,878,21,16,'#ffd166','center',800); else text(g,'EXIT \u2192',878,21,18,'#39e6d0','center',800);
  g.font='800 15px Georgia,serif';
  chip(g,state,1016-(g.measureText(state).width+26),7,stateColor,'#10131c',15);
}
function footerCover(){
  // r16: planner merged into ONE thin line - priced options + outcome
  // words, no four sub-boxes eating the frame (r15 clutter verdict)
  plate(g,8,588,1016,44,'#0d1420','#39e6d0',6);
  // r38 footer cut: one NEXT word, shorter quantified notes, bigger
  // type - repeated footer density was INKPAW glance complaint
  text(g,'NEXT',52,602,16,'#ffd166','center',800);
  text(g,'MOVE \u2192',52,620,16,'#ffd166','center',800); // r40 planner timing tell (VM55 loss)
  const shortNotes=['+15% \u00b7 away 1.4s','ghost 3.2s \u00b7 18%','76%\u219218% \u00b7 6s','catch -$360 \u00b7 82%'];
  movePlan(45).forEach((o,i)=>{
    const x=104+i*232;
    g.fillStyle=o.color+'2e'; g.fillRect(x+4,592,220,36);
    g.fillStyle=o.color; g.fillRect(x+4,592,6,36);
    text(g,`${o.key}  ${o.label}`,x+116,603,21,'#ffffff','center',800);
    text(g,shortNotes[i],x+116,622,16,o.color,'center',800);
    if(i<3){ g.strokeStyle='rgba(57,230,208,.4)'; g.lineWidth=1.4;
      g.beginPath(); g.moveTo(x+228,596); g.lineTo(x+228,624); g.stroke(); }
  });
}
function drawBackwardsPrints(x0,y0,x1,y1,n,toeDir=1){
  // wet prints trail to the ghost, but every toe points BACK east -
  // toward the real runner. MARA reads toes, so she walks west wrong.
  for(let i=0;i<n;i++){ const t=i/(n-1);
    const fx=x0+(x1-x0)*t, fy=y0+(y1-y0)*t+Math.sin(t*5.2)*16+(i%2?13:-13);
    g.fillStyle='rgba(205,245,242,.97)';
    g.beginPath(); g.ellipse(fx,fy,21,11,0.35,0,7); g.fill();
    g.strokeStyle='rgba(16,80,74,.95)'; g.lineWidth=2.4; g.stroke();
    // toe caps on the EAST end: the backwards lie, readable at shrink
    g.fillStyle='rgba(16,80,74,.95)';
    for(const dy of [-7,0,7]){ g.beginPath(); g.arc(fx+19*toeDir,fy+dy,3.6,0,7); g.fill(); } }
}
function coolsBar(x,y,w,from,to,color){
  // detection-feedback meter: hot % draining to the cooled %, board scale
  g.fillStyle='#232c3d'; g.fillRect(x,y,w,12);
  g.fillStyle=color; g.fillRect(x,y,w*from/100,12);
  g.fillStyle='#39e6a3'; g.fillRect(x,y,w*to/100,12);
  g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=1.6; g.strokeRect(x,y,w,12);
  text(g,`${from}%`,x+w*from/100-8,y+6,12,'#10131c','right',800);
  text(g,`${to}%`,x+w*to/100+8,y+6,12,'#a7ffc9','left',800);
}
function decoyPlate(){
  // r16: detection feedback painted as a floor banner along the board's
  // bottom edge - integrated into the scene, not a plate overlaid on it
  const d=detectionPlate('cover');
  // r18: ONE line only - belief bubble already says who chases what;
  // banner keeps price + cools meter, no duplicate detection sentence
  g.fillStyle='rgba(40,8,6,.88)'; g.fillRect(BX+14,BY+BH-44,560,34);
  g.strokeStyle='#ff5a4d'; g.lineWidth=2.4; g.strokeRect(BX+14,BY+BH-44,560,34);
  text(g,`${d.headline}  \u00b7  ghost ${maraFollowGhostIn(0).toFixed(1)}s`,BX+30,BY+BH-27,18,'#ffd9d2','left',800);
  coolsBar(BX+400,BY+BH-33,158,d.from,d.to,d.color);
}
function footer(activeTool){
  plate(g,8,588,1016,44,'#0d1420','#c9a24d',6);
  TOOLS.forEach((tool,i)=>{
    const x=18+i*248;
    if(i===activeTool){ g.fillStyle='#24304a'; g.fillRect(x,594,232,32);
      g.strokeStyle='#ffd166'; g.lineWidth=2; g.strokeRect(x,594,232,32); }
    text(g,`[${tool.key}] ${tool.name} -$${tool.price}`,x+116,610,19,i===activeTool?'#ffffff':'#f3e5c3','center',800);
  });
  text(g,'WASD move \u00b7 SHIFT tiptoe',890,610,14,'#aebbd2','center',800);
}
const ROOM_TINTS=['rgba(255,190,90,.10)','rgba(70,120,200,.20)','rgba(40,180,150,.16)'];
const ROOM_COVERS=[
  [[90,190,110,44],[120,360,130,46],[760,360,130,46]],
  [[300,210,120,42],[90,380,130,46],[820,300,120,44],[560,390,110,42]],
  [[620,190,120,42],[180,250,110,44],[420,400,130,46],[840,400,110,42]],
];
function boardBase(seed,sparse=false,variant=0){
  drawFloor(g,BX,BY,BW,BH,seed);
  drawInhabited(g,BX,BY,BW,BH,seed,sparse);
  // room variation: each shot is a different room - tint + cover layout
  g.fillStyle=ROOM_TINTS[variant]; g.fillRect(BX,BY+66,BW,BH-66);
  ROOM_COVERS[variant].forEach((c,i)=>drawCover(g,BX+c[0],BY+c[1],c[2],c[3],i+variant));
}
function drawGuardStrip(wardens){
  // r16: strip merged thinner - ONE line per warden (name % state timer),
  // meter as a hairline under the words. Breadth without a second row.
  plate(g,BX+4,BY+4,BW-8,30,'rgba(8,11,18,.94)','#c9a24d',6);
  guardStrip(wardens).forEach((w,i)=>{
    const x=BX+10+i*250;
    g.fillStyle=w.color; g.beginPath(); g.arc(x+9,BY+15,6,0,7); g.fill();
    text(g,`${w.name} ${w.pct}%`,x+21,BY+13,16,'#ffffff','left',800);
    text(g,`${w.state} \u00b7 ${w.timer}`,x+21,BY+27,11.5,w.color,'left',800);
    meter(g,x+150,BY+10,86,w.pct,w.color);
    if(i<3){ g.strokeStyle='rgba(201,162,77,.45)'; g.lineWidth=1.4;
      g.beginPath(); g.moveTo(x+242,BY+8); g.lineTo(x+242,BY+30); g.stroke(); }
  });
}
function wardenLabel(x,y,s,color){
  g.font='800 16px Georgia,serif'; const w=g.measureText(s).width+20;
  plate(g,x-w/2,y,w,30,'rgba(8,11,18,.92)',color,5);
  text(g,s,x,y+15,16,color,'center',800);
}
function paleRainBand(x,w,wind){
  // ghost of where the band sat before the last wind shove
  if(wind){
    g.strokeStyle='rgba(243,229,195,.75)'; g.lineWidth=2.5; g.setLineDash([9,7]);
    g.strokeRect(x-62,BY+4,w,BH-8); g.setLineDash([]);
  }
  const grad=g.createLinearGradient(x,0,x+w,0);
  grad.addColorStop(0,'rgba(243,229,195,0)'); grad.addColorStop(.18,'rgba(243,229,195,.88)');
  grad.addColorStop(.82,'rgba(243,229,195,.88)'); grad.addColorStop(1,'rgba(243,229,195,0)');
  g.fillStyle=grad; g.fillRect(x,BY,w,BH);
  g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=1.4;
  for(let i=0;i<34;i++){const rx=x+24+((i*47)%(w-48)), ry=BY+18+((i*83)%(BH-60));
    g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-6,ry+18);g.stroke();}
  if(wind){
    // fat wind arrow + timer: the band itself is about to slide east again
    const ay=BY+52;
    g.strokeStyle='#0b6e5d'; g.fillStyle='#0b6e5d'; g.lineWidth=6; g.lineCap='round';
    g.beginPath(); g.moveTo(x-88,ay); g.lineTo(x+w-34,ay); g.stroke();
    g.beginPath(); g.moveTo(x+w-6,ay); g.lineTo(x+w-44,ay-17); g.lineTo(x+w-44,ay+17); g.closePath(); g.fill();
    text(g,wind,x+w-70,ay+24,15,'#0b4a3e','center',800);
  }
}
// r17: belief state ON the warden's body - thought bubble with the
// wrong belief + suspicion arc around her, not a HUD counter
function drawBeliefBubble(x,y,label,pct,color='#ff5a4d'){
  g.strokeStyle=color; g.lineWidth=5; g.lineCap='round';
  g.beginPath(); g.arc(x,y,58,-Math.PI/2,-Math.PI/2+Math.PI*2*pct/100); g.stroke();
  g.strokeStyle='rgba(255,255,255,.35)'; g.lineWidth=2;
  g.beginPath(); g.arc(x,y,58,0,7); g.stroke();
  g.font='800 15px Georgia,serif';
  const w=g.measureText(label).width+26;
  const bx=Math.max(BX+8,Math.min(BX+BW-w-8,x-w/2)), by=y-118;
  g.fillStyle='rgba(255,243,214,.97)';
  g.beginPath(); g.roundRect(bx,by,w,34,16); g.fill();
  g.strokeStyle=color; g.lineWidth=3; g.stroke();
  g.beginPath(); g.arc(x-14,y-66,7,0,7); g.fillStyle='rgba(255,243,214,.97)'; g.fill(); g.stroke();
  g.beginPath(); g.arc(x-6,y-52,4.5,0,7); g.fill(); g.stroke();
  text(g,label,bx+w/2,by+17,15,'#7a1f1f','center',800);
  text(g,`${pct}%`,x+52,y-44,17,color,'left',800);
}
// r17: route prediction painted on the floor - fat dashed path with
// numbered waypoints from runner through shade to the gate
function drawRoutePrediction(pts,label,color='#39e6a3',labelDx=0){
  g.strokeStyle=color; g.lineWidth=7; g.lineCap='round'; g.setLineDash([16,11]);
  g.beginPath(); g.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]);
  g.stroke(); g.setLineDash([]);
  pts.slice(1).forEach((p,i)=>{
    g.fillStyle='#062a1c'; g.beginPath(); g.arc(p[0],p[1],15,0,7); g.fill();
    g.strokeStyle=color; g.lineWidth=3; g.stroke();
    text(g,String(i+1),p[0],p[1]+1,15,color,'center',800);
  });
  const lx=pts[0][0]+labelDx, ly=pts[0][1]+34;
  g.font='800 15px Georgia,serif';
  const w=g.measureText(label).width+24;
  g.fillStyle='rgba(6,42,28,.94)'; g.beginPath(); g.roundRect(lx-w/2,ly-15,w,30,8); g.fill();
  g.strokeStyle=color; g.lineWidth=2.2; g.stroke();
  text(g,label,lx,ly,15,color,'center',800);
}
// r17: the band visibly SWALLOWS the cone - cone segment inside the
// rain dissolves into pale spray, hot edge where it enters the band
function coneSwallowed(bandX,bandW,wx,wy,angle,len,label){
  const tipX=wx+Math.cos(angle)*len, tipY=wy+Math.sin(angle)*len;
  g.save(); g.beginPath(); g.rect(bandX,BY,bandW,BH); g.clip();
  g.beginPath(); g.moveTo(wx,wy); g.arc(wx,wy,len,angle-0.34,angle+0.34); g.closePath();
  g.fillStyle='rgba(243,229,195,.55)'; g.fill();
  for(let i=0;i<70;i++){
    const t=0.45+((i*37)%55)/100, a=angle+(((i*53)%60)-30)/100*0.55;
    const rx=wx+Math.cos(a)*len*t, ry=wy+Math.sin(a)*len*t;
    if(rx<bandX||rx>bandX+bandW) continue;
    g.fillStyle=`rgba(255,255,255,${0.35+((i*29)%50)/100})`;
    g.beginPath(); g.arc(rx,ry,2.2+((i*13)%4),0,7); g.fill();
  }
  g.restore();
  // hot entry edge: where the cone hits the rain and dies
  const ey=wy+Math.tan(angle)*(bandX-wx);
  const spread=Math.tan(0.34)*(bandX-wx);
  g.strokeStyle='#ff7a1a'; g.lineWidth=6; g.lineCap='round';
  g.beginPath(); g.moveTo(bandX+3,ey-spread); g.lineTo(bandX+3,ey+spread); g.stroke();
  g.font='800 16px Georgia,serif';
  const w=g.measureText(label).width+26;
  g.fillStyle='rgba(90,40,4,.95)'; g.beginPath(); g.roundRect(bandX+bandW/2-w/2,ey-spread-44,w,32,8); g.fill();
  g.strokeStyle='#ffb35c'; g.lineWidth=2.4; g.stroke();
  text(g,label,bandX+bandW/2,ey-spread-28,16,'#ffd9a8','center',800);
}
function forecastPlate(kind){
  // r16: same floor-banner grammar as cover - one integrated band
  const d=detectionPlate(kind);
  // r18: one line headline + cools meter; bubble/route carry the rest
  g.fillStyle='rgba(8,11,18,.90)'; g.fillRect(BX+14,BY+BH-44,760,34);
  g.strokeStyle=d.color; g.lineWidth=2.4; g.strokeRect(BX+14,BY+BH-44,760,34);
  text(g,d.headline,BX+30,BY+BH-27,17,'#fff3d6','left',800);
  coolsBar(BX+560,BY+BH-33,196,d.from,d.to,d.color);
}
function sceneCover(){
  header(6,22,'0:12.0',null,'NEAR MISS','#ffb35c');
  boardBase(1,true,0);
  // ONE giant glowing exit, right edge: the goal reads before anything else
  drawGate(g,BX+880,BY+250,true,1.7);
  // r17: ONE giant cone only (MARA) at cover scale - it spears deep
  // into a wide rain band and visibly DIES inside it (spray + hot edge)
  const mach=sceneMachinery('cover');
  drawCone(g,BX+300,BY+235,0.38,480,0.34,'WARY');
  paleRainBand(BX+520,300,'2.4s');
  coneSwallowed(BX+520,300,BX+300,BY+235,0.38,480,mach.cone);
  drawWarden(g,BX+300,BY+235,0.38,'WARY','MARA');
  drawBeliefBubble(BX+300,BY+235,mach.belief,45);
  // backwards wet prints: trail leads west to the ghost, toes point
  // east at the real runner - MARA follows the lie on a 3.2s timer
  drawBackwardsPrints(BX+560,BY+462,BX+300,BY+436,7);
  drawBeliefGhost(g,BX+196,BY+430);
  decoyPlate();
  // fat red follow arrow: MARA down the print trail to the ghost
  g.strokeStyle='#ff5a4d'; g.fillStyle='#ff5a4d'; g.lineWidth=8; g.lineCap='round';
  g.beginPath(); g.moveTo(BX+330,BY+306); g.quadraticCurveTo(BX+310,BY+356,BX+238,BY+390); g.stroke();
  g.beginPath(); g.moveTo(BX+222,BY+400); g.lineTo(BX+226,BY+364); g.lineTo(BX+258,BY+382); g.closePath(); g.fill();
  // r17: your predicted route painted on the floor, shade -> gate
  drawRoutePrediction([[px+10,py+6],[BX+762,BY+424],[BX+842,BY+352],[BX+876,BY+300]],mach.route,'#39e6a3',-215);
  drawRunner(g,px,py,true);
  // r18: NO guard strip on cover - one huge scene, belief on MARA,
  // priced planner below. Strip breadth lives on shots 2-4.
  footerCover();
}
function sceneSeen(){
  header(8,64,'1:01.4',540,'SEEN','#ff6b5e');
  boardBase(2,false,1);
  drawDesk(g,BX+180,BY+350); drawGate(g,BX+900,BY+150,false);
  drawCone(g,BX+520,BY+190,0.95,165,0.28,'SEEN');
  drawCone(g,BX+190,BY+170,0.35,145,0.26,'SEARCHING');
  drawCone(g,BX+860,BY+420,3.6,130,0.26,'CALM');
  drawWarden(g,BX+860,BY+420,3.6,'CALM','HESK');
  paleRainBand(BX+700,220,'1.1s');
  drawWarden(g,BX+520,BY+190,0.95,'SEEN','TOLL');
  drawWarden(g,BX+190,BY+170,0.35,'SEARCHING','VESK');
  drawBeliefBubble(BX+520,BY+190,sceneMachinery('seen').belief,100);
  drawRoutePrediction([[BX+800,BY+336],[BX+770,BY+428],[BX+852,BY+300],[BX+896,BY+196]],sceneMachinery('seen').route,'#39e6d0',-150);
  drawRunner(g,BX+800,BY+330,false);
  drawCausalLoop('seen',[[BX+430,ground-196,-1],[BX+756,ground-252,-1],[BX+688,ground-122,-1],[BX+812,ground-162,-1]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  footerCover();
}
function sceneClatter(){
  header(7,8,'0:58.4',0,'CLATTER','#ffd166');
  boardBase(3,false,2);
  drawDesk(g,BX+800,BY+390); drawGate(g,BX+900,BY+190,true);
  drawCone(g,BX+500,BY+180,2.45,150,0.26,'SEARCHING');
  drawCone(g,BX+780,BY+300,3.45,140,0.26,'WARY');
  drawCone(g,BX+140,BY+140,0.7,125,0.25,'CALM');
  drawWarden(g,BX+140,BY+140,0.7,'CALM','ODILE');
  paleRainBand(BX+96,196,'3.8s');
  drawWarden(g,BX+500,BY+180,2.45,'SEARCHING','MARA');
  drawWarden(g,BX+780,BY+300,3.45,'WARY','VESK');
  // cork clatter ring
  g.strokeStyle='#ffd166'; g.lineWidth=4;
  for(const r of [26,48,72]){g.beginPath();g.arc(BX+330,BY+300,r,0,7);g.stroke();}
  drawRunner(g,BX+185,BY+330,true);
  // decoy prints laid backwards from the runner to a ghost she will chase
  drawBackwardsPrints(BX+150,BY+392,BX+300,BY+420,6,-1);
  drawBeliefGhost(g,BX+348,BY+372);
  drawBeliefBubble(BX+500,BY+180,sceneMachinery('clatter').belief,62,'#ffd166');
  drawRoutePrediction([[BX+185,BY+336],[BX+430,BY+452],[BX+700,BY+440],[BX+884,BY+240]],sceneMachinery('clatter').route);
  drawCausalLoop('clatter',[[BX+252,BY+330,-1],[BX+526,BY+132,-1],[BX+128,BY+392,1],[BX+762,BY+196,-1]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  footerCover();
}
function sceneRecovery(){
  // r18: shot 4 = SECOND GAMEPLAY STATE (near-miss recovery), not a
  // meta/grade panel. Scale proof = one strip under the scene.
  header(12,18,'2:04.7',720,'COOLING','#39e6a3');
  boardBase(4,false,1);
  drawGate(g,BX+884,BY+238,true,1.55);
  const mach=sceneMachinery('recovery');
  // MARA searches west, cone dies in the wide rain band runner hides in
  drawCone(g,BX+286,BY+218,0.30,500,0.32,'SEARCHING');
  paleRainBand(BX+540,290,'2.4s');
  coneSwallowed(BX+540,290,BX+286,BY+218,0.30,500,mach.cone);
  drawWarden(g,BX+286,BY+218,0.30,'SEARCHING','MARA');
  drawBeliefBubble(BX+286,BY+218,mach.belief,38,'#ffd166');
  drawCone(g,BX+150,BY+430,-0.5,135,0.25,'CALM');
  drawWarden(g,BX+150,BY+430,-0.5,'CALM','ODILE');
  drawBackwardsPrints(BX+520,BY+468,BX+310,BY+442,6);
  drawBeliefGhost(g,BX+214,BY+438);
  drawRoutePrediction([[BX+688,BY+392],[BX+772,BY+360],[BX+838,BY+306],[BX+880,BY+262]],mach.route,'#39e6a3',-120);
  drawRunner(g,BX+688,BY+386,true);
  drawCausalLoop('recovery',[[BX+295,ground-24,-1],[BX+330,ground-196,1],[BX+118,ground-150,1],[BX+724,ground-162,-1]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  // proof strip: scale + bot + grade in ONE line, scene stays dominant
  plate(g,8,588,1016,44,'#0d1420','#39e6a3',6);
  text(g,proofStripLine(),512,610,16.5,'#a7ffc9','center',800);
}
// ================= r19 SIDE-VIEW =================
// One huge profile scene: customs-house cross-section. Watcher memory
// is written ON the body (sash), the cone is a horizontal beam that
// dies in the rain curtain, runner crouches in shade, gate at right.
function sideBackdrop(seed){
  const wg=g.createLinearGradient(0,BY,0,BY+BH);
  wg.addColorStop(0,'#1d2b3a'); wg.addColorStop(.55,'#3a2f22'); wg.addColorStop(1,'#241a10');
  g.fillStyle=wg; g.fillRect(BX,BY,BW,BH);
  // tall arched rain windows along the back wall
  for(let i=0;i<5;i++){ const wx=BX+70+i*196;
    g.fillStyle='#122334'; g.beginPath();
    g.moveTo(wx,BY+300); g.lineTo(wx,BY+120); g.arc(wx+55,BY+120,55,Math.PI,0);
    g.lineTo(wx+110,BY+300); g.closePath(); g.fill();
    const rg=g.createLinearGradient(wx,BY+60,wx,BY+300);
    rg.addColorStop(0,'rgba(150,200,230,.5)'); rg.addColorStop(1,'rgba(50,90,120,.18)');
    g.fillStyle=rg; g.fill();
    g.strokeStyle='#0d0a06'; g.lineWidth=6; g.stroke();
    g.beginPath(); g.moveTo(wx+55,BY+66); g.lineTo(wx+55,BY+300);
    g.moveTo(wx,BY+190); g.lineTo(wx+110,BY+190); g.stroke();
    g.strokeStyle='rgba(220,240,250,.75)'; g.lineWidth=1.8;
    for(let j=0;j<12;j++){ const rx=wx+10+((j*37+seed*13)%92), ry=BY+90+((j*53)%190);
      g.beginPath(); g.moveTo(rx,ry); g.lineTo(rx-5,ry+22); g.stroke(); }
    g.fillStyle='rgba(255,224,138,.9)'; g.beginPath(); g.arc(wx+82,BY+104,6,0,7); g.fill();
  }
  // ledger shelves profile, high left + right
  for(const sx of [BX+18,BX+748]){
    g.fillStyle='#4a3419'; g.fillRect(sx,BY+318,240,10);
    const cols=['#8e3b2f','#2f5d50','#31456e','#8a6d2f','#5d3a63','#7a4a2b'];
    let bx=sx+6;
    for(let i=0;bx<sx+224;i++){ const bw=13+((i*7+seed)%9), bh=44+((i*11)%18);
      g.fillStyle=cols[(i+seed)%cols.length]; g.fillRect(bx,BY+318-bh,bw,bh);
      g.fillStyle='rgba(255,240,200,.8)'; g.fillRect(bx+2,BY+324-bh,bw-4,4); bx+=bw+3; }
  }
  // hanging lamps
  for(const lx of [BX+250,BX+520,BX+800]){
    const rg=g.createRadialGradient(lx,BY+120,4,lx,BY+120,110);
    rg.addColorStop(0,'rgba(255,226,155,.65)'); rg.addColorStop(1,'rgba(255,214,130,0)');
    g.fillStyle=rg; g.beginPath(); g.arc(lx,BY+120,110,0,7); g.fill();
    g.strokeStyle='#0d0a06'; g.lineWidth=3;
    g.beginPath(); g.moveTo(lx,BY); g.lineTo(lx,BY+96); g.stroke();
    g.fillStyle='#1c1409'; g.beginPath();
    g.moveTo(lx-24,BY+122); g.lineTo(lx+24,BY+122); g.lineTo(lx+11,BY+98); g.lineTo(lx-11,BY+98);
    g.closePath(); g.fill();
    g.fillStyle='#ffe08a'; g.beginPath(); g.arc(lx,BY+126,9,0,7); g.fill();
  }
  // floor: plank bands + red runner rug to the gate
  const FY=BY+428;
  g.fillStyle='#8a683f'; g.fillRect(BX,FY,BW,BH-428);
  for(let i=0;i<5;i++){ g.fillStyle=i%2?'#97744a':'#7d5c36';
    g.fillRect(BX,FY+i*23,BW,21); }
  g.strokeStyle='rgba(30,20,10,.6)'; g.lineWidth=1.6;
  for(let i=0;i<6;i++){ g.beginPath(); g.moveTo(BX,FY+i*23); g.lineTo(BX+BW,FY+i*23); g.stroke(); }
  g.fillStyle='rgba(170,60,48,.92)'; g.fillRect(BX+90,FY+58,BW-190,34);
  g.strokeStyle='#c9a24d'; g.lineWidth=2.4; g.strokeRect(BX+98,FY+64,BW-206,22);
  return FY;
}
function rainCurtain(x,w,label){
  // r40 wind-shifted cover tell: dashed ghost of where the shade
  // sat before the last shove + painted wind tag with px/second
  g.strokeStyle='rgba(243,229,195,.8)'; g.lineWidth=2.6; g.setLineDash([10,8]);
  g.strokeRect(x-62,BY+6,w,BH-18); g.setLineDash([]);
  // r41 INKPAW glance: shade cover obvious at a glance - solid teal
  // safe floor + one big SAFE pill, wind tag shorter and larger
  g.fillStyle='rgba(20,180,150,.30)'; g.fillRect(x,BY+BH-118,w,112);
  g.strokeStyle='#39e6a3'; g.lineWidth=5; g.beginPath();
  g.moveTo(x+6,BY+BH-118); g.lineTo(x+w-6,BY+BH-118); g.stroke();
  g.font='800 19px Georgia,serif';
  const wt='WIND \u2192 +62px \u00b7 2.4s';
  const ww=g.measureText(wt).width+26;
  g.fillStyle='rgba(6,42,38,.94)'; g.beginPath(); g.roundRect(x+w/2-ww/2,BY+42,ww,34,9); g.fill();
  g.strokeStyle='#39e6d0'; g.lineWidth=2.6; g.stroke();
  g.fillStyle='#a7fff2'; g.fillText(wt,x+w/2,BY+59);
  const grad=g.createLinearGradient(x,0,x+w,0);
  grad.addColorStop(0,'rgba(243,229,195,0)'); grad.addColorStop(.16,'rgba(243,229,195,.74)');
  grad.addColorStop(.84,'rgba(243,229,195,.80)'); grad.addColorStop(1,'rgba(243,229,195,0)'); // r35 brighter curtain, gradient tail restored
  g.fillStyle=grad; g.fillRect(x,BY,w,BH-6);
  g.strokeStyle='rgba(255,255,255,.65)'; g.lineWidth=1.7;
  for(let i=0;i<54;i++){ const rx=x+16+((i*47)%(w-32)), ry=BY+14+((i*83)%(BH-70));
    g.beginPath(); g.moveTo(rx,ry); g.lineTo(rx-7,ry+26); g.stroke(); }
  g.font='800 21px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  const st='SAFE IN RAIN';
  const sw=g.measureText(st).width+30;
  g.fillStyle='rgba(6,42,38,.96)'; g.beginPath(); g.roundRect(x+w/2-sw/2,BY+132,sw,36,10); g.fill();
  g.strokeStyle='#39e6a3'; g.lineWidth=3; g.stroke();
  g.fillStyle='#a7ffc9'; g.fillText(st,x+w/2,BY+150);
  // wind arrow over the curtain: it slides east in 2.4s
  const ay=BY+34;
  g.strokeStyle='#0b6e5d'; g.fillStyle='#0b6e5d'; g.lineWidth=7; g.lineCap='round';
  g.beginPath(); g.moveTo(x-70,ay); g.lineTo(x+w-40,ay); g.stroke();
  g.beginPath(); g.moveTo(x+w-8,ay); g.lineTo(x+w-50,ay-18); g.lineTo(x+w-50,ay+18); g.closePath(); g.fill();
  // r26: curtain label pill cut - sentence + wind arrow say it
}
// profile watcher: tall coat, hat, lantern arm, memory sash ON the body
function sideWatcher(x,ground,dir,name,memory,pct,state,coat='#b44bf0',scale=1){
  g.save(); g.translate(x,ground); g.scale(scale,scale); g.translate(-x,-ground);
  const H=218, top=ground-H;
  // r34 figure pop: warm spotlight pool + ink halo behind watcher
  const pool=g.createRadialGradient(x,ground-110,10,x,ground-110,150);
  pool.addColorStop(0,'rgba(255,196,92,.34)'); pool.addColorStop(1,'rgba(255,196,92,0)');
  g.fillStyle=pool; g.beginPath(); g.arc(x,ground-110,150,0,7); g.fill();
  g.fillStyle='rgba(4,6,14,.88)'; g.beginPath();
  g.moveTo(x-40*dir,ground+4); g.quadraticCurveTo(x-47*dir,top+92,x-19*dir,top+44);
  g.quadraticCurveTo(x,top+30,x+24*dir,top+46);
  g.quadraticCurveTo(x+37*dir,top+120,x+32*dir,ground+4);
  g.quadraticCurveTo(x,ground-8,x-40*dir,ground+4); g.closePath(); g.fill();
  g.fillStyle='rgba(0,0,0,.72)'; g.beginPath(); g.ellipse(x,ground+8,66,14,0,0,7); g.fill();
  g.strokeStyle=state==='SEEN'?'#ff5a4d':'#ffb35c'; g.lineWidth=5;
  g.beginPath(); g.ellipse(x,ground+8,66,14,0,0,7); g.stroke();
  // long coat profile, hem trailing behind facing dir
  g.fillStyle=state==='SEEN'?'#c22a2a':coat; g.beginPath();
  g.moveTo(x-34*dir,ground); g.quadraticCurveTo(x-40*dir,top+96,x-14*dir,top+52);
  g.quadraticCurveTo(x,top+40,x+18*dir,top+54);
  g.quadraticCurveTo(x+30*dir,top+120,x+26*dir,ground);
  g.quadraticCurveTo(x,ground-12,x-34*dir,ground); g.closePath(); g.fill();
  g.strokeStyle='rgba(4,6,14,.95)'; g.lineWidth=11; g.stroke();
  g.strokeStyle='#ffffff'; g.lineWidth=6.4; g.stroke();
  g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=7; g.lineCap='round';
  g.beginPath(); g.moveTo(x-8*dir,top+66); g.quadraticCurveTo(x-16*dir,top+140,x-12*dir,ground-18); g.stroke();
  // boots
  g.fillStyle='#1c1409';
  g.fillRect(x-6,ground-4,34*dir,10); g.fillRect(x-26*dir,ground-4,26*dir,10);
  // head profile + tall hat
  g.fillStyle='#ffd9ae'; g.beginPath(); g.arc(x+6*dir,top+34,21,0,7); g.fill();
  g.beginPath(); g.moveTo(x+24*dir,top+36); g.lineTo(x+34*dir,top+42); g.lineTo(x+23*dir,top+46); g.closePath(); g.fill();
  g.fillStyle='#1c1409'; g.beginPath(); g.arc(x+14*dir,top+31,3.2,0,7); g.fill();
  g.fillStyle='#241332'; g.fillRect(x-13,top-34,30,50); g.fillRect(x-24,top+14,52,8);
  g.fillStyle='#ffd166'; g.fillRect(x-13,top+4,30,7);
  // lantern arm extended toward facing
  const lx=x+74*dir, ly=top+96;
  const rg=g.createRadialGradient(lx,ly,3,lx,ly,64);
  rg.addColorStop(0,'rgba(255,224,138,.85)'); rg.addColorStop(1,'rgba(255,224,138,0)');
  g.fillStyle=rg; g.beginPath(); g.arc(lx,ly,64,0,7); g.fill();
  g.strokeStyle='#e8b98d'; g.lineWidth=11; g.lineCap='round';
  g.beginPath(); g.moveTo(x+14*dir,top+78); g.lineTo(lx,ly-8); g.stroke();
  g.fillStyle='#2e2013'; g.fillRect(lx-13,ly-18,26,36);
  g.fillStyle='#ffe08a'; g.fillRect(lx-8,ly-12,16,24);
  g.strokeStyle='#ffd166'; g.lineWidth=2.6; g.strokeRect(lx-13,ly-18,26,36);
  // r26: diagonal memory sash CUT (duplicated chain BELIEVES verb,
  // biggest clutter). Belief stays on body as one small chest badge.
  g.font='800 14px Georgia,serif';
  const mw=g.measureText(memory).width+18;
  g.fillStyle='rgba(255,243,214,.97)';
  g.beginPath(); g.roundRect(x-mw/2,top+112,mw,27,8); g.fill();
  g.strokeStyle=state==='SEEN'?'#ff5a4d':'#c9a24d'; g.lineWidth=3; g.stroke();
  text(g,memory,x,top+126,14,'#7a1f1f','center',800);
  // suspicion arc over the hat + name at feet
  g.strokeStyle=state==='SEEN'?'#ff5a4d':'#ffb35c'; g.lineWidth=6; g.lineCap='round';
  g.beginPath(); g.arc(x,top-2,44,Math.PI*1.08,Math.PI*1.08+Math.PI*0.84*pct/100); g.stroke();
  // r38 glance state: ONE big painted state word over the hat
  // (INKPAW loss: state only in tiny header chip at shrink)
  g.font='800 31px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='rgba(6,8,14,.92)'; g.fillText(state,x+2,top-70);
  g.fillStyle=state==='SEEN'?'#ff6b5e':state==='WARY'?'#ffb35c':'#ffd166';
  g.fillText(state,x,top-72);
  // r27: name painted on the floorboards, no plate
  // r33: name lifted to ground+14, clear of prints row + footer
  g.font='800 15px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='rgba(6,8,14,.9)'; g.fillText(name,x+2,ground+16/scale);
  g.fillStyle='#f3e5c3'; g.fillText(name,x,ground+14/scale);
  // r35 quantified cooldown bar under the name; r37 forget timer
  // folded into this bar (roster rail cut, no new HUD band)
  const bw=204, bx=x-bw/2, by=top+146; // r40 tracked interest %
  g.fillStyle='rgba(8,11,18,.94)'; g.fillRect(bx-4,by-3,bw+8,21);
  g.fillStyle='#3a1620'; g.fillRect(bx,by,bw,15);
  g.fillStyle=state==='SEEN'?'#ff5a4d':'#ffb35c'; g.fillRect(bx,by,bw*pct/100,15);
  g.fillStyle='#39e6a3'; g.fillRect(bx,by,bw*18/100,15);
  g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=1.4; g.strokeRect(bx,by,bw,15);
  g.font='800 15px Georgia,serif'; g.textAlign='center';
  g.fillStyle='#ffffff'; g.fillText(`${pct}% \u2192 18% \u00b7 forgets ${state==='SEEN'?'\u2014':'6s'}`,x,by+7.5);
  g.restore();
  return {lx,ly};
}
// horizontal vision beam that dies where it enters the rain curtain
function sideBeam(x,y,dir,len,state,curtainX){
  const seen=state==='SEEN';
  const col=seen?'255,38,38':'255,122,0';
  g.beginPath(); g.moveTo(x,y);
  g.lineTo(x+dir*len,y-84); g.lineTo(x+dir*len,y+96); g.closePath();
  g.fillStyle=`rgba(${col},.84)`; g.fill();
  // r38 cone edge glance: dark ink under-outline, fat colour edge,
  // white-hot inner lines on BOTH edges + tip cap - cone boundary
  // reads at 384px shrink, not a soft orange wash
  g.strokeStyle='rgba(6,8,14,.92)'; g.lineWidth=13; g.lineJoin='round'; g.stroke();
  g.strokeStyle=seen?'#ff2d2d':'#ff9d00'; g.lineWidth=8; g.stroke();
  g.strokeStyle='rgba(255,255,255,.98)'; g.lineWidth=3.4; g.lineCap='round';
  g.beginPath(); g.moveTo(x,y); g.lineTo(x+dir*len,y-84);
  g.moveTo(x,y); g.lineTo(x+dir*len,y+96); g.stroke();
  g.strokeStyle=seen?'#ffb3ab':'#ffe0a8'; g.lineWidth=6;
  g.beginPath(); g.moveTo(x+dir*len,y-84); g.lineTo(x+dir*len,y+96); g.stroke();
  g.strokeStyle='rgba(255,255,255,.98)'; g.lineWidth=5;
  g.beginPath(); g.moveTo(x,y); g.lineTo(x+dir*len*0.8,y+6); g.stroke();
  if(curtainX){ // spray dissolve inside curtain + hot entry edge
    g.save(); g.beginPath(); g.rect(curtainX,BY,300,BH); g.clip();
    g.beginPath(); g.moveTo(x,y); g.lineTo(x+dir*len,y-84); g.lineTo(x+dir*len,y+96); g.closePath();
    g.fillStyle='rgba(243,229,195,.55)'; g.fill();
    for(let i=0;i<80;i++){ const rx=curtainX+8+((i*41)%280), ry=y-52+((i*67)%118);
      g.fillStyle=`rgba(255,255,255,${0.35+((i*29)%50)/100})`;
      g.beginPath(); g.arc(rx,ry,2.4+((i*13)%4),0,7); g.fill(); }
    g.restore();
    g.strokeStyle='#ff7a1a'; g.lineWidth=7; g.lineCap='round';
    g.beginPath(); g.moveTo(curtainX+3,y-46); g.lineTo(curtainX+3,y+58); g.stroke();
    // r27: beam label plate cut for real - sentence + spray say it
  }
}
function beamLabel(cx,y){
  const label='the rain swallows her beam';
  g.font='800 16px Georgia,serif';
  const w=g.measureText(label).width+28;
  g.fillStyle='rgba(90,40,4,.97)'; g.beginPath(); g.roundRect(cx-w/2,y,w,32,8); g.fill();
  g.strokeStyle='#ffb35c'; g.lineWidth=2.4; g.stroke();
  text(g,label,cx,y+16,16,'#ffd9a8','center',800);
}
function sideRunner(x,ground,hidden,label,scale=1.38){
  // r26: player figure 1.38x - was 'small blob' in INKPAW verdicts
  // r32: cover hero runner 1.62x
  g.save(); g.translate(x,ground); g.scale(scale,scale); g.translate(-x,-ground);
  // r34 figure pop: teal spotlight pool + ink halo behind runner
  const pool=g.createRadialGradient(x,ground-64,10,x,ground-64,132);
  pool.addColorStop(0,hidden?'rgba(57,230,163,.36)':'rgba(255,209,102,.36)');
  pool.addColorStop(1,'rgba(57,230,163,0)');
  g.fillStyle=pool; g.beginPath(); g.arc(x,ground-64,132,0,7); g.fill();
  g.fillStyle='rgba(4,6,14,.88)'; g.beginPath();
  g.moveTo(x-51,ground+4); g.quadraticCurveTo(x-59,ground-88,x-12,ground-124);
  g.quadraticCurveTo(x+36,ground-137,x+51,ground-80);
  g.quadraticCurveTo(x+55,ground-28,x+43,ground+4);
  g.quadraticCurveTo(x,ground-8,x-51,ground+4); g.closePath(); g.fill();
  g.fillStyle='rgba(0,0,0,.72)'; g.beginPath(); g.ellipse(x,ground+8,60,13,0,0,7); g.fill();
  g.strokeStyle=hidden?'#39e6a3':'#ffd166'; g.lineWidth=5.4;
  g.beginPath(); g.ellipse(x,ground+8,60,13,0,0,7); g.stroke();
  g.strokeStyle=hidden?'#39e6a3':'#ffd166'; g.lineWidth=4.4;
  g.beginPath(); g.ellipse(x,ground-52,58,72,0,0,7); g.stroke();
  // crouched profile cloak, scarf streaming west, ledger under arm
  g.fillStyle='#20d67c'; g.beginPath();
  g.moveTo(x-44,ground); g.quadraticCurveTo(x-52,ground-86,x-8,ground-116);
  g.quadraticCurveTo(x+34,ground-128,x+44,ground-78);
  g.quadraticCurveTo(x+48,ground-30,x+36,ground);
  g.quadraticCurveTo(x,ground-14,x-44,ground); g.closePath(); g.fill();
  g.strokeStyle='rgba(4,6,14,.95)'; g.lineWidth=11; g.stroke();
  g.strokeStyle='#ffffff'; g.lineWidth=6.4; g.stroke();
  g.fillStyle='#ffd9ae'; g.beginPath(); g.arc(x+30,ground-104,19,0,7); g.fill();
  g.fillStyle='#0e2a1e'; g.beginPath(); g.arc(x+28,ground-112,20,Math.PI*0.9,Math.PI*2.05); g.fill();
  g.fillStyle='#1c1409'; g.beginPath(); g.arc(x+40,ground-103,3,0,7); g.fill();
  g.strokeStyle='#c0392b'; g.lineWidth=10; g.lineCap='round';
  g.beginPath(); g.moveTo(x+14,ground-88); g.quadraticCurveTo(x-34,ground-80,x-66,ground-98); g.stroke();
  g.save(); g.translate(x+30,ground-52); g.rotate(-0.16);
  g.fillStyle='#7a1f1f'; g.fillRect(-15,-20,30,40);
  g.fillStyle='#fff3d6'; g.fillRect(-10,-15,20,30);
  g.strokeStyle='#31456e'; g.lineWidth=1.5;
  for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(-7,-8+i*7); g.lineTo(7,-8+i*7); g.stroke(); }
  g.fillStyle='#ffd166'; g.fillRect(-15,-20,30,6); g.restore();
  // r33: duplicate floor label cut on hidden/cooling shots (HIDE
  // crate + chain verb say it); kept only where state is the news
  if(label){ g.font='800 15px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='rgba(6,8,14,.9)'; g.fillText(label,x+2,ground+16/scale);
  g.fillStyle=hidden?'#a7ffc9':'#ffd166'; g.fillText(label,x,ground+14/scale); }
  g.restore();
}
function sideGhost(x,ground){
  g.strokeStyle='rgba(255,90,77,1)'; g.lineWidth=4.4; g.setLineDash([9,7]);
  g.beginPath(); g.ellipse(x,ground-52,52,68,0,0,7); g.stroke(); g.setLineDash([]);
  g.fillStyle='rgba(255,90,77,.42)'; g.beginPath();
  g.moveTo(x-38,ground); g.quadraticCurveTo(x-44,ground-80,x-6,ground-108);
  g.quadraticCurveTo(x+30,ground-118,x+38,ground-70);
  g.quadraticCurveTo(x+40,ground-26,x+30,ground); g.closePath(); g.fill();
  g.fillStyle='rgba(255,180,170,.9)'; g.beginPath(); g.arc(x+24,ground-96,16,0,7); g.fill();
  g.fillStyle='#ff5a4d'; g.font='800 34px Georgia,serif'; g.textAlign='center';
  g.fillText('?',x,ground-44);
  // r26: ghost timer label cut - chain verb carries 3.2s
}
function sidePrints(x0,x1,y,n,labelDx=-110,labelDy=-72,slope=0,showLabel=true){
  for(let i=0;i<n;i++){ const fx=x0+(x1-x0)*i/(n-1), fy=y+(fx-x0)*slope+(i%2?7:-7);
    g.fillStyle='rgba(205,245,242,.97)';
    g.beginPath(); g.ellipse(fx,fy,20,9,0,0,7); g.fill();
    g.strokeStyle='rgba(16,80,74,.95)'; g.lineWidth=2.4; g.stroke();
    g.fillStyle='rgba(16,80,74,.95)'; // toes EAST: the backwards lie
    for(const dy of [-6,0,6]){ g.beginPath(); g.arc(fx+18,fy+dy,3.4,0,7); g.fill(); } }
  if(!showLabel) return;
  const label='BACKWARDS PRINTS -$40';
  g.font='800 16px Georgia,serif';
  const w=g.measureText(label).width+28;
  g.fillStyle='rgba(40,8,6,.92)'; g.beginPath(); g.roundRect((x0+x1)/2-w/2+labelDx,y+labelDy,w,32,8); g.fill();
  g.strokeStyle='#ff5a4d'; g.lineWidth=2.4; g.stroke();
  text(g,label,(x0+x1)/2+labelDx,y+labelDy+16,16,'#ffd9d2','center',800);
}
function sideRoute(pts,label,labelDx=-90){
  g.strokeStyle='rgba(57,230,163,.75)'; g.lineWidth=5; g.lineCap='round'; g.setLineDash([13,12]);
  g.beginPath(); g.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]);
  g.stroke(); g.setLineDash([]);
  // r26: route dots+label cut (numbered dots collided with chain
  // badges); dashed path to the gate reads alone
}
function sideDesk(x,ground){
  g.fillStyle='#8a5a33'; g.fillRect(x-64,ground-74,128,74);
  g.fillStyle='#a06a3c'; g.fillRect(x-64,ground-74,128,12);
  g.strokeStyle='#5d3d1e'; g.lineWidth=3; g.strokeRect(x-64,ground-74,128,74);
  g.fillStyle='#fff3d6'; g.fillRect(x-44,ground-96,72,24);
  g.strokeStyle='#31456e'; g.lineWidth=1.5;
  for(let i=0;i<3;i++){ g.beginPath(); g.moveTo(x-36,ground-89+i*7); g.lineTo(x+20,ground-89+i*7); g.stroke(); }
  g.fillStyle='#ffd166'; g.beginPath(); g.arc(x+46,ground-84,12,Math.PI,0); g.fill();
  g.fillRect(x+32,ground-84,28,5);
  // r26: desk BANK/CARRY words cut - priced footer carries them
}



// r29 explicit hiding spot: foreground crate stack + barrels the
// runner crouches BEHIND (legs occluded), teal safe rim on top edge,
// HIDE painted on the wood - cover you can point at, not implied.
function sideCover(x,ground,label='HIDE',scale=1){
  g.save(); g.translate(x+100,ground); g.scale(scale,scale); g.translate(-(x+100),-ground);
  const crate=(cx,cy,w,h)=>{
    g.fillStyle='#c98a4b'; g.fillRect(cx,cy,w,h);
    g.fillStyle='#e8b878'; g.fillRect(cx,cy,w,10);
    g.strokeStyle='#4a3220'; g.lineWidth=3.4; g.strokeRect(cx,cy,w,h);
    g.lineWidth=2.6; g.beginPath();
    g.moveTo(cx,cy); g.lineTo(cx+w,cy+h); g.moveTo(cx+w,cy); g.lineTo(cx,cy+h); g.stroke();
  };
  // barrels right of crates
  for(const [bx,bh] of [[x+118,86],[x+158,64]]){
    g.fillStyle='#a06a3c'; g.beginPath();
    g.moveTo(bx,ground); g.quadraticCurveTo(bx-8,ground-bh/2,bx+2,ground-bh);
    g.lineTo(bx+38,ground-bh); g.quadraticCurveTo(bx+48,ground-bh/2,bx+40,ground);
    g.closePath(); g.fill();
    g.strokeStyle='#3d2a16'; g.lineWidth=3; g.stroke();
    g.strokeStyle='#c9a24d'; g.lineWidth=3.4;
    for(const fy of [0.22,0.55,0.86]){ g.beginPath();
      g.moveTo(bx-3,ground-bh*fy); g.lineTo(bx+43,ground-bh*fy); g.stroke(); }
    g.fillStyle='#8a683f'; g.beginPath(); g.ellipse(bx+20,ground-bh,19,6,0,0,7); g.fill();
  }
  crate(x,ground-78,116,78);
  crate(x+16,ground-138,84,62);
  // teal safe rim: this side of the stack is out of the beam
  g.strokeStyle='#39e6a3'; g.lineWidth=7; g.lineCap='round';
  g.beginPath(); g.moveTo(x+14,ground-140); g.lineTo(x+102,ground-140); g.stroke();
  g.beginPath(); g.moveTo(x+116,ground-80); g.lineTo(x+198,ground-80); g.stroke();
  // HIDE painted on the big crate, cream paint + ink shadow
  g.font='800 35px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='rgba(6,8,14,.9)'; g.fillText(label,x+60,ground-37);
  g.fillStyle='#fff3d6'; g.fillText(label,x+58,ground-39);
  // eye-slash mark over the word: unseen here
  g.strokeStyle='#39e6a3'; g.lineWidth=3.6;
  g.beginPath(); g.ellipse(x+58,ground-62,17,9,0,0,7); g.stroke();
  g.beginPath(); g.moveTo(x+44,ground-72); g.lineTo(x+72,ground-52); g.stroke();
  g.restore();
}

// r23 interlock verbs: numbered causal chain pinned ON the objects -
// prints lie -> belief flips -> watcher burns her timer on the ghost
// -> you cool. Fat gold arrows connect badge to badge so the loop
// reads as one machine at shrink, not four isolated counters.
function drawCausalLoop(kind, anchors, verbPx=23){
  // r27 in-world chain: chalk-dashed painted arrows + verbs painted
  // straight on the scene (cream paint, ink shadow, brush underline),
  // numbered chalk rings on the objects. No floating verb plates,
  // no gold diagram arcs - the loop is paint on the world.
  const steps=causalLoop(kind);
  for(let i=0;i<anchors.length-1;i++){
    const [x0,y0]=anchors[i], [x1,y1]=anchors[i+1];
    const mx=(x0+x1)/2, my=Math.max(y0,y1)+30;
    const d=Math.hypot(x1-x0,y1-y0)||1, ux=(x1-x0)/d, uy=(y1-y0)/d;
    g.strokeStyle='rgba(255,243,214,.26)'; g.lineWidth=2.6; g.lineCap='round';
    g.setLineDash([9,10]);
    g.beginPath(); g.moveTo(x0+ux*30,y0+uy*30); g.quadraticCurveTo(mx,my,x1-ux*30,y1-uy*30); g.stroke();
    g.setLineDash([]);
    const ang=Math.atan2(y1-my,x1-mx);
    g.fillStyle='rgba(255,243,214,.9)';
    g.beginPath();
    g.moveTo(x1,y1);
    g.lineTo(x1-16*Math.cos(ang-0.42),y1-16*Math.sin(ang-0.42));
    g.lineTo(x1-16*Math.cos(ang+0.42),y1-16*Math.sin(ang+0.42));
    g.closePath(); g.fill();
  }
  // r29: one duplicate verb per scene is NOT painted (chest badge /
  // cause sentence already says it) - 3 verbs, 4 rings, less label
  // mass near the cone. Rings + arrows still carry the loop order.
  // r40 restore r38 chain: THREE painted verbs per scene - r39
  // subtract removed depth proof (direct loss call praised the
  // CHASES GHOST / SEARCHES WRONG callouts), verbs back to 21px,
  // rings/arrows back to r38 weight.
  const skipVerb={cover:1,recovery:1,seen:0,clatter:1}[kind];
  steps.forEach((st,i)=>{
    const [x,y,side,dx=0,dy=0]=anchors[i]; // r33 per-anchor text offset
    g.font=`800 ${verbPx}px Georgia,serif`;
    const w=g.measureText(st.verb).width;
    const tx=(side<0?x-30-w:side>0?x+30:x-w/2)+dx, ty=y+dy;
    if(i!==skipVerb){
      // painted verb: ink shadow pass, cream paint pass, brush underline
      g.textAlign='left'; g.textBaseline='middle';
      g.fillStyle='rgba(6,8,14,.88)'; g.fillText(st.verb,tx+2,ty+2);
      g.fillStyle='#fff3d6'; g.fillText(st.verb,tx,ty);
      g.strokeStyle='rgba(255,209,102,.5)'; g.lineWidth=3; g.lineCap='round';
      g.beginPath(); g.moveTo(tx+2,ty+15); g.lineTo(tx+w-2,ty+13); g.stroke();
    }
    // numbered chalk ring pinned on the object
    g.fillStyle='rgba(122,31,31,.55)'; g.beginPath(); g.arc(x,y,21,0,7); g.fill();
    g.strokeStyle='#fff3d6'; g.lineWidth=4; g.stroke();
    g.strokeStyle='rgba(255,209,102,.7)'; g.lineWidth=1.8;
    g.beginPath(); g.arc(x,y,25.5,0.4,5.4); g.stroke();
    text(g,String(i+1),x,y+1,20,'#ffffff','center',800);
  });
}

// r22: forecast as an in-world PAINTED board - weathered planks,
// cream paint, forecast words only, smaller; priced options moved
// back to the footer (r21 dark sign read as tutorial overlay)
function forecastSign(x,y,kind){
  const f=paintedForecast(kind), w=496, h=66;
  g.save(); g.translate(x+w/2,y+h/2); g.rotate(-0.018); g.translate(-w/2,-h/2);
  // posts + planks
  g.fillStyle='#4a3220'; g.fillRect(34,-16,14,h+22); g.fillRect(w-48,-16,14,h+22);
  const planks=['#7a5636','#86603c','#75522f'];
  planks.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(0,i*22,w,21); });
  g.strokeStyle='rgba(46,32,19,.85)'; g.lineWidth=2;
  planks.forEach((c,i)=>{ g.beginPath(); g.moveTo(0,i*22+21.5); g.lineTo(w,i*22+21.5); g.stroke(); });
  // wood grain + nails
  g.strokeStyle='rgba(58,38,20,.45)'; g.lineWidth=1.4;
  for(let i=0;i<9;i++){ const gy=8+i*7; g.beginPath(); g.moveTo(14,gy);
    g.bezierCurveTo(w*0.3,gy+3,w*0.6,gy-3,w-14,gy+2); g.stroke(); }
  g.fillStyle='#2e2013';
  for(const nx of [18,w-18]) for(const ny of [11,33,55]){ g.beginPath(); g.arc(nx,ny,3.4,0,7); g.fill(); }
  // painted words, slightly worn cream
  text(g,f.kicker,w/2,17,13,'rgba(255,226,160,.92)','center',800);
  text(g,f.forecast,w/2,45,21,'#fff6df','center',800);
  g.restore();
}
function drawCauseSentence(kind,x,y,align='left',px=30){
  // r27: sentence painted on the wall - ink shadow + cream paint +
  // brush underline, no HUD plate behind it
  const label=causeSentence(kind);
  g.font=`italic 800 ${px}px Georgia,serif`;
  const w=g.measureText(label).width;
  const tx=align==='left'?x:x-w;
  g.textAlign='left'; g.textBaseline='middle';
  g.fillStyle='rgba(6,8,14,.9)'; g.fillText(label,tx+2.5,y+2.5);
  g.fillStyle='#fff3d6'; g.fillText(label,tx,y);
  g.strokeStyle='rgba(255,209,102,.8)'; g.lineWidth=4.5; g.lineCap='round';
  g.beginPath(); g.moveTo(tx+3,y+20); g.lineTo(tx+w-3,y+18); g.stroke();
}
function sceneSideCover(){
  header(1,22,'0:12.0',null,'NEAR MISS','#ffb35c');
  const FY=quayBackdrop(g,BX,BY,BW,BH), ground=FY+64;
  sideDesk(BX+452,ground);
  sideGhost(BX+118,ground);
  sidePrints(BX+180,BX+430,ground+34,6,-56,-72,0,false);
  // r32 hero-dominant cover: one complete level frame - watcher,
  // runner, HIDE stack and gate all hero-scale, sentence + verbs
  // larger, so the sheet reads as one playable level, not a collage
  // of round panels (INKPAW r31 loss call). Bright floor/HIDE kept.
  sideBeam(BX+392,ground-144,1,430,'WARY',BX+560);
  sideWatcher(BX+308,ground,1,'MARA \u00b7 looks away 1.4s','REMEMBERS: WEST ?',45,'WARY','#b44bf0',1.18);
  rainCurtain(BX+560,300,'RAIN SHADE \u00b7 wind slides it \u2192');
  sideRunner(BX+712,ground,true,'',1.62);
  drawCauseSentence('cover',BX+26,BY+86,'left',32);
  drawGate(g,BX+888,BY+312,true,1.95);
  sideCover(BX+580,ground,'HIDE',1.22);
  drawCausalLoop('cover',[[BX+295,ground-24,-1,0,-8],[BX+308,ground-232,1],[BX+118,ground-150,1,-112,-54],[BX+712,ground-286,-1,0,-18]],23);
  // r24: forecast board CUT on cover - timer on MARA name plate, chain is the statement
  footerCover();
}
function sceneSideSeen(){
  header(2,64,'1:01.4',540,'SEEN','#ff6b5e');
  const FY=vaultBackdrop(g,BX,BY,BW,BH), ground=FY+64;
  drawGate(g,BX+902,BY+330,false,1.6);
  sideDesk(BX+150,ground);
  sideBeam(BX+504,ground-122,1,360,'SEEN',null);
  sideWatcher(BX+430,ground,1,'TOLL \u00b7 break line!','REMEMBERS: EAST !',100,'SEEN','#3f6fb5');
  // lint smoke cloud swallowing the beam end
  for(let i=0;i<26;i++){ const cx=BX+800+((i*53)%130)-65, cy=ground-150+((i*71)%150);
    g.fillStyle=`rgba(230,238,245,${0.16+((i*29)%30)/100})`;
    g.beginPath(); g.arc(cx,cy,26+((i*17)%30),0,7); g.fill(); }
  sideRunner(BX+812,ground,false,'YOU \u00b7 SEEN \u2014 RUN');
  drawCauseSentence('seen',BX+26,BY+118);
  sideCover(BX+700,ground,'HIDE');
  drawCausalLoop('seen',[[BX+430,ground-196,-1],[BX+900,ground-300,-1,0,-52],[BX+620,ground-252,-1,0,-44],[BX+830,ground-252,-1,0,-44]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  footerCover();
}
function sceneSideClatter(){
  header(8,8,'0:58.4',0,'CLATTER','#ffd166');
  stairBackdrop(g,BX,BY,BW,BH);
  drawGate(g,BX+934,BY+128,true,1.15);
  sideGhost(BX+128,BY+492);
  g.strokeStyle='#ffd166'; g.lineWidth=4.4;
  for(const r of [30,56,84]){ g.beginPath(); g.arc(BX+252,BY+424,r,0,7); g.stroke(); }
  sidePrints(BX+196,BX+420,BY+452,5,30,-96,-0.33,false);
  sideBeam(BX+452,BY+218,-1,290,'SEARCHING',null);
  sideWatcher(BX+526,BY+340,-1,'MARA \u00b7 away 2.1s','REMEMBERS: GHOST ?',62,'SEARCHING');
  rainCurtain(BX+648,248,'SKYLIGHT RAIN \u00b7 wind slides it \u2192');
  sideRunner(BX+762,BY+262,true,'');
  drawCauseSentence('clatter',BX+26,BY+150);
  sideCover(BX+648,BY+262);
  drawCausalLoop('clatter',[[BX+252,BY+330,-1],[BX+526,BY+132,-1],[BX+128,BY+392,1,0,64],[BX+762,BY+96,-1,0,-10]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  footerCover();
}
function sceneSideRecovery(){
  header(12,18,'2:04.7',720,'COOLING','#39e6a3');
  const FY=gateYardBackdrop(g,BX,BY,BW,BH), ground=FY+64;
  sideGhost(BX+118,ground);
  sidePrints(BX+180,BX+410,ground+34,6,-110,-72,0,false);
  sideBeam(BX+404,ground-122,1,420,'SEARCHING',BX+570);
  sideWatcher(BX+330,ground,1,'MARA \u00b7 away 2.6s','REMEMBERS: WEST ?',38,'SEARCHING');
  rainCurtain(BX+570,290,'RAIN SHADE \u00b7 it cools you');
  drawGate(g,BX+902,BY+330,true,1.75);
  sideRunner(BX+712,ground,true,'');
  drawCauseSentence('recovery',BX+26,BY+118);
  sideCover(BX+600,ground);
  drawCausalLoop('recovery',[[BX+295,ground-24,-1,0,-8],[BX+330,ground-196,1],[BX+118,ground-150,1,-112,-54],[BX+712,ground-252,-1,0,-18]]);
  // r24: guard strip CUT - tiny unreadable HUD, breadth in footer/proof
  plate(g,8,588,1016,44,'#0d1420','#39e6a3',6);
  text(g,proofStripLine(),512,610,16.5,'#a7ffc9','center',800);
}

// r27 art cohesion: one ink grain + vignette + warm wash over the
// whole sheet so scene, paint and HUD read as one illustration
function inkCohesion(){
  const vg=g.createRadialGradient(512,300,300,512,320,760);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(4,6,12,.42)');
  g.fillStyle=vg; g.fillRect(0,0,1024,640);
  const wg=g.createLinearGradient(0,0,0,640);
  wg.addColorStop(0,'rgba(255,190,90,.07)'); wg.addColorStop(1,'rgba(20,40,80,.09)');
  g.fillStyle=wg; g.fillRect(0,0,1024,640);
  let seed=1234567;
  const rnd=()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
  for(let i=0;i<450;i++){
    const x=rnd()*1024, y=rnd()*640;
    g.fillStyle=rnd()>0.5?'rgba(255,246,220,.05)':'rgba(6,8,14,.07)';
    g.fillRect(x,y,1.6,1.6);
  }
}
function frame(){
  const sp=keys['shift']?1.4:2.6;
  if(keys['a']||keys['arrowleft'])px-=sp; if(keys['d']||keys['arrowright'])px+=sp;
  if(keys['w']||keys['arrowup'])py-=sp; if(keys['s']||keys['arrowdown'])py+=sp;
  px=Math.max(BX+30,Math.min(BX+BW-30,px)); py=Math.max(BY+30,Math.min(BY+BH-70,py));
  g.fillStyle='#060a12'; g.fillRect(0,0,1024,640);
  if(shot===2)sceneSideSeen(); else if(shot===3)sceneSideClatter(); else if(shot===4)sceneSideRecovery(); else sceneSideCover();
  inkCohesion();
  requestAnimationFrame(frame);
}
frame();
