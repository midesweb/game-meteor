
export class Shoot extends Phaser.GameObjects.Image {

  constructor(scene, x, y) {
    super(scene, x, y, 'shoot');

    scene.add.existing(this);

    this.setOrigin(0.5);

    scene.tweens.add({
      targets: this,
      y: -this.displayHeight,
      duration: 1000,
      ease: 'Linear',
      onComplete: () => {
        this.destroy();
      }
    });
  }

}