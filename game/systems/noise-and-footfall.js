// Footfall: dry bund is soft, moonwater splashes, tall rice
// rustles. Sneaking halves every surface. Noise feeds suspicion.
export const SURFACES={bund:1,moonwater:3,tallRice:2,stone:1};
export function footfall(surface,sneaking,carrying){
  let n=SURFACES[surface]??1;
  if(sneaking)n=Math.max(0,n-2);
  if(carrying>0)n+=1;
  return {noise:n,label:n>=3?"SPLASH":n>=2?"RUSTLE":n>=1?"SOFT":"SILENT"};
}
