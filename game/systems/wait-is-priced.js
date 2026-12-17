// Waiting is priced: the moon sets in par time and every
// 10 s of waiting past a forecast turn costs $5 of sheaf.
export const WAIT={graceSeconds:12,costPer10s:5};
export const waitCost=(s)=>s<=WAIT.graceSeconds?0:
  Math.floor((s-WAIT.graceSeconds)/10)*WAIT.costPer10s;
