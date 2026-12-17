// Roster on the proof shot: name, state, suspicion, memory.
export function rosterRows(wardens){
  return wardens.map(w=>({name:w.name,state:w.state,
    suspicion:Math.round(w.suspicion),
    note:w.remembers?"remembers your crossing":""}));
}
