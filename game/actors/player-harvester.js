// You are the night harvester: large, labelled, crouched in
// the reed-shadow. Sneaking is slower and silent.
export function makePlayer(x,y){
  return {x,y,r:26,speed:172,sneakSpeed:92,hidden:false,
    carrying:0,banked:0,state:"UNHEARD"};
}
export const playerLabel=(p)=> p.hidden ? "YOU · HIDDEN" : "YOU";
