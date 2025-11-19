export const animateMovements = (keys, player)=>{
    const runningKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
    const isRunning = keys.some(key => runningKeys.includes(key));
    if(isRunning){
        if(!player.anims.isPlaying || player.anims.currentAnim.key != "running"){
            player.play("running");
        }
    }else{
        if(!player.anims.isPlaying || player.anims.currentAnim.key != "idle"){
            player.play("idle");
        }
    }
}