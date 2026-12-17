// Seven named rounds: the recognisable base unit. The leap is
// arithmetic on top of it - 48 terraces x 8 moon turns.
export const ROUNDS=[
  {n:1,name:"First Flooding",par:"1:10",rule:"learn the band"},
  {n:2,name:"Heron Watch",par:"1:25",rule:"noise startles herons"},
  {n:3,name:"Oxcart Road",par:"1:35",rule:"moving cover rolls"},
  {n:4,name:"The Remembering",par:"1:45",rule:"wardens learn crossings"},
  {n:5,name:"Lamp Weather",par:"1:50",rule:"douse lamps, draw eyes"},
  {n:6,name:"Golden Sheaves",par:"2:00",rule:"carry pays, alarm climbs"},
  {n:7,name:"Last Moonwater",par:"2:10",rule:"every system at once"},
];
export const totalWardens=()=>ROUNDS.reduce((s,r)=>s+2+r.n,0)+8;
