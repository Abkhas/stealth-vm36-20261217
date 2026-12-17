// Three priced tools, Hushmill footer grammar, terrace skin:
// pebble tin lures, reed veil hides, bund pick opens a gap.
export const TOOLS=[
  {key:"1",name:"Pebble tin",price:25,count:2,
   line:"Toss it: the clatter draws a warden"},
  {key:"2",name:"Reed veil",price:150,count:1,
   line:"Wear it: hidden anywhere for 6 s"},
  {key:"3",name:"Bund pick",price:75,count:1,
   line:"Pick the threshing gate: no seal, once"},
];
export const toolLine=(t)=>`${t.name} x${t.count} -$${t.price}`;
