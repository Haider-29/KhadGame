import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Load minimal assets needed for the preloader
        // We'll create a simple loading bar programmatically
    }

    create() {
        // Set up any global game settings
        this.scale.refresh();

        // Transition to preloader
        this.scene.start('PreloadScene');
    }
}
