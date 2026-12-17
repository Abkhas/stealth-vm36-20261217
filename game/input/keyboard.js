export function readKeys(keys){
  return {x:(keys.has("d")||keys.has("arrowright")?1:0)-
            (keys.has("a")||keys.has("arrowleft")?1:0),
          y:(keys.has("s")||keys.has("arrowdown")?1:0)-
            (keys.has("w")||keys.has("arrowup")?1:0),
          sneak:keys.has("shift")};
}
