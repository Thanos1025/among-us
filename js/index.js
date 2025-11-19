import Phaser from 'phaser';
import { GameScene } from './GameScene.js';

window.addEventListener('load', () => {
  let config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 600,
    physics: {
      default: 'arcade',
      arcade: { debug: true }
    },
    scene: [GameScene]
  }

  game = new Phaser.Game(config);
})
