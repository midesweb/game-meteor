

export class Meteor extends Phaser.GameObjects.Image {
  constructor(scene, texture, config = {}) {
    config = {
      initialPosition: {
        x: 30,
        y: 30,
      },
      finalPosition: {
        x: 500,
        y: 500,
      },
      duration: 10000,
      rotateDuration: 2000,
      ...config
    }

    super(scene, config.initialPosition.x, config.initialPosition.y, texture);
    scene.add.existing(this);

    this.translation(scene, config);

    scene.tweens.add({
        targets: this,
        angle: 360,
        duration: config.rotateDuration,
        repeat: -1,
    });
  }

  translation(scene, config) {
    scene.tweens.add({
        targets: this,
        x: config.finalPosition.x,
        y: config.finalPosition.y,
        duration: config.duration,
        onComplete: () => {
          if(this.scene) {
            this.scene.decrementLives();
          }
        }
    });
  }

  prepareDestroy() {
    
  }
}