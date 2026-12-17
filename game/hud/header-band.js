// Shot 2+ header: round, alarm bar, timer, gold. The cover
// deliberately has no header band - headline only.
export function drawHeader(ctx,w,state){
  ctx.fillStyle="#123332"; ctx.fillRect(0,0,w,66);
  ctx.fillStyle="#fff"; ctx.textAlign="left";
  ctx.font="800 24px system-ui,sans-serif";
  ctx.fillText(state.roundLabel,24,34);
  ctx.fillStyle="#5b2a2a"; ctx.fillRect(430,20,220,26);
  ctx.fillStyle="#e63946"; ctx.fillRect(430,20,220*state.alarm/100,26);
  ctx.fillStyle="#fff"; ctx.textAlign="center";
  ctx.fillText(`ALARM ${Math.round(state.alarm)}%`,540,34);
  ctx.textAlign="right";
  ctx.fillText(`$${state.banked}`,w-24,34);
}
