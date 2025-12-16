import { Scene } from 'phaser';
import { MeteorSmall } from '../objects/MeteorSmall.js';
import { MeteorLarge } from '../objects/MeteorLarge.js';
import { Ship } from '../objects/Ship.js';
import { Scoreboard } from '../objects/Scoreboard.js';

export class Level extends Scene
{
    #meteorsLeft;
    #meteors;
    #currenLevel;
    #previousScore

    constructor ()
    {
        super('Level');
    }

    init(data) {
        this.#meteors = data.meteors;
        this.#meteorsLeft = data.meteors.length;
        this.#currenLevel = data.currentLevel;
        this.#previousScore = data.score;
    }
   
    create ()
    {
        this.add.image(this.scale.width / 2, this.scale.height / 2, 'galaxy')
            .setDisplaySize(this.scale.width, this.scale.height);

        this.meteorsGroup = this.physics.add.group();
        this.shootsGroup = this.physics.add.group();

        this.#meteors.forEach(meteorConfig => {
            this.meteorsGroup.add(new MeteorLarge(this, meteorConfig));
        });
        
        
        this.ship = new Ship(
            this, 
            this.scale.width / 2, 
            this.scale.height - 50,
            this.shootsGroup
        );

        this.generateHandlerOnSpaceKeyPressed();
        this.generateCollisionShootAndMeteor();

        this.scoreboard = new Scoreboard(this, {
            sufix: "Score ",
            fontSize: '18px',
            score: this.#previousScore,
        });
    }

    update ()
    {
        this.ship.update();
    }

    generateHandlerOnSpaceKeyPressed() {
        this.input.keyboard.on('keydown-SPACE', () => {
            this.ship.shoot();
        });
    }

    generateCollisionShootAndMeteor() {
        this.physics.add.overlap(
            this.meteorsGroup, 
            this.shootsGroup, 
            (meteor, shoot) => {
                meteor.prepareDestroy(this.meteorsGroup);
                meteor.destroy();
                shoot.destroy();
                this.scoreboard.addPoints(10);
                this.decrementMeteorsLeft();
            }
        )
    }

    decrementMeteorsLeft() {
        this.#meteorsLeft --;
        console.log('decremento meteoros', this.#meteorsLeft);
        if(this.#meteorsLeft == 0) {
            this.scene.start('PreLevel', {
                nextLevel: this.#currenLevel + 1,
                score: this.scoreboard.getScore(),
            })
        }
    }
}
