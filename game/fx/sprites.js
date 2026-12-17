// Big simple sprites: harvester with a conical hat, wardens
// with lanterns. Silhouette first, detail second.
export function drawHarvester(ctx,x,y,crouched){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle="#123332";
  ctx.beginPath(); ctx.ellipse(0,16,26,10,0,0,7); ctx.fill();
  ctx.fillStyle="#ff8c42";
  ctx.beginPath(); ctx.arc(0,crouched?4:-4,26,0,7); ctx.fill();
  ctx.strokeStyle="#123332"; ctx.lineWidth=4; ctx.stroke();
  ctx.fillStyle="#ffe8d6";
  ctx.beginPath(); ctx.arc(0,crouched?-2:-10,12,0,7); ctx.fill();
  ctx.fillStyle="#f4d35e";
  ctx.beginPath(); ctx.moveTo(-38,crouched?-10:-16);
  ctx.lineTo(38,crouched?-10:-16); ctx.lineTo(0,crouched?-44:-52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#b07d2b"; ctx.lineWidth=3; ctx.stroke();
  ctx.restore();
}
export function drawWarden(ctx,x,y,angle){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle="rgba(0,0,0,0.25)";
  ctx.beginPath(); ctx.ellipse(0,18,24,9,0,0,7); ctx.fill();
  ctx.fillStyle="#7f1d2d";
  ctx.beginPath(); ctx.arc(0,0,27,0,7); ctx.fill();
  ctx.fillStyle="#f2c094";
  ctx.beginPath(); ctx.arc(0,-7,14,0,7); ctx.fill();
  ctx.fillStyle="#3b0d16";
  ctx.beginPath(); ctx.arc(0,-12,12,Math.PI,0); ctx.fill();
  const lx=Math.cos(angle)*30, ly=Math.sin(angle)*30;
  ctx.fillStyle="#ffd166";
  ctx.beginPath(); ctx.arc(lx,ly,9,0,7); ctx.fill();
  ctx.strokeStyle="#7f1d2d"; ctx.lineWidth=3; ctx.stroke();
  ctx.restore();
}
export function drawSheaf(ctx,x,y){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle="rgba(244,185,66,0.35)";
  ctx.beginPath(); ctx.arc(0,0,46,0,7); ctx.fill();
  // upright golden bundle: stalks up, grain heads as ovals
  ctx.strokeStyle="#d97706"; ctx.lineWidth=5; ctx.lineCap="round";
  for(let i=-3;i<=3;i++){
    ctx.beginPath(); ctx.moveTo(i*3,30);
    ctx.quadraticCurveTo(i*6,0,i*9,-26); ctx.stroke();
    ctx.fillStyle="#f4b942";
    ctx.beginPath(); ctx.ellipse(i*9,-34,7,13,i*0.18,0,7); ctx.fill();
    ctx.strokeStyle="#b45309"; ctx.lineWidth=2; ctx.stroke();
    ctx.strokeStyle="#d97706"; ctx.lineWidth=5;
  }
  ctx.fillStyle="#92400e"; ctx.fillRect(-15,14,30,13);
  ctx.restore();
}
export function drawExit(ctx,x,y,w,h,sealed){
  // threshing gate: two posts, a lintel, open path between
  const col=sealed?"#8a8d8f":"#2fb457", dark=sealed?"#555a5c":"#1e7a3c";
  ctx.fillStyle="#fef9c3"; ctx.fillRect(x+14,y+26,w-28,h-26);
  ctx.fillStyle=col;
  ctx.fillRect(x,y+18,16,h-18); ctx.fillRect(x+w-16,y+18,16,h-18);
  ctx.fillRect(x-6,y,w+12,24);
  ctx.fillStyle=dark; ctx.fillRect(x-6,y+18,w+12,6);
  ctx.strokeStyle="#123332"; ctx.lineWidth=4;
  ctx.strokeRect(x-6,y,w+12,24);
  if(sealed){ctx.strokeStyle="#e63946";ctx.lineWidth=9;
    ctx.beginPath();ctx.moveTo(x+8,y+34);ctx.lineTo(x+w-8,y+h-8);
    ctx.moveTo(x+w-8,y+34);ctx.lineTo(x+8,y+h-8);ctx.stroke();}
}
