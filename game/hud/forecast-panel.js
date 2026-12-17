import { forecastAt } from "../world/shadow-forecast.js";
// Forecast as one big pill in-scene on recovery/proof shots.
export const forecastText=(t)=>forecastAt(t).label;
