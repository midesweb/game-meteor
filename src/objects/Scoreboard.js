export class Scoreboard {
  constructor(scene, config = {}) {
    this.config = {
      score: 0,
      sufix: '',
      fontSize: '28px',
      color: '#fff',
      stroke: null,
      strokeThickness: 2,
      fontFamily: null,
      fontStyle: null,
      position: {
        x: 16,
        y: 16
      },
      ...config
    }
    this.score = this.config.score;
    this.scene = scene;
    
    // Crear el texto del marcador
    this.scoreText = this.scene.add.text(this.config.position.x, this.config.position.y, `${this.config.sufix}${this.score}`, {
      fontSize: this.config.fontSize,
      fill: this.config.color,
    });

    if (this.config.stroke) {
      this.scoreText.setStroke(this.config.stroke, this.config.strokeThickness);
    }
    if (this.config.fontFamily) {
      this.scoreText.setFontFamily(this.config.fontFamily);
    }
    if (this.config.fontStyle) {
      this.scoreText.setFontStyle(this.config.fontStyle);
    }
    
    // Fijar el texto a la cámara para que siempre sea visible
    this.scoreText.setScrollFactor(0);
  }

  // Incrementar puntuación
  addPoints(points) {
    this.score += points;
    this.updateDisplay();
    this.scene.registry.set('points', this.score);
  }

  // Actualizar el texto mostrado
  updateDisplay() {
    this.scoreText.setText(`${this.config.sufix}${this.score}`);
  }

  // Resetear puntuación
  reset() {
    this.score = 0;
    this.updateDisplay();
  }

  // Obtener puntuación actual
  getScore() {
    return this.score;
  }
}