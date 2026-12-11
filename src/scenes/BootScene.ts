import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    const { width, height } = this.scale;
    const cx = width / 2;
    const cy = height / 2;

    this.cameras.main.setBackgroundColor('#0F172A');

    const title = this.add
      .text(cx, cy - 34, 'TOKEN TRIAGE LAB', {
        fontFamily: '"Spectral", serif',
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#F5E6C8',
      })
      .setOrigin(0.5);

    const barBg = this.add.rectangle(cx, cy + 16, 280, 12, 0x1e293b).setOrigin(0.5);
    barBg.setStrokeStyle(1.5, 0x38bdf8, 0.85);
    const barFill = this.add.rectangle(cx - 138, cy + 16, 2, 8, 0x38bdf8).setOrigin(0, 0.5);

    this.load.on('progress', (val: number) => {
      barFill.width = Math.max(2, 276 * val);
    });

    this.load.on('complete', () => {
      title.destroy();
      barBg.destroy();
      barFill.destroy();
    });

    // Visual assets: modern night office background, CRT monitors, desk props, and office worker poses/sip animation
    this.load.image('office_desk_bg', 'assets/backgrounds/office_desk_bg.png');
    this.load.image('crt_local', 'assets/sprites/crt_local.png');
    this.load.image('crt_cloud', 'assets/sprites/crt_cloud.png');
    this.load.image('crt_frontier', 'assets/sprites/crt_frontier.png');
    this.load.image('crt_vault', 'assets/sprites/crt_vault.png');
    this.load.image('desk_mug', 'assets/sprites/desk_mug.png');
    this.load.image('desk_notes', 'assets/sprites/desk_notes.png');
    this.load.spritesheet('office_worker', 'assets/sprites/office_worker_sheet_2x2.png', {
      frameWidth: 1024,
      frameHeight: 1024,
    });
    this.load.spritesheet('office_worker_sip', 'assets/sprites/office_worker_sip_8x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });

    // Audio assets
    this.load.audio('bgm_lab', 'assets/audio/bgm_lab.mp3');
    this.load.audio('sfx_pickup', 'assets/audio/sfx_pickup.wav');
    this.load.audio('sfx_drop', 'assets/audio/sfx_drop.wav');
    this.load.audio('sfx_complete', 'assets/audio/sfx_complete.wav');
    this.load.audio('sfx_risk_alarm', 'assets/audio/sfx_risk_alarm.wav');
    this.load.audio('sfx_error', 'assets/audio/sfx_error.wav');
    this.load.audio('sfx_warning', 'assets/audio/sfx_warning.wav');
    this.load.audio('sfx_victory', 'assets/audio/sfx_victory.wav');
    this.load.audio('sfx_lockdown', 'assets/audio/sfx_lockdown.wav');
    this.load.audio('sfx_audit_chime', 'assets/audio/sfx_audit_chime.wav');
  }

  create(): void {
    this.scene.start('GameScene');
  }
}
