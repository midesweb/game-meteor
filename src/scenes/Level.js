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
    #previousScore;
    #lives;

    constructor ()
    {
        super('Level');
    }

    init(data) {
        this.#meteors = data.meteors;
        this.#meteorsLeft = data.meteors.length;
        this.#currenLevel = data.currentLevel;
        this.#previousScore = data.score;
        this.#lives = 3;
    }
   
    create ()
    {
        this.add.image(this.scale.width / 2, this.scale.height / 2, 'galaxy')
            .setDisplaySize(this.scale.width, this.scale.height);

        this.meteorsGroup = this.physics.add.group();
        this.shootsGroup = this.physics.add.group();

        this.#meteors.forEach(meteorConfig => {
            this.meteorsGroup.add(new meteorConfig.type(this, meteorConfig));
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

        this.livesCounter = new Scoreboard(this, {
            sufix: "Lives ",
            fontSize: '18px',
            position: {
                x: 16,
                y: 40,
            },
            score: this.#lives,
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

    incrementMeteorsLeft() {
        this.#meteorsLeft ++;
    }

    decrementLives() {
        this.#lives --;
        this.livesCounter.addPoints(-1);
        if(this.#lives == 0) {
            this.scene.start('GameOver', {
                score: this.scoreboard.getScore(),
            });
        }
    }
}
