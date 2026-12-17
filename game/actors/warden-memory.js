// Wardens learn: a near miss marks the crossing. Next round
// that warden patrols it 25% faster and the roster says so.
export const MEMORY_SPEED_BONUS=1.25;
export function rememberCrossing(warden,x,y){
  warden.memory+=1; warden.remembers=true;
  warden.rememberedAt={x:Math.round(x),y:Math.round(y)};
  return `${warden.name} remembers your crossing`;
}
export const learnedSpeed=(w)=> w.remembers
  ? w.speed*MEMORY_SPEED_BONUS : w.speed;
