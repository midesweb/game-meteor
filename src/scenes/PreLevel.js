import { Scene } from 'phaser';
import { MeteorSmall } from '../objects/MeteorSmall';
import { MeteorLarge } from '../objects/MeteorLarge';

export class PreLevel extends Scene {
  
  #currentLevel = 0;
  #levels = [
    [
      { 
        type: MeteorSmall,
        initialPosition: {
          x: 700, 
          y: 700,
        },
        finalPosition: {
          x: 100,
          y: 0,
        },
        duration: 10000,
      },
      { 
        type: MeteorLarge,
        initialPosition: {
          x: 200, 
          y: 200,
        },
        finalPosition: {
          x: 100,
          y: 750,
        },
        duration: 10000,
      },
      { 
        type: MeteorSmall,
        initialPosition: {
          x: 100, 
          y: 900,
        },
        finalPosition: {
          x: 600,
          y: 200,
        },
        duration: 4000,
      }
    ],
    [
      { 
        type: MeteorLarge,
        initialPosition: {
          x: 100, 
          y: 400,
        },
        finalPosition: {
          x: 700,
          y: -50,
        },
        duration: 6000,
      },
      { 
        type: MeteorLarge,
        initialPosition: {
          x: 900, 
          y: 800,
        },
        finalPosition: {
          x: 100,
          y: -50,
        },
        duration: 6000,
      },
    ]
  ];
  #score = 0;

  constructor () {
    super('PreLevel');
  }

  preload () {
      this.load.image('galaxy', 'assets/galaxy.jpg');
      this.load.image('meteor_large', 'assets/meteor_large.png');
      this.load.image('meteor_small', 'assets/meteor_small.png');
      this.load.image('ship', 'assets/ship_A.png');
      this.load.image('shoot', 'assets/shoot-yellow_big.png');
  }

  init(data) {
    console.log('metodo init del prelevel', data);
    if(data && data.nextLevel) {
      this.#currentLevel = data.nextLevel;
    }
    if(data && data.score) {
      this.#score = data.score;
    }
  }

  create () {
      this.add.image(this.width / 2, this.height / 2, 'galaxy')
          .setDisplaySize(this.width, this.height)
          .setTint(0xf99999);

      if(this.#currentLevel < this.#levels.length) {
        this.generatePrelevelView();
      } else {
        this.generateCongratulationsView();
      }
  }

  generatePrelevelView() {

    this.add.text(this.width / 2, this.height / 2 - 25, `Starting Level ${this.#currentLevel + 1}`, {
      fontSize: '40px',
      fill: '#3399cc',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const restartText = this.add.text(this.width / 2, this.height / 2 + 55, "Clic here to play", {
      fontSize: '18px',
      fill: '#ff99ff',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    restartText
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        restartText.setStyle({ fill: '#ffffff' });
      })
      .on('pointerout', () => {
        restartText.setStyle({ fill: '#ff99ff' });
      })
      .on('pointerdown', () => {
        this.startNewLevel();
      });
  }

  startNewLevel() {
    console.log('Voy a iniciar un nivel: ', this.#currentLevel);
    this.scene.start('Level', {
      meteors: this.#levels[this.#currentLevel],
      currentLevel: this.#currentLevel,
      score: this.#score,
    });
  }

  generateCongratulationsView() {
    this.add.text(this.width / 2, this.height / 2 - 45, "¡Has Ganado!", {
      fontSize: '40px',
      fill: '#33ff33',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(this.width / 2, this.height / 2, "Puntuación Final: " + this.#score, {
      fontSize: '20px',
      fill: '#fff',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);
  }

  get width() {
    return this.scale.width;
  }

  get height() {
    return this.scale.height;
  }
}