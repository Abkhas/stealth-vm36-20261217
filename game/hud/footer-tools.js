import { TOOLS, toolLine } from "../systems/priced-tools.js";
// Priced tools live on proof/recovery shots, not the cover.
export function drawFooterTools(ctx,w,h){
  ctx.fillStyle="#123332"; ctx.fillRect(0,h-58,w,58);
  ctx.fillStyle="#ffe9a8"; ctx.textAlign="center";
  ctx.font="800 23px system-ui,sans-serif";
  ctx.fillText(TOOLS.map(toolLine).join("    "),w/2,h-29);
}
