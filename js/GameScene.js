import shipImage from '../assests/among_us_map2.png';
import playerSprite from '../assests/redPlayer.png';
import { animateMovements } from './animate';
import { 
  PLAYER_SPRITE_WIDTH, 
  PLAYER_SPRITE_HEIGHT,
  PLAYER_STARTING_X_POSTION,
  PLAYER_STARTING_Y_POSTION,
  PLAYER_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_SPEED
} from './constant';
import { movePlayer } from './playerMovement';

const player = {};
let pressedKeys = [];

export class GameScene extends Phaser.Scene {
  constructor() {
    super('gameScene')
  }

  preload() {
    this.load.image('ship', shipImage);
    this.load.spritesheet('player', playerSprite, {
      frameWidth: PLAYER_SPRITE_WIDTH,
      frameHeight: PLAYER_SPRITE_HEIGHT,
    });
  }

  create() {
    console.log("Screen is loading");
    const map = this.add.image(2590.5, 1500, 'ship');
    player.sprite = this.physics.add.sprite(PLAYER_STARTING_X_POSTION, PLAYER_STARTING_Y_POSTION, 'player', 12);
    player.sprite.displayHeight = PLAYER_HEIGHT;
    player.sprite.displayWidth = PLAYER_WIDTH;

    this.anims.create({
      key: 'running',
      frames: this.anims.generateFrameNumbers('player', { start: 0, end: 11 }),
      frameRate: 24,
      repeat: -1
    });

    this.anims.create({
      key : 'idle',
      frames: [{ key: 'player', frame: 12 }],
      frameRate: 1,
      repeat: -1
    })

    this.input.keyboard.on('keydown', (e)=>{
      if(!pressedKeys.includes(e.code)){
        pressedKeys.push(e.code);
      }
    })
    this.input.keyboard.on('keyup', (e) =>{
      pressedKeys = pressedKeys.filter(key => key!== e.code);
    })
  }

  update(time, delta) {
    this.cameras.main.centerOn(player.sprite.x, player.sprite.y);
    // const deltaSpeed = (PLAYER_SPEED * delta) / 16.67
    movePlayer(pressedKeys, player.sprite, PLAYER_SPEED);
    animateMovements(pressedKeys, player.sprite);
  }
}