import { GameOver } from "./scenes/GameOver";
import { Level } from "./scenes/Level";
import { PreLevel } from "./scenes/PreLevel";

export const config = {
    width: 700,
    height: 700,
    parent: 'game-container',
    backgroundColor: '#128af8',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [
        PreLevel, Level, GameOver
    ],
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
        }
    }
};