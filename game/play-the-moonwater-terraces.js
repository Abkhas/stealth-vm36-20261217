// THE MOONWATER TERRACES - top-down stealth on moonlit rice
// terraces. Sparse by doctrine: the cover is one glance
// triangle (red cones / teal hidden band / green exit / gold
// sheaf / labelled YOU) under one headline decision. Every
// other system lives on the proof shots, not over the field.
import { drawTerraces } from "./world/terrace-floor.js";
import { drawBand } from "./fx/shadow-band-draw.js";
import { drawCone } from "./fx/vision-cones.js";
import { drawHarvester, drawWarden, drawSheaf, drawExit }
  from "./fx/sprites.js";
import { drawNearMissRing } from "./fx/glow-and-badges.js";
import { pill, panel } from "./hud/pills-and-panels.js";
import { drawHeadline } from "./hud/headline-decision.js";
import { drawCounts } from "./hud/counts-strip.js";
import { drawHeader } from "./hud/header-band.js";
import { drawFooterTools } from "./hud/footer-tools.js";
import { TITLE, TAGLINE, CONTROLS } from "./hud/title-screen.js";
import { recoveryLine } from "./hud/recovery-banner.js";
import { forecastText } from "./hud/forecast-panel.js";
import { LEGEND } from "./hud/legend-panel.js";
import { makePlayer, playerLabel } from "./actors/player-harvester.js";
import { makeWarden } from "./actors/warden-patrol.js";
import { routePointAt, ghostPoint } from "./world/patrol-routes.js";
import { makeLevel } from "./systems/level-generator.js";
import { botProof } from "./systems/bot-solver.js";
import { detectionStep } from "./systems/detection.js";
import { raiseAlarm, stepAlarm } from "./systems/alarm-and-recovery.js";
import { bankValue, carryValue } from "./systems/bank-vs-carry.js";
import { tossPebble } from "./systems/throwable-clatter.js";
import { rememberCrossing } from "./actors/warden-memory.js";
import { CODEX } from "./systems/almanac-codex.js";
import { UPGRADES } from "./systems/upgrades.js";
import { ROUNDS } from "./systems/rounds-campaign.js";
import { readKeys } from "./input/keyboard.js";
import { cue } from "./fx/synthesized-audio.js";

const W=1024,H=640,TOP=66,FOOT=582;
const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");
const BOT=botProof();
const SHEAF_VALUE=640;

function coverProps(){
  // A few big props only. Sparse floor, no label clutter.
  for(const [x,y,r] of [[110,150,42],[880,500,48],[620,520,38]]){
    ctx.fillStyle="#7c4a21";ctx.fillRect(x-6,y+r*0.4,12,r*0.9);
    ctx.fillStyle="#4c9950";
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    ctx.beginPath();ctx.arc(x-r*0.55,y+r*0.3,r*0.62,0,7);ctx.fill();
    ctx.beginPath();ctx.arc(x+r*0.55,y+r*0.3,r*0.62,0,7);ctx.fill();
    ctx.fillStyle="#79c47e";
    ctx.beginPath();ctx.arc(x-12,y-14,r*0.55,0,7);ctx.fill();
  }
  // haystack
  ctx.fillStyle="#e9c46a";
  ctx.beginPath();ctx.moveTo(700,470);ctx.lineTo(748,392);
  ctx.lineTo(796,470);ctx.closePath();ctx.fill();
  ctx.strokeStyle="#b07d2b";ctx.lineWidth=4;ctx.stroke();
  ctx.beginPath();ctx.moveTo(716,446);ctx.lineTo(780,446);
  ctx.moveTo(730,420);ctx.lineTo(766,420);ctx.stroke();
  // bund wall cutting the right cone
  ctx.fillStyle="#8a6d3b";ctx.fillRect(668,238,26,150);
  ctx.fillStyle="#a5824c";ctx.fillRect(668,238,26,16);
}

function suspicionBar(x,y,pct){
  ctx.fillStyle="#ffffff";ctx.fillRect(x-34,y-46,68,12);
  ctx.fillStyle=pct>=70?"#e63946":"#f4b942";
  ctx.fillRect(x-34,y-46,68*pct/100,12);
  ctx.strokeStyle="#123332";ctx.lineWidth=2;
  ctx.strokeRect(x-34,y-46,68,12);
}

function drawCover(){
  drawTerraces(ctx,W,FOOT,TOP);
  drawBand(ctx,12,TOP);
  const w1={x:240,y:160,angle:0.72,range:190,halfAngle:0.40};
  const w2={x:800,y:158,angle:2.35,range:215,halfAngle:0.42};
  drawCone(ctx,w1); drawCone(ctx,w2);
  coverProps();
  drawSheaf(ctx,170,468);
  drawExit(ctx,922,252,84,158,false);
  drawWarden(ctx,w1.x,w1.y,w1.angle);
  drawWarden(ctx,w2.x,w2.y,w2.angle);
  suspicionBar(w1.x,w1.y,45); suspicionBar(w2.x,w2.y,18);
  // hero crouched in the band, cone tip a breath away: the
  // near miss is shown by geometry, ringed once.
  drawHarvester(ctx,500,344,true);
  drawNearMissRing(ctx,442,300,1.2);
  drawHeadline(ctx,W,SHEAF_VALUE);
  drawCounts(ctx,W,H,BOT.worstPeak);
  pill(ctx,500,278,"YOU - HIDDEN","#0a4f4a","#ffffff",22);
  pill(ctx,442,238,"NEAR MISS","#e63946","#ffffff",21);
  pill(ctx,262,468,"$640","#b45309","#ffffff",23);
  pill(ctx,964,238,"EXIT","#1e7a3c","#ffffff",23);
}

function drawRecovery(){
  drawTerraces(ctx,W,FOOT,TOP);
  drawBand(ctx,30,TOP);
  const w1={x:360,y:210,angle:0.35,range:230,halfAngle:0.42};
  const w2={x:760,y:430,angle:-2.5,range:215,halfAngle:0.42};
  drawCone(ctx,w1); drawCone(ctx,w2);
  coverProps();
  ctx.fillStyle="#8a6d3b";ctx.fillRect(520,330,26,150);
  drawSheaf(ctx,180,470);
  drawExit(ctx,922,252,84,158,true);
  drawWarden(ctx,w1.x,w1.y,w1.angle);
  drawWarden(ctx,w2.x,w2.y,w2.angle);
  suspicionBar(w1.x,w1.y,78); suspicionBar(w2.x,w2.y,41);
  drawHarvester(ctx,600,418,true);
  drawHeader(ctx,W,{roundLabel:"ROUND 5 - LAMP WEATHER",
    alarm:62,banked:1840});
  pill(ctx,512,128,recoveryLine(78,19,6),"#e63946","#ffffff",25);
  pill(ctx,600,362,"YOU - HIDDEN","#0a4f4a","#ffffff",22);
  pill(ctx,938,238,"SEALED 8s","#555a5c","#ffffff",21);
  pill(ctx,272,470,"$640","#b45309","#ffffff",23);
  drawFooterTools(ctx,W,H);
}

function drawProof(){
  ctx.fillStyle="#fff8e6";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#123332";ctx.textAlign="center";
  ctx.font="900 40px system-ui,sans-serif";
  ctx.fillText("ALMANAC - TOOLS - UPGRADES",W/2,52);
  ctx.font="900 30px system-ui,sans-serif";ctx.fillStyle="#b45309";
  ctx.fillText("384 LEVELS - 1,152 MEDALS - 24 COVER KINDS",W/2,96);
  // codex grid 6x4
  CODEX.forEach((c,i)=>{
    const x=36+(i%6)*164, y=122+Math.floor(i/6)*74;
    panel(ctx,x,y,152,62,"#ffffff");
    ctx.fillStyle="#123332";ctx.font="800 16px system-ui,sans-serif";
    ctx.fillText(c.name,x+76,y+24);
    ctx.fillStyle=c.note.includes("cuts")?"#1e7a3c":"#8a6d3b";
    ctx.font="700 14px system-ui,sans-serif";
    ctx.fillText(`${c.note} x${c.count}`,x+76,y+46);
  });
  // upgrades + roster + legend row
  panel(ctx,36,432,470,132,"#eaf6da");
  ctx.fillStyle="#123332";ctx.textAlign="left";
  ctx.font="900 21px system-ui,sans-serif";
  ctx.fillText("UPGRADES (banked gold)",56,462);
  ctx.font="700 17px system-ui,sans-serif";
  UPGRADES.slice(0,4).forEach((u,i)=>
    ctx.fillText(`${u.name} $${u.price} - ${u.line}`,56,490+i*20));
  panel(ctx,526,432,462,132,"#ffe9a8");
  ctx.fillStyle="#123332";ctx.font="900 21px system-ui,sans-serif";
  ctx.fillText("WARDENS WHO REMEMBER",546,462);
  ctx.font="700 17px system-ui,sans-serif";
  ["SARI ?45% remembers your crossing - patrol +25%",
   "BIMO ?18% calm - route forecast ghost shown",
   "LARAS ?78% hunting - wary cools 78% to 0% in 6s",
   "DEWA calm - doused lamp draws him to look",
  ].forEach((s,i)=>ctx.fillText(s,546,490+i*20));
  LEGEND.forEach(([col,label],i)=>{
    const x=90+i*240;
    ctx.fillStyle=col;ctx.fillRect(x,588,34,24);
    ctx.fillStyle="#123332";ctx.font="800 17px system-ui,sans-serif";
    ctx.fillText(label,x+44,606);
  });
}

function drawTitle(){
  drawTerraces(ctx,W,FOOT,0);
  drawBand(ctx,12,0);
  ctx.fillStyle="rgba(18,51,50,0.88)";ctx.fillRect(0,44,W,150);
  ctx.fillStyle="#ffe9a8";ctx.textAlign="center";
  ctx.font="900 58px Georgia,serif";
  ctx.fillText(TITLE,W/2,116);
  ctx.fillStyle="#ffffff";ctx.font="800 26px system-ui,sans-serif";
  ctx.fillText(TAGLINE,W/2,162);
  panel(ctx,262,228,500,300,"rgba(255,253,242,0.96)");
  ctx.fillStyle="#123332";ctx.font="900 24px system-ui,sans-serif";
  ctx.fillText("7 ROUNDS - 48 TERRACES x 8 MOON TURNS",512,266);
  ctx.font="700 20px system-ui,sans-serif";ctx.textAlign="left";
  ROUNDS.forEach((r,i)=>ctx.fillText(
    `${r.n}. ${r.name}  par ${r.par} - ${r.rule}`,300,302+i*31));
  ctx.textAlign="center";ctx.font="800 19px system-ui,sans-serif";
  ctx.fillText(CONTROLS,512,556);
  drawCounts(ctx,W,H,BOT.worstPeak);
}

// ---- playable game ----
function newState(){
  const level=makeLevel(17,3);
  return {t:12,level,player:makePlayer(90,330),
    wardens:level.routes.map((r,i)=>makeWarden(i,r)),
    cover:level.cover,alarm:8,sealT:0,veilT:0,banked:1840,
    sheaf:{x:760,y:180,value:SHEAF_VALUE,taken:false},
    msg:"Steal the golden sheaf. Bank it safe, or carry it out.",
    seen:0,over:false,tools:[2,1,1]};
}
let S=newState();
const keys=new Set();
addEventListener("keydown",e=>{
  keys.add(e.key.toLowerCase());
  if(e.key==="e"||e.key==="E")takeSheaf();
  if(e.key==="b"||e.key==="B")bankSheaf();
  if(e.key==="2"&&S.tools[1]>0){S.tools[1]--;S.veilT=6;
    S.banked-=150;S.msg="Reed veil: hidden anywhere for 6 s.";}
  if(e.key==="r"||e.key==="R")S=newState();
});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
canvas.addEventListener("click",e=>{
  if(S.tools[0]<=0)return; S.tools[0]--; S.banked-=25;
  const r=canvas.getBoundingClientRect();
  tossPebble(S,e.clientX-r.left,e.clientY-r.top);
  cue("clatter"); S.msg="Pebble clatter: wardens turn to the sound.";
});
function takeSheaf(){
  const p=S.player;
  if(!S.sheaf.taken&&Math.hypot(p.x-S.sheaf.x,p.y-S.sheaf.y)<56){
    S.sheaf.taken=true;p.carrying=S.sheaf.value;
    raiseAlarm(S,12,"carrying");
    S.msg=`Carrying $${p.carrying}. Bank safe, or exit for `+
      `$${carryValue(p.carrying)}. Caught drops it all.`;
    cue("bank");
  }
}
function bankSheaf(){
  const p=S.player;
  if(p.carrying>0&&p.x<190){
    S.banked+=bankValue(p.carrying);
    S.msg=`Banked $${bankValue(p.carrying)} safe. Now leave unseen.`;
    p.carrying=0;cue("bank");
  }else if(p.carrying>0)S.msg="Bank stone is at the west bund.";
}
function step(dt){
  if(S.over)return;
  S.t+=dt; if(S.veilT>0)S.veilT-=dt;
  const k=readKeys(keys), p=S.player;
  const sp=k.sneak?p.sneakSpeed:p.speed;
  p.x=Math.max(24,Math.min(1000,p.x+k.x*sp*dt));
  p.y=Math.max(TOP+24,Math.min(FOOT-24,p.y+k.y*sp*dt));
  for(const w of S.wardens){
    const pos=w.investigate
      ?{x:w.investigate.x,y:w.investigate.y,angle:w.angle}
      :routePointAt(w.route,w.speed,S.t);
    w.x+=(pos.x-w.x)*Math.min(1,dt*2);
    w.y+=(pos.y-w.y)*Math.min(1,dt*2);
    if(pos.angle!==undefined)w.angle=pos.angle;
    if(w.investigate&&Math.hypot(w.x-w.investigate.x,
      w.y-w.investigate.y)<30)w.investigate=null;
  }
  const {worst,seer}=detectionStep(S,dt);
  stepAlarm(S,dt);
  if(worst>=100&&seer){
    S.seen++;S.sealT=8;raiseAlarm(S,34,"seen");
    if(p.carrying>0){S.msg=`SEEN by ${seer.name}! Carry dropped, `+
      `exit sealed 8 s. Break the line.`;p.carrying=0;
      S.sheaf.taken=false;}
    else S.msg=`SEEN by ${seer.name}! Exit sealed 8 s. Hide.`;
    rememberCrossing(seer,p.x,p.y);
    seer.suspicion=55;cue("seen");
  }
  if(p.x>922&&p.y>252&&p.y<410){
    if(S.sealT>0)S.msg=`Exit sealed ${Math.ceil(S.sealT)} s.`;
    else{S.over=true;
      const kept=p.carrying?carryValue(p.carrying):0;
      S.banked+=kept;
      S.msg=kept?`Out unseen. Carry paid $${kept}. Press R.`
        :`Out unseen. Banked gold $${S.banked}. Press R.`;}
  }
}
function drawPlay(){
  drawTerraces(ctx,W,FOOT,TOP);
  drawBand(ctx,S.t,TOP);
  for(const w of S.wardens)drawCone(ctx,w);
  coverProps();
  if(!S.sheaf.taken)drawSheaf(ctx,S.sheaf.x,S.sheaf.y);
  drawExit(ctx,922,252,84,158,S.sealT>0);
  for(const w of S.wardens){
    // patrol forecast ghost: where this warden will be in 3 s
    const g=ghostPoint(w.route,w.speed,S.t,3);
    ctx.strokeStyle="#ffffff";ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(g.x,g.y,13,0,7);ctx.stroke();
    drawWarden(ctx,w.x,w.y,w.angle);
    suspicionBar(w.x,w.y,w.suspicion);
  }
  pill(ctx,512,104,forecastText(S.t),"#e63946","#ffffff",20);
  drawHarvester(ctx,S.player.x,S.player.y,S.player.hidden);
  drawHeadline(ctx,W,SHEAF_VALUE);
  pill(ctx,S.player.x,S.player.y-52,playerLabel(S.player),
    "#0a4f4a","#ffffff",20);
  if(!S.sheaf.taken)pill(ctx,S.sheaf.x,S.sheaf.y-54,"$640",
    "#b45309","#ffffff",21);
  pill(ctx,964,238,S.sealT>0?`SEALED ${Math.ceil(S.sealT)}s`:"EXIT",
    S.sealT>0?"#555a5c":"#1e7a3c","#ffffff",21);
  ctx.fillStyle="#123332";ctx.fillRect(0,FOOT,W,H-FOOT);
  ctx.fillStyle="#ffffff";ctx.textAlign="center";
  ctx.font="800 21px system-ui,sans-serif";
  ctx.fillText(S.msg,W/2,FOOT+36);
}

const shot=new URLSearchParams(location.search).get("shot");
if(shot==="1")drawCover();
else if(shot==="2")drawRecovery();
else if(shot==="3")drawProof();
else if(shot==="4")drawTitle();
else{
  let last=performance.now();
  const loop=(now)=>{
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    step(dt);drawPlay();requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
