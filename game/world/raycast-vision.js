// Vision cones are cut by tall cover: a segment test from the
// warden's eye to the player against every tall cover box.
export function segmentHitsBox(x1,y1,x2,y2,b){
  const steps=24;
  for(let i=1;i<steps;i++){
    const t=i/steps, x=x1+(x2-x1)*t, y=y1+(y2-y1)*t;
    if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h) return true;
  }
  return false;
}
export function canSee(warden,px,py,cover){
  const dx=px-warden.x, dy=py-warden.y;
  const dist=Math.hypot(dx,dy);
  if(dist>warden.range) return {seen:false,dist};
  let da=Math.atan2(dy,dx)-warden.angle;
  while(da>Math.PI)da-=2*Math.PI; while(da<-Math.PI)da+=2*Math.PI;
  if(Math.abs(da)>warden.halfAngle) return {seen:false,dist};
  for(const c of cover){
    if(c.blocksVision && segmentHitsBox(warden.x,warden.y,px,py,c))
      return {seen:false,dist,blockedBy:c.name};
  }
  return {seen:true,dist,angleOff:Math.abs(da)};
}
export const conePolygon=(w)=>{
  const pts=[[w.x,w.y]];
  for(let i=0;i<=16;i++){
    const a=w.angle-w.halfAngle+(2*w.halfAngle*i/16);
    pts.push([w.x+Math.cos(a)*w.range,w.y+Math.sin(a)*w.range]);
  }
  return pts;
};
