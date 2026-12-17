// Golden sheaves are the steal object: big, glowing, $-tagged.
export const sheafValue=(round,turn)=> 420+round*40+turn*15;
export function makeSheaf(x,y,value){return{x,y,value,taken:false,r:34};}
