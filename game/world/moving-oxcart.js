// The oxcart is moving cover: a tall hay load that rolls the
// bund road and cuts cones as it passes. Ride its shadow.
export function oxcartAt(t){
  const x=80+((t*26)%860);
  return {x,y:492,w:120,h:54,name:"oxcart",blocksVision:true,kind:5};
}
