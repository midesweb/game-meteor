import { Shoot } from "./Shoot";

export class Ship extends Phaser.GameObjects.Image {

  #velocity = 3;

  constructor(scene, x, y, shootsGroup) {
    super(scene, x, y, 'ship');

    this.shootsGroup = shootsGroup;

    scene.add.existing(this);

    this.setOrigin(0.5);

    this.alpha = 0;
    scene.tweens.add({
      targets: this,
      alpha: 1,
      duration: 1000,
      ease: 'Power2'
    });
  }

  update() {
    this.x += this.#velocity;
    if(this.isOutOfBounds()) {
      this.changeDirection();
    }
  }

  isOutOfBounds() {
    const halfWidth = this.displayWidth / 2;
    return this.x - halfWidth < 0 || this.x + halfWidth > this.scene.scale.width;
  }

  changeDirection() {
    this.#velocity = -this.#velocity;
  }

  shoot() {
    this.shootsGroup.add(new Shoot(this.scene, this.x, this.y));   
  }
}