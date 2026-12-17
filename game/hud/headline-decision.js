import { bankOrCarryLine } from "../systems/bank-vs-carry.js";
// The headline is the whole pitch in one line, 2 seconds:
// decision + number + loss. Nothing else shares its bar.
export function drawHeadline(ctx,w,value){
  ctx.fillStyle="#123332"; ctx.fillRect(0,0,w,66);
  ctx.fillStyle="#ffe9a8"; ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.font="900 31px system-ui,sans-serif";
  ctx.fillText(bankOrCarryLine(value),w/2,34);
}
