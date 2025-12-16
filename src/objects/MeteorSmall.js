import { Meteor } from "./Meteor";

export class MeteorSmall extends Meteor {
  constructor(scene, config = {}) {
    console.log(scene);
    super(scene, 'meteor_small', config);
  }
}