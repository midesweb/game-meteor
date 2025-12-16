import { Meteor } from "./Meteor";
import { MeteorSmall } from "./MeteorSmall";

export class MeteorLarge extends Meteor {
  constructor(scene, config) {
    super(scene, 'meteor_large', config);
  }

  prepareDestroy(meteorsGroup) {
    for(let i = 1; i <= 3; i++) {
      meteorsGroup.add(new MeteorSmall(this.scene, {
        initialPosition: {
          x: this.x, 
          y: this.y,
        },
        finalPosition: {
          x: this.x  + Phaser.Math.Between(-500, 500), 
          y: -50
        },
        duration: 3000,
      }));
    }
    this.scene.incrementMeteorsLeft();
  }
}