// Recovery banner: SEEN is a state with numbers falling,
// not a fail screen. Wary 78% to 19% in 6 s, exit sealed 8 s.
export const recoveryLine=(from,to,secs)=>
  `SEEN! BREAK THE LINE - WARY ${from}% TO ${to}% IN ${secs}s`;
