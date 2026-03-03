import Phaser from 'phaser';

export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        // Simple minimal loading indicator
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Just a simple loading text
        const loadingText = this.add.text(width / 2, height / 2, 'Loading...', {
            fontFamily: 'Georgia, serif',
            fontSize: '24px',
            color: '#888888'
        }).setOrigin(0.5);

        this.load.on('complete', () => {
            loadingText.destroy();
        });

        // Load all game assets
        this.loadAssets();
    }

    loadAssets() {
        // Load Khadija atlas with precise frame boundaries
        this.load.atlas(
            'khadija',
            'assets/sprites/khadija_spritesheet.png',
            'assets/sprites/khadija_atlas.json'
        );

        // Load Sister and Scissors atlas
        this.load.atlas(
            'sister_scissors',
            'assets/sprites/sister_scissors_sheet.png',
            'assets/sprites/sister_scissors_atlas.json'
        );

        // Load Haider atlas
        this.load.atlas(
            'haider',
            'assets/sprites/haider_spritesheet.png',
            'assets/sprites/haider_atlas.json'
        );

        // Load Memory Objects atlas
        this.load.atlas(
            'memory_objects',
            'assets/sprites/memory_objects.png',
            'assets/sprites/memory_objects_atlas.json'
        );

        // Load UI Elements atlas (cloud bubble, glows)
        this.load.atlas(
            'ui_elements',
            'assets/sprites/ui_elements.png',
            'assets/sprites/ui_elements_atlas.json'
        );

        // Load all real room backgrounds (2976x1440, scaled to 1280x720)
        this.load.image('room_bedroom_real', 'assets/backgrounds/room_bedroom.png');
        this.load.image('room_hallway_real', 'assets/backgrounds/room_hallway.png');
        this.load.image('room_dining_real', 'assets/backgrounds/room_dining.png');
        this.load.image('room_study_real', 'assets/backgrounds/room_study.png');
        this.load.image('room_balcony_real', 'assets/backgrounds/room_balcony.png');

        // Load parallax sky and park backgrounds
        this.load.image('parallax_sky_real', 'assets/backgrounds/parallax_sky.png');
        this.load.image('park_bg_real', 'assets/backgrounds/park_bg.png');

        // Load title screen
        this.load.image('title_screen', 'assets/backgrounds/title_screen.png');

        // Create other placeholder textures
        this.createPlaceholderTextures();
    }

    createPlaceholderTextures() {
        // All sprites now loaded from atlases:
        // - khadija, sister_scissors, haider (characters)
        // - memory_objects (pillow_fort, scissors, pulao, textbooks, goggles)
        // - ui_elements (cloud_bubble, glow_solid, glow_ring)

        // Room backgrounds (will be replaced with actual art)
        this.createRoomBackgrounds();
    }

    createRoomBackgrounds() {
        // Extended transitional rooms (5 rooms, each 1500px wide = 7500px total)
        const worldWidth = 7500;
        const roomWidth = 1500;
        const height = 720;
        const floorY = height - 150;

        // Floor texture
        const floorGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        floorGraphics.fillStyle(0x8b7355);
        floorGraphics.fillRect(0, 0, 200, 100);
        floorGraphics.lineStyle(1, 0x6b5344, 0.3);
        for (let i = 0; i < 10; i++) {
            floorGraphics.lineBetween(0, i * 10, 200, i * 10 + 5);
        }
        floorGraphics.generateTexture('floor_tile', 200, 100);
        floorGraphics.destroy();

        // === ROOM 1: CHILDHOOD BEDROOM (0-1500px) ===
        const bedroomGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Wall - soft pink gradient
        bedroomGraphics.fillStyle(0xfce4ec);
        bedroomGraphics.fillRect(0, 0, roomWidth, floorY);
        // Floor
        bedroomGraphics.fillStyle(0x8b7355);
        bedroomGraphics.fillRect(0, floorY, roomWidth, 150);
        // Entry door frame (left)
        bedroomGraphics.fillStyle(0x5d4037);
        bedroomGraphics.fillRect(0, 150, 25, floorY - 150);
        // Window with curtains (300-500px area)
        bedroomGraphics.fillStyle(0x87ceeb);
        bedroomGraphics.fillRect(350, 100, 150, 200);
        bedroomGraphics.fillStyle(0xf8bbd9);
        bedroomGraphics.fillRect(330, 80, 40, 240);
        bedroomGraphics.fillRect(480, 80, 40, 240);
        // Bed silhouette (600-900px area)
        bedroomGraphics.fillStyle(0xce93d8);
        bedroomGraphics.fillRect(600, floorY - 120, 280, 120);
        bedroomGraphics.fillStyle(0xf3e5f5);
        bedroomGraphics.fillRect(610, floorY - 150, 100, 50);
        // Toys on floor (200-350px)
        bedroomGraphics.fillStyle(0xff7043);
        bedroomGraphics.fillCircle(220, floorY - 20, 15);
        bedroomGraphics.fillStyle(0x42a5f5);
        bedroomGraphics.fillRect(260, floorY - 30, 25, 30);
        // Ceiling fan hint
        bedroomGraphics.fillStyle(0x9e9e9e);
        bedroomGraphics.fillRect(700, 20, 100, 8);
        // Child drawings on wall (1000-1200px)
        bedroomGraphics.fillStyle(0xffeb3b);
        bedroomGraphics.fillRect(1050, 180, 80, 60);
        bedroomGraphics.fillStyle(0x4caf50);
        bedroomGraphics.fillRect(1150, 200, 60, 50);
        // Exit door frame (right)
        bedroomGraphics.fillStyle(0x5d4037);
        bedroomGraphics.fillRect(roomWidth - 30, 120, 30, floorY - 120);
        bedroomGraphics.generateTexture('room_bedroom', roomWidth, height);
        bedroomGraphics.destroy();

        // === ROOM 2: ADOLESCENCE HALLWAY (1500-3000px) ===
        const hallwayGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Wall - lavender
        hallwayGraphics.fillStyle(0xe8eaf6);
        hallwayGraphics.fillRect(0, 0, roomWidth, floorY);
        // Floor - patterned tiles
        hallwayGraphics.fillStyle(0x8d6e63);
        hallwayGraphics.fillRect(0, floorY, roomWidth, 150);
        for (let x = 0; x < roomWidth; x += 100) {
            hallwayGraphics.fillStyle(0x6d4c41);
            hallwayGraphics.fillRect(x, floorY, 2, 150);
        }
        // Entry arch
        hallwayGraphics.fillStyle(0x5d4037);
        hallwayGraphics.fillRect(0, 100, 20, floorY - 100);
        // Photo frames on wall (200-600px)
        const framePositions = [150, 280, 420, 550];
        framePositions.forEach((fx, i) => {
            hallwayGraphics.fillStyle(0x8d6e63);
            hallwayGraphics.fillRect(fx, 150 + (i % 2) * 40, 80, 100);
            hallwayGraphics.fillStyle(0xd7ccc8);
            hallwayGraphics.fillRect(fx + 8, 158 + (i % 2) * 40, 64, 84);
        });
        // LARGE MIRROR (700-950px) - focal point
        hallwayGraphics.fillStyle(0x8d6e63);
        hallwayGraphics.fillRect(700, 100, 250, 350);
        hallwayGraphics.fillStyle(0xb3e5fc);
        hallwayGraphics.fillRect(720, 120, 210, 310);
        // Console table under mirror
        hallwayGraphics.fillStyle(0x5d4037);
        hallwayGraphics.fillRect(720, floorY - 80, 210, 80);
        // Coat hooks area (1000-1200px)
        hallwayGraphics.fillStyle(0x795548);
        hallwayGraphics.fillRect(1050, 200, 150, 15);
        // Hanging dupatta
        hallwayGraphics.fillStyle(0x9c27b0);
        hallwayGraphics.fillRect(1080, 215, 20, 150);
        hallwayGraphics.fillStyle(0xe91e63);
        hallwayGraphics.fillRect(1150, 215, 20, 130);
        // Clock
        hallwayGraphics.fillStyle(0xffffff);
        hallwayGraphics.fillCircle(1350, 180, 40);
        hallwayGraphics.lineStyle(3, 0x333333);
        hallwayGraphics.strokeCircle(1350, 180, 40);
        // Exit arch
        hallwayGraphics.fillStyle(0x5d4037);
        hallwayGraphics.fillRect(roomWidth - 25, 100, 25, floorY - 100);
        hallwayGraphics.generateTexture('room_hallway', roomWidth, height);
        hallwayGraphics.destroy();

        // === ROOM 3: TEENAGE DINING ROOM (3000-4500px) ===
        const diningGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Wall - warm cream
        diningGraphics.fillStyle(0xfff3e0);
        diningGraphics.fillRect(0, 0, roomWidth, floorY);
        // Floor
        diningGraphics.fillStyle(0x8b7355);
        diningGraphics.fillRect(0, floorY, roomWidth, 150);
        // Entry
        diningGraphics.fillStyle(0x5d4037);
        diningGraphics.fillRect(0, 120, 20, floorY - 120);
        // Kitchen glimpse (left side 50-250px)
        diningGraphics.fillStyle(0xffccbc);
        diningGraphics.fillRect(50, 150, 180, 300);
        diningGraphics.fillStyle(0x5d4037);
        diningGraphics.fillRect(50, 150, 180, 20);
        // Sideboard/cabinet (300-600px)
        diningGraphics.fillStyle(0x6d4c41);
        diningGraphics.fillRect(300, floorY - 200, 300, 200);
        diningGraphics.fillStyle(0xbcaaa4);
        diningGraphics.fillRect(320, floorY - 180, 120, 100);
        diningGraphics.fillRect(460, floorY - 180, 120, 100);
        // Dining table (700-1100px) - focal area
        diningGraphics.fillStyle(0x5d4037);
        diningGraphics.fillRect(700, floorY - 100, 400, 100);
        // Table legs
        diningGraphics.fillRect(720, floorY - 20, 20, 20);
        diningGraphics.fillRect(1060, floorY - 20, 20, 20);
        // Chairs
        diningGraphics.fillStyle(0x795548);
        diningGraphics.fillRect(650, floorY - 150, 40, 150);
        diningGraphics.fillRect(1110, floorY - 150, 40, 150);
        // Window (1200-1400px)
        diningGraphics.fillStyle(0x87ceeb);
        diningGraphics.fillRect(1200, 120, 180, 200);
        diningGraphics.fillStyle(0xffcc80);
        diningGraphics.fillRect(1180, 100, 30, 240);
        diningGraphics.fillRect(1370, 100, 30, 240);
        // Islamic calligraphy frame
        diningGraphics.fillStyle(0x8d6e63);
        diningGraphics.fillRect(900, 100, 120, 80);
        diningGraphics.fillStyle(0x4e342e);
        diningGraphics.fillRect(910, 110, 100, 60);
        // Exit
        diningGraphics.fillStyle(0x5d4037);
        diningGraphics.fillRect(roomWidth - 25, 120, 25, floorY - 120);
        diningGraphics.generateTexture('room_dining', roomWidth, height);
        diningGraphics.destroy();

        // === ROOM 4: ADULTHOOD STUDY (4500-6000px) ===
        const studyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Wall - mint
        studyGraphics.fillStyle(0xe0f2f1);
        studyGraphics.fillRect(0, 0, roomWidth, floorY);
        // Floor - carpet
        studyGraphics.fillStyle(0x5d4037);
        studyGraphics.fillRect(0, floorY, roomWidth, 150);
        studyGraphics.fillStyle(0x8e3e2c);
        studyGraphics.fillRect(100, floorY, roomWidth - 200, 150);
        // Entry
        studyGraphics.fillStyle(0x5d4037);
        studyGraphics.fillRect(0, 120, 20, floorY - 120);
        // BOOKSHELF (100-400px)
        studyGraphics.fillStyle(0x6d4c41);
        studyGraphics.fillRect(100, 80, 300, floorY - 80);
        // Book rows
        const shelfColors = [0x2e86ab, 0xa23b72, 0xf18f01, 0xc73e1d, 0x3b1f2b, 0x1b5e20];
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 6; col++) {
                studyGraphics.fillStyle(shelfColors[(row + col) % 6]);
                studyGraphics.fillRect(120 + col * 45, 100 + row * 90, 40, 70);
            }
        }
        // DESK (450-850px) - focal area
        studyGraphics.fillStyle(0x5d4037);
        studyGraphics.fillRect(450, floorY - 100, 400, 100);
        // Desk lamp
        studyGraphics.fillStyle(0x333333);
        studyGraphics.fillRect(500, floorY - 180, 10, 80);
        studyGraphics.fillStyle(0xffeb3b);
        studyGraphics.fillTriangle(470, floorY - 180, 540, floorY - 180, 505, floorY - 130);
        // Chair
        studyGraphics.fillStyle(0x424242);
        studyGraphics.fillRect(600, floorY - 180, 100, 180);
        // Papers on desk
        studyGraphics.fillStyle(0xffffff);
        studyGraphics.fillRect(700, floorY - 120, 60, 40);
        studyGraphics.fillRect(720, floorY - 130, 50, 40);
        // Corkboard/certificates (900-1200px)
        studyGraphics.fillStyle(0xd7ccc8);
        studyGraphics.fillRect(920, 120, 280, 200);
        studyGraphics.fillStyle(0xffffff);
        studyGraphics.fillRect(940, 140, 80, 60);
        studyGraphics.fillRect(1040, 150, 70, 50);
        studyGraphics.fillRect(1130, 140, 60, 70);
        studyGraphics.fillStyle(0xffeb3b);
        studyGraphics.fillRect(960, 220, 30, 30);
        studyGraphics.fillRect(1000, 230, 25, 25);
        // Window with night sky (1300-1450px)
        studyGraphics.fillStyle(0x1a237e);
        studyGraphics.fillRect(1280, 120, 170, 200);
        studyGraphics.fillStyle(0xffffff);
        studyGraphics.fillCircle(1320, 160, 5);
        studyGraphics.fillCircle(1380, 180, 4);
        studyGraphics.fillCircle(1400, 150, 3);
        // Exit
        studyGraphics.fillStyle(0x5d4037);
        studyGraphics.fillRect(roomWidth - 25, 120, 25, floorY - 120);
        studyGraphics.generateTexture('room_study', roomWidth, height);
        studyGraphics.destroy();

        // === ROOM 5: TRANSITION BALCONY (6000-7500px) ===
        const balconyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Indoor wall transitioning to sky
        balconyGraphics.fillStyle(0xe3f2fd);
        balconyGraphics.fillRect(0, 0, 400, floorY);
        // Sunset sky gradient
        balconyGraphics.fillStyle(0x87ceeb);
        balconyGraphics.fillRect(400, 0, 1100, 150);
        balconyGraphics.fillStyle(0xffb74d);
        balconyGraphics.fillRect(400, 150, 1100, 150);
        balconyGraphics.fillStyle(0xff7043);
        balconyGraphics.fillRect(400, 300, 1100, 150);
        balconyGraphics.fillStyle(0xef5350);
        balconyGraphics.fillRect(400, 450, 1100, floorY - 450);
        // Floor - terracotta tiles
        balconyGraphics.fillStyle(0xbf8b6e);
        balconyGraphics.fillRect(0, floorY, roomWidth, 150);
        // Entry glass door
        balconyGraphics.fillStyle(0x5d4037);
        balconyGraphics.fillRect(0, 100, 30, floorY - 100);
        balconyGraphics.fillStyle(0xb3e5fc, 0.5);
        balconyGraphics.fillRect(30, 120, 150, floorY - 140);
        // Curtain
        balconyGraphics.fillStyle(0xffffff, 0.7);
        balconyGraphics.fillRect(180, 100, 60, floorY - 100);
        // Seating area (300-600px) - goggles area
        balconyGraphics.fillStyle(0x8d6e63);
        balconyGraphics.fillRect(350, floorY - 120, 200, 120);
        balconyGraphics.fillStyle(0xbcaaa4);
        balconyGraphics.fillRect(360, floorY - 140, 80, 30);
        // Side table
        balconyGraphics.fillStyle(0x5d4037);
        balconyGraphics.fillRect(560, floorY - 80, 60, 80);
        // RAILING (600-1400px)
        balconyGraphics.fillStyle(0x424242);
        balconyGraphics.fillRect(600, floorY - 100, 800, 10);
        // Railing posts
        for (let x = 620; x < 1400; x += 80) {
            balconyGraphics.fillRect(x, floorY - 100, 8, 100);
        }
        // Potted plants
        balconyGraphics.fillStyle(0x5d4037);
        balconyGraphics.fillRect(650, floorY - 150, 50, 50);
        balconyGraphics.fillStyle(0x4caf50);
        balconyGraphics.fillCircle(675, floorY - 180, 40);
        balconyGraphics.fillStyle(0x5d4037);
        balconyGraphics.fillRect(900, floorY - 140, 40, 40);
        balconyGraphics.fillStyle(0x81c784);
        balconyGraphics.fillCircle(920, floorY - 160, 30);
        balconyGraphics.fillStyle(0x5d4037);
        balconyGraphics.fillRect(1100, floorY - 160, 60, 60);
        balconyGraphics.fillStyle(0x66bb6a);
        balconyGraphics.fillEllipse(1130, floorY - 200, 50, 60);
        // Distant cityscape silhouette
        balconyGraphics.fillStyle(0x37474f);
        balconyGraphics.fillRect(700, 250, 60, 200);
        balconyGraphics.fillRect(800, 300, 40, 150);
        balconyGraphics.fillRect(880, 280, 50, 170);
        balconyGraphics.fillRect(1000, 320, 70, 130);
        balconyGraphics.fillRect(1150, 290, 45, 160);
        // Birds
        balconyGraphics.fillStyle(0x333333);
        balconyGraphics.fillTriangle(1250, 150, 1260, 160, 1270, 150);
        balconyGraphics.fillTriangle(1300, 180, 1308, 188, 1316, 180);
        balconyGraphics.fillTriangle(1200, 200, 1206, 206, 1212, 200);
        // Bright exit (right side fades to white/golden)
        balconyGraphics.fillStyle(0xfffde7);
        balconyGraphics.fillRect(roomWidth - 100, 0, 100, height);
        balconyGraphics.generateTexture('room_balcony', roomWidth, height);
        balconyGraphics.destroy();

        // Parallax layer - sky with time progression
        const parallaxGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        const parallaxWidth = worldWidth * 0.5;
        // Morning sky (left) to sunset (right)
        parallaxGraphics.fillStyle(0x87ceeb);
        parallaxGraphics.fillRect(0, 0, parallaxWidth * 0.4, height);
        parallaxGraphics.fillStyle(0x64b5f6);
        parallaxGraphics.fillRect(parallaxWidth * 0.4, 0, parallaxWidth * 0.3, height);
        parallaxGraphics.fillStyle(0xffb74d);
        parallaxGraphics.fillRect(parallaxWidth * 0.7, 0, parallaxWidth * 0.3, height);
        // Clouds throughout
        parallaxGraphics.fillStyle(0xffffff, 0.8);
        for (let i = 0; i < 25; i++) {
            const x = Math.random() * parallaxWidth;
            const y = 50 + Math.random() * 200;
            parallaxGraphics.fillEllipse(x, y, 60 + Math.random() * 50, 25 + Math.random() * 20);
        }
        parallaxGraphics.generateTexture('parallax_sky', parallaxWidth, height);
        parallaxGraphics.destroy();

        // Park background for finale (2500px wide)
        const parkWidth = 2500;
        const parkGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        // Sky gradient - sunset
        parkGraphics.fillStyle(0x42a5f5);
        parkGraphics.fillRect(0, 0, parkWidth, 100);
        parkGraphics.fillStyle(0x64b5f6);
        parkGraphics.fillRect(0, 100, parkWidth, 80);
        parkGraphics.fillStyle(0xffb74d);
        parkGraphics.fillRect(0, 180, parkWidth, 100);
        parkGraphics.fillStyle(0xffa726);
        parkGraphics.fillRect(0, 280, parkWidth, 100);
        parkGraphics.fillStyle(0xff7043);
        parkGraphics.fillRect(0, 380, parkWidth, 80);
        // Sun
        parkGraphics.fillStyle(0xffeb3b);
        parkGraphics.fillCircle(parkWidth - 300, 300, 80);
        // Grass
        parkGraphics.fillStyle(0x7cb342);
        parkGraphics.fillRect(0, floorY - 30, parkWidth, height - floorY + 30);
        // Path
        parkGraphics.fillStyle(0xd4a574);
        parkGraphics.fillRect(0, floorY, parkWidth, 100);
        // Trees silhouettes
        parkGraphics.fillStyle(0x2e7d32);
        const treePositions = [100, 400, 700, 1100, 1500, 1900, 2300];
        treePositions.forEach((tx, i) => {
            const treeHeight = 180 + (i % 3) * 40;
            parkGraphics.fillTriangle(tx, floorY - treeHeight, tx - 60, floorY - 30, tx + 60, floorY - 30);
            parkGraphics.fillStyle(0x5d4037);
            parkGraphics.fillRect(tx - 12, floorY - 50, 24, 50);
            parkGraphics.fillStyle(0x2e7d32);
        });
        // Park benches
        parkGraphics.fillStyle(0x5d4037);
        parkGraphics.fillRect(550, floorY - 50, 80, 20);
        parkGraphics.fillRect(555, floorY - 30, 10, 30);
        parkGraphics.fillRect(615, floorY - 30, 10, 30);
        parkGraphics.fillRect(1600, floorY - 50, 80, 20);
        // Lamp posts
        parkGraphics.fillStyle(0x333333);
        parkGraphics.fillRect(300, floorY - 180, 8, 180);
        parkGraphics.fillStyle(0xffeb3b);
        parkGraphics.fillCircle(304, floorY - 190, 15);
        parkGraphics.fillStyle(0x333333);
        parkGraphics.fillRect(1300, floorY - 180, 8, 180);
        parkGraphics.fillStyle(0xffeb3b);
        parkGraphics.fillCircle(1304, floorY - 190, 15);
        // Birds in sky
        parkGraphics.fillStyle(0x333333);
        for (let b = 0; b < 8; b++) {
            const bx = 200 + b * 280;
            const by = 100 + (b % 3) * 60;
            parkGraphics.fillTriangle(bx, by, bx + 8, by + 6, bx + 16, by);
        }
        parkGraphics.generateTexture('park_bg', parkWidth, height);
        parkGraphics.destroy();
    }

    create() {
        // Set up Khadija animations from atlas
        this.anims.create({
            key: 'khadija_idle',
            frames: [{ key: 'khadija', frame: 'idle' }],
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'khadija_walk',
            frames: [
                { key: 'khadija', frame: 'walk_1' },
                { key: 'khadija', frame: 'walk_2' },
                { key: 'khadija', frame: 'walk_3' },
                { key: 'khadija', frame: 'walk_4' }
            ],
            frameRate: 8,
            repeat: -1
        });

        // Set up Haider animations from atlas
        this.anims.create({
            key: 'haider_idle',
            frames: [{ key: 'haider', frame: 'idle' }],
            frameRate: 1,
            repeat: 0
        });

        this.anims.create({
            key: 'haider_walk',
            frames: [
                { key: 'haider', frame: 'walk_1' },
                { key: 'haider', frame: 'walk_2' },
                { key: 'haider', frame: 'walk_3' },
                { key: 'haider', frame: 'walk_4' }
            ],
            frameRate: 8,
            repeat: -1
        });

        // Go straight to title screen
        this.scene.start('TitleScene');
    }
}
