import { Scene } from 'phaser';

export class GameOver extends Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create(data) {
      const width = this.scale.width;
      const height = this.scale.height;

      this.add.image(width / 2, height / 2, 'galaxy')
        .setDisplaySize(width, height)
        .setTint(0x999999);

      this.add.text(width / 2, height / 2 - 45, "Game Over", {
        fontSize: '40px',
        fill: '#cc3333',
        fontFamily: 'Arial',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      this.add.text(width / 2, height / 2, "Puntos " + data.score, {
        fontSize: '20px',
        fill: '#fff',
        fontFamily: 'Arial',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      const restartText = this.add.text(width / 2, height / 2 + 35, "Haz clic para volver a jugar", {
        fontSize: '18px',
        fill: '#ff00ff',
        fontFamily: 'Arial',
        fontStyle: 'bold'
      }).setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
          this.registry.set('currentLevel', 0);
          this.registry.set('points', 0);
          this.registry.remove('remainingShoots');;
          this.scene.start('PreLevel');
        })
        .on('pointerover', () => {
          restartText.setStyle({ fill: '#ffffff' });
        })
        .on('pointerout', () => {
          restartText.setStyle({ fill: '#ff00ff' });
        });
    }
}