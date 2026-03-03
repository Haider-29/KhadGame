import Phaser from 'phaser';

export default class TitleScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TitleScene' });
    }

    create() {
        // Background - title screen image (scale to fit 1280x720)
        const bg = this.add.image(640, 360, 'title_screen');
        // Scale to cover screen
        const scaleX = 1280 / bg.width;
        const scaleY = 720 / bg.height;
        const scale = Math.max(scaleX, scaleY);
        bg.setScale(scale);

        // Slight darkening overlay for text readability
        this.add.rectangle(640, 200, 600, 180, 0x000000, 0.3)
            .setDepth(1);

        // Title text
        const title = this.add.text(640, 180, "Khadija's Memory Lane", {
            fontFamily: 'Georgia, serif',
            fontSize: '52px',
            color: '#ffffff',
            fontStyle: 'italic',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5).setDepth(2);

        // Subtle title animation
        this.tweens.add({
            targets: title,
            y: 175,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Press space prompt
        const prompt = this.add.text(640, 260, 'Press SPACE to play', {
            fontFamily: 'Georgia, serif',
            fontSize: '22px',
            color: '#f4e4bc',
            fontStyle: 'italic'
        }).setOrigin(0.5).setDepth(2).setAlpha(0);

        // Fade in prompt after a moment
        this.time.delayedCall(500, () => {
            this.tweens.add({
                targets: prompt,
                alpha: 1,
                duration: 1000
            });
        });

        // Pulsing prompt
        this.tweens.add({
            targets: prompt,
            alpha: { from: 0.6, to: 1 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            delay: 1500
        });

        // Space to start
        this.input.keyboard.once('keydown-SPACE', () => {
            this.cameras.main.fadeOut(1000, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('HouseScene');
            });
        });

        // Fade in
        this.cameras.main.fadeIn(1000, 0, 0, 0);
    }
}
