import Phaser from 'phaser';

export default class HouseScene extends Phaser.Scene {
    constructor() {
        super({ key: 'HouseScene' });

        // Room configuration - each room is a separate scene segment
        // Floor Y values adjusted per room based on background art
        this.roomConfigs = [
            {
                name: 'bedroom',
                label: 'Childhood',
                floorY: 620,
                memory: {
                    object: 'pillow_fort',
                    x: 950,  // Covers the pillow fort zone text
                    text: "I spent hours building these kingdoms of fluff and cloth.",
                    inBackground: false  // Need to show sprite
                }
            },
            {
                name: 'hallway',
                label: 'Adolescence',
                floorY: 630,
                memory: {
                    object: 'scissors',
                    x: 750,  // At the mirror/table area
                    text: "I still can't believe I convinced her to let me do this.",
                    inBackground: true,  // Already in background
                    hasSister: true
                }
            },
            {
                name: 'dining',
                label: 'Teenage Years',
                floorY: 640,
                memory: {
                    object: 'pulao',
                    x: 750,  // At dining table
                    text: "This was the exact moment my taste buds finally grew up.",
                    inBackground: true  // Already in background
                }
            },
            {
                name: 'study',
                label: 'Adulthood',
                floorY: 630,
                memory: {
                    object: 'textbooks',
                    x: 750,  // At desk
                    text: "School and college were a dream... University? Let's just say we don't talk about that.",
                    inBackground: true  // Already in background
                }
            },
            {
                name: 'balcony',
                label: 'Transition',
                floorY: 620,
                memory: {
                    object: 'goggles',
                    x: 500,  // At small table with goggles
                    text: "I loved the water. I couldn't swim a stroke, but I loved it anyway.",
                    inBackground: true  // Already in background
                }
            }
        ];

        this.currentRoom = 0;
        this.roomWidth = 1280;  // Screen width for each room
    }

    create() {
        this.transitioning = false;
        this.isShowingBubble = false;

        // Load the current room
        this.loadRoom(this.currentRoom);

        // Fade in
        this.cameras.main.fadeIn(1000, 0, 0, 0);
    }

    loadRoom(roomIndex) {
        // Clear previous room elements if any
        if (this.roomContainer) {
            this.roomContainer.destroy();
        }
        // Clean up memory sprite and glows from previous room
        if (this.memorySprite) {
            this.memorySprite.destroy();
            this.memorySprite = null;
        }
        if (this.glowRing) {
            this.glowRing.destroy();
            this.glowRing = null;
        }
        if (this.glowSolid) {
            this.glowSolid.destroy();
            this.glowSolid = null;
        }

        const config = this.roomConfigs[roomIndex];
        this.currentRoom = roomIndex;
        this.floorY = config.floorY;

        // Create container for room elements
        this.roomContainer = this.add.container(0, 0);

        // Background - all real backgrounds are 2976x1440, scale to fit 1280x720
        const bgScale = 720 / 1440;  // 0.5
        const bg = this.add.image(0, 0, `room_${config.name}_real`)
            .setOrigin(0, 0)
            .setScale(bgScale)
            .setDepth(0);
        this.roomContainer.add(bg);

        // Room label
        const label = this.add.text(640, 30, config.label, {
            fontFamily: 'Georgia, serif',
            fontSize: '28px',
            color: '#ffffff',
            fontStyle: 'italic',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0.5, 0).setAlpha(0.8).setDepth(10);
        this.roomContainer.add(label);

        // Create player
        this.createPlayer();

        // Create memory object and glow for this room
        this.createMemoryForRoom(config);

        // Create UI elements
        this.createUI();

        // Create sister sprite (only visible in hallway)
        this.createSisterSprite();

        // Setup controls
        this.setupControls();

        // Create transition zones
        this.createTransitionZones();
    }

    createPlayer() {
        // Khadija - 360px tall (half of 720px screen = realistic human proportion)
        // A 360px character on 720px screen = 50% of screen height
        // This represents ~165cm (5'5") human
        this.idleScale = 0.303;   // 1186px source -> 360px
        this.walkScale = 0.408;   // 883px source -> 360px

        // Remove old player if exists
        if (this.player) {
            this.player.destroy();
        }

        this.player = this.physics.add.sprite(150, this.floorY, 'khadija', 'idle')
            .setDepth(5)
            .setScale(this.idleScale)
            .setOrigin(0.5, 1)
            .setCollideWorldBounds(false);  // We handle bounds manually

        this.player.body.setSize(400, 1000);
        this.player.body.setOffset(80, 180);
        this.player.play('khadija_idle');

        this.isWalking = false;
        this.facingRight = true;
    }

    createMemoryForRoom(config) {
        const memory = config.memory;

        // Create interaction zone (invisible)
        this.memoryZone = this.add.zone(memory.x, this.floorY - 50, 200, 200);
        this.physics.world.enable(this.memoryZone, Phaser.Physics.Arcade.STATIC_BODY);
        this.memoryZone.memoryData = memory;

        // Create sprite if not in background
        if (!memory.inBackground) {
            const scales = {
                'pillow_fort': 0.25  // 595px -> ~150px
            };
            const scale = scales[memory.object] || 0.25;

            this.memorySprite = this.add.image(memory.x, this.floorY, 'memory_objects', memory.object)
                .setDepth(2)
                .setScale(scale)
                .setOrigin(0.5, 1);
        }

        // Magical glow effect
        const glowY = this.floorY - 80;

        this.glowRing = this.add.image(memory.x, glowY, 'ui_elements', 'glow_ring')
            .setDepth(1)
            .setScale(0.12)
            .setVisible(false);

        this.glowSolid = this.add.image(memory.x, glowY, 'ui_elements', 'glow_solid')
            .setDepth(1)
            .setScale(0.06)
            .setVisible(false);

        // Pulsing animations
        this.tweens.add({
            targets: this.glowRing,
            scale: { from: 0.12, to: 0.18 },
            alpha: { from: 0.5, to: 0.15 },
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.tweens.add({
            targets: this.glowSolid,
            scale: { from: 0.06, to: 0.08 },
            alpha: { from: 0.8, to: 0.4 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    createUI() {
        // Cloud thought bubble - fully drawn with graphics (no sprite)
        this.cloudBubble = this.add.container(0, 0).setDepth(100).setAlpha(0);

        // Draw cloud bubble with graphics
        const cloud = this.add.graphics();

        // Cloud outline/shadow for depth
        cloud.fillStyle(0xcccccc, 0.3);
        cloud.fillEllipse(2, -93, 145, 85);

        // Main white cloud body - overlapping ellipses for cloud shape
        cloud.fillStyle(0xffffff, 1);
        cloud.fillEllipse(0, -95, 140, 80);       // Main center
        cloud.fillEllipse(-50, -85, 70, 55);      // Left lobe
        cloud.fillEllipse(50, -85, 70, 55);       // Right lobe
        cloud.fillEllipse(-25, -130, 60, 45);     // Top left bump
        cloud.fillEllipse(25, -125, 55, 40);      // Top right bump
        cloud.fillEllipse(0, -60, 90, 45);        // Bottom fill

        // Thought bubble tail (small circles leading down)
        cloud.fillEllipse(0, -25, 25, 20);
        cloud.fillEllipse(5, -5, 15, 12);
        cloud.fillEllipse(8, 8, 8, 6);

        // Subtle outline
        cloud.lineStyle(1, 0xaaaaaa, 0.5);
        cloud.strokeEllipse(0, -95, 140, 80);

        // Text sized to fit inside the cloud
        this.memoryText = this.add.text(0, -95, '', {
            fontFamily: 'Georgia, serif',
            fontSize: '13px',
            color: '#333333',
            fontStyle: 'italic',
            wordWrap: { width: 120 },
            align: 'center',
            lineSpacing: 2
        }).setOrigin(0.5, 0.5);

        this.cloudBubble.add([cloud, this.memoryText]);

        // Interaction prompt
        this.interactPrompt = this.add.text(640, 650, 'Press E or SPACE to interact', {
            fontFamily: 'Arial, sans-serif',
            fontSize: '18px',
            color: '#ffffff',
            backgroundColor: '#00000088',
            padding: { x: 15, y: 8 }
        }).setOrigin(0.5).setDepth(100).setAlpha(0);
    }

    createSisterSprite() {
        // Sister: 206px source -> 340px (slightly shorter than Khadija's 360px)
        const sisterScale = 1.65;

        this.sister = this.add.sprite(0, this.floorY, 'sister_scissors', 'sister')
            .setDepth(4)
            .setScale(sisterScale)
            .setOrigin(0.5, 1)
            .setAlpha(0)
            .setVisible(false);
    }

    setupControls() {
        // Clear old controls
        if (this.cursors) {
            this.input.keyboard.removeAllKeys();
        }

        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.interactKey.on('down', () => this.handleInteraction());
        this.spaceKey.on('down', () => this.handleInteraction());
    }

    createTransitionZones() {
        // Right edge - go to next room
        this.rightZone = this.add.zone(1250, 360, 60, 720);
        this.physics.world.enable(this.rightZone);
        this.rightZone.body.setAllowGravity(false);
        this.rightZone.body.moves = false;

        this.physics.add.overlap(this.player, this.rightZone, () => {
            if (!this.transitioning && !this.isShowingBubble) {
                this.transitionToNextRoom();
            }
        });
    }

    transitionToNextRoom() {
        this.transitioning = true;
        this.player.setVelocity(0);

        if (this.currentRoom >= this.roomConfigs.length - 1) {
            // Last room - go to park
            this.cameras.main.fadeOut(1500, 255, 255, 255);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('ParkScene');
            });
        } else {
            // Go to next room
            this.cameras.main.fadeOut(800, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.loadRoom(this.currentRoom + 1);
                this.player.setPosition(100, this.floorY);
                this.cameras.main.fadeIn(800, 0, 0, 0);
                this.transitioning = false;
            });
        }
    }

    handleInteraction() {
        if (this.nearMemory && !this.isShowingBubble) {
            this.showMemoryBubble(this.nearMemory);
        } else if (this.isShowingBubble) {
            this.hideMemoryBubble();
        }
    }

    showMemoryBubble(memoryData) {
        this.isShowingBubble = true;

        // Position to right of player
        this.cloudBubble.setPosition(this.player.x + 200, this.player.y - 180);
        this.memoryText.setText(memoryData.text);

        this.cloudBubble.setScale(0);
        this.tweens.add({
            targets: this.cloudBubble,
            alpha: 1,
            scale: 1,
            duration: 400,
            ease: 'Back.easeOut'
        });

        if (memoryData.hasSister) {
            this.showSister();
        }

        this.tweens.add({
            targets: this.interactPrompt,
            alpha: 0,
            duration: 200
        });
    }

    hideMemoryBubble() {
        this.tweens.add({
            targets: this.cloudBubble,
            alpha: 0,
            scale: 0.5,
            duration: 300,
            ease: 'Back.easeIn',
            onComplete: () => {
                this.isShowingBubble = false;
            }
        });

        if (this.sister.visible) {
            this.hideSister();
        }
    }

    showSister() {
        this.sister.setVisible(true);
        this.sister.setPosition(this.player.x - 200, this.floorY);
        this.sister.setFlipX(true);
        this.tweens.add({
            targets: this.sister,
            alpha: 1,
            x: this.player.x - 100,
            duration: 500,
            ease: 'Power2'
        });
    }

    hideSister() {
        this.tweens.add({
            targets: this.sister,
            alpha: 0,
            duration: 400,
            onComplete: () => {
                this.sister.setVisible(false);
            }
        });
    }

    update() {
        if (this.transitioning || this.isShowingBubble) {
            this.player.setVelocity(0);
            if (this.player.anims.currentAnim?.key !== 'khadija_idle') {
                this.player.play('khadija_idle');
                this.player.setScale(this.idleScale);
            }
            return;
        }

        // Movement
        const speed = 200;
        let moving = false;

        if (this.cursors.left.isDown || this.wasd.left.isDown) {
            this.player.setVelocityX(-speed);
            this.player.setFlipX(true);
            this.facingRight = false;
            moving = true;
        } else if (this.cursors.right.isDown || this.wasd.right.isDown) {
            this.player.setVelocityX(speed);
            this.player.setFlipX(false);
            this.facingRight = true;
            moving = true;
        } else {
            this.player.setVelocityX(0);
        }

        // Animation
        if (moving && !this.isWalking) {
            this.player.play('khadija_walk');
            this.player.setScale(this.walkScale);
            this.isWalking = true;
        } else if (!moving && this.isWalking) {
            this.player.play('khadija_idle');
            this.player.setScale(this.idleScale);
            this.isWalking = false;
        }

        // Keep player in bounds
        if (this.player.x < 50) this.player.x = 50;
        if (this.player.x > 1230) this.player.x = 1230;

        // Check memory proximity
        this.checkMemoryProximity();

        // Update bubble position
        if (this.isShowingBubble) {
            this.cloudBubble.setPosition(this.player.x + 200, this.player.y - 180);
        }
    }

    checkMemoryProximity() {
        const distance = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.memoryZone.x, this.memoryZone.y
        );

        if (distance < 150) {
            this.nearMemory = this.memoryZone.memoryData;
            this.glowRing.setVisible(true);
            this.glowSolid.setVisible(true);

            if (!this.isShowingBubble) {
                this.tweens.add({
                    targets: this.interactPrompt,
                    alpha: 1,
                    duration: 200
                });
            }
        } else {
            this.nearMemory = null;
            this.glowRing.setVisible(false);
            this.glowSolid.setVisible(false);

            if (!this.isShowingBubble) {
                this.tweens.add({
                    targets: this.interactPrompt,
                    alpha: 0,
                    duration: 200
                });
            }
        }
    }
}
