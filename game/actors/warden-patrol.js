// Named wardens walk learnable routes. Foreground-large,
// suspicion shown as a bar over the head, never a speech bubble.
export const WARDEN_NAMES=["SARI","BIMO","LARAS","DEWA","RATIH",
  "JOKO","WULAN","AGUS","SINTA","BAYU","NIA","RUDI"];
export function makeWarden(i,route){
  return {name:WARDEN_NAMES[i%WARDEN_NAMES.length],route,
    x:route[0][0],y:route[0][1],angle:0,range:235,halfAngle:0.42,
    speed:44+(i%4)*7,suspicion:0,state:"calm",memory:0,remembers:false};
}
