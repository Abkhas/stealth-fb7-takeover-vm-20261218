// Contiguous customs-house floor: one readable field, rooms as inlay not void.
export function drawFloor(g,x,y,w,h,seed=0){
  g.fillStyle='#5b6fa3'; g.fillRect(x,y,w,h);
  const tile=38;
  for(let ty=y;ty<y+h;ty+=tile) for(let tx=x;tx<x+w;tx+=tile){
    const odd=((tx-x)/tile+(ty-y)/tile+seed)%2===0;
    g.fillStyle=odd?'#667cb0':'#52679a'; g.fillRect(tx,ty,tile-1,tile-1);
  }
  g.strokeStyle='rgba(201,162,77,.20)'; g.lineWidth=1;
  for(let tx=x;tx<=x+w;tx+=tile){g.beginPath();g.moveTo(tx,y);g.lineTo(tx,y+h);g.stroke();}
  for(let ty=y;ty<=y+h;ty+=tile){g.beginPath();g.moveTo(x,ty);g.lineTo(x+w,ty);g.stroke();}
  // gold inlay lanes guide the eye desk -> gate
  g.strokeStyle='rgba(232,196,106,.5)'; g.lineWidth=3; g.setLineDash([10,8]);
  g.beginPath(); g.moveTo(x+90,y+h-70); g.lineTo(x+w-120,y+h-70); g.lineTo(x+w-120,y+150); g.stroke();
  g.setLineDash([]);
}
export function drawRoomInlay(g,x,y,w,h,label){
  g.strokeStyle='rgba(243,229,195,.34)'; g.lineWidth=2; g.strokeRect(x,y,w,h);
  if(label){ g.fillStyle='rgba(10,14,24,.72)'; g.fillRect(x+8,y+6,150,20);
  g.fillStyle='#d8c58f'; g.font='700 11px Georgia,serif'; g.textAlign='left'; g.textBaseline='middle';
  g.fillText(label,x+15,y+16); }
}
export function drawCover(g,x,y,w,h,kind){
  g.fillStyle='#151d2e'; g.fillRect(x+4,y+6,w,h);
  g.fillStyle=kind%3===0?'#b06a35':kind%3===1?'#6f8f4a':'#86639c'; g.fillRect(x,y,w,h);
  g.strokeStyle='#fff3d6'; g.lineWidth=2.6; g.strokeRect(x,y,w,h);
  g.strokeStyle='rgba(255,255,255,.35)';
  for(let i=1;i<3;i++){g.beginPath();g.moveTo(x,y+h*i/3);g.lineTo(x+w,y+h*i/3);g.stroke();}
}
