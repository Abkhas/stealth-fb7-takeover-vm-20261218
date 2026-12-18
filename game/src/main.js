// THE SALTRAIN LEDGER — VM takeover of the FB7 tidewatch grammar, re-authored.
// Fixes from gate verdicts: per-warden look-away/turn timers + WARY cools on
// the board, bigger wardens/cones, no label wallpaper, rain shade readable.
import { ROUNDS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, TOOLS } from './data.js';
import { drawFloor, drawInhabited, drawCover } from './world/floor.js';
import { drawCone, drawRainShade } from './fx/cones.js';
import { drawRunner, drawBeliefGhost, drawWarden, drawDesk, drawGate } from './actors/figures.js';
import { plate, text, chip, meter } from './hud/plates.js';
import { bankOutcome, carryOutcome, waitOutcome } from './systems/economy.js';
import { recoveryReadout } from './systems/detection.js';
import { decoyOutcome, maraFollowGhostIn } from './systems/belief.js';
import { movePlan, timerChips } from './systems/planner.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
const shot = Number(new URLSearchParams(location.search).get('shot') || 1);
const BX=8, BY=46, BW=796, BH=500, RX=812, RW=204; // r11: rail shrinks, board grows
let px=478, py=402, keys={}, t0=performance.now();
addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

function header(round, alarm, time, loot, state, stateColor){
  plate(g,8,6,1016,34,'#0d1420','#c9a24d',5);
  text(g,`ROUND ${round}/12  ${ROUNDS[round-1][0]}`,20,23,17,'#f3e5c3');
  text(g,'THE SALTRAIN LEDGER',512,23,17,'#e8c46a','center',800);
  text(g,`ALARM ${alarm}%`,700,23,16,alarm>30?'#ff8a7a':'#a7e8c3','center',800);
  text(g,time,790,23,20,'#ffffff','center',800);
  if(loot!==null) text(g,`LOOT $${loot}`,878,23,16,'#ffd166','center',800); else text(g,'EXIT \u2192',878,23,18,'#39e6d0','center',800);
  g.font='800 13px Georgia,serif';
  chip(g,state,1016-(g.measureText(state).width+22),9,stateColor,'#10131c',13);
}
function railBankCarry(){
  plate(g,RX,BY,RW,196,'#101827','#ffd166',7);
  text(g,'NEXT MOVE',RX+RW/2,BY+22,16,'#ffd166','center',800);
  const b=bankOutcome(45), c=carryOutcome(), w=waitOutcome(45,18,2.4);
  plate(g,RX+12,BY+38,RW-24,46,'#123524','#39e6a3',6);
  text(g,'1  BANK $180',RX+RW/2,BY+61,20,'#a7ffc9','center',800);
  plate(g,RX+12,BY+90,RW-24,46,'#3d2410','#ffb35c',6);
  text(g,'2  CARRY $360',RX+RW/2,BY+113,20,'#ffd9a0','center',800);
  plate(g,RX+12,BY+142,RW-24,46,'#0b3230','#39e6d0',6);
  text(g,'3  WAIT 2.4s',RX+RW/2,BY+165,20,'#a7fff2','center',800);
  return [b,c,w];
}
function railProof(y){
  plate(g,RX,y,RW,64,'#0d1420','#c9a24d',7);
  text(g,`${LEVELS} LEVELS`,RX+RW/2,y+32,21,'#ffffff','center',800);
}
function railCodex(y){
  // codex evidence instead of a roster: what each warden kind does to you
  plate(g,RX,y,RW,196,'#171008','#c9a24d',7);
  text(g,'WARDEN CODEX 16/16',RX+RW/2,y+24,15,'#ffd166','center',800);
  const rows=[['MARA','chases print lies','#ff8a7a'],
    ['TOLL','hears clatter -$25','#ffb35c'],
    ['VESK','watches lamp pools','#a7fff2']];
  rows.forEach((r,i)=>{ const ry=y+58+i*40;
    g.fillStyle=r[2]; g.globalAlpha=.75;
    g.beginPath(); g.moveTo(RX+18,ry); g.lineTo(RX+52,ry-13); g.lineTo(RX+52,ry+13); g.closePath(); g.fill();
    g.globalAlpha=1;
    text(g,r[0],RX+58,ry-8,18,'#fff3d6','left',800);
    text(g,r[1],RX+58,ry+12,13,'#aebbd2','left',700); });
  text(g,'12 rounds \u00b7 20 cover \u00b7 3 tools',RX+RW/2,y+182,13,'#a7ffc9','center',800);
}
function coolsPlate(x,y){
  // near-miss recovery at board scale: the number IS the headline
  plate(g,x,y,300,86,'rgba(6,26,24,.96)','#39e6a3',8);
  text(g,'NEAR MISS \u00b7 WARY \u00b7 6.0s in pale rain',x+16,y+17,14,'#ffb35c','left',800);
  text(g,'cools 76% \u2192 18%',x+16,y+46,30,'#ffffff','left',800);
  g.fillStyle='#3d2410'; g.fillRect(x+16,y+64,268,9);
  g.fillStyle='#ffb35c'; g.fillRect(x+16,y+64,268*0.76,9);
  g.fillStyle='#39e6a3'; g.fillRect(x+16,y+64,268*0.18,9);
}
function lookAwayArrow(x,y,label){
  // fat arc over the warden's head: facing cone -> looks away west
  g.strokeStyle='#ffffff'; g.lineWidth=7; g.lineCap='round';
  g.beginPath(); g.arc(x,y,80,0.55,Math.PI,true); g.stroke();
  g.fillStyle='#ffffff';
  g.beginPath(); g.moveTo(x-80,y+20); g.lineTo(x-98,y-10); g.lineTo(x-62,y-10); g.closePath(); g.fill();
  plate(g,x+38,y-46,256,36,'rgba(8,11,18,.94)','#39e6d0',7);
  text(g,label,x+166,y-28,17,'#a7fff2','center',800);
}
function footerCover(){
  // move planner at cover scale: every priced option + its outcome,
  // stated before you commit - bank, decoy the belief, wait, or carry
  plate(g,8,554,1016,78,'#0d1420','#39e6d0',6);
  text(g,'MOVE',58,582,17,'#ffd166','center',800);
  text(g,'PLANNER',58,606,17,'#ffd166','center',800);
  movePlan(45).forEach((o,i)=>{
    const x=112+i*228;
    plate(g,x,566,216,54,'#141d2e',o.color,6);
    text(g,`${o.key}  ${o.label}`,x+108,585,21,'#ffffff','center',800);
    text(g,o.note,x+108,608,14,o.color,'center',800);
  });
}
function wardenTimers(x,y,name,pct,lookAway,turn,color){
  // per-warden timers at board scale: two fat chips, look-away + turn,
  // readable at shrink - the detection sim stated on the board itself
  timerChips(name,pct,lookAway,turn).forEach((label,i)=>{
    g.font='800 19px Georgia,serif'; const w=g.measureText(label).width+28;
    plate(g,x,y+i*46,w,40,'rgba(8,11,18,.95)',color,8);
    text(g,label,x+w/2,y+i*46+20,19,i?'#a7fff2':'#ffffff','center',800);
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
function decoyPlate(x,y){
  // the priced misdirect, on the board where the decision happens
  const d=decoyOutcome(45);
  plate(g,x,y,352,70,'rgba(52,10,8,.96)','#ff5a4d',8);
  text(g,`BACKWARDS PRINTS  -$${d.price}`,x+18,y+20,21,'#ffd9d2','left',800);
  text(g,`MARA follows \u2192 ghost ${maraFollowGhostIn(0).toFixed(1)}s \u00b7 you slip east`,x+18,y+48,16,'#ffb3a7','left',800);
}
function footer(activeTool){
  plate(g,8,554,1016,78,'#0d1420','#c9a24d',6);
  TOOLS.forEach((tool,i)=>{
    const x=18+i*248;
    plate(g,x,566,232,54,i===activeTool?'#24304a':'#141d2e',i===activeTool?'#ffd166':'#5b6b86',6);
    text(g,`[${tool.key}] ${tool.name} -$${tool.price}`,x+116,594,21,'#f3e5c3','center',800);
  });
  text(g,'WASD move · SHIFT tiptoe',890,594,15,'#aebbd2','center',800);
}
function boardBase(seed,sparse=false){
  drawFloor(g,BX,BY,BW,BH,seed);
  drawInhabited(g,BX,BY,BW,BH,seed,sparse);
  const covers=sparse?[[90,150,110,44],[120,330,130,46]]
    :[[90,150,110,44],[560,150,120,42],[120,330,130,46],[540,360,110,64]];
  covers.forEach((c,i)=>drawCover(g,BX+c[0],BY+c[1],c[2],c[3],i));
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
    g.strokeStyle='#0b6e5d'; g.fillStyle='#0b6e5d'; g.lineWidth=9; g.lineCap='round';
    g.beginPath(); g.moveTo(x-88,ay); g.lineTo(x+w-34,ay); g.stroke();
    g.beginPath(); g.moveTo(x+w-6,ay); g.lineTo(x+w-44,ay-17); g.lineTo(x+w-44,ay+17); g.closePath(); g.fill();
    plate(g,x+8,ay+16,w-16,30,'rgba(8,11,18,.92)','#39e6a3',6);
    text(g,`WIND \u2192 east in ${wind}`,x+w/2,ay+31,16,'#a7ffc9','center',800);
  }
}
function timerChip(x,y,s,color){
  g.font='800 14px Georgia,serif'; const w=g.measureText(s).width+18;
  plate(g,x,y,w,24,'rgba(8,11,18,.88)',color,12);
  text(g,s,x+w/2,y+12,14,color,'center',800);
}
function forecastPlate(s){
  plate(g,BX+54,BY+BH-58,640,46,'rgba(8,11,18,.94)','#ffd166',7);
  text(g,s,BX+BW/2,BY+BH-35,18,'#fff3d6','center',800);
}
function sceneCover(){
  header(6,22,'0:12.0',null,'NEAR MISS','#ffb35c');
  boardBase(1,true);
  // ONE giant glowing exit, right edge: the goal reads before anything else
  drawGate(g,BX+692,BY+218,true,1.7);
  // ONE giant cone only (MARA): spears into the pale band, band slices it
  drawCone(g,BX+336,BY+214,0.42,400,0.46,'WARY');
  paleRainBand(BX+420,196,'2.4s');
  coolsPlate(BX+14,BY+12);
  drawWarden(g,BX+336,BY+214,0.42,'WARY','MARA');
  wardenTimers(BX+14,BY+106,'MARA',45,1.4,2.0,'#ffb35c');
  // backwards wet prints: trail leads west to the ghost, toes point
  // east at the real runner - MARA follows the lie on a 3.2s timer
  drawBackwardsPrints(BX+398,BY+428,BX+252,BY+402,7);
  drawBeliefGhost(g,BX+196,BY+396);
  decoyPlate(BX+18,BY+282);
  // fat red follow arrow: MARA down the print trail to the ghost
  g.strokeStyle='#ff5a4d'; g.fillStyle='#ff5a4d'; g.lineWidth=8; g.lineCap='round';
  g.beginPath(); g.moveTo(BX+330,BY+286); g.quadraticCurveTo(BX+310,BY+330,BX+238,BY+356); g.stroke();
  g.beginPath(); g.moveTo(BX+222,BY+366); g.lineTo(BX+226,BY+330); g.lineTo(BX+258,BY+348); g.closePath(); g.fill();
  drawRunner(g,px,py,true);
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  footerCover();
}
function sceneSeen(){
  header(8,64,'1:01.4',540,'SEEN','#ff6b5e');
  boardBase(2);
  drawDesk(g,BX+180,BY+350); drawGate(g,BX+724,BY+150,false);
  drawCone(g,BX+470,BY+170,0.95,215,0.38,'SEEN');
  drawCone(g,BX+190,BY+150,0.35,185,0.36,'SEARCHING');
  paleRainBand(BX+548,196,'1.1s');
  drawWarden(g,BX+470,BY+170,0.95,'SEEN','TOLL');
  drawWarden(g,BX+190,BY+150,0.35,'SEARCHING','VESK');
  coolsPlate(BX+14,BY+12);
  drawRunner(g,BX+630,BY+330,false);
  wardenTimers(BX+14,BY+106,'VESK',31,1.8,2.6,'#a7fff2');
  timerChip(BX+452,BY+392,'TOLL SEEN 100% · BREAK THE LINE →','#ff8a7a');
  g.strokeStyle='#39e6d0'; g.lineWidth=5; g.setLineDash([12,8]);
  g.beginPath(); g.moveTo(BX+615,BY+345); g.lineTo(BX+600,BY+430); g.stroke(); g.setLineDash([]);
  forecastPlate('lint smoke breaks the line 3.0s \u2192 seen 18% \u00b7 alarm cools');
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  footer(1);
}
function sceneClatter(){
  header(7,8,'0:58.4',0,'CLATTER','#ffd166');
  boardBase(3);
  drawDesk(g,BX+610,BY+390); drawGate(g,BX+724,BY+190,true);
  drawCone(g,BX+430,BY+150,2.45,190,0.36,'SEARCHING');
  drawCone(g,BX+610,BY+300,3.45,180,0.36,'WARY');
  paleRainBand(BX+96,196,'3.8s');
  drawWarden(g,BX+430,BY+150,2.45,'SEARCHING','MARA');
  drawWarden(g,BX+610,BY+300,3.45,'WARY','VESK');
  wardenTimers(BX+330,BY+14,'MARA',62,2.1,3.0,'#ffb35c');
  wardenTimers(BX+470,BY+322,'VESK',31,1.8,2.6,'#a7fff2');
  // cork clatter ring
  g.strokeStyle='#ffd166'; g.lineWidth=4;
  for(const r of [26,48,72]){g.beginPath();g.arc(BX+330,BY+300,r,0,7);g.stroke();}
  timerChip(BX+282,BY+392,'CLATTER -$25','#ffd166');
  drawRunner(g,BX+185,BY+330,true);
  // decoy prints laid backwards from the runner to a ghost she will chase
  drawBackwardsPrints(BX+150,BY+392,BX+300,BY+420,6,-1);
  drawBeliefGhost(g,BX+348,BY+408);
  forecastPlate('decoy prints -$40 \u2192 MARA follows the ghost 3.2s \u2192 seen 9%');
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  footer(2);
}
function sceneGrade(){
  g.fillStyle='#0a0f1a'; g.fillRect(0,0,1024,640);
  text(g,'THE SALTRAIN LEDGER',512,64,52,'#e8c46a','center',800);
  text(g,'Bank the ledger. Carry the risk. Read the wardens.',512,104,19,'#f3e5c3','center',400);
  chip(g,'UNSEEN GRADE S',392,126,'#39e6a3','#062a1c',20);
  const stats=[[`${LEVELS}`,'LEVELS','12 x 32 charts'],[`${TOTAL_WARDENS.toLocaleString()}`,'WARDENS','4 per level'],
    [`${MEDALS.toLocaleString()}`,'MEDALS','3 per level'],[`${COVER_KINDS.length}`,'COVER KINDS','rain shade first']];
  stats.forEach((s,i)=>{const x=52+i*238; plate(g,x,190,214,112,'#101827','#c9a24d',8);
    text(g,s[0],x+107,232,38,'#ffffff','center',800); text(g,s[1],x+107,266,16,'#ffd166','center',800);
    text(g,s[2],x+107,288,13,'#aebbd2','center');});
  text(g,'ROUNDS ATLAS - every round, real par, real wardens',512,338,18,'#f3e5c3','center',800);
  ROUNDS.forEach((r,i)=>{
    const x=52+(i%4)*238, y=362+Math.floor(i/4)*74;
    plate(g,x,y,214,62,'#141d2e',r[1]==='HEIST'?'#ff8a7a':'#5b6b86',6);
    text(g,`${i+1}. ${r[0]}`,x+12,y+20,14,'#f3e5c3','left',800);
    text(g,`${r[1]} - par ${r[2]}s - 128 wardens`,x+12,y+42,12,'#aebbd2');
  });
  text(g,'384 levels \u00b7 1,536 wardens \u00b7 1,152 medals \u00b7 codex 16/16 \u00b7 decoy prints -$40 \u00b7 bot 384/384 unseen',512,612,17,'#a7ffc9','center',800);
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
