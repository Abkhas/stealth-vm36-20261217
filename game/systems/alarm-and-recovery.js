// Alarm is recoverable: SEEN seals the exit 8 s and drops the
// carry, then wary cools and the round goes on. Never instant
// fail, always a priced recovery.
export const ALARM={seenAdd:34,carryAdd:12,heronAdd:18,
  sealSeconds:8,coolPerS:2.2};
export function raiseAlarm(state,amount,why){
  state.alarm=Math.min(100,state.alarm+amount);
  state.alarmWhy=why; return state.alarm;
}
export function stepAlarm(state,dt){
  if(state.sealT>0)state.sealT=Math.max(0,state.sealT-dt);
  state.alarm=Math.max(0,state.alarm-ALARM.coolPerS*dt);
}
