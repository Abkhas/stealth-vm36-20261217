// Three medals a level: unseen, under par, nothing banked
// (full carry). 384 levels x 3 = 1,152 medals.
export function medalsFor(run){
  return {unseen:run.seen===0,underPar:run.seconds<=run.par,
    fullCarry:run.banked===0&&run.carriedOut>0,
    count:(run.seen===0)+(run.seconds<=run.par)+
      (run.banked===0&&run.carriedOut>0)};
}
