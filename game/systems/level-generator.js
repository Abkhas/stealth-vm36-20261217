// 48 terraces x 8 moon turns = 384 levels, 1,152 medals.
// Every level is generated from a seed and summed by verify.
import { COVER_KINDS } from "../world/cover-kinds.js";
import { sheafValue } from "../world/loot-sheaves.js";
export const TERRACES=48, MOON_TURNS=8;
export const TOTAL_LEVELS=TERRACES*MOON_TURNS;
export const TOTAL_MEDALS=TOTAL_LEVELS*3;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;
  return s/4294967296;};}
export function makeLevel(terrace,turn){
  const r=rng(terrace*1000+turn*77+17);
  const wardens=2+Math.floor(r()*4);
  const cover=[];
  const nCover=5+Math.floor(r()*6);
  for(let i=0;i<nCover;i++){
    const kind=Math.floor(r()*COVER_KINDS.length);
    cover.push({kind,name:COVER_KINDS[kind].name,
      x:60+r()*840,y:110+r()*420,w:44+r()*70,h:30+r()*60,
      blocksVision:COVER_KINDS[kind].blocksVision});
  }
  return {terrace,turn,id:terrace*MOON_TURNS+turn,
    name:`Terrace ${terrace+1} - Moon turn ${turn+1}`,
    wardens,cover,par:70+wardens*12+turn*4,
    sheaf:sheafValue(terrace%7,turn),
    routes:Array.from({length:wardens},(_,i)=>{
      const y=150+((terrace*37+i*113+turn*29)%360);
      return [[120+((i*211)%300),y],[760-((i*157)%260),y+40],
              [420+((i*97)%240),y+110]];
    })};
}
export function allLevels(){
  const out=[];
  for(let t=0;t<TERRACES;t++)for(let m=0;m<MOON_TURNS;m++)
    out.push(makeLevel(t,m));
  return out;
}
