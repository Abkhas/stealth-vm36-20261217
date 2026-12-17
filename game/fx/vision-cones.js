import { conePolygon } from "../world/raycast-vision.js";
// Solid saturated red cones. No translucency games, no dashed
// ghosts crossing them: the triangle reads at 384 px.
export function drawCone(ctx,warden){
  const pts=conePolygon(warden);
  ctx.fillStyle="rgba(230,57,70,0.88)";
  ctx.beginPath(); ctx.moveTo(pts[0][0],pts[0][1]);
  for(const p of pts.slice(1))ctx.lineTo(p[0],p[1]);
  ctx.closePath(); ctx.fill();
}
