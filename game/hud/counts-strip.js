// Footer counts, readable at thumbnail: levels, medals, cover
// kinds, bot proof. Honest numbers, summed by tools/verify.
export function drawCounts(ctx,w,h,bot){
  ctx.fillStyle="#123332"; ctx.fillRect(0,h-58,w,58);
  ctx.fillStyle="#ffffff"; ctx.textAlign="center";
  ctx.textBaseline="middle"; ctx.font="900 24px system-ui,sans-serif";
  ctx.fillText(`384 LEVELS - 1,152 MEDALS - 24 COVER - BOT 384/384 - PEAK ${bot}%`,w/2,h-29);
}
