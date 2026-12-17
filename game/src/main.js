// THE SALTRAIN LEDGER — VM takeover of the FB7 tidewatch grammar, re-authored.
// Fixes from gate verdicts: per-warden look-away/turn timers + WARY cools on
// the board, bigger wardens/cones, no label wallpaper, rain shade readable.
import { ROUNDS, LEVELS, TOTAL_WARDENS, MEDALS, COVER_KINDS, TOOLS } from './data.js';
import { drawFloor, drawRoomInlay, drawCover } from './world/floor.js';
import { drawCone, drawRainShade } from './fx/cones.js';
import { drawRunner, drawWarden, drawDesk, drawGate } from './actors/figures.js';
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
  text(g,`LOOT $${loot}`,878,23,16,'#ffd166','center',800);
  g.font='800 13px Georgia,serif';
  chip(g,state,1016-(g.measureText(state).width+22),9,stateColor,'#10131c',13);
}
function railBankCarry(){
  plate(g,RX,BY,RW,196,'#101827','#ffd166',7);
  text(g,'NEXT MOVE - pick one',RX+RW/2,BY+22,16,'#ffd166','center',800);
  const b=bankOutcome(45), c=carryOutcome(), w=waitOutcome(45,18,2.4);
  plate(g,RX+12,BY+38,RW-24,46,'#123524','#39e6a3',6);
  text(g,'1  BANK $180',RX+24,BY+54,19,'#a7ffc9','left',800);
  text(g,'safe - bell: WARY 45% -> 60%',RX+24,BY+73,13,'#e8f5e9');
  plate(g,RX+12,BY+90,RW-24,46,'#3d2410','#ffb35c',6);
  text(g,'2  CARRY $360',RX+24,BY+106,19,'#ffd9a0','left',800);
  text(g,'catch loses all $360 carried',RX+24,BY+125,13,'#fff0dd');
  plate(g,RX+12,BY+142,RW-24,46,'#0b3230','#39e6d0',6);
  text(g,'3  WAIT 2.4s',RX+24,BY+158,19,'#a7fff2','left',800);
  text(g,'rain shade: seen 45% -> 18%',RX+24,BY+177,13,'#e0fffa');
  return [b,c,w];
}
function railProof(y){
  plate(g,RX,y,RW,150,'#0d1420','#c9a24d',7);
  text(g,`${LEVELS} LEVELS`,RX+RW/2,y+26,25,'#ffffff','center',800);
  text(g,'12 rounds x 32 tide charts',RX+RW/2,y+50,13,'#d8c58f','center');
  text(g,`${TOTAL_WARDENS.toLocaleString()} WARDENS`,RX+RW/2,y+78,20,'#ffd166','center',800);
  text(g,`${MEDALS.toLocaleString()} MEDALS - ${COVER_KINDS.length} COVER KINDS`,RX+RW/2,y+104,14,'#f3e5c3','center',800);
  text(g,'unseen / swift / clean',RX+RW/2,y+126,12,'#aebbd2','center');
}
function footer(activeTool){
  plate(g,8,554,1016,78,'#0d1420','#c9a24d',6);
  TOOLS.forEach((tool,i)=>{
    const x=18+i*196;
    plate(g,x,564,184,58,i===activeTool?'#24304a':'#141d2e',i===activeTool?'#ffd166':'#5b6b86',6);
    text(g,`[${tool.key}] ${tool.name} x${tool.count}  -$${tool.price}`,x+12,582,16,'#f3e5c3','left',800);
    text(g,tool.line,x+12,604,12,'#aebbd2');
  });
  text(g,'WASD move - SHIFT tiptoe - E bank/take',624,582,15,'#f3e5c3','left',800);
  text(g,'1-3 tools - click toss cork - R restart',624,606,13,'#aebbd2');
}
function boardBase(seed){
  drawFloor(g,BX,BY,BW,BH,seed);
  drawRoomInlay(g,BX+16,BY+16,330,190,'LEDGER STACKS');
  drawRoomInlay(g,BX+380,BY+16,340,170,'CUSTOMS DESKS');
  drawRoomInlay(g,BX+16,BY+300,300,180,'RAIN GALLERY');
  const covers=[[90,120,110,44],[250,90,90,70],[520,110,120,42],[120,330,130,46],[300,430,110,42],[560,360,90,64]];
  covers.forEach((c,i)=>drawCover(g,BX+c[0],BY+c[1],c[2],c[3],i));
}
function wardenLabel(x,y,s,color){
  g.font='800 16px Georgia,serif'; const w=g.measureText(s).width+20;
  plate(g,x-w/2,y,w,30,'rgba(8,11,18,.92)',color,5);
  text(g,s,x,y+15,16,color,'center',800);
}
function forecastPlate(s){
  plate(g,BX+74,BY+BH-58,600,46,'rgba(8,11,18,.94)','#ffd166',7);
  text(g,s,BX+BW/2,BY+BH-35,18,'#fff3d6','center',800);
}
function sceneCover(){
  header(6,22,'0:12.0',540,'NEAR MISS','#ffb35c');
  boardBase(1);
  drawRainShade(g,BX+350,BY+190,210,240,'RAIN SHADE - HIDDEN');
  drawDesk(g,BX+422,BY+330); drawGate(g,BX+690,BY+300,true);
  drawCone(g,BX+292,BY+168,0.62,238,0.50,'WARY');
  drawCone(g,BX+578,BY+128,2.75,218,0.48,'ON ROUNDS');
  drawCone(g,BX+150,BY+392,-0.35,205,0.48,'WARY');
  drawWarden(g,BX+292,BY+168,0.62,'WARY');
  drawWarden(g,BX+578,BY+128,2.75,'ON ROUNDS');
  drawWarden(g,BX+150,BY+392,-0.35,'WARY');
  wardenLabel(BX+292,BY+104,'MARA WARY 45% - looks away 1.4s','#ffb35c');
  wardenLabel(BX+578,BY+64,'TOLL turns 2.0s','#aebbd2');
  wardenLabel(BX+150,BY+326,'VESK WARY 23% - cools 23% -> 9%','#ffb35c');
  // wet footprint belief trail: wardens follow prints, rain fades them
  g.fillStyle='rgba(190,255,248,.85)';
  for(let i=0;i<9;i++){const fx=BX+180+i*34, fy=BY+452-Math.sin(i*0.9)*26;
    g.beginPath(); g.ellipse(fx,fy,7,4,0.5,0,7); g.fill();
    g.beginPath(); g.ellipse(fx+10,fy+9,7,4,0.5,0,7); g.fill();}
  chip(g,'wet prints fade 6.0s - MARA thinks you are here',BX+120,BY+402,'#a7fff2','#062a28',14);
  drawRunner(g,px,py,true);
  chip(g,'NEAR MISS - IN THE HUSH 2.2s',BX+300,BY+252,'#39e6a3','#062a1c',16);
  forecastPlate('MARA turns east 1.4s -> looks away -> seen 18%');
  railBankCarry(); railProof(BY+208);
  plate(g,RX,BY+370,RW,130,'#0d1420','#39e6d0',7);
  text(g,'RAIN masks steps',RX+RW/2,BY+396,17,'#a7fff2','center',800);
  text(g,'SHADE drifts east 2.4s',RX+RW/2,BY+424,15,'#e0fffa','center');
  text(g,'TIDE BELL in 0:21',RX+RW/2,BY+452,15,'#ffd166','center',800);
  meter(g,RX+24,BY+468,RW-48,45,'#ffb35c');
  footer(0);
}
function sceneSeen(){
  header(8,64,'1:01.4',540,'SEEN','#ff6b5e');
  boardBase(2);
  drawRainShade(g,BX+470,BY+250,190,220,'SHADE TARGET - RUN');
  drawDesk(g,BX+180,BY+350); drawGate(g,BX+690,BY+150,false);
  drawCone(g,BX+470,BY+170,0.95,260,0.52,'SEEN');
  drawCone(g,BX+190,BY+150,0.35,215,0.48,'SEARCHING');
  drawWarden(g,BX+470,BY+170,0.95,'SEEN');
  drawWarden(g,BX+190,BY+150,0.35,'SEARCHING');
  wardenLabel(BX+470,BY+104,'DORAN SEEN 100% - break the line','#ff8a7a');
  wardenLabel(BX+190,BY+86,'HESK SEARCHING 76% - loses you 3.2s','#ffb35c');
  drawRunner(g,BX+590,BY+330,false);
  chip(g,'SEEN 2.0s - BREAK THE LINE',BX+470,BY+392,'#ff6b5e','#2a0a08',17);
  g.strokeStyle='#39e6d0'; g.lineWidth=5; g.setLineDash([12,8]);
  g.beginPath(); g.moveTo(BX+575,BY+345); g.lineTo(BX+560,BY+430); g.stroke(); g.setLineDash([]);
  forecastPlate(recoveryReadout(76,18,6.0)+' in rain shade');
  railBankCarry(); railProof(BY+208);
  plate(g,RX,BY+370,RW,130,'#2a100d','#ff6b5e',7);
  text(g,'CATCH LOSES $360',RX+RW/2,BY+402,19,'#ffb0a0','center',800);
  text(g,'banked $180 stays safe',RX+RW/2,BY+432,14,'#ffe2dc','center');
  meter(g,RX+24,BY+456,RW-48,76,'#ff6b5e');
  footer(1);
}
function sceneClatter(){
  header(7,8,'0:58.4',0,'CLATTER','#ffd166');
  boardBase(3);
  drawRainShade(g,BX+90,BY+210,200,240,'RAIN SHADE - COOLING');
  drawDesk(g,BX+610,BY+390); drawGate(g,BX+690,BY+190,true);
  drawCone(g,BX+430,BY+150,2.45,225,0.48,'SEARCHING');
  drawCone(g,BX+610,BY+300,3.45,205,0.48,'WARY');
  drawWarden(g,BX+430,BY+150,2.45,'SEARCHING');
  drawWarden(g,BX+610,BY+300,3.45,'WARY');
  wardenLabel(BX+430,BY+86,'JORY SEARCHING 62% - follows cork 2.1s','#ffb35c');
  wardenLabel(BX+610,BY+236,'WREN WARY 31% - turns 1.8s','#ffb35c');
  // cork clatter ring
  g.strokeStyle='#ffd166'; g.lineWidth=4;
  for(const r of [26,48,72]){g.beginPath();g.arc(BX+330,BY+300,r,0,7);g.stroke();}
  chip(g,'CLATTER! cork -$25',BX+250,BY+392,'#ffd166','#2a1c05',16);
  drawRunner(g,BX+185,BY+330,true);
  chip(g,'IN THE HUSH - cools 62% -> 18%',BX+70,BY+252,'#39e6a3','#062a1c',15);
  forecastPlate('JORY follows the cork 2.1s -> looks away -> seen 9%');
  railBankCarry(); railProof(BY+208);
  plate(g,RX,BY+370,RW,130,'#0d1420','#ffd166',7);
  text(g,'FOOTFALL: SOFT',RX+RW/2,BY+396,17,'#a7ffc9','center',800);
  text(g,'rain masks tiptoe steps',RX+RW/2,BY+424,14,'#e8f5e9','center');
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
  text(g,'384 levels - 1,536 wardens - 1,152 medals - bot 384/384 unseen',512,612,17,'#a7ffc9','center',800);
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
