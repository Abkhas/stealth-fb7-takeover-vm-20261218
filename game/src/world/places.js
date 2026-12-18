// r20 four places: r19 verdict was "same room repainted" x3, so each
// shot is a DIFFERENT side-view place - quay / vault / stair / gate
// yard - own palette, silhouette, ground and route geometry.
import { text } from '../hud/plates.js';

export function placeSign(g,x,y,label,color='#ffd166'){
  g.font='800 21px Georgia,serif';
  const w=g.measureText(label).width+34;
  g.fillStyle='rgba(8,11,18,.92)'; g.beginPath(); g.roundRect(x,y,w,38,8); g.fill();
  g.strokeStyle=color; g.lineWidth=2.6; g.stroke();
  text(g,label,x+w/2,y+19,21,color,'center',800);
}
export function quayBackdrop(g,BX,BY,BW,BH){
  const sky=g.createLinearGradient(0,BY,0,BY+BH);
  sky.addColorStop(0,'#0b2233'); sky.addColorStop(.6,'#14404d'); sky.addColorStop(1,'#0d2c33');
  g.fillStyle=sky; g.fillRect(BX,BY,BW,BH);
  g.fillStyle='#f5ecd2'; g.beginPath(); g.arc(BX+880,BY+74,30,0,7); g.fill();
  g.fillStyle='rgba(11,34,51,.9)'; g.beginPath(); g.arc(BX+866,BY+64,26,0,7); g.fill();
  g.strokeStyle='#06131c'; g.fillStyle='rgba(220,232,238,.28)'; g.lineWidth=5;
  for(const [mx,mh] of [[120,300],[250,360],[700,330]]){
    g.beginPath(); g.moveTo(BX+mx,BY+430); g.lineTo(BX+mx,BY+430-mh); g.stroke();
    g.beginPath(); g.moveTo(BX+mx,BY+440-mh); g.lineTo(BX+mx+86,BY+400); g.lineTo(BX+mx,BY+400); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(BX+mx,BY+440-mh); g.lineTo(BX+mx-64,BY+400); g.lineTo(BX+mx,BY+400); g.closePath(); g.fill();
  }
  g.strokeStyle='#06131c'; g.lineWidth=10;
  g.beginPath(); g.moveTo(BX+470,BY+430); g.lineTo(BX+470,BY+120); g.lineTo(BX+660,BY+120); g.stroke();
  g.lineWidth=3; g.beginPath(); g.moveTo(BX+620,BY+120); g.lineTo(BX+620,BY+196); g.stroke();
  g.fillStyle='#06131c'; g.fillRect(BX+588,BY+196,64,52);
  g.fillStyle='#12303e'; g.beginPath();
  g.moveTo(BX+790,BY+470); g.lineTo(BX+1016,BY+470); g.lineTo(BX+990,BY+540); g.lineTo(BX+820,BY+540); g.closePath(); g.fill();
  g.fillStyle='#1d4a5c'; g.fillRect(BX+806,BY+420,190,52);
  g.fillStyle='#ffd166';
  for(let i=0;i<5;i++){ g.beginPath(); g.arc(BX+838+i*38,BY+446,8,0,7); g.fill(); }
  const FY=BY+428;
  g.fillStyle='#a87f4e'; g.fillRect(BX,FY,BW,72);
  for(let i=0;i<4;i++){ g.fillStyle=i%2?'#bb9059':'#96703f'; g.fillRect(BX,FY+i*18,BW,16); }
  g.strokeStyle='rgba(20,12,4,.7)'; g.lineWidth=2;
  for(let x=BX;x<BX+BW;x+=64){ g.beginPath(); g.moveTo(x,FY); g.lineTo(x-18,FY+72); g.stroke(); }
  g.fillStyle='#17586b'; g.fillRect(BX,FY+72,BW,BH-500);
  g.strokeStyle='rgba(140,220,230,.55)'; g.lineWidth=2.4;
  for(let i=0;i<16;i++){ const wx=BX+30+i*64, wy=FY+82+(i%3)*12;
    g.beginPath(); g.moveTo(wx,wy); g.quadraticCurveTo(wx+16,wy-7,wx+34,wy); g.stroke(); }
  for(const [cx,cy,cw,ch] of [[18,352,86,76],[108,376,70,52],[30,282,64,70]]){
    g.fillStyle='#8a683f'; g.fillRect(BX+cx,BY+cy,cw,ch);
    g.strokeStyle='#4a3419'; g.lineWidth=3; g.strokeRect(BX+cx,BY+cy,cw,ch);
    g.beginPath(); g.moveTo(BX+cx,BY+cy); g.lineTo(BX+cx+cw,BY+cy+ch);
    g.moveTo(BX+cx+cw,BY+cy); g.lineTo(BX+cx,BY+cy+ch); g.stroke();
  }
  // r47: cover place sign cut - headline owns top-left, scene first
  return FY;
}
export function vaultBackdrop(g,BX,BY,BW,BH){
  const wg=g.createLinearGradient(0,BY,0,BY+BH);
  wg.addColorStop(0,'#3a3733'); wg.addColorStop(.6,'#5c554a'); wg.addColorStop(1,'#38322b');
  g.fillStyle=wg; g.fillRect(BX,BY,BW,BH);
  g.strokeStyle='rgba(0,0,0,.55)'; g.lineWidth=2.4;
  for(let y=BY+44;y<BY+428;y+=44){ g.beginPath(); g.moveTo(BX,y); g.lineTo(BX+BW,y); g.stroke();
    for(let x=BX+((y/44)%2)*70;x<BX+BW;x+=140){ g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+44); g.stroke(); } }
  g.strokeStyle='#141210'; g.lineWidth=26;
  for(const ax of [190,512,834]){ g.beginPath(); g.arc(BX+ax,BY+330,300,Math.PI*1.12,Math.PI*1.88); g.stroke(); }
  g.strokeStyle='rgba(255,209,102,.35)'; g.lineWidth=3;
  for(const ax of [190,512,834]){ g.beginPath(); g.arc(BX+ax,BY+330,286,Math.PI*1.12,Math.PI*1.88); g.stroke(); }
  for(let r=0;r<3;r++) for(let i=0;i<3;i++){
    const sx=BX+22+i*76, sy=BY+150+r*82;
    g.fillStyle='#2e3a34'; g.fillRect(sx,sy,66,62);
    g.strokeStyle='#c9a24d'; g.lineWidth=3; g.strokeRect(sx,sy,66,62);
    g.beginPath(); g.arc(sx+33,sy+31,13,0,7); g.stroke();
    g.fillStyle='#ffd166'; g.beginPath(); g.arc(sx+33,sy+31,4,0,7); g.fill();
  }
  for(const [gx,gy,gw] of [[600,404,150],[640,368,110],[676,336,72]]){
    g.fillStyle='#c9a24d'; g.beginPath();
    g.moveTo(BX+gx,BY+gy+24); g.lineTo(BX+gx+24,BY+gy); g.lineTo(BX+gx+gw-24,BY+gy); g.lineTo(BX+gx+gw,BY+gy+24); g.closePath(); g.fill();
    g.fillStyle='#ffe08a';
    for(let i=0;i<10;i++){ g.beginPath(); g.arc(BX+gx+18+i*(gw-36)/9,BY+gy+8+(i%2)*8,6,0,7); g.fill(); }
  }
  for(const lx of [BX+360,BX+700]){
    const rg=g.createRadialGradient(lx,BY+110,4,lx,BY+110,120);
    rg.addColorStop(0,'rgba(140,255,190,.5)'); rg.addColorStop(1,'rgba(140,255,190,0)');
    g.fillStyle=rg; g.beginPath(); g.arc(lx,BY+110,120,0,7); g.fill();
    g.fillStyle='#b8ffd2'; g.beginPath(); g.arc(lx,BY+110,11,0,7); g.fill();
    g.strokeStyle='#0d0a06'; g.lineWidth=3; g.beginPath(); g.moveTo(lx,BY+40); g.lineTo(lx,BY+100); g.stroke();
  }
  const FY=BY+428;
  g.fillStyle='#9a8d78'; g.fillRect(BX,FY,BW,BH-428);
  g.strokeStyle='rgba(0,0,0,.6)'; g.lineWidth=2.4;
  for(let x=BX;x<BX+BW;x+=112){ g.beginPath(); g.moveTo(x,FY); g.lineTo(x-30,BY+BH); g.stroke(); }
  for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(BX,FY+i*28); g.lineTo(BX+BW,FY+i*28); g.stroke(); }
  placeSign(g,BX+330,BY+44,'2 \u00b7 THE CUSTOMS VAULT','#b8ffd2');
  return FY;
}
export function stairBackdrop(g,BX,BY,BW,BH){
  const wg=g.createLinearGradient(0,BY,0,BY+BH);
  wg.addColorStop(0,'#2a2138'); wg.addColorStop(.6,'#40342a'); wg.addColorStop(1,'#241a12');
  g.fillStyle=wg; g.fillRect(BX,BY,BW,BH);
  g.strokeStyle='rgba(201,162,77,.4)'; g.lineWidth=3;
  for(let i=0;i<5;i++) g.strokeRect(BX+40+i*200,BY+70,150,300);
  g.fillStyle='rgba(170,220,240,.85)';
  g.beginPath(); g.moveTo(BX+600,BY+6); g.lineTo(BX+920,BY+6); g.lineTo(BX+860,BY+58); g.lineTo(BX+660,BY+58); g.closePath(); g.fill();
  g.strokeStyle='#0d0a06'; g.lineWidth=4; g.stroke();
  for(let i=0;i<5;i++){ g.beginPath(); g.moveTo(BX+660+i*52,BY+8); g.lineTo(BX+680+i*44,BY+56); g.stroke(); }
  const x0=BX+30,y0=BY+492,x1=BX+880,y1=BY+212,steps=14;
  g.fillStyle='#4a3421'; g.beginPath();
  g.moveTo(x0,y0+50); g.lineTo(x0,y0); g.lineTo(x1,y1); g.lineTo(x1,y0+50); g.closePath(); g.fill();
  for(let i=0;i<steps;i++){
    const sx=x0+(x1-x0)*i/steps, sy=y0+(y1-y0)*i/steps, sw=(x1-x0)/steps;
    g.fillStyle=i%2?'#b0824e':'#c2945c'; g.fillRect(sx,sy-18,sw+4,18);
    g.fillStyle='#7a5a34'; g.fillRect(sx,sy,sw+4,18);
    g.fillStyle='rgba(200,70,52,.98)'; g.fillRect(sx+6,sy-18,sw-8,7);
  }
  g.strokeStyle='rgba(200,70,52,.85)'; g.lineWidth=30; g.lineCap='round';
  g.beginPath(); g.moveTo(x0+16,y0+2); g.lineTo(x1-6,y1+2); g.stroke();
  g.strokeStyle='#e8c46a'; g.lineWidth=5;
  g.beginPath(); g.moveTo(x0+10,y0-78); g.lineTo(x1+6,y1-78); g.stroke();
  g.lineWidth=4;
  for(let i=0;i<=10;i++){ const px=x0+16+(x1-x0-20)*i/10, py=y0+(y1-y0)*i/10;
    g.beginPath(); g.moveTo(px,py-14); g.lineTo(px,py-78); g.stroke(); }
  g.fillStyle='#b0824e'; g.fillRect(BX+880,BY+198,128,18);
  g.fillRect(BX,BY+492,BW,BH-492);
  for(let i=0;i<3;i++){ g.fillStyle=i%2?'#c49a63':'#a87f4e'; g.fillRect(BX,BY+492+i*17,BW,15); }
  placeSign(g,BX+18,BY+44,'8 \u00b7 THE SMUGGLERS STAIR','#e3c8ff');
  return BY+428;
}
export function gateYardBackdrop(g,BX,BY,BW,BH){
  const sky=g.createLinearGradient(0,BY,0,BY+BH);
  sky.addColorStop(0,'#1c2f47'); sky.addColorStop(.65,'#3d526e'); sky.addColorStop(1,'#2c3d52');
  g.fillStyle=sky; g.fillRect(BX,BY,BW,BH);
  g.fillStyle='#f5ecd2'; g.beginPath(); g.arc(BX+150,BY+70,26,0,7); g.fill();
  g.fillStyle='#0c1420'; g.fillRect(BX+36,BY+150,16,290); g.fillRect(BX+118,BY+150,16,290);
  g.beginPath(); g.moveTo(BX+36,BY+430); g.lineTo(BX+134,BY+240); g.lineTo(BX+134,BY+430); g.closePath();
  g.fillStyle='rgba(12,20,32,.75)'; g.fill();
  g.fillStyle='#1d2b3a'; g.fillRect(BX+18,BY+92,134,66);
  g.strokeStyle='#c9a24d'; g.lineWidth=3; g.strokeRect(BX+18,BY+92,134,66);
  g.fillStyle='#ffd166'; g.fillRect(BX+66,BY+108,38,34);
  g.fillStyle='#0c1420'; g.beginPath();
  g.moveTo(BX+6,BY+94); g.lineTo(BX+85,BY+52); g.lineTo(BX+164,BY+94); g.closePath(); g.fill();
  g.fillStyle='#2c2118';
  for(let x=BX+170;x<BX+860;x+=34){ g.beginPath();
    g.moveTo(x,BY+428); g.lineTo(x,BY+318); g.lineTo(x+13,BY+300); g.lineTo(x+26,BY+318); g.lineTo(x+26,BY+428); g.closePath(); g.fill(); }
  g.fillStyle='#3a2c1e'; g.fillRect(BX+170,BY+348,690,12); g.fillRect(BX+170,BY+402,690,12);
  for(const lx of [BX+300,BX+620]){
    const rg=g.createRadialGradient(lx,BY+190,4,lx,BY+190,105);
    rg.addColorStop(0,'rgba(255,226,155,.6)'); rg.addColorStop(1,'rgba(255,214,130,0)');
    g.fillStyle=rg; g.beginPath(); g.arc(lx,BY+190,105,0,7); g.fill();
    g.strokeStyle='#0d0a06'; g.lineWidth=6; g.beginPath(); g.moveTo(lx,BY+428); g.lineTo(lx,BY+196); g.stroke();
    g.fillStyle='#ffe08a'; g.beginPath(); g.arc(lx,BY+188,11,0,7); g.fill();
  }
  const FY=BY+428;
  g.fillStyle='#7e8a99'; g.fillRect(BX,FY,BW,BH-428);
  g.strokeStyle='rgba(0,0,0,.5)'; g.lineWidth=2.2;
  for(let x=BX;x<BX+BW;x+=96){ g.beginPath(); g.moveTo(x,FY); g.lineTo(x-24,BY+BH); g.stroke(); }
  for(const [px,pw] of [[240,180],[520,220],[800,160]]){
    g.fillStyle='rgba(120,190,220,.5)';
    g.beginPath(); g.ellipse(BX+px,FY+66,pw/2,15,0,0,7); g.fill();
    g.strokeStyle='rgba(200,240,250,.7)'; g.lineWidth=2; g.stroke();
  }
  for(const [cx,cy,cw,ch] of [[770,356,84,72],[786,292,62,64]]){
    g.fillStyle='#8a683f'; g.fillRect(BX+cx,BY+cy,cw,ch);
    g.strokeStyle='#4a3419'; g.lineWidth=3; g.strokeRect(BX+cx,BY+cy,cw,ch);
    g.beginPath(); g.moveTo(BX+cx,BY+cy); g.lineTo(BX+cx+cw,BY+cy+ch);
    g.moveTo(BX+cx+cw,BY+cy); g.lineTo(BX+cx,BY+cy+ch); g.stroke();
  }
  placeSign(g,BX+176,BY+44,'12 \u00b7 THE SALTRAIN GATE YARD','#ffd166');
  return FY;
}
