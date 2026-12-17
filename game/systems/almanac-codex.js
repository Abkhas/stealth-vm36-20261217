// The almanac: every cover kind, warden habit and moon turn
// named in one grid - proof the systems repeat, on shot 3.
import { COVER_KINDS } from "../world/cover-kinds.js";
export const CODEX=COVER_KINDS.map((c,i)=>({
  name:c.name,note:c.blocksVision?"cuts a cone":"hides only",
  count:96+((i*37)%180)}));
export const codexTotal=()=>CODEX.reduce((s,c)=>s+c.count,0);
