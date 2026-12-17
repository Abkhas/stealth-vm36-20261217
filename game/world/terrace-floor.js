// Bright moonwater terraces: big curved bands fill the frame.
// The floor is pale so red cones, the teal band and the green
// exit separate at a glance, even shrunk to thumbnail size.
export const TERRACE_BANDS = [
  "#dff2df","#bfe6cf","#eaf6da","#a9dcC4","#d8f0e2","#b7e3c9","#e6f4d8",
];
export function drawTerraces(ctx,w,h,top){
  ctx.fillStyle="#dff2df"; ctx.fillRect(0,top,w,h-top);
  const rows=7, rh=(h-top)/rows;
  for(let i=0;i<rows;i++){
    ctx.fillStyle=TERRACE_BANDS[i%TERRACE_BANDS.length];
    ctx.beginPath();
    const y=top+i*rh;
    ctx.moveTo(0,y+18);
    ctx.bezierCurveTo(w*0.3,y-14,w*0.7,y+rh+10,w,y+6);
    ctx.lineTo(w,y+rh+22);
    ctx.bezierCurveTo(w*0.7,y+rh+34,w*0.3,y+rh-8,0,y+rh+26);
    ctx.closePath(); ctx.fill();
    // moonwater sparkle: a few wide pale strokes, never clutter
    ctx.strokeStyle="rgba(255,255,255,0.55)"; ctx.lineWidth=5;
    for(let s=0;s<3;s++){
      const sx=((i*197+s*331)%900)+40, sy=y+rh*0.55;
      ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+64,sy-4); ctx.stroke();
    }
    // bund edge
    ctx.strokeStyle="#7fb069"; ctx.lineWidth=7;
    ctx.beginPath(); ctx.moveTo(0,y+18);
    ctx.bezierCurveTo(w*0.3,y-14,w*0.7,y+rh+10,w,y+6); ctx.stroke();
  }
}
