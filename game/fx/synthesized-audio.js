// Tiny synthesized cues: splash, clatter, heron scream, bank.
let ac=null;
export function cue(kind){
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(), g=ac.createGain();
    const f={splash:300,clatter:900,heron:1400,bank:660,seen:180}[kind]||440;
    o.frequency.value=f; o.type=kind==="heron"?"sawtooth":"sine";
    g.gain.setValueAtTime(0.08,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.25);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime+0.26);
  }catch{}
}
