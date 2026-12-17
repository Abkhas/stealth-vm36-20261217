// Suspicion is a percent, rising in a cone, cooling out of it.
// 100% is SEEN: alarm, sealed exit, dropped carry. Recoverable.
export const SUSPICION = { risePerS:46, coolPerS:13, seenAt:100,
  waryAt:35 };
export function stepSuspicion(w,seen,dt,hidden){
  if(seen && !hidden) w.suspicion=Math.min(100,w.suspicion+
    SUSPICION.risePerS*dt);
  else w.suspicion=Math.max(0,w.suspicion-SUSPICION.coolPerS*dt);
  w.state = w.suspicion>=100?"SEEN":w.suspicion>=SUSPICION.waryAt
    ?"HUNTING":"calm";
  return w.suspicion;
}
export const coolForecast=(pct)=>
  `wary cools ${Math.round(pct)}% to 0% in `+
  `${Math.ceil(pct/SUSPICION.coolPerS)} s out of sight`;
