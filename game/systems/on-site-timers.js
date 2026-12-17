// Live timers on site: shadow turn, exit seal, veil, lamp.
export function onSiteTimers(state){
  return [
    {name:"shadow turns",seconds:Math.max(0,12-(state.t%12))},
    {name:"exit seal",seconds:state.sealT||0},
    {name:"reed veil",seconds:state.veilT||0},
  ];
}
