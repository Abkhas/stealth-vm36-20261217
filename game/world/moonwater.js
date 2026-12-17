// Moonwater: shallow flooded terraces slow you and splash.
// Crossing fast is loud; sneaking through is silent but slow.
export const MOONWATER = { splashNoise:3, sneakNoise:0,
  speedFactor:0.72, sneakSpeedFactor:0.5 };
export const inMoonwater=(y)=> (Math.floor(y/73)%2===0);
