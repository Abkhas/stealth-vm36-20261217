// A thrown pebble is a priced lie: wardens walk to the sound.
export function tossPebble(state,x,y){
  state.clatter={x,y,t:2.4};
  for(const w of state.wardens){
    if(Math.hypot(w.x-x,w.y-y)<340){w.investigate={x,y};}
  }
  return state.clatter;
}
