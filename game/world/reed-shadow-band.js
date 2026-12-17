// ONE broad band of reed-shadow crosses the terraces. Inside it
// you are hidden. It slides one terrace every twelve seconds;
// the forecast is exact, so the turn is a plan, not a surprise.
export const BAND_PERIOD_S = 12;
export const BAND_WIDTH = 150;
export function bandCentreAt(t, fieldH=512){
  const phase = (t % (BAND_PERIOD_S*4)) / (BAND_PERIOD_S*4);
  const tri = phase<0.5 ? phase*2 : 2-phase*2;
  return 120 + tri*(fieldH-240);
}
export function inReedShadow(x,y,t){
  // Diagonal band: centre line falls gently left to right.
  const centre = bandCentreAt(t) + (x-512)*0.18;
  return Math.abs(y-centre) < BAND_WIDTH/2;
}
export function bandPolygon(t,w=1024){
  const c0=bandCentreAt(t)+(0-512)*0.18, c1=bandCentreAt(t)+(w-512)*0.18;
  const h=BAND_WIDTH/2;
  return [[0,c0-h],[w,c1-h],[w,c1+h],[0,c0+h]];
}
