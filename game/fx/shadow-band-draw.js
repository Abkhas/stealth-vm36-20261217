import { bandPolygon } from "../world/reed-shadow-band.js";
// ONE teal hidden band, solid, wide enough to stand in.
export function drawBand(ctx,t,top){
  const pts=bandPolygon(t);
  ctx.fillStyle="rgba(15,118,110,0.92)";
  ctx.beginPath();
  ctx.moveTo(pts[0][0],pts[0][1]+top);
  for(const p of pts.slice(1))ctx.lineTo(p[0],p[1]+top);
  ctx.closePath(); ctx.fill();
}
