// One exit: the green threshing gate. Seen seals it for 8 s;
// it never ends the round, it prices the recovery.
export const EXIT = { x:918,y:236,w:86,h:150,label:"EXIT",
  sealSeconds:8 };
export const exitSealed=(alarmT)=> alarmT>0;
