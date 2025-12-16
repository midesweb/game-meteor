import { Meteor } from "./Meteor";
import { MeteorSmall } from "./MeteorSmall";

export class MeteorLarge extends Meteor {
  constructor(scene, config) {
    super(scene, 'meteor_large', config);
  }

  prepareDestroy(meteorsGroup) {
    meteorsGroup.add(new MeteorSmall(this.scene, {
      initialPosition: {
        x: this.x, 
        y: this.y,
      },
      finalPosition: {
        x: this.x, 
        y: -50
      }
    }));
  }
}