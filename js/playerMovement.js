import {mapBounds} from "./mapBounds";

const isWithinBoundaries = (x, y) => {
  if(mapBounds[y].includes(x)){
    return true;
  }else{
    return false;
  }
};


export const movePlayer = (keys, player, speed)=>{
    if((keys.includes('ArrowUp') || keys.includes('KeyW')) && !isWithinBoundaries(player.x, player.y - speed +25)){
        player.y = player.y - speed;
    }
    if((keys.includes('ArrowDown') || keys.includes('KeyS')) && !isWithinBoundaries(player.x, player.y + speed+25)){
        player.y = player.y + speed;
    }
    if((keys.includes('ArrowLeft') || keys.includes('KeyA')) && !isWithinBoundaries(player.x - speed, player.y+25)){
        player.x = player.x - speed;
        player.flipX = true;
    }
    if((keys.includes('ArrowRight') || keys.includes('KeyD')) && !isWithinBoundaries(player.x + speed, player.y+25)){
        player.x = player.x + speed;
        player.flipX = false;
    }
}