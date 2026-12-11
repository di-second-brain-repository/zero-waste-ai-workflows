import Phaser from 'phaser';

export type SfxKey =
  | 'sfx_pickup'
  | 'sfx_drop'
  | 'sfx_complete'
  | 'sfx_risk_alarm'
  | 'sfx_error'
  | 'sfx_warning'
  | 'sfx_victory'
  | 'sfx_lockdown'
  | 'sfx_audit_chime';

export class LabAudioManager {
  private scene: Phaser.Scene;
  private bgm: Phaser.Sound.BaseSound | null = null;
  private muted: boolean = false;
  private unlocked: boolean = false;

  constructor(scene: Phaser.Scene, initialMuted: boolean) {
    this.scene = scene;
    this.muted = initialMuted;
    this.scene.sound.mute = this.muted;
  }

  public unlockAndStartBgm(): void {
    if (this.unlocked) {
      if (this.bgm && !this.bgm.isPlaying && !this.muted) {
        this.bgm.play();
      }
      return;
    }
    this.unlocked = true;
    try {
      const existing = this.scene.sound.get('bgm_lab');
      if (existing) {
        this.bgm = existing;
      } else if (this.scene.cache.audio.exists('bgm_lab')) {
        this.bgm = this.scene.sound.add('bgm_lab', {
          loop: true,
          volume: 0.28,
        });
      }
      if (this.bgm && !this.bgm.isPlaying) {
        this.bgm.play();
      }
    } catch {
      // Ignore autoplay lock errors in headless environments
    }
  }

  public playSfx(key: SfxKey, volume: number = 0.65): void {
    if (this.muted) return;
    try {
      if (this.scene.cache.audio.exists(key)) {
        this.scene.sound.play(key, { volume });
      }
    } catch {
      // Safe fallback
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.scene.sound.mute = muted;
    if (!muted && this.unlocked && this.bgm && !this.bgm.isPlaying) {
      try {
        this.bgm.play();
      } catch {
        // Ignore
      }
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public destroy(): void {
    if (this.bgm && this.bgm.isPlaying) {
      this.bgm.stop();
    }
    this.bgm = null;
  }
}
