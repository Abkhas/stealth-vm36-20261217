// Twenty-four kinds of cover on the terraces. Each kind has a
// height (does it cut a vision cone?) and a noise cost to cross.
export const COVER_KINDS = [
  ["reed screen",2,1],["bund wall",2,0],["banana clump",2,1],
  ["bamboo fence",2,0],["haystack",2,2],["oxcart",2,1],
  ["granary stilts",2,0],["palm shade",1,0],["tall rice",1,2],
  ["lotus pond",1,2],["irrigation ditch",1,1],["stone shrine",2,0],
  ["drying rack",1,0],["buffalo shed",2,1],["mangrove root",2,1],
  ["waterwheel",2,2],["seedling tray",1,0],["clothes line",1,0],
  ["clay jar stack",2,1],["footbridge rail",1,0],["bamboo grove",2,1],
  ["thatched hut",2,0],["moon gate",2,0],["fallow terrace",1,1],
].map(([name,height,noise],i)=>({id:i,name,height,noise,
  blocksVision:height>=2}));
export const coverKind = (id)=>COVER_KINDS[id%COVER_KINDS.length];
