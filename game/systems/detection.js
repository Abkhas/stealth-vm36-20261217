import { canSee } from "../world/raycast-vision.js";
import { inReedShadow } from "../world/reed-shadow-band.js";
import { stepSuspicion } from "../actors/warden-suspicion.js";
// One detection step for every warden. Hidden in reed-shadow
// beats a cone; tall cover cuts the cone before that matters.
export function detectionStep(state,dt){
  let worst=0, seer=null;
  for(const w of state.wardens){
    const v=canSee(w,state.player.x,state.player.y,state.cover);
    const hidden=inReedShadow(state.player.x,state.player.y,state.t)
      || state.veilT>0;
    stepSuspicion(w,v.seen,dt,hidden);
    if(w.suspicion>worst){worst=w.suspicion;seer=w;}
  }
  state.player.hidden=inReedShadow(state.player.x,state.player.y,
    state.t)||state.veilT>0;
  return {worst,seer};
}
export { coolForecast } from "../actors/warden-suspicion.js";
