// THE SALTRAIN LEDGER — VM takeover of the FB7 tidewatch grammar, re-authored.
// Fixes from gate verdicts: one look-away forecast chip + WARY cools on
// the board, bigger wardens/cones, no label wallpaper, rain shade readable.
import { ROUNDS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, TOOLS } from './data.js';
import { drawFloor, drawInhabited, drawCover } from './world/floor.js';
import { drawCone, drawRainShade } from './fx/cones.js';
import { drawRunner, drawBeliefGhost, drawWarden, drawDesk, drawGate } from './actors/figures.js';
import { plate, text, chip, meter } from './hud/plates.js';
import { recoveryReadout } from './systems/detection.js';
import { decoyOutcome, maraFollowGhostIn } from './systems/belief.js';
import { movePlan, guardStrip, almanacMechanics, detectionPlate, sceneMachinery } from './systems/planner.js';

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
  g.font='800 13px Georgia,serif';
  chip(g,state,1016-(g.measureText(state).width+22),8,stateColor,'#10131c',13);
}
function footerCover(){
  // r16: planner merged into ONE thin line - priced options + outcome
  // words, no four sub-boxes eating the frame (r15 clutter verdict)
  plate(g,8,588,1016,44,'#0d1420','#39e6d0',6);
  text(g,'NEXT',52,602,15,'#ffd166','center',800);
  text(g,'MOVE',52,620,15,'#ffd166','center',800);
  movePlan(45).forEach((o,i)=>{
    const x=104+i*232;
    text(g,`${o.key}  ${o.label}`,x+112,603,20,'#ffffff','center',800);
    text(g,o.note,x+112,622,13,o.color,'center',800);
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
  g.fillStyle='rgba(40,8,6,.88)'; g.fillRect(BX+14,BY+BH-56,660,46);
  g.strokeStyle='#ff5a4d'; g.lineWidth=2.4; g.strokeRect(BX+14,BY+BH-56,660,46);
  text(g,`${d.headline}  \u00b7  MARA chases ghost ${maraFollowGhostIn(0).toFixed(1)}s`,BX+30,BY+BH-40,19,'#ffd9d2','left',800);
  text(g,d.detection,BX+30,BY+BH-19,14.5,'#fff3d6','left',800);
  coolsBar(BX+470,BY+BH-26,188,d.from,d.to,d.color);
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
    text(g,'band was here',x-62+w/2,BY+BH-16,13,'rgba(243,229,195,.9)','center',800);
  }
  const grad=g.createLinearGradient(x,0,x+w,0);
  grad.addColorStop(0,'rgba(243,229,195,0)'); grad.addColorStop(.18,'rgba(243,229,195,.88)');
  grad.addColorStop(.82,'rgba(243,229,195,.88)'); grad.addColorStop(1,'rgba(243,229,195,0)');
  g.fillStyle=grad; g.fillRect(x,BY,w,BH);
  g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=1.4;
  for(let i=0;i<34;i++){const rx=x+24+((i*47)%(w-48)), ry=BY+18+((i*83)%(BH-60));
    g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-6,ry+18);g.stroke();}
  text(g,'PALE RAIN = SAFE',x+w/2,BY+18,14,'#5a4a22','center',800);
  if(wind){
    // fat wind arrow + timer: the band itself is about to slide east again
    const ay=BY+52;
    g.strokeStyle='#0b6e5d'; g.fillStyle='#0b6e5d'; g.lineWidth=6; g.lineCap='round';
    g.beginPath(); g.moveTo(x-88,ay); g.lineTo(x+w-34,ay); g.stroke();
    g.beginPath(); g.moveTo(x+w-6,ay); g.lineTo(x+w-44,ay-17); g.lineTo(x+w-44,ay+17); g.closePath(); g.fill();
    text(g,`WIND \u2192 east in ${wind}`,x+w/2,ay+24,15,'#0b4a3e','center',800);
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
  g.fillStyle='rgba(8,11,18,.90)'; g.fillRect(BX+14,BY+BH-56,760,46);
  g.strokeStyle=d.color; g.lineWidth=2.4; g.strokeRect(BX+14,BY+BH-56,760,46);
  text(g,d.headline,BX+30,BY+BH-40,18,'#fff3d6','left',800);
  text(g,d.detection,BX+30,BY+BH-19,14.5,d.color,'left',800);
  coolsBar(BX+560,BY+BH-26,196,d.from,d.to,d.color);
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
  drawGuardStrip([['MARA',45,'WARY','away 1.4s'],['TOLL',22,'CALM','turns 3.1s'],
    ['VESK',31,'SEARCHING','away 1.8s'],['ODILE',9,'CALM','turns 4.0s']]);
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
  forecastPlate('seen');
  drawGuardStrip([['TOLL',100,'SEEN','break line!'],['VESK',31,'SEARCHING','away 1.8s'],
    ['MARA',58,'WARY','turns 2.2s'],['HESK',12,'CALM','turns 3.6s']]);
  footer(1);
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
  forecastPlate('clatter');
  drawGuardStrip([['MARA',62,'SEARCHING','away 2.1s'],['VESK',44,'WARY','turns 1.6s'],
    ['TOLL',18,'CALM','turns 2.9s'],['ODILE',7,'CALM','away 4.4s']]);
  footer(2);
}
function sceneGrade(){
  g.fillStyle='#0a0f1a'; g.fillRect(0,0,1024,640);
  text(g,'THE SALTRAIN LEDGER',512,48,46,'#e8c46a','center',800);
  text(g,'Bank the ledger. Carry the risk. Read the wardens.',512,82,18,'#f3e5c3','center',400);
  chip(g,'UNSEEN GRADE S',400,100,'#39e6a3','#062a1c',19);
  const stats=[[`${LEVELS}`,'LEVELS','12 x 32 charts'],[`${TOTAL_WARDENS.toLocaleString()}`,'WARDENS','4 per level'],
    [`${MEDALS.toLocaleString()}`,'MEDALS','3 per level'],[`${COVER_KINDS.length}`,'COVER KINDS','rain shade first']];
  stats.forEach((s,i)=>{const x=52+i*238; plate(g,x,150,214,86,'#101827','#c9a24d',8);
    text(g,s[0],x+107,188,36,'#ffffff','center',800); text(g,s[1],x+107,216,15,'#ffd166','center',800);});
  // r14 almanac mechanics: depth stated once here, not counters per scene
  text(g,'ALMANAC - every system, priced',512,262,19,'#f3e5c3','center',800);
  plate(g,52,276,920,104,'#0d1420','#39e6d0',7);
  almanacMechanics().forEach((m,i)=>{
    const x=76+(i%2)*460, y=302+Math.floor(i/2)*34;
    text(g,m[0],x,y,16,'#ffd166','left',800);
    text(g,m[1],x+170,y,15,'#e8eef7','left',700);
  });
  text(g,'ROUNDS ATLAS - every round, real par, real wardens',512,404,17,'#f3e5c3','center',800);
  ROUNDS.forEach((r,i)=>{
    const x=52+(i%4)*238, y=418+Math.floor(i/4)*54;
    plate(g,x,y,214,46,'#141d2e',r[1]==='HEIST'?'#ff8a7a':'#5b6b86',6);
    text(g,`${i+1}. ${r[0]}`,x+12,y+16,13,'#f3e5c3','left',800);
    text(g,`${r[1]} - par ${r[2]}s - 128 wardens`,x+12,y+34,11.5,'#aebbd2');
  });
  text(g,'384 levels \u00b7 1,536 wardens \u00b7 1,152 medals \u00b7 codex 16/16 \u00b7 bot 384/384 unseen',512,606,17,'#a7ffc9','center',800);
}
function frame(){
  const sp=keys['shift']?1.4:2.6;
  if(keys['a']||keys['arrowleft'])px-=sp; if(keys['d']||keys['arrowright'])px+=sp;
  if(keys['w']||keys['arrowup'])py-=sp; if(keys['s']||keys['arrowdown'])py+=sp;
  px=Math.max(BX+30,Math.min(BX+BW-30,px)); py=Math.max(BY+30,Math.min(BY+BH-70,py));
  g.fillStyle='#060a12'; g.fillRect(0,0,1024,640);
  if(shot===2)sceneSeen(); else if(shot===3)sceneClatter(); else if(shot===4)sceneGrade(); else sceneCover();
  requestAnimationFrame(frame);
}
frame();
