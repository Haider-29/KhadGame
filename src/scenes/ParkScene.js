import Phaser from 'phaser';

export default class ParkScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ParkScene' });

        // Park background is 3872x1088, scale to 720 height = 0.662 scale
        // Resulting width = 3872 * 0.662 = 2563px
        this.worldWidth = 2563;

        // Monologue lines that scroll/appear as they walk
        this.monologueLines = [
            "And so I walked through the house of my memories...",
            "Each room a chapter, each object a story.",
            "The pillow forts that held my childhood dreams.",
            "The scissors that gave my sister a new beginning.",
            "The pulao that taught me home is a taste.",
            "The textbooks that tried their best.",
            "The goggles that saw hope in every splash.",
            "But memories are not meant to live in alone.",
            "They are meant to be shared.",
            "With someone who makes new ones worth keeping."
        ];
    }

    create() {
        // Fade in from white
        this.cameras.main.fadeIn(2000, 255, 255, 255);

        // Set up world
        this.physics.world.setBounds(0, 0, this.worldWidth, 720);

        // Background - real park image (3872x1088 -> scaled to 720 height)
        const bgScale = 720 / 1088;  // 0.662
        this.add.image(0, 0, 'park_bg_real')
            .setOrigin(0, 0)
            .setScale(bgScale);

        // Create characters
        this.createCharacters();
        this.setupCamera();
        this.setupControls();

        // Monologue system
        this.currentLine = 0;
        this.monologueText = null;
        this.createMonologueUI();

        // End zone
        this.createEndZone();

        // State
        this.hasStartedWalking = false;
        this.isEnding = false;
    }

    createCharacters() {
        // Khadija - half screen height (360px)
        // Idle: 1186px -> scale 0.303, Walk: 883px -> scale 0.408
        this.idleScale = 0.303;
        this.walkScale = 0.408;
        // Floor Y adjusted for park path level
        const floorY = 650;

        this.player = this.physics.add.sprite(150, floorY, 'khadija', 'idle')
            .setDepth(5)
            .setScale(this.idleScale)
            .setOrigin(0.5, 1)
            .setCollideWorldBounds(true);

        this.player.body.setSize(400, 1000);
        this.player.body.setOffset(80, 180);
        this.player.play('khadija_idle');
        this.floorY = floorY;

        // Haider - 400px height (taller than Khadija's 360px)
        // Idle: 508px -> scale 0.787, Walk: 427px -> scale 0.937
        this.haiderIdleScale = 0.787;
        this.haiderWalkScale = 0.937;

        this.haider = this.physics.add.sprite(50, floorY, 'haider', 'idle')
            .setDepth(4)
            .setScale(this.haiderIdleScale)
            .setOrigin(0.5, 1)
            .setCollideWorldBounds(true);

        this.haider.body.setSize(140, 450);
        this.haider.body.setOffset(15, 50);
        this.haider.play('haider_idle');

        // Haider follows at a distance
        this.followDistance = 120;
        this.isWalking = false;
        this.haiderWalking = false;
    }

    createMonologueUI() {
        // Semi-transparent bar at the top for monologue
        this.monologueBar = this.add.rectangle(640, 60, 1280, 100, 0x000000, 0.5)
            .setScrollFactor(0)
            .setDepth(100)
            .setAlpha(0);

        // Monologue text
        this.monologueText = this.add.text(640, 60, '', {
            fontFamily: 'Georgia, serif',
            fontSize: '26px',
            color: '#ffffff',
            fontStyle: 'italic',
            align: 'center'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(101).setAlpha(0);

        // Show first line after a delay
        this.time.delayedCall(2500, () => {
            this.showMonologue();
        });
    }

    showMonologue() {
        if (this.currentLine >= this.monologueLines.length) {
            this.hideMonologue();
            return;
        }

        const line = this.monologueLines[this.currentLine];

        // Fade in bar if first line
        if (this.currentLine === 0) {
            this.tweens.add({
                targets: this.monologueBar,
                alpha: 1,
                duration: 500
            });
        }

        // Animate text
        this.monologueText.setText(line);
        this.monologueText.setAlpha(0);

        this.tweens.add({
            targets: this.monologueText,
            alpha: 1,
            duration: 800,
            ease: 'Power2'
        });

        // Auto-advance based on player position
        this.currentLine++;
    }

    hideMonologue() {
        this.tweens.add({
            targets: [this.monologueBar, this.monologueText],
            alpha: 0,
            duration: 1000
        });
    }

    setupCamera() {
        this.cameras.main.setBounds(0, 0, this.worldWidth, 720);
        this.cameras.main.startFollow(this.player, true, 0.05, 0.05);
        this.cameras.main.setDeadzone(150, 50);
    }

    setupControls() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    createEndZone() {
        // Trigger zone for the ending
        this.endZone = this.add.zone(this.worldWidth - 100, 360, 150, 720);
        this.physics.world.enable(this.endZone);
        this.endZone.body.setAllowGravity(false);
        this.endZone.body.moves = false;

        this.physics.add.overlap(this.player, this.endZone, () => {
            if (!this.isEnding) {
                this.startEnding();
            }
        });
    }

    startEnding() {
        this.isEnding = true;

        // Stop all movement
        this.player.setVelocity(0);
        this.player.play('khadija_idle');
        this.player.setScale(this.idleScale);

        this.haider.setVelocity(0);
        this.haider.play('haider_idle');
        this.haider.setScale(this.haiderIdleScale);

        // Final positioning - they stand together, feet at same level
        this.player.y = this.floorY;
        this.tweens.add({
            targets: this.haider,
            x: this.player.x - 80,
            y: this.floorY,
            duration: 1000,
            ease: 'Power2'
        });

        // Hide monologue
        this.hideMonologue();

        // Final text
        this.time.delayedCall(2000, () => {
            this.showFinalText();
        });
    }

    showFinalText() {
        // Beautiful ending text
        const finalText = this.add.text(640, 300, "And they walked into the sunset,\nmaking new memories together.", {
            fontFamily: 'Georgia, serif',
            fontSize: '32px',
            color: '#ffffff',
            fontStyle: 'italic',
            align: 'center',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0.5).setScrollFactor(0).setDepth(200).setAlpha(0);

        this.tweens.add({
            targets: finalText,
            alpha: 1,
            duration: 2000
        });

        // Credit text
        const creditText = this.add.text(640, 450, "For Khadija", {
            fontFamily: 'Georgia, serif',
            fontSize: '24px',
            color: '#ffd700',
            fontStyle: 'italic'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(200).setAlpha(0);

        this.time.delayedCall(3000, () => {
            this.tweens.add({
                targets: creditText,
                alpha: 1,
                duration: 1500
            });
        });

        // Final fade to black
        this.time.delayedCall(7000, () => {
            this.cameras.main.fadeOut(3000, 0, 0, 0);
        });

        // Restart option
        this.time.delayedCall(11000, () => {
            this.showRestartOption();
        });
    }

    showRestartOption() {
        const restartText = this.add.text(640, 550, "Press SPACE to walk again", {
            fontFamily: 'Arial, sans-serif',
            fontSize: '20px',
            color: '#888888'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('TitleScene');
        });
    }

    update() {
        if (this.isEnding) return;

        // Handle player movement
        const speed = 180;
        let moving = false;

        if (this.cursors.right.isDown || this.wasd.right.isDown) {
            this.player.setVelocityX(speed);
            this.player.setFlipX(false);
            moving = true;
            this.hasStartedWalking = true;
        } else if (this.cursors.left.isDown || this.wasd.left.isDown) {
            this.player.setVelocityX(-speed * 0.5); // Slower going back
            this.player.setFlipX(true);
            moving = true;
        } else {
            this.player.setVelocityX(0);
        }

        // Khadija walking animation with scale adjustment
        if (moving && !this.isWalking) {
            this.player.play('khadija_walk');
            this.player.setScale(this.walkScale);
            this.isWalking = true;
        } else if (!moving && this.isWalking) {
            this.player.play('khadija_idle');
            this.player.setScale(this.idleScale);
            this.isWalking = false;
        }

        // Haider follows Khadija
        if (this.hasStartedWalking) {
            const targetX = this.player.x - this.followDistance;
            const dx = targetX - this.haider.x;

            if (Math.abs(dx) > 5) {
                this.haider.setVelocityX(dx * 2);
                this.haider.setFlipX(dx < 0);

                // Haider walk animation
                if (!this.haiderWalking) {
                    this.haider.play('haider_walk');
                    this.haider.setScale(this.haiderWalkScale);
                    this.haiderWalking = true;
                }
            } else {
                this.haider.setVelocityX(0);

                // Haider idle animation
                if (this.haiderWalking) {
                    this.haider.play('haider_idle');
                    this.haider.setScale(this.haiderIdleScale);
                    this.haiderWalking = false;
                }
            }
        }

        // Trigger monologue based on position
        this.updateMonologue();
    }

    updateMonologue() {
        // Calculate progress through the scene
        const progress = this.player.x / this.worldWidth;
        const targetLine = Math.floor(progress * this.monologueLines.length);

        // Show next line when player progresses
        if (targetLine > this.currentLine - 1 && this.currentLine < this.monologueLines.length) {
            // Check if enough time has passed since last line
            if (!this.lastLineTime || this.time.now - this.lastLineTime > 2000) {
                this.showMonologue();
                this.lastLineTime = this.time.now;
            }
        }
    }
}
