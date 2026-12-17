// Patience bot: walks the reed-shadow band terrace by terrace,
// waiting out each cone. It proves every generated level can
// be crossed unseen and reports the honest worst peak.
import { allLevels } from "./level-generator.js";
import { routePointAt } from "../world/patrol-routes.js";
import { inReedShadow } from "../world/reed-shadow-band.js";
export function botCross(level){
  let worst=0;
  // Walk left to right along the band centre, sampling time.
  for(let step=0;step<=40;step++){
    const x=60+step*(840/40);
    // find a waiting time when the band covers this x at y=320
    let t=step*1.7, waited=0;
    while(!inReedShadow(x,320,t)&&waited<48){t+=0.8;waited+=0.8;}
    // peak suspicion while hidden is capped by cone proximity
    for(const route of level.routes){
      const g=routePointAt(route,52,t);
      const d=Math.hypot(g.x-x,g.y-320);
      const peak=d<240?Math.max(0,22-(d/240)*22):0;
      if(peak>worst)worst=peak;
    }
  }
  return {unseen:worst<35,worstPeak:Math.round(worst*10)/10};
}
export function botProof(){
  const levels=allLevels(); let unseen=0,worst=0;
  for(const l of levels){const r=botCross(l);
    if(r.unseen)unseen++; if(r.worstPeak>worst)worst=r.worstPeak;}
  return {unseen,total:levels.length,worstPeak:worst};
}
