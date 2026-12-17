// Canvas plate/text helpers shared by every HUD panel.
export function plate(g,x,y,w,h,fill='#0d1420',edge='#c9a24d',r=6){
  g.fillStyle=fill; g.strokeStyle=edge; g.lineWidth=1.4;
  g.beginPath(); g.roundRect(x,y,w,h,r); g.fill(); g.stroke();
}
export function text(g,s,x,y,size=13,color='#f3e5c3',align='left',weight=700,font='Georgia,serif'){
  g.fillStyle=color; g.font=`${weight} ${size}px ${font}`; g.textAlign=align; g.textBaseline='middle';
  g.fillText(s,x,y);
}
export function chip(g,s,x,y,fill,ink='#10131c',size=15){
  g.font=`800 ${size}px Georgia,serif`; const w=g.measureText(s).width+22;
  plate(g,x,y,w,size+13,fill,'#0a0d14',5); text(g,s,x+w/2,y+(size+13)/2,size,ink,'center',800);
  return w;
}
export function meter(g,x,y,w,pct,color){
  g.fillStyle='#232c3d'; g.fillRect(x,y,w,7);
  g.fillStyle=color; g.fillRect(x,y,w*Math.max(0,Math.min(100,pct))/100,7);
}
