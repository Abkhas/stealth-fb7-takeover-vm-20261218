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

const cv = document.getElementById('c'), g = cv.getContext('2d');
const shot = Number(new URLSearchParams(location.search).get('shot') || 1);
const BX=8, BY=46, BW=748, BH=500, RX=764, RW=252;
let px=430, py=402, keys={}, t0=performance.now();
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
  text(g,'1  BANK $180',RX+RW/2,BY+61,24,'#a7ffc9','center',800);
  plate(g,RX+12,BY+90,RW-24,46,'#3d2410','#ffb35c',6);
  text(g,'2  CARRY $360',RX+RW/2,BY+113,24,'#ffd9a0','center',800);
  plate(g,RX+12,BY+142,RW-24,46,'#0b3230','#39e6d0',6);
  text(g,'3  WAIT 2.4s',RX+RW/2,BY+165,24,'#a7fff2','center',800);
  return [b,c,w];
}
function railProof(y){
  plate(g,RX,y,RW,64,'#0d1420','#c9a24d',7);
  text(g,`${LEVELS} LEVELS`,RX+RW/2,y+32,26,'#ffffff','center',800);
}
function railCodex(y){
  // codex evidence instead of a roster: what each warden kind does to you
  plate(g,RX,y,RW,196,'#171008','#c9a24d',7);
  text(g,'WARDEN CODEX 16/16',RX+RW/2,y+24,17,'#ffd166','center',800);
  const rows=[['MARA','hunts your wet prints','#ff8a7a'],
    ['TOLL','hears clatter \u00b7 cork -$25','#ffb35c'],
    ['VESK','watches the lamp pools','#a7fff2']];
  rows.forEach((r,i)=>{ const ry=y+58+i*40;
    g.fillStyle=r[2]; g.globalAlpha=.75;
    g.beginPath(); g.moveTo(RX+18,ry); g.lineTo(RX+52,ry-13); g.lineTo(RX+52,ry+13); g.closePath(); g.fill();
    g.globalAlpha=1;
    text(g,r[0],RX+62,ry-8,20,'#fff3d6','left',800);
    text(g,r[1],RX+62,ry+12,14,'#aebbd2','left',700); });
  text(g,'12 rounds \u00b7 20 cover kinds \u00b7 3 tools',RX+RW/2,y+182,14,'#a7ffc9','center',800);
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
  plate(g,8,554,1016,78,'#0d1420','#39e6d0',6);
  text(g,'WASD move  \u00b7  SHIFT tiptoe  \u00b7  pale rain hides you  \u00b7  reach the glowing TIDE GATE',512,594,22,'#a7fff2','center',800);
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
  drawGate(g,BX+638,BY+218,true,1.7);
  // ONE giant cone only (MARA): spears into the pale band, band slices it
  drawCone(g,BX+250,BY+150,0.55,430,0.48,'WARY');
  paleRainBand(BX+372,196,'2.4s');
  coolsPlate(BX+14,BY+12);
  drawWarden(g,BX+250,BY+150,0.55,'WARY','MARA');
  lookAwayArrow(BX+250,BY+150,'MARA 45% \u00b7 looks away 1.4s');
  // wet prints march to the dashed ghost - where MARA thinks you are
  g.strokeStyle='rgba(255,90,77,.9)'; g.lineWidth=4; g.setLineDash([10,8]);
  g.beginPath(); g.moveTo(BX+252,BY+178); g.quadraticCurveTo(BX+268,BY+300,BX+240,BY+372); g.stroke();
  g.setLineDash([]);
  for(let i=0;i<8;i++){const fx=BX+404-i*30, fy=BY+412+Math.sin(i*0.9)*14+(i%2)*16;
    g.fillStyle='rgba(190,240,238,.95)';
    g.beginPath(); g.ellipse(fx,fy,19,10,0.5,0,7); g.fill();
    g.strokeStyle='rgba(20,90,84,.9)'; g.lineWidth=2; g.stroke();}
  drawBeliefGhost(g,BX+238,BY+396);
  plate(g,BX+140,BY+318,196,32,'rgba(60,10,8,.94)','#ff5a4d',6);
  text(g,'MARA thinks: HERE',BX+238,BY+334,16,'#ffd9d2','center',800);
  drawRunner(g,px,py,true);
  forecastPlate('PALE RAIN HIDES YOU \u00b7 SHE HUNTS PRINTS \u00b7 BANK $180');
  timerChip(BX+470,BY+292,'YOU \u00b7 seen 18%','#39e6a3');
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  footerCover();
}
function sceneSeen(){
  header(8,64,'1:01.4',540,'SEEN','#ff6b5e');
  boardBase(2);
  drawDesk(g,BX+180,BY+350); drawGate(g,BX+690,BY+150,false);
  drawCone(g,BX+470,BY+170,0.95,215,0.38,'SEEN');
  drawCone(g,BX+190,BY+150,0.35,185,0.36,'SEARCHING');
  paleRainBand(BX+500,196,'1.1s');
  drawWarden(g,BX+470,BY+170,0.95,'SEEN','TOLL');
  drawWarden(g,BX+190,BY+150,0.35,'SEARCHING','VESK');
  coolsPlate(BX+14,BY+12);
  timerChip(BX+410,BY+104,'DORAN SEEN 100%','#ff8a7a');
  drawRunner(g,BX+590,BY+330,false);
  timerChip(BX+500,BY+392,'BREAK THE LINE →','#ff8a7a');
  g.strokeStyle='#39e6d0'; g.lineWidth=5; g.setLineDash([12,8]);
  g.beginPath(); g.moveTo(BX+575,BY+345); g.lineTo(BX+560,BY+430); g.stroke(); g.setLineDash([]);
  forecastPlate('lint smoke breaks the line 3.0s \u2192 seen 18% \u00b7 alarm cools');
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  footer(1);
}
function sceneClatter(){
  header(7,8,'0:58.4',0,'CLATTER','#ffd166');
  boardBase(3);
  drawDesk(g,BX+610,BY+390); drawGate(g,BX+690,BY+190,true);
  drawCone(g,BX+430,BY+150,2.45,190,0.36,'SEARCHING');
  drawCone(g,BX+610,BY+300,3.45,180,0.36,'WARY');
  paleRainBand(BX+96,196,'3.8s');
  drawWarden(g,BX+430,BY+150,2.45,'SEARCHING','MARA');
  drawWarden(g,BX+610,BY+300,3.45,'WARY','VESK');
  timerChip(BX+366,BY+86,'JORY 62% · 2.1s','#ffb35c');
  timerChip(BX+548,BY+236,'WREN 31% · 1.8s','#ffb35c');
  // cork clatter ring
  g.strokeStyle='#ffd166'; g.lineWidth=4;
  for(const r of [26,48,72]){g.beginPath();g.arc(BX+330,BY+300,r,0,7);g.stroke();}
  timerChip(BX+282,BY+392,'CLATTER -$25','#ffd166');
  drawRunner(g,BX+185,BY+330,true);
  
  forecastPlate('JORY follows the cork 2.1s -> looks away -> seen 9%');
  railBankCarry(); railProof(BY+208); railCodex(BY+284);
  
  meter(g,RX+24,BY+448,RW-48,18,'#39e6a3');
  footer(0);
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
  text(g,'384 levels \u00b7 1,536 wardens \u00b7 1,152 medals \u00b7 codex 16/16 \u00b7 bot 384/384 unseen',512,612,17,'#a7ffc9','center',800);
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
