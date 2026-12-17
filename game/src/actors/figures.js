// Big readable figures: hooded ledger-runner vs lantern wardens.
export function drawRunner(g,x,y,hidden){
  g.fillStyle='rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(x,y+34,34,11,0,0,7); g.fill();
  g.strokeStyle=hidden?'#39e6a3':'#ffd166'; g.lineWidth=3.4;
  g.beginPath(); g.arc(x,y,39,0,7); g.stroke();
  g.fillStyle='#173d2c'; g.beginPath(); g.arc(x,y,29,0,7); g.fill();
  g.fillStyle='#f2c99a'; g.beginPath(); g.arc(x,y-6,16,0,7); g.fill();
  g.fillStyle='#0e2a1e'; g.beginPath(); g.arc(x,y-13,17,Math.PI,0); g.fill(); // hood
  g.fillStyle='#ffd166'; g.fillRect(x+14,y+8,22,16); // ledger satchel
  g.fillStyle='#7a4a2b'; g.fillRect(x+14,y+8,22,4);
  g.fillStyle='#fff3d6'; g.font='800 14px Georgia,serif'; g.textAlign='center'; g.fillText('YOU',x,y+54);
}
export function drawWarden(g,x,y,angle,state){
  g.fillStyle='rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(x,y+25,25,8,0,0,7); g.fill();
  g.fillStyle=state==='SEEN'?'#8e1f1f':state==='ON ROUNDS'?'#31456e':'#7a3b16';
  g.beginPath(); g.arc(x,y,22,0,7); g.fill();
  g.strokeStyle='#f3e5c3'; g.lineWidth=2.4; g.stroke();
  g.fillStyle='#f2c99a'; g.beginPath(); g.arc(x,y-5,11,0,7); g.fill();
  g.fillStyle='#1c2436'; g.fillRect(x-13,y-19,26,8); // cap brim
  const lx=x+Math.cos(angle)*24, ly=y+Math.sin(angle)*24;
  g.fillStyle='#ffe08a'; g.beginPath(); g.arc(lx,ly,8,0,7); g.fill();
  g.strokeStyle='#7a4a2b'; g.lineWidth=2; g.stroke();
}
export function drawDesk(g,x,y){
  g.fillStyle='#0d1420'; g.fillRect(x-52,y-26,104,58);
  g.fillStyle='#8a5a33'; g.fillRect(x-48,y-30,96,52);
  g.strokeStyle='#ffd166'; g.lineWidth=2.4; g.strokeRect(x-48,y-30,96,52);
  g.fillStyle='#fff3d6'; g.fillRect(x-30,y-20,60,30);
  g.strokeStyle='#31456e'; for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-24,y-12+i*7);g.lineTo(x+24,y-12+i*7);g.stroke();}
  g.fillStyle='#ffd166'; g.beginPath(); g.arc(x+38,y-24,9,0,7); g.fill(); // desk bell
}
export function drawGate(g,x,y,open){
  g.fillStyle=open?'#0b3d3a':'#26303f'; g.fillRect(x-34,y-66,68,132);
  g.strokeStyle=open?'#39e6d0':'#8fa3bd'; g.lineWidth=4; g.strokeRect(x-34,y-66,68,132);
  g.strokeStyle='rgba(140,255,240,.8)'; g.lineWidth=2;
  for(let i=0;i<4;i++){g.beginPath();g.arc(x,y-38+i*26,20,0.2,Math.PI-0.2);g.stroke();}
  g.fillStyle=open?'#a7fff2':'#c7d3e6'; g.font='800 17px Georgia,serif'; g.textAlign='center';
  g.fillText('TIDE',x,y+82); g.fillText('GATE',x,y+102);
}
