// Cover-scale characters (r6): the runner is a person, not a token -
// green cloak, red scarf, ledger under one arm; wardens are distinct
// silhouettes (MARA tall hat, TOLL broad, VESK hunched) with lanterns.
export function drawRunner(g,x,y,hidden){
  g.fillStyle='rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(x,y+44,42,13,0,0,7); g.fill();
  g.strokeStyle=hidden?'#39e6a3':'#ffd166'; g.lineWidth=4;
  g.beginPath(); g.arc(x,y,48,0,7); g.stroke();
  // cloak body with a trailing hem
  g.fillStyle='#1e8a4c'; g.beginPath();
  g.moveTo(x-30,y+38); g.quadraticCurveTo(x-38,y-8,x-16,y-26);
  g.quadraticCurveTo(x,y-36,x+16,y-26); g.quadraticCurveTo(x+38,y-8,x+30,y+38);
  g.quadraticCurveTo(x+12,y+30,x,y+40); g.quadraticCurveTo(x-14,y+30,x-30,y+38);
  g.closePath(); g.fill();
  g.strokeStyle='#eafff2'; g.lineWidth=3.2; g.stroke();
  g.strokeStyle='rgba(120,230,170,.55)'; g.lineWidth=2;
  g.beginPath(); g.moveTo(x-18,y+30); g.quadraticCurveTo(x-24,y-4,x-8,y-22); g.stroke();
  // face + hood + eyes looking at the gate
  g.fillStyle='#f2c99a'; g.beginPath(); g.arc(x+2,y-14,17,0,7); g.fill();
  g.fillStyle='#0e2a1e'; g.beginPath(); g.arc(x+2,y-20,19,Math.PI*0.95,Math.PI*2.05); g.fill();
  g.fillStyle='#1c1409';
  g.beginPath(); g.arc(x+8,y-14,2.6,0,7); g.fill();
  g.beginPath(); g.arc(x-3,y-14,2.6,0,7); g.fill();
  // red scarf streaming behind (wind reads on the character)
  g.strokeStyle='#c0392b'; g.lineWidth=9; g.lineCap='round';
  g.beginPath(); g.moveTo(x-6,y-2); g.quadraticCurveTo(x-34,y+2,x-52,y-10); g.stroke();
  g.strokeStyle='#e74c3c'; g.lineWidth=5;
  g.beginPath(); g.moveTo(x-6,y-4); g.quadraticCurveTo(x-32,y-2,x-48,y-13); g.stroke();
  // ledger clutched to chest + satchel
  g.save(); g.translate(x+16,y+14); g.rotate(-0.18);
  g.fillStyle='#7a1f1f'; g.fillRect(-13,-17,26,34);
  g.fillStyle='#fff3d6'; g.fillRect(-9,-13,18,26);
  g.strokeStyle='#31456e'; g.lineWidth=1.4;
  for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(-6,-7+i*6); g.lineTo(6,-7+i*6); g.stroke(); }
  g.fillStyle='#ffd166'; g.fillRect(-13,-17,26,5); g.restore();
  g.fillStyle='#f2c99a'; g.beginPath(); g.arc(x+4,y+22,7,0,7); g.fill(); // hand
  g.fillStyle='#fff3d6'; g.font='800 15px Georgia,serif'; g.textAlign='center';
  g.fillText('YOU',x,y+66);
}
// The belief ghost: where MARA thinks you are - dashed red runner, wrong spot.
export function drawBeliefGhost(g,x,y){
  g.strokeStyle='rgba(255,90,77,1)'; g.lineWidth=4.6; g.setLineDash([9,7]);
  g.beginPath(); g.arc(x,y,42,0,7); g.stroke(); g.setLineDash([]);
  g.fillStyle='rgba(255,90,77,.45)'; g.beginPath();
  g.moveTo(x-26,y+34); g.quadraticCurveTo(x-32,y-10,x-12,y-24);
  g.quadraticCurveTo(x,y-32,x+12,y-24); g.quadraticCurveTo(x+32,y-10,x+26,y+34);
  g.closePath(); g.fill();
  g.strokeStyle='rgba(255,120,105,.9)'; g.lineWidth=2.4; g.stroke();
  g.fillStyle='rgba(255,180,170,.85)'; g.beginPath(); g.arc(x,y-13,14,0,7); g.fill();
  g.fillStyle='#ff5a4d'; g.font='800 30px Georgia,serif'; g.textAlign='center';
  g.fillText('?',x,y+14);
}
const WARDEN_LOOK={
  MARA:{coat:'#9333d6',hat:'tall',skin:'#e8b98d',scale:1.18},
  TOLL:{coat:'#3f6fb5',hat:'cap',skin:'#c98d5f',scale:1.28},
  VESK:{coat:'#c05a1e',hat:'hood',skin:'#f2c99a',scale:1.02},
};
export function drawWarden(g,x,y,angle,state,name='MARA'){
  const L=WARDEN_LOOK[name]||WARDEN_LOOK.MARA, s=L.scale;
  g.fillStyle='rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(x,y+34*s,30*s,10*s,0,0,7); g.fill();
  // long coat body
  g.fillStyle=state==='SEEN'?'#c22a2a':L.coat; g.beginPath();
  g.moveTo(x-24*s,y+34*s); g.quadraticCurveTo(x-28*s,y-6*s,x-13*s,y-20*s);
  g.quadraticCurveTo(x,y-28*s,x+13*s,y-20*s); g.quadraticCurveTo(x+28*s,y-6*s,x+24*s,y+34*s);
  g.closePath(); g.fill();
  g.strokeStyle='#ffffff'; g.lineWidth=3.4; g.stroke();
  // state halo ring: wardens never blend into the floor (r15)
  g.strokeStyle=state==='SEEN'?'#ff5a4d':state==='CALM'?'rgba(167,255,201,.9)':'#ffd166';
  g.lineWidth=4; g.beginPath(); g.ellipse(x,y+36*s,40*s,13*s,0,0,7); g.stroke();
  // brass buttons + belt
  g.fillStyle='#ffd166';
  for(let i=0;i<3;i++){ g.beginPath(); g.arc(x,y+(2+i*11)*s,2.6,0,7); g.fill(); }
  g.fillStyle='#2e2013'; g.fillRect(x-20*s,y+16*s,40*s,6*s);
  // face
  g.fillStyle=L.skin; g.beginPath(); g.arc(x,y-16*s,13*s,0,7); g.fill();
  g.fillStyle='#1c1409';
  const ex=Math.cos(angle)*4, ey=Math.sin(angle)*3;
  g.beginPath(); g.arc(x-4*s+ex,y-16*s+ey,2.2,0,7); g.fill();
  g.beginPath(); g.arc(x+5*s+ex,y-16*s+ey,2.2,0,7); g.fill();
  if(L.hat==='tall'){
    g.fillStyle='#241332'; g.fillRect(x-11*s,y-52*s,22*s,28*s);
    g.fillRect(x-18*s,y-27*s,36*s,6*s);
    g.fillStyle='#ffd166'; g.fillRect(x-11*s,y-32*s,22*s,5*s);
  } else if(L.hat==='cap'){
    g.fillStyle='#1c2436'; g.beginPath(); g.arc(x,y-22*s,14*s,Math.PI,0); g.fill();
    g.fillRect(x-16*s,y-23*s,32*s,5*s);
    g.fillStyle='#ffd166'; g.beginPath(); g.arc(x,y-27*s,3.4,0,7); g.fill();
  } else {
    g.fillStyle='#4a2c10'; g.beginPath(); g.arc(x,y-20*s,16*s,Math.PI*0.9,Math.PI*2.1); g.fill();
  }
  // lantern arm toward facing, with glow
  const lx=x+Math.cos(angle)*36*s, ly=y+Math.sin(angle)*36*s+6;
  const rg=g.createRadialGradient(lx,ly,2,lx,ly,44);
  rg.addColorStop(0,'rgba(255,224,138,.75)'); rg.addColorStop(1,'rgba(255,224,138,0)');
  g.fillStyle=rg; g.beginPath(); g.arc(lx,ly,44,0,7); g.fill();
  g.strokeStyle=L.skin; g.lineWidth=7*s; g.lineCap='round';
  g.beginPath(); g.moveTo(x+Math.cos(angle)*16*s,y+8*s); g.lineTo(lx,ly); g.stroke();
  g.fillStyle='#2e2013'; g.fillRect(lx-8,ly-11,16,22);
  g.fillStyle='#ffe08a'; g.fillRect(lx-5,ly-7,10,14);
  g.strokeStyle='#ffd166'; g.lineWidth=2; g.strokeRect(lx-8,ly-11,16,22);
}
export function drawDesk(g,x,y){
  g.fillStyle='rgba(0,0,0,.45)'; g.fillRect(x-56,y+24,112,10);
  g.fillStyle='#8a5a33'; g.fillRect(x-52,y-30,104,56);
  g.fillStyle='#a06a3c'; g.fillRect(x-52,y-30,104,10);
  g.strokeStyle='#5d3d1e'; g.lineWidth=2.4; g.strokeRect(x-52,y-30,104,56);
  for(const dx of [-34,0,34]){ g.strokeStyle='#5d3d1e'; g.strokeRect(x+dx-14,y+2,28,18);
    g.fillStyle='#ffd166'; g.beginPath(); g.arc(x+dx,y+11,3,0,7); g.fill(); }
  // open ledger + stacked manifests + ink pot + desk bell
  g.fillStyle='#fff3d6'; g.fillRect(x-34,y-24,58,32);
  g.strokeStyle='#31456e'; g.lineWidth=1.3;
  for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(x-28,y-16+i*7); g.lineTo(x+18,y-16+i*7); g.stroke(); }
  g.fillStyle='#e8dcc0'; g.fillRect(x+30,y-20,20,26);
  g.fillStyle='#1c2436'; g.beginPath(); g.arc(x+42,y+14,6,0,7); g.fill();
  g.fillStyle='#ffd166'; g.beginPath(); g.arc(x-44,y-20,9,Math.PI,0); g.fill();
  g.fillRect(x-53,y-20,18,4);
}
export function drawGate(g,x,y,open,scale=1){
  g.save(); g.translate(x,y); g.scale(scale,scale); x=0; y=0;
  if(scale>1.2){ const gl=g.createRadialGradient(0,0,10,0,0,150);
    gl.addColorStop(0,'rgba(90,255,230,.55)'); gl.addColorStop(1,'rgba(90,255,230,0)');
    g.fillStyle=gl; g.beginPath(); g.arc(0,0,150,0,7); g.fill();
    g.fillStyle='rgba(120,255,235,.28)';
    g.beginPath(); g.moveTo(-34,72); g.lineTo(-120,120); g.lineTo(120,120); g.lineTo(34,72); g.closePath(); g.fill(); }
  // arched tide gate with harbour water beyond
  g.fillStyle='#2e2114'; g.fillRect(x-42,y-78,84,156);
  const wg=g.createLinearGradient(x,y-70,x,y+70);
  wg.addColorStop(0,open?'#0e5a54':'#26303f'); wg.addColorStop(1,open?'#083b38':'#1a2230');
  g.fillStyle=wg; g.beginPath();
  g.moveTo(x-32,y+72); g.lineTo(x-32,y-34); g.arc(x,y-34,32,Math.PI,0);
  g.lineTo(x+32,y+72); g.closePath(); g.fill();
  g.strokeStyle=open?'#39e6d0':'#8fa3bd'; g.lineWidth=4; g.stroke();
  g.strokeStyle='rgba(140,255,240,.85)'; g.lineWidth=2.4;
  for(let i=0;i<4;i++){ g.beginPath(); g.arc(x,y-6+i*24,19,0.25,Math.PI-0.25); g.stroke(); }
  // boat silhouette + moon through the arch
  g.fillStyle='rgba(255,243,214,.95)'; g.beginPath(); g.arc(x+16,y-48,8,0,7); g.fill();
  g.fillStyle='#0a141f'; g.beginPath();
  g.moveTo(x-20,y+34); g.lineTo(x+20,y+34); g.lineTo(x+12,y+46); g.lineTo(x-12,y+46);
  g.closePath(); g.fill();
  g.fillRect(x-2,y+8,4,26);
  g.beginPath(); g.moveTo(x+2,y+10); g.lineTo(x+18,y+32); g.lineTo(x+2,y+32); g.fill();
  g.fillStyle=open?'#a7fff2':'#c7d3e6'; g.font=`800 ${(scale>1.2?20:16)/scale}px Georgia,serif`; g.textAlign='center';
  g.fillText(scale>1.2?'EXIT \u2192 TIDE GATE':'TIDE GATE',x,y+94);
  g.restore();
}
