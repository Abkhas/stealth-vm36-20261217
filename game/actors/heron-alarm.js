// The heron is the alarm with feathers: startle it with noise
// and it screams your terrace to every warden at once.
export const HERON={startleNoise:4,screamAlarm:18};
export const heronStartled=(noise)=>noise>=HERON.startleNoise;
