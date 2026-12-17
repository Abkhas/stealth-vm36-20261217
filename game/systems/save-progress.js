// One save state across every screen: same banked gold, same
// round, same medals - the sheets never disagree.
export const SAVE_KEY="moonwater-terraces-save";
export function loadSave(){
  try{return JSON.parse(localStorage.getItem(SAVE_KEY))||
    freshSave();}catch{return freshSave();}
}
export const freshSave=()=>({round:4,terrace:17,banked:1840,
  medals:212,seen:0});
export function storeSave(s){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(s));}catch{}
}
