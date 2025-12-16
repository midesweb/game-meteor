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
        PreLevel, Level,
    ],
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
        }
    }
};