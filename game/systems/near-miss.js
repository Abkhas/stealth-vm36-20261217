// A near miss is SHOWN, not reported: the cone tip stops a
// breath from the crouched harvester and the ring flashes.
// It also teaches the warden your crossing (memory system).
export const NEAR_MISS={suspicionFloor:35,ringSeconds:1.2};
export function isNearMiss(warden,player,hidden){
  const d=Math.hypot(warden.x-player.x,warden.y-player.y);
  return hidden && d<warden.range+30 && warden.suspicion>=20;
}
