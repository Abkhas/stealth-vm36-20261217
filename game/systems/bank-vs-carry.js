// THE decision, printed in one line on the cover:
// bank the sheaf safe, or carry it out for x1.75 while the
// alarm climbs +12%. Caught carrying drops the whole carry.
export const CARRY_MULTIPLIER=1.75;
export const CARRY_ALARM=12;
export const bankValue=(v)=>Math.round(v);
export const carryValue=(v)=>Math.round(v*CARRY_MULTIPLIER);
export const bankOrCarryLine=(v)=>
  `BANK $${bankValue(v)} SAFE - OR CARRY x1.75 = `+
  `$${carryValue(v)} - ALARM +12%`;
export function resolveCarry(v,caught){
  return caught ? {kept:0,lost:carryValue(v)}
                : {kept:carryValue(v),lost:0};
}
