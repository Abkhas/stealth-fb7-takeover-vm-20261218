// Inhabited customs house: warm plank floor, shelves of ledgers, rain
// windows, hanging lamps, barrels, a sleeping cat - a place people work in,
// not a checkerboard diagram (r6 scene-class fix from gate verdicts).
export function drawFloor(g,x,y,w,h,seed=0){
  g.fillStyle='#a37f52'; g.fillRect(x,y,w,h);
  const plank=34;
  for(let py=y,i=0;py<y+h;py+=plank,i++){
    g.fillStyle=i%2?'#b08a58':'#99744a'; g.fillRect(x,py,w,plank-2);
    g.strokeStyle='rgba(30,20,10,.55)'; g.lineWidth=1.4;
    g.beginPath(); g.moveTo(x,py+plank-2); g.lineTo(x+w,py+plank-2); g.stroke();
    g.strokeStyle='rgba(120,90,55,.5)';
    for(let jx=x+((i*137+seed*61)%220);jx<x+w;jx+=220){
      g.beginPath(); g.moveTo(jx,py+3); g.lineTo(jx,py+plank-5); g.stroke(); }
    g.strokeStyle='rgba(90,66,40,.35)';
    g.beginPath(); g.moveTo(x,py+plank/2);
    g.bezierCurveTo(x+w*.3,py+plank/2-4,x+w*.6,py+plank/2+4,x+w,py+plank/2); g.stroke();
  }
  g.fillStyle='rgba(196,74,60,.95)'; g.fillRect(x+70,y+h-118,w-210,64);
  g.strokeStyle='#c9a24d'; g.lineWidth=2.4; g.strokeRect(x+78,y+h-110,w-226,48);
  g.strokeStyle='rgba(201,162,77,.5)';
  for(let rx=x+110;rx<x+w-170;rx+=44){ g.beginPath();
    g.moveTo(rx,y+h-86); g.lineTo(rx+16,y+h-70); g.lineTo(rx+32,y+h-86);
    g.lineTo(rx+16,y+h-102); g.closePath(); g.stroke(); }
  for(const [px,py,pr] of [[180,250,44],[520,300,56],[330,120,36],[640,430,48]]){
    const rg=g.createRadialGradient(x+px,y+py,4,x+px,y+py,pr);
    rg.addColorStop(0,'rgba(205,245,248,.72)'); rg.addColorStop(1,'rgba(120,180,195,.06)');
    g.fillStyle=rg; g.beginPath(); g.ellipse(x+px,y+py,pr,pr*.42,0,0,7); g.fill();
    g.strokeStyle='rgba(220,245,245,.5)'; g.lineWidth=1.4;
    g.beginPath(); g.ellipse(x+px,y+py,pr*.55,pr*.24,0,0.3,2.6); g.stroke();
  }
}
function shelf(g,x,y,w){
  g.fillStyle='#63482a'; g.fillRect(x,y,w,58);
  g.fillStyle='#6b4a2a'; g.fillRect(x,y+52,w,6);
  const cols=['#8e3b2f','#2f5d50','#31456e','#8a6d2f','#5d3a63','#7a4a2b','#3f6b35'];
  let bx=x+6;
  for(let i=0;bx<x+w-16;i++){
    const bw=11+((i*7)%9), bh=34+((i*11)%14);
    g.fillStyle=cols[i%cols.length]; g.fillRect(bx,y+52-bh,bw,bh);
    g.fillStyle='rgba(255,240,200,.75)'; g.fillRect(bx+2,y+52-bh+5,bw-4,3);
    bx+=bw+3;
  }
}
function windowRain(g,x,y){
  g.fillStyle='#16283c'; g.fillRect(x,y,86,104);
  const wg=g.createLinearGradient(x,y,x,y+104);
  wg.addColorStop(0,'rgba(140,190,220,.55)'); wg.addColorStop(1,'rgba(40,70,100,.25)');
  g.fillStyle=wg; g.fillRect(x+4,y+4,78,96);
  g.strokeStyle='#2e2013'; g.lineWidth=5; g.strokeRect(x,y,86,104);
  g.beginPath(); g.moveTo(x+43,y); g.lineTo(x+43,y+104);
  g.moveTo(x,y+52); g.lineTo(x+86,y+52); g.stroke();
  g.strokeStyle='rgba(220,240,250,.8)'; g.lineWidth=1.6;
  for(let i=0;i<14;i++){ const rx=x+8+((i*29)%70), ry=y+8+((i*37)%80);
    g.beginPath(); g.moveTo(rx,ry); g.lineTo(rx-4,ry+15); g.stroke(); }
  g.fillStyle='rgba(255,224,138,.95)'; g.beginPath(); g.arc(x+64,y+26,5,0,7); g.fill();
}
function lamp(g,x,y){
  const rg=g.createRadialGradient(x,y,4,x,y,86);
  rg.addColorStop(0,'rgba(255,226,155,.72)'); rg.addColorStop(1,'rgba(255,214,130,0)');
  g.fillStyle=rg; g.beginPath(); g.arc(x,y,86,0,7); g.fill();
  g.strokeStyle='#1c1409'; g.lineWidth=3;
  g.beginPath(); g.moveTo(x,y-46); g.lineTo(x,y-12); g.stroke();
  g.fillStyle='#2e2013'; g.beginPath();
  g.moveTo(x-17,y+2); g.lineTo(x+17,y+2); g.lineTo(x+8,y-14); g.lineTo(x-8,y-14);
  g.closePath(); g.fill();
  g.fillStyle='#ffe08a'; g.beginPath(); g.arc(x,y+4,7,0,7); g.fill();
}
function barrel(g,x,y){
  g.fillStyle='rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x,y+24,24,7,0,0,7); g.fill();
  g.fillStyle='#7a5230'; g.beginPath(); g.ellipse(x,y,23,27,0,0,7); g.fill();
  g.fillStyle='#8f6238'; g.beginPath(); g.ellipse(x,y-20,18,8,0,0,7); g.fill();
  g.strokeStyle='#3a2a18'; g.lineWidth=3;
  for(const dy of [-12,4,18]){ g.beginPath();
    g.ellipse(x,y+dy,23-Math.abs(dy)*.18,7,0,0.15,Math.PI-0.15); g.stroke(); }
  g.fillStyle='#e8e2d2'; g.font='800 10px Georgia,serif'; g.textAlign='center';
  g.fillText('SALT',x,y+3);
}
function crateStack(g,x,y){
  for(const [dx,dy,s,c] of [[0,0,54,'#8a6238'],[8,-42,44,'#75522e'],[56,-6,40,'#96703f']]){
    g.fillStyle='rgba(0,0,0,.4)'; g.fillRect(x+dx+4,y+dy+s-4,s,8);
    g.fillStyle=c; g.fillRect(x+dx,y+dy,s,s);
    g.strokeStyle='#4a3419'; g.lineWidth=3; g.strokeRect(x+dx,y+dy,s,s);
    g.beginPath(); g.moveTo(x+dx,y+dy); g.lineTo(x+dx+s,y+dy+s);
    g.moveTo(x+dx+s,y+dy); g.lineTo(x+dx,y+dy+s); g.stroke();
  }
}
function cat(g,x,y){
  g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x,y+10,30,8,0,0,7); g.fill();
  g.fillStyle='#c97e3f'; g.beginPath(); g.ellipse(x,y,27,15,0,0,7); g.fill();
  g.beginPath(); g.arc(x+24,y-6,12,0,7); g.fill();
  g.beginPath(); g.moveTo(x+16,y-15); g.lineTo(x+19,y-25); g.lineTo(x+25,y-16);
  g.moveTo(x+27,y-16); g.lineTo(x+33,y-24); g.lineTo(x+34,y-13); g.fill();
  g.strokeStyle='#a8642c'; g.lineWidth=3;
  for(const dx of [-14,-4,6]){ g.beginPath(); g.arc(x+dx,y,11,-1.1,0.4); g.stroke(); }
  g.strokeStyle='#c97e3f'; g.lineWidth=6; g.lineCap='round';
  g.beginPath(); g.moveTo(x-26,y+4); g.quadraticCurveTo(x-42,y-8,x-34,y-20); g.stroke();
  g.fillStyle='#fff3d6'; g.font='800 13px Georgia,serif'; g.textAlign='center';
  g.fillText('z z',x+40,y-26);
}
function clerk(g,x,y){
  g.fillStyle='rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x,y+26,22,7,0,0,7); g.fill();
  g.fillStyle='#3d4a63'; g.beginPath(); g.arc(x,y,19,0,7); g.fill();
  g.fillStyle='#e8b98d'; g.beginPath(); g.arc(x,y-5,10,0,7); g.fill();
  g.fillStyle='#d8d2c4'; g.beginPath(); g.arc(x,y-11,10,Math.PI,0); g.fill();
  g.strokeStyle='#e8b98d'; g.lineWidth=6; g.lineCap='round';
  g.beginPath(); g.moveTo(x+14,y+8); g.lineTo(x+30,y+18); g.stroke();
  g.fillStyle='#8e3b2f'; g.fillRect(x+26,y+14,11,8);
}
export function drawInhabited(g,x,y,w,h,seed=0,sparse=false){
  g.fillStyle='#7a5f3d'; g.fillRect(x,y,w,66);
  g.fillStyle='#5d4729'; g.fillRect(x,y+62,w,5);
  shelf(g,x+14,y+6,238); shelf(g,x+470,y+6,250);
  windowRain(g,x+272,y+4); windowRain(g,x+356,y+4);
  if(!sparse){ crateStack(g,x+22,y+250); barrel(g,x+52,y+428); barrel(g,x+96,y+446);
  crateStack(g,x+w-128,y+96); cat(g,x+150,y+452); clerk(g,x+330,y+318); }
  lamp(g,x+210,y+150); if(!sparse){ lamp(g,x+540,y+140); lamp(g,x+380,y+330); }
  g.fillStyle='rgba(243,229,195,.85)';
  for(const [px,py,r] of (sparse?[]:[[250,380,.4],[610,250,-.3],[470,440,.2],[130,210,-.5]])){
    g.save(); g.translate(x+px,y+py); g.rotate(r); g.fillRect(-14,-9,28,18);
    g.strokeStyle='rgba(49,69,110,.7)'; g.lineWidth=1.2;
    for(let i=0;i<3;i++){ g.beginPath(); g.moveTo(-10,-4+i*5); g.lineTo(10,-4+i*5); g.stroke(); }
    g.restore();
  }
}
export function drawRoomInlay(g,x,y,w,h,label){
  g.strokeStyle='rgba(243,229,195,.22)'; g.lineWidth=2; g.strokeRect(x,y,w,h);
  if(label){ g.fillStyle='rgba(10,14,24,.72)'; g.fillRect(x+8,y+6,150,20);
  g.fillStyle='#d8c58f'; g.font='700 11px Georgia,serif'; g.textAlign='left';
  g.textBaseline='middle'; g.fillText(label,x+15,y+16); }
}
export function drawCover(g,x,y,w,h,kind){
  g.fillStyle='rgba(0,0,0,.45)'; g.fillRect(x+5,y+h-3,w,9);
  if(kind%3===0){ shelf(g,x,y-6,w); }
  else if(kind%3===1){
    for(let i=0;i<4;i++){ const sx=x+18+(i%2)*(w-36), sy=y+14+Math.floor(i/2)*22;
      g.fillStyle=i%2?'#c9b48a':'#b7a075';
      g.beginPath(); g.ellipse(sx,sy,26,17,0,0,7); g.fill();
      g.strokeStyle='#7a6440'; g.lineWidth=2; g.stroke();
      g.fillStyle='#6b5433'; g.font='800 9px Georgia,serif'; g.textAlign='center';
      g.fillText('SALT',sx,sy+3); }
  } else {
    g.fillStyle='#4a3419'; g.fillRect(x+w/2-4,y-16,8,h+16);
    const coats=['#5d3a63','#2f5d50','#8e3b2f','#31456e'];
    [-26,-9,9,26].forEach((dx,i)=>{
      g.strokeStyle='#4a3419'; g.lineWidth=4;
      g.beginPath(); g.moveTo(x+w/2,y-8); g.lineTo(x+w/2+dx,y+8); g.stroke();
      g.fillStyle=coats[i];
      g.beginPath(); g.moveTo(x+w/2+dx-11,y+8); g.lineTo(x+w/2+dx+11,y+8);
      g.lineTo(x+w/2+dx+8,y+38); g.lineTo(x+w/2+dx-8,y+38); g.closePath(); g.fill(); });
  }
}
