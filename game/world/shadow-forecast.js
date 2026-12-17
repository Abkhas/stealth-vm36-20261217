import { BAND_PERIOD_S } from "./reed-shadow-band.js";
// The forecast printed on screen is the turn the code makes.
export function forecastAt(t){
  const into = t % BAND_PERIOD_S;
  return { turnsIn: BAND_PERIOD_S-into, period: BAND_PERIOD_S,
    label: `SHADOW TURNS IN ${(BAND_PERIOD_S-into).toFixed(1)}s` };
}
export function forecastThirds(t){
  const f=forecastAt(t);
  return f.turnsIn>8 ? "far" : f.turnsIn>4 ? "near" : "now";
}
