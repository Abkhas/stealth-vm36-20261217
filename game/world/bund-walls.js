// Bund walls are the tall cover that visibly cuts a cone.
export const bundWall=(x,y,w,h)=>({x,y,w,h,name:"bund wall",
  blocksVision:true,kind:1});
export function defaultBunds(){
  return [bundWall(300,300,26,150),bundWall(660,150,26,140),
          bundWall(520,430,170,24)];
}
