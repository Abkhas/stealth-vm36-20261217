// Pills are the only text allowed over the playfield, and the
// cover budget is six labels total. Big type, dark on light
// or light on dark, never clipped, never overlapping.
export function pill(ctx,x,y,text,bg="#123332",fg="#ffffff",size=21){
  ctx.font=`800 ${size}px system-ui,sans-serif`;
  const wdt=ctx.measureText(text).width+30;
  ctx.fillStyle=bg;
  ctx.beginPath(); ctx.roundRect(x-wdt/2,y-size,wdt,size+16,12); ctx.fill();
  ctx.fillStyle=fg; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(text,x,y-size/2+8);
  return wdt;
}
export function panel(ctx,x,y,w,h,fill="#fffdf2"){
  ctx.fillStyle=fill; ctx.strokeStyle="#123332"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.roundRect(x,y,w,h,16); ctx.fill(); ctx.stroke();
}
