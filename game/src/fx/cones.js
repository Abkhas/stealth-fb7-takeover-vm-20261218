// Saturated vision cones with sweep ghost: patrol motion readable in a still.
export function drawCone(g,x,y,angle,len,half,state){
  const seen=state==='SEEN', wary=state==='WARY'||state==='SEARCHING';
  for(const [da,alpha] of [[-0.22,0.08],[0,seen?0.42:wary?0.34:0.30]]){
    g.beginPath(); g.moveTo(x,y);
    g.arc(x,y,len,angle+da-half,angle+da+half); g.closePath();
    g.fillStyle=seen?`rgba(255,64,64,${alpha})`:wary?`rgba(255,150,40,${alpha})`:`rgba(255,196,64,${alpha})`;
    g.fill();
    if(da===0){ g.strokeStyle=seen?'#ff5a4d':'#ffd166'; g.lineWidth=2.4; g.stroke(); }
    else { g.strokeStyle='rgba(255,209,102,.65)'; g.lineWidth=1.6; g.setLineDash([6,6]); g.stroke(); g.setLineDash([]); }
  }
  // white core ray
  g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=2;
  g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(angle)*len*0.72,y+Math.sin(angle)*len*0.72); g.stroke();
}
export function drawRainShade(g,x,y,w,h,label){
  const grad=g.createLinearGradient(x,y,x+w,y);
  grad.addColorStop(0,'rgba(64,224,208,0)'); grad.addColorStop(.25,'rgba(64,224,208,.34)');
  grad.addColorStop(.75,'rgba(64,224,208,.34)'); grad.addColorStop(1,'rgba(64,224,208,0)');
  g.fillStyle=grad; g.fillRect(x,y,w,h);
  g.strokeStyle='rgba(140,255,240,.8)'; g.lineWidth=2; g.setLineDash([9,7]); g.strokeRect(x+8,y+8,w-16,h-16); g.setLineDash([]);
  g.fillStyle='#062a28'; g.fillRect(x+w/2-118,y+14,236,26);
  g.fillStyle='#a7fff2'; g.font='800 15px Georgia,serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillText(label,x+w/2,y+27);
  // rain streaks inside the shade band
  g.strokeStyle='rgba(190,255,248,.55)'; g.lineWidth=1.4;
  for(let i=0;i<26;i++){const rx=x+18+((i*53)%(w-36)), ry=y+50+((i*97)%(h-90));
    g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-7,ry+20);g.stroke();}
}
