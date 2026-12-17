// Dotted patrol routes with numbered waypoints. Learnable,
// forecastable: the ghost dot shows where a warden will be.
export function patrolRoute(points){return points;}
export function routePointAt(route,speed,t){
  const seg=[]; let total=0;
  for(let i=0;i<route.length;i++){
    const a=route[i], b=route[(i+1)%route.length];
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]); seg.push(d); total+=d;
  }
  let d=((t*speed)%total+total)%total;
  for(let i=0;i<route.length;i++){
    if(d<=seg[i]){
      const a=route[i], b=route[(i+1)%route.length], f=seg[i]?d/seg[i]:0;
      return {x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,
        angle:Math.atan2(b[1]-a[1],b[0]-a[0])};
    }
    d-=seg[i];
  }
  return {x:route[0][0],y:route[0][1],angle:0};
}
export const ghostPoint=(route,speed,t,ahead=3)=>
  routePointAt(route,speed,t+ahead);
