// Paper lamps: douse one (E) to widen the dark for 20 s,
// at the price of a warden coming to look at the dark lamp.
export const LAMP = { douseSeconds:20, investigate:true };
export const makeLamp=(x,y)=>({x,y,lit:true,timer:0});
