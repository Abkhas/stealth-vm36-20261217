// Near-miss ring: a red ring at the cone tip, flashing once.
export function drawNearMissRing(ctx,x,y,t){
  const r=34+Math.sin(t*9)*5;
  ctx.strokeStyle="#e63946"; ctx.lineWidth=6;
  ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke();
  ctx.fillStyle="#e63946"; ctx.font="900 34px system-ui,sans-serif";
  ctx.textAlign="center"; ctx.fillText("!",x,y-r-8);
}
