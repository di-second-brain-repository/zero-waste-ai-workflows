import Phaser from 'phaser';
import { LabAudioManager } from '../audio';
import { DEFAULT_SAVE, loadSaveData, persistSaveData, registerAutoSave } from '../platform';
import { buildShiftConfig, getMinTokensForTickets, STATIONS } from '../shifts';
import {
  GameOutcome,
  GameScreen,
  GameStateSnapshot,
  OutcomeReason,
  SaveData,
  ShiftConfig,
  StationConfig,
  StationId,
  TicketData,
} from '../types';

interface StationRuntime {
  config: StationConfig;
  x: number;
  y: number;
  w: number;
  h: number;
  container: Phaser.GameObjects.Container;
  bgRect: Phaser.GameObjects.Graphics;
  glowCircle: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  baseSpriteY: number;
  statusText: Phaser.GameObjects.Text;
  progressBg: Phaser.GameObjects.Rectangle;
  progressFill: Phaser.GameObjects.Rectangle;
  rateBg?: Phaser.GameObjects.Rectangle;
  rateFill?: Phaser.GameObjects.Rectangle;
  rateLabel?: Phaser.GameObjects.Text;
  lockOverlay?: Phaser.GameObjects.Rectangle;
  lockText?: Phaser.GameObjects.Text;
  auditLockOverlay: Phaser.GameObjects.Container;
  auditLockTimerText: Phaser.GameObjects.Text;
  auditWatchBadge?: Phaser.GameObjects.Container;
  activeTicket: TicketData | null;
  processElapsed: number;
  processDuration: number;
  rateHeat: number;
  cooldownRemaining: number;
  auditLockdownRemaining: number;
  stallRemaining: number;
  hovered: boolean;
}

interface TicketView {
  data: TicketData;
  slotIndex: number;
  homeX: number;
  homeY: number;
  w: number;
  h: number;
  container: Phaser.GameObjects.Container;
  cardBg: Phaser.GameObjects.Graphics;
  timerText?: Phaser.GameObjects.Text;
  modifierPill?: Phaser.GameObjects.Rectangle;
  dragging: boolean;
  dragStartX: number;
  dragStartY: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

type WorkerMood = 'idle' | 'reach' | 'stress' | 'relieved' | 'sip';

interface LayoutMetrics {
  w: number;
  h: number;
  compact: boolean;
  pad: number;
  hudH: number;
  inboxTop: number;
  inboxH: number;
  toastY: number;
  stationsTop: number;
  stationsH: number;
  cardW: number;
  cardH: number;
  workerColW: number;
  workerX: number;
  workerY: number;
  stationsAreaX: number;
  stationsAreaW: number;
  stationW: number;
  stationH: number;
}

const MAX_INBOX_SLOTS = 4;
const MAX_PRIVACY_STRIKES = 3;
const AUDIT_DURATION_SEC = 10.0;
const AUDIT_INTERVAL_SEC = 16.0;
const AUDIT_TICKET_CADENCE = 3;
const LOCKDOWN_NORMAL_SEC = 7.0;
const LOCKDOWN_AUDIT_SEC = 9.0;

// Modern night office palette constants
const COL_BG_HEX = '#0F172A';
const COL_LEDGER_FILL = 0x0f172a;
const COL_LEDGER_PANEL = 0x1e293b;
const COL_BRASS = 0x94a3b8;
const COL_PAPER = 0xf5e6c8;
const COL_PAPER_SELECTED = 0xfff7e2;
const COL_PAPER_SHADOW = 0x090d16;
const COL_INK_HEX = '#1E293B';
const COL_CREAM_HEX = '#F1F5F9';
const COL_MUTED_CREAM_HEX = '#94A3B8';

export class GameScene extends Phaser.Scene {
  private audio!: LabAudioManager;
  private saveData: SaveData = { ...DEFAULT_SAVE };
  private unsubscribeAutoSave: (() => void) | null = null;

  private screen: GameScreen = 'title';
  private paused: boolean = false;
  private currentShiftNumber: number = 1;
  private shiftConfig!: ShiftConfig;

  private tokens: number = 140;
  private maxTokens: number = 140;
  private score: number = 0;
  private lives: number = 1;
  private privacyStatus: 'secure' | 'warning' | 'breach' = 'secure';
  private privacyStrikes: number = 0;
  private auditActive: boolean = false;
  private auditTimeRemaining: number = 0;
  private auditCooldownTimer: number = AUDIT_INTERVAL_SEC;
  private ticketsUntilAudit: number = 2;
  private auditViolationOccurred: boolean = false;
  private outcomeReason: OutcomeReason | null = null;
  private ticketsProcessed: number = 0;
  private wastedTokens: number = 0;
  private errorCount: number = 0;

  private pendingQueue: TicketData[] = [];
  private inboxViews: TicketView[] = [];
  private selectedTicketId: number | null = null;
  private stations: Map<StationId, StationRuntime> = new Map();
  private refillTimer: number = 0;

  // Visual layers
  private bgImage!: Phaser.GameObjects.Image;
  private deskPropsContainer!: Phaser.GameObjects.Container;
  private ambientGfx!: Phaser.GameObjects.Graphics;
  private tetherGfx!: Phaser.GameObjects.Graphics;
  private alertFlashRect!: Phaser.GameObjects.Rectangle;
  private dustMotes: DustMote[] = [];

  // Office worker character
  private workerContainer!: Phaser.GameObjects.Container;
  private workerSprite!: Phaser.GameObjects.Sprite;
  private workerBubbleContainer!: Phaser.GameObjects.Container;
  private workerBubbleBg!: Phaser.GameObjects.Graphics;
  private workerBubbleText!: Phaser.GameObjects.Text;
  private workerMood: WorkerMood = 'idle';
  private workerMoodTimer: number = 0;
  private workerBubbleTimer: number = 0;
  private workerBaseY: number = 0;
  private workerBaseScale: number = 1;
  private workerSipScale: number = 1;

  // HUD objects
  private hudContainer!: Phaser.GameObjects.Container;
  private hudShiftText!: Phaser.GameObjects.Text;
  private hudScoreText!: Phaser.GameObjects.Text;
  private hudTokenText!: Phaser.GameObjects.Text;
  private hudTokenBarFill!: Phaser.GameObjects.Rectangle;
  private hudTokenBarMaxW: number = 150;
  private hudPrivacyIcon!: Phaser.GameObjects.Graphics;
  private hudPrivacyText!: Phaser.GameObjects.Text;
  private hudQueueText!: Phaser.GameObjects.Text;
  private hudMuteText!: Phaser.GameObjects.Text;

  // Inbox frame, Audit Checkpoint banner & Toast
  private boardContainer!: Phaser.GameObjects.Container;
  private inboxHeaderText!: Phaser.GameObjects.Text;
  private auditBannerContainer!: Phaser.GameObjects.Container;
  private auditBannerBg!: Phaser.GameObjects.Graphics;
  private auditBannerText!: Phaser.GameObjects.Text;
  private toastContainer!: Phaser.GameObjects.Container;
  private toastBg!: Phaser.GameObjects.Rectangle;
  private toastText!: Phaser.GameObjects.Text;
  private toastTimer: number = 0;

  // Overlays
  private titleOverlay: Phaser.GameObjects.Container | null = null;
  private resultOverlay: Phaser.GameObjects.Container | null = null;
  private helpOverlay: Phaser.GameObjects.Container | null = null;

  private layout!: LayoutMetrics;
  private onResizeBound: ((gameSize: Phaser.Structs.Size) => void) | null = null;
  private pulseClock: number = 0;

  constructor() {
    super('GameScene');
  }

  init(): void {
    this.screen = 'title';
    this.paused = false;
    this.selectedTicketId = null;
    this.outcomeReason = null;
    this.privacyStatus = 'secure';
    this.privacyStrikes = 0;
    this.auditActive = false;
    this.auditTimeRemaining = 0;
    this.auditCooldownTimer = AUDIT_INTERVAL_SEC;
    this.ticketsUntilAudit = 2;
    this.auditViolationOccurred = false;
    this.inboxViews = [];
    this.stations.clear();
    this.dustMotes = [];
    this.workerMood = 'idle';
    this.workerMoodTimer = 0;
    this.workerBubbleTimer = 0;
    this.titleOverlay = null;
    this.resultOverlay = null;
    this.helpOverlay = null;
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COL_BG_HEX);
    this.audio = new LabAudioManager(this, this.saveData.muted);

    // Hydrate saved state asynchronously without blocking boot
    loadSaveData().then((loaded) => {
      if (!this.scene || !this.scene.isActive()) return;
      this.saveData = loaded;
      this.audio.setMuted(loaded.muted);
      if (this.hudMuteText && this.hudMuteText.active) {
        this.hudMuteText.setText(loaded.muted ? 'MUTED' : 'AUDIO');
      }
    });

    this.unsubscribeAutoSave = registerAutoSave(() => this.saveData);

    // Unlock WebAudio on first user gesture
    this.input.once('pointerdown', () => {
      this.audio.unlockAndStartBgm();
    });
    this.input.keyboard?.once('keydown', () => {
      this.audio.unlockAndStartBgm();
    });

    this.layout = this.computeLayout(this.scale.width, this.scale.height);
    this.shiftConfig = buildShiftConfig(this.currentShiftNumber);
    this.tokens = this.shiftConfig.tokenBudget;
    this.maxTokens = this.shiftConfig.tokenBudget;
    this.pendingQueue = [...this.shiftConfig.tickets];

    // Background wooden office desk & ambient lamp dust motes
    this.bgImage = this.add.image(this.layout.w / 2, this.layout.h / 2, 'office_desk_bg').setDepth(0);
    this.fitBackground();

    this.deskPropsContainer = this.add.container(0, 0).setDepth(4);
    this.ambientGfx = this.add.graphics().setDepth(6);
    this.boardContainer = this.add.container(0, 0).setDepth(10);
    this.workerContainer = this.add.container(0, 0).setDepth(24);
    this.hudContainer = this.add.container(0, 0).setDepth(40);
    this.tetherGfx = this.add.graphics().setDepth(150);

    this.alertFlashRect = this.add
      .rectangle(this.layout.w / 2, this.layout.h / 2, this.layout.w, this.layout.h, 0xdc2626, 0)
      .setDepth(260);

    if (!this.anims.exists('clerk_sip')) {
      this.anims.create({
        key: 'clerk_sip',
        frames: this.anims.generateFrameNumbers('office_worker_sip', { start: 0, end: 27 }),
        frameRate: 10,
        repeat: 0,
      });
    }

    this.buildDeskProps();
    this.buildHud();
    this.buildBoardChrome();
    this.buildWorkerCharacter();
    this.buildStations();
    this.buildToast();
    this.buildTitleOverlay();

    this.bindKeyboardShortcuts();

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.handleResize(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
        this.onResizeBound = null;
      }
      if (this.unsubscribeAutoSave) {
        this.unsubscribeAutoSave();
        this.unsubscribeAutoSave = null;
      }
      this.audio?.destroy();
    });

    this.registerWindowGameHandle();
    this.seedDustMotes();
  }

  private computeLayout(w: number, h: number): LayoutMetrics {
    const compact = w < 900 || h < 560;
    const pad = compact ? 10 : 18;
    const hudH = compact ? 54 : 64;
    const inboxTop = pad + hudH + (compact ? 8 : 12);
    const usableH = h - inboxTop - pad;
    const inboxH = Math.max(146, Math.min(212, Math.floor(usableH * 0.39)));
    const toastY = inboxTop + inboxH + (compact ? 17 : 21);
    const stationsTop = toastY + (compact ? 17 : 21);
    const stationsH = Math.max(170, h - stationsTop - pad);

    const innerW = w - pad * 2;
    const cardGap = compact ? 8 : 14;
    const cardW = Math.min(248, Math.floor((innerW - cardGap * (MAX_INBOX_SLOTS - 1) - 24) / MAX_INBOX_SLOTS));
    const cardH = Math.max(112, inboxH - (compact ? 34 : 42));

    // Reserve left column of the lower desk for our exhausted office worker
    const workerColW = Math.max(118, Math.min(compact ? 142 : 206, Math.floor(innerW * 0.175)));
    const workerX = pad + workerColW / 2;

    const workerGap = compact ? 8 : 16;
    const stationsAreaX = pad + workerColW + workerGap;
    const stationsAreaW = Math.max(300, innerW - workerColW - workerGap);

    const stationCount = this.shiftConfig ? this.shiftConfig.stationIds.length : 3;
    const stGap = compact ? 8 : 14;
    const stationW = Math.min(315, Math.floor((stationsAreaW - stGap * (stationCount - 1)) / stationCount));
    const stationH = Math.min(286, stationsH);

    // Align worker vertically with the CRT monitor row
    const workerY = stationsTop + stationH / 2;

    return {
      w,
      h,
      compact,
      pad,
      hudH,
      inboxTop,
      inboxH,
      toastY,
      stationsTop,
      stationsH,
      cardW,
      cardH,
      workerColW,
      workerX,
      workerY,
      stationsAreaX,
      stationsAreaW,
      stationW,
      stationH,
    };
  }

  private fitBackground(): void {
    const { w, h } = this.layout;
    this.bgImage.setPosition(w / 2, h / 2);
    const tex = this.textures.get('office_desk_bg').getSourceImage();
    const scale = Math.max(w / tex.width, h / tex.height);
    this.bgImage.setScale(scale);
    this.bgImage.setAlpha(1);
  }

  private buildDeskProps(): void {
    this.deskPropsContainer.removeAll(true);
    const { w, h, pad, compact } = this.layout;

    // Subtle cool night-office recessed ceiling ambient glow
    const officeGlow = this.add.graphics();
    officeGlow.fillStyle(0x38bdf8, 0.04);
    officeGlow.fillCircle(w * 0.5, pad + 80, Math.min(w, h) * 0.52);
    officeGlow.fillStyle(0xf59e0b, 0.03);
    officeGlow.fillCircle(pad + 90, h - pad - 90, Math.min(w, h) * 0.36);
    this.deskPropsContainer.add(officeGlow);

    // Subtle sticky notes & coffee mug tucked in unobstructed outer desk corners
    if (!compact) {
      const notes = this.add
        .image(w - pad - 42, h - pad - 34, 'desk_notes')
        .setScale(0.3)
        .setAngle(-7)
        .setAlpha(0.88);
      const mug = this.add
        .image(w - pad - 104, h - pad - 30, 'desk_mug')
        .setScale(0.24)
        .setAlpha(0.92);
      this.deskPropsContainer.add([notes, mug]);
    }
  }

  private buildWorkerCharacter(): void {
    this.workerContainer.removeAll(true);
    const { workerColW, workerX, workerY, stationH, compact } = this.layout;

    this.workerContainer.setPosition(workerX, workerY);

    // Sleek modern dark-slate workstation pad under clerk, flush with CRT monitor pads
    const matW = workerColW - 4;
    const matH = stationH;
    const mat = this.add.graphics();
    mat.fillStyle(0x0f172a, 0.82);
    mat.fillRoundedRect(-matW / 2, -matH / 2, matW, matH, 12);
    mat.lineStyle(1.5, COL_BRASS, 0.55);
    mat.strokeRoundedRect(-matW / 2, -matH / 2, matW, matH, 12);

    // Desk nameplate below worker
    const plaqueW = Math.min(matW - 14, compact ? 112 : 154);
    const plaqueH = compact ? 20 : 24;
    const plaqueY = matH / 2 - (compact ? 18 : 22);
    const plaque = this.add
      .rectangle(0, plaqueY, plaqueW, plaqueH, 0x1e293b, 0.96)
      .setStrokeStyle(1.5, 0x64748b, 0.85);
    const plaqueText = this.add
      .text(0, plaqueY, 'NIGHT SHIFT CLERK', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '9px' : '10px',
        fontStyle: 'bold',
        color: '#E2E8F0',
      })
      .setOrigin(0.5);

    // Worker sprite: bottom-center anchored (0.5, 1) with 1:1 opaque body height scale matching
    // office_worker (1024x1024 cell, opaque height 512px) vs office_worker_sip (512x512 cell, opaque height 371px)
    const targetSize = Math.min(matW * 0.94, matH * 0.72, compact ? 132 : 186);
    this.workerBaseScale = targetSize / 512;
    this.workerSipScale = targetSize / 371;
    this.workerBaseY = plaqueY - plaqueH / 2 - (compact ? 6 : 10);

    this.workerSprite = this.add
      .sprite(0, this.workerBaseY, 'office_worker', 0)
      .setScale(this.workerBaseScale)
      .setOrigin(0.5, 1);

    this.workerSprite.on('animationcomplete-clerk_sip', () => {
      if (this.workerMood !== 'sip') return;
      if (this.screen === 'playing') {
        this.workerMood = 'idle';
        this.workerMoodTimer = 0;
        this.applyWorkerFrame();
      } else if (this.screen === 'gameover' && this.outcomeReason === 'victory') {
        this.workerMood = 'relieved';
        this.workerMoodTimer = 0;
        this.applyWorkerFrame();
      }
    });

    // Comic speech/reaction bubble (hidden by default)
    this.workerBubbleContainer = this.add.container(0, -matH / 2 + (compact ? 16 : 20)).setAlpha(0);
    this.workerBubbleBg = this.add.graphics();
    this.workerBubbleText = this.add
      .text(0, 0, '', {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? '10px' : '11px',
        fontStyle: 'bold',
        color: COL_INK_HEX,
        align: 'center',
      })
      .setOrigin(0.5);
    this.workerBubbleContainer.add([this.workerBubbleBg, this.workerBubbleText]);

    this.workerContainer.add([mat, this.workerSprite, plaque, plaqueText, this.workerBubbleContainer]);
    this.applyWorkerFrame();
  }

  private setWorkerMood(mood: WorkerMood, durationSec: number = 1.2, caption?: string): void {
    this.workerMood = mood;
    this.workerMoodTimer = mood === 'sip' ? Math.max(2.85, durationSec) : durationSec;
    this.applyWorkerFrame();

    if (this.workerSprite && this.workerSprite.active && mood !== 'sip') {
      this.tweens.killTweensOf(this.workerSprite);
      const targetScale = this.workerBaseScale;
      this.workerSprite.setScale(targetScale * 1.06);
      this.tweens.add({
        targets: this.workerSprite,
        scaleX: targetScale,
        scaleY: targetScale,
        duration: 180,
        ease: 'Back.easeOut',
      });
    }

    if (caption && this.workerBubbleContainer && this.workerBubbleText) {
      this.workerBubbleText.setText(caption);
      const bw = Math.max(76, Math.min(this.layout.workerColW - 10, this.workerBubbleText.width + 18));
      const bh = 22;
      this.workerBubbleBg.clear();
      this.workerBubbleBg.fillStyle(0xfef3c7, 0.97);
      this.workerBubbleBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 7);
      this.workerBubbleBg.lineStyle(1.5, 0x334155, 0.85);
      this.workerBubbleBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 7);
      this.workerBubbleContainer.setAlpha(1);
      this.workerBubbleTimer = Math.max(1.5, durationSec);
    }
  }

  private applyWorkerFrame(): void {
    if (!this.workerSprite || !this.workerSprite.active) return;
    if (this.workerMood === 'sip') {
      this.tweens.killTweensOf(this.workerSprite);
      this.workerSprite.setTexture('office_worker_sip', 0);
      this.workerSprite.setScale(this.workerSipScale);
      this.workerSprite.play('clerk_sip', true);
      return;
    }

    this.workerSprite.stop();
    const frameMap: Record<Exclude<WorkerMood, 'sip'>, number> = {
      idle: 0,
      reach: 1,
      stress: 2,
      relieved: 3,
    };
    this.workerSprite.setTexture('office_worker', frameMap[this.workerMood]);
    this.workerSprite.setScale(this.workerBaseScale);
  }

  private spawnFlyingPacket(targetX: number, targetY: number, accentColor: number): void {
    const startX = this.layout.workerX + this.layout.workerColW * 0.25;
    const startY = this.layout.workerY - 12;

    const pkt = this.add.container(startX, startY).setDepth(190);
    const gfx = this.add.graphics();
    gfx.fillStyle(COL_PAPER, 1);
    gfx.fillRoundedRect(-16, -12, 32, 24, 3);
    gfx.fillStyle(accentColor, 0.9);
    gfx.fillRoundedRect(-16, -16, 14, 5, 2);
    gfx.lineStyle(1.5, 0x451a03, 0.9);
    gfx.strokeRoundedRect(-16, -12, 32, 24, 3);
    pkt.add(gfx);

    this.tweens.add({
      targets: pkt,
      x: targetX,
      y: targetY - 10,
      angle: 14,
      scaleX: 0.45,
      scaleY: 0.45,
      alpha: 0.2,
      duration: 240,
      ease: 'Cubic.easeInOut',
      onComplete: () => pkt.destroy(true),
    });
  }

  private buildHud(): void {
    this.hudContainer.removeAll(true);
    const { w, pad, hudH, compact } = this.layout;
    const barW = w - pad * 2;
    const cy = pad + hudH / 2;

    // Warm dark walnut & brass-trimmed desk ledger bar
    const bg = this.add.graphics();
    bg.fillStyle(COL_LEDGER_FILL, 0.95);
    bg.fillRoundedRect(pad, pad, barW, hudH, 10);
    bg.lineStyle(2, COL_BRASS, 0.65);
    bg.strokeRoundedRect(pad, pad, barW, hudH, 10);
    // Subtle top brass highlight
    bg.lineStyle(1, 0xfde68a, 0.22);
    bg.lineBetween(pad + 12, pad + 2, pad + barW - 12, pad + 2);
    this.hudContainer.add(bg);

    const fontSmall = compact ? '11px' : '13px';
    const fontVal = compact ? '15px' : '18px';

    // 1. Shift & Score (Left)
    const leftX = pad + (compact ? 12 : 18);
    this.hudShiftText = this.add
      .text(leftX, cy - (compact ? 11 : 13), `SHIFT ${String(this.currentShiftNumber).padStart(2, '0')}`, {
        fontFamily: '"Spectral", serif',
        fontSize: fontVal,
        fontStyle: 'bold',
        color: '#F5C469',
      })
      .setOrigin(0, 0.5);

    this.hudScoreText = this.add
      .text(leftX, cy + (compact ? 11 : 13), `SCORE ${this.score}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: fontSmall,
        fontStyle: 'bold',
        color: COL_CREAM_HEX,
      })
      .setOrigin(0, 0.5);

    this.hudContainer.add([this.hudShiftText, this.hudScoreText]);

    // 2. Daily Token Budget (Center-Left)
    const tokenX = pad + barW * (compact ? 0.21 : 0.22);
    const barMaxW = Math.max(92, Math.min(205, Math.floor(barW * 0.20)));
    this.hudTokenBarMaxW = barMaxW;

    const tokenLabel = this.add
      .text(tokenX, cy - (compact ? 12 : 14), 'DAILY TOKEN BUDGET', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '9px' : '11px',
        fontStyle: 'bold',
        color: COL_MUTED_CREAM_HEX,
      })
      .setOrigin(0, 0.5);

    const tokenBarBg = this.add
      .rectangle(tokenX, cy + 5, barMaxW, compact ? 10 : 12, 0x090e1a)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1, COL_BRASS, 0.6);

    this.hudTokenBarFill = this.add
      .rectangle(tokenX + 1, cy + 5, barMaxW - 2, compact ? 8 : 10, 0xf59e0b)
      .setOrigin(0, 0.5);

    this.hudTokenText = this.add
      .text(tokenX + barMaxW + 8, cy + 5, `${this.tokens}/${this.maxTokens}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '12px' : '14px',
        fontStyle: 'bold',
        color: '#FBBF24',
      })
      .setOrigin(0, 0.5);

    this.hudContainer.add([tokenLabel, tokenBarBg, this.hudTokenBarFill, this.hudTokenText]);

    // 3. Privacy Shield Status (Center-Right)
    const privX = pad + barW * (compact ? 0.56 : 0.55);
    this.hudPrivacyIcon = this.add.graphics();
    this.drawPrivacyShield(privX, cy, this.privacyStatus);

    const privTitle = this.add
      .text(privX + 20, cy - (compact ? 11 : 13), 'PRIVACY SHIELD', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '9px' : '11px',
        fontStyle: 'bold',
        color: COL_MUTED_CREAM_HEX,
      })
      .setOrigin(0, 0.5);

    this.hudPrivacyText = this.add
      .text(privX + 20, cy + (compact ? 9 : 11), 'SECURE', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '12px' : '14px',
        fontStyle: 'bold',
        color: '#34D399',
      })
      .setOrigin(0, 0.5);

    this.hudContainer.add([this.hudPrivacyIcon, privTitle, this.hudPrivacyText]);

    // 4. Tickets Left & Audio/Help Controls (Right)
    const rightEdge = pad + barW - (compact ? 10 : 16);

    // Help '?' button
    const helpBtnW = compact ? 30 : 34;
    const helpBtnX = rightEdge - helpBtnW / 2;
    const helpBg = this.add
      .rectangle(helpBtnX, cy, helpBtnW, compact ? 30 : 34, 0x1e293b)
      .setStrokeStyle(1.5, COL_BRASS, 0.85)
      .setInteractive({ useHandCursor: true });
    const helpTxt = this.add
      .text(helpBtnX, cy, '?', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '15px' : '17px',
        fontStyle: 'bold',
        color: '#E2E8F0',
      })
      .setOrigin(0.5);
    helpBg.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('sfx_pickup', 0.45);
      this.toggleHelpOverlay();
    });
    this.hudContainer.add([helpBg, helpTxt]);

    // Audio Mute button
    const muteBtnW = compact ? 54 : 66;
    const muteBtnX = helpBtnX - helpBtnW / 2 - muteBtnW / 2 - 8;
    const muteBg = this.add
      .rectangle(muteBtnX, cy, muteBtnW, compact ? 30 : 34, 0x1e293b)
      .setStrokeStyle(1.5, COL_BRASS, 0.7)
      .setInteractive({ useHandCursor: true });
    this.hudMuteText = this.add
      .text(muteBtnX, cy, this.audio.isMuted() ? 'MUTED' : 'AUDIO', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '10px' : '11px',
        fontStyle: 'bold',
        color: this.audio.isMuted() ? '#94A3B8' : '#E2E8F0',
      })
      .setOrigin(0.5);
    muteBg.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      const nowMuted = this.audio.toggleMute();
      this.saveData.muted = nowMuted;
      persistSaveData(this.saveData);
      this.hudMuteText.setText(nowMuted ? 'MUTED' : 'AUDIO');
      this.hudMuteText.setColor(nowMuted ? '#94A3B8' : '#E2E8F0');
    });
    this.hudContainer.add([muteBg, this.hudMuteText]);

    // Queue counter
    const queueX = muteBtnX - muteBtnW / 2 - (compact ? 12 : 18);
    const queueLabel = this.add
      .text(queueX, cy - (compact ? 11 : 13), 'TICKETS LEFT', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '9px' : '11px',
        fontStyle: 'bold',
        color: COL_MUTED_CREAM_HEX,
      })
      .setOrigin(1, 0.5);

    this.hudQueueText = this.add
      .text(queueX, cy + (compact ? 9 : 11), `${this.getTicketsLeft()}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '15px' : '18px',
        fontStyle: 'bold',
        color: COL_CREAM_HEX,
      })
      .setOrigin(1, 0.5);

    this.hudContainer.add([queueLabel, this.hudQueueText]);
    this.refreshHud();
  }

  private drawPrivacyShield(cx: number, cy: number, status: 'secure' | 'warning' | 'breach'): void {
    const g = this.hudPrivacyIcon;
    g.clear();
    const color =
      status === 'breach'
        ? 0xef4444
        : status === 'warning' || this.auditActive
          ? 0xf59e0b
          : 0x34d399;
    g.fillStyle(color, 0.22);
    g.lineStyle(2, color, 1);
    g.beginPath();
    g.moveTo(cx, cy - 13);
    g.lineTo(cx + 11, cy - 8);
    g.lineTo(cx + 9, cy + 5);
    g.lineTo(cx, cy + 13);
    g.lineTo(cx - 9, cy + 5);
    g.lineTo(cx - 11, cy - 8);
    g.closePath();
    g.fillPath();
    g.strokePath();

    g.lineStyle(2.2, color, 1);
    if (status === 'secure') {
      g.beginPath();
      g.moveTo(cx - 4.5, cy);
      g.lineTo(cx - 1, cy + 4);
      g.lineTo(cx + 5.5, cy - 4);
      g.strokePath();
    } else if (status === 'warning') {
      g.beginPath();
      g.moveTo(cx, cy - 6);
      g.lineTo(cx, cy + 1.5);
      g.strokePath();
      g.fillStyle(color, 1);
      g.fillCircle(cx, cy + 5.5, 1.5);
    } else {
      g.beginPath();
      g.moveTo(cx - 4.5, cy - 4.5);
      g.lineTo(cx + 4.5, cy + 4.5);
      g.moveTo(cx + 4.5, cy - 4.5);
      g.lineTo(cx - 4.5, cy + 4.5);
      g.strokePath();
    }
  }

  private buildBoardChrome(): void {
    this.boardContainer.removeAll(true);
    const { w, pad, inboxTop, inboxH, compact } = this.layout;
    const trayW = w - pad * 2;

    // Sleek dark-slate inbox tray with recessed interior
    const gfx = this.add.graphics();
    gfx.fillStyle(0x0f172a, 0.8);
    gfx.fillRoundedRect(pad, inboxTop, trayW, inboxH, 12);
    gfx.lineStyle(2, 0x475569, 0.78);
    gfx.strokeRoundedRect(pad, inboxTop, trayW, inboxH, 12);

    // Subtle paper tray slot outlines
    for (let i = 0; i < MAX_INBOX_SLOTS; i++) {
      const pos = this.getInboxSlotPosition(i);
      gfx.lineStyle(1, COL_BRASS, 0.22);
      gfx.strokeRoundedRect(
        pos.x - this.layout.cardW / 2,
        pos.y - this.layout.cardH / 2,
        this.layout.cardW,
        this.layout.cardH,
        6
      );
    }

    const headerY = inboxTop + (compact ? 13 : 15);
    this.inboxHeaderText = this.add
      .text(
        pad + 14,
        headerY,
        compact
          ? 'JOB PACK INBOX • DRAG OR TAP PACK'
          : 'JOB PACK INBOX  •  DRAG MANILA PACK TO CRT MONITOR (OR TAP PACK THEN MONITOR)',
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '9px' : '11px',
          fontStyle: 'bold',
          color: '#CBD5E1',
        }
      )
      .setOrigin(0, 0.5);

    // Right-aligned Compliance Audit Checkpoint badge in the inbox header
    this.auditBannerContainer = this.add.container(pad + trayW - 12, headerY);
    this.auditBannerBg = this.add.graphics();
    this.auditBannerText = this.add
      .text(-8, 0, '', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '9px' : '10px',
        fontStyle: 'bold',
        color: '#94A3B8',
      })
      .setOrigin(1, 0.5);
    this.auditBannerContainer.add([this.auditBannerBg, this.auditBannerText]);

    this.boardContainer.add([gfx, this.inboxHeaderText, this.auditBannerContainer]);
    this.refreshAuditBanner();
  }

  private refreshAuditBanner(): void {
    if (!this.auditBannerBg || !this.auditBannerText || !this.auditBannerText.active) return;
    const { compact } = this.layout;
    const pillH = compact ? 18 : 20;

    if (this.auditActive) {
      const label = compact
        ? `● AUDIT ACTIVE • ${this.auditTimeRemaining.toFixed(1)}s`
        : `● COMPLIANCE AUDIT ACTIVE • ${this.auditTimeRemaining.toFixed(1)}s`;
      this.auditBannerText.setText(label);
      this.auditBannerText.setColor('#FEF3C7');
      const pillW = Math.ceil(this.auditBannerText.width + 16);
      this.auditBannerBg.clear();
      this.auditBannerBg.fillStyle(0x9a3412, 0.92);
      this.auditBannerBg.fillRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
      this.auditBannerBg.lineStyle(1.5, 0xf59e0b, 1);
      this.auditBannerBg.strokeRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
    } else {
      const label = compact
        ? `NEXT AUDIT: ${this.ticketsUntilAudit} PKTS`
        : `COMPLIANCE CHECKPOINT IN ${this.ticketsUntilAudit} PKT${this.ticketsUntilAudit === 1 ? '' : 'S'}`;
      this.auditBannerText.setText(label);
      this.auditBannerText.setColor('#94A3B8');
      const pillW = Math.ceil(this.auditBannerText.width + 16);
      this.auditBannerBg.clear();
      this.auditBannerBg.fillStyle(0x1e293b, 0.9);
      this.auditBannerBg.fillRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
      this.auditBannerBg.lineStyle(1, 0x475569, 0.75);
      this.auditBannerBg.strokeRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
    }
  }

  private getInboxSlotPosition(slotIndex: number): { x: number; y: number } {
    const { w, inboxTop, inboxH, cardW, compact } = this.layout;
    const gap = compact ? 8 : 14;
    const totalW = cardW * MAX_INBOX_SLOTS + gap * (MAX_INBOX_SLOTS - 1);
    const startX = (w - totalW) / 2 + cardW / 2;
    const headerOffset = compact ? 23 : 27;
    const centerY = inboxTop + headerOffset + (inboxH - headerOffset) / 2;
    return {
      x: startX + slotIndex * (cardW + gap),
      y: centerY,
    };
  }

  private buildToast(): void {
    if (this.toastContainer) {
      this.toastContainer.destroy(true);
    }
    const { w, toastY, compact } = this.layout;
    this.toastContainer = this.add.container(w / 2, toastY).setDepth(60);
    const pillW = Math.min(w - 36, compact ? 470 : 620);
    this.toastBg = this.add
      .rectangle(0, 0, pillW, compact ? 24 : 28, 0x0f172a, 0.94)
      .setStrokeStyle(1.5, COL_BRASS, 0.75);
    this.toastText = this.add
      .text(0, 0, 'NIGHT SHIFT ONLINE — SORT PAPER JOB PACKS INTO THE RIGHT CRT MONITORS', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '10px' : '12px',
        fontStyle: 'bold',
        color: COL_CREAM_HEX,
      })
      .setOrigin(0.5);
    this.toastContainer.add([this.toastBg, this.toastText]);
  }

  private showToast(message: string, colorHex: string = '#F5D08A', borderHex: number = COL_BRASS): void {
    if (!this.toastText || !this.toastBg) return;
    this.toastText.setText(message);
    this.toastText.setColor(colorHex);
    const minPillW = Math.min(this.layout.w - 36, this.layout.compact ? 470 : 620);
    const fitW = Math.min(this.layout.w - 28, Math.max(minPillW, Math.ceil(this.toastText.width + 32)));
    this.toastBg.setSize(fitW, this.toastBg.height);
    this.toastBg.setStrokeStyle(1.5, borderHex, 0.95);
    this.toastTimer = 3.2;
    this.tweens.killTweensOf(this.toastContainer);
    this.toastContainer.setScale(0.96);
    this.tweens.add({
      targets: this.toastContainer,
      scaleX: 1,
      scaleY: 1,
      duration: 140,
      ease: 'Back.easeOut',
    });
  }

  private buildStations(): void {
    this.stations.forEach((st) => st.container.destroy(true));
    this.stations.clear();

    const ids = this.shiftConfig.stationIds;
    const count = ids.length;
    const { stationsAreaX, stationsAreaW, stationsTop, stationW, stationH, compact } = this.layout;
    const gap = compact ? 8 : 14;
    const totalW = stationW * count + gap * (count - 1);
    const startX = stationsAreaX + (stationsAreaW - totalW) / 2 + stationW / 2;
    const cy = stationsTop + stationH / 2;

    ids.forEach((id, idx) => {
      const cfg = STATIONS[id];
      const sx = startX + idx * (stationW + gap);
      const container = this.add.container(sx, cy).setDepth(20);

      const bgRect = this.add.graphics();
      const spriteSize = cfg.hasRateLimit
        ? Math.min(stationW * 0.48, stationH * 0.35, compact ? 78 : 104)
        : Math.min(stationW * 0.56, stationH * 0.44, compact ? 92 : 128);
      const spriteScale = spriteSize / 320; // CRT body is ~318px inside 512x512 POT canvas

      const baseSpriteY = cfg.hasRateLimit ? -stationH * 0.14 : -stationH * 0.03;

      // Subtle CRT phosphor screen glow halo behind the monitor
      const glowCircle = this.add
        .circle(0, baseSpriteY, spriteSize * 0.58, cfg.accentColor, 0.14)
        .setBlendMode(Phaser.BlendModes.ADD);

      const sprite = this.add.image(0, baseSpriteY, cfg.spriteKey).setScale(spriteScale);

      // Monitor Name + Tier/Cost/Speed brass bezel header
      const nameText = this.add
        .text(0, -stationH / 2 + (compact ? 15 : 19), `${cfg.name}`, {
          fontFamily: '"Spectral", serif',
          fontSize: compact ? '14px' : '17px',
          fontStyle: 'bold',
          color: COL_CREAM_HEX,
        })
        .setOrigin(0.5);

      const tierText = this.add
        .text(
          0,
          -stationH / 2 + (compact ? 31 : 37),
          `${cfg.tierLabel} • ${cfg.tokenCost === 0 ? '0 TOK' : `${cfg.tokenCost} TOK`} • ${cfg.speedLabel}`,
          {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? '9px' : '10px',
            fontStyle: 'bold',
            color: cfg.accentHex,
          }
        )
        .setOrigin(0.5);

      const capText = this.add
        .text(0, stationH / 2 - (compact ? 45 : 51), cfg.capabilitySummary, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '9px' : '10px',
          fontStyle: 'bold',
          color: '#E5CFA8',
        })
        .setOrigin(0.5);

      // LED processing bar
      const barW = stationW - (compact ? 20 : 30);
      const progY = stationH / 2 - (compact ? 15 : 18);
      const progressBg = this.add
        .rectangle(0, progY, barW, compact ? 10 : 12, 0x090e1a)
        .setStrokeStyle(1, 0x475569);
      const progressFill = this.add
        .rectangle(-barW / 2 + 1, progY, 0, compact ? 8 : 10, cfg.accentColor)
        .setOrigin(0, 0.5);

      const statusText = this.add
        .text(0, progY - (compact ? 14 : 16), 'READY — DROP PACK', {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '9px' : '10px',
          fontStyle: 'bold',
          color: '#94A3B8',
        })
        .setOrigin(0.5);

      container.add([bgRect, glowCircle, sprite, nameText, tierText, capText, progressBg, progressFill, statusText]);

      // Compliance Audit Lockdown overlay (red/amber hazard plate + padlock icon + countdown)
      const auditLockOverlay = this.add.container(0, 0).setVisible(false);
      const lockGfx = this.add.graphics();
      const lw = stationW - 6;
      const lh = stationH - 6;
      lockGfx.fillStyle(0x450a0a, 0.88);
      lockGfx.fillRoundedRect(-lw / 2, -lh / 2, lw, lh, 10);
      // Subtle top & bottom amber hazard stripes
      lockGfx.fillStyle(0xf59e0b, 0.25);
      lockGfx.fillRoundedRect(-lw / 2 + 4, -lh / 2 + 4, lw - 8, 10, 3);
      lockGfx.fillRoundedRect(-lw / 2 + 4, lh / 2 - 14, lw - 8, 10, 3);
      lockGfx.lineStyle(2.5, 0xf59e0b, 0.95);
      lockGfx.strokeRoundedRect(-lw / 2, -lh / 2, lw, lh, 10);

      // Drawn padlock icon centered above text
      const lockCy = -28;
      lockGfx.lineStyle(3.5, 0xfde68a, 1);
      lockGfx.beginPath();
      lockGfx.arc(0, lockCy - 10, 10, Math.PI, 0, false);
      lockGfx.strokePath();
      lockGfx.fillStyle(0xf59e0b, 1);
      lockGfx.fillRoundedRect(-15, lockCy - 10, 30, 24, 5);
      lockGfx.lineStyle(2, 0x78350f, 1);
      lockGfx.strokeRoundedRect(-15, lockCy - 10, 30, 24, 5);
      // Keyhole
      lockGfx.fillStyle(0x450a0a, 1);
      lockGfx.fillCircle(0, lockCy, 3.2);
      lockGfx.fillRect(-1.5, lockCy + 1, 3, 7);

      const auditLockHeader = this.add
        .text(0, 4, 'AUDIT LOCKDOWN', {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '12px' : '14px',
          fontStyle: 'bold',
          color: '#FDE68A',
        })
        .setOrigin(0.5);

      const auditLockTimerText = this.add
        .text(0, 27, '7.0s', {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '18px' : '22px',
          fontStyle: 'bold',
          color: '#FECACA',
        })
        .setOrigin(0.5);

      const auditLockSub = this.add
        .text(0, 48, 'PRIVATE DATA VIOLATION', {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '8px' : '9px',
          fontStyle: 'bold',
          color: '#FCA5A5',
        })
        .setOrigin(0.5);

      auditLockOverlay.add([lockGfx, auditLockHeader, auditLockTimerText, auditLockSub]);

      // Cloud-only "AUDIT WATCH" badge shown when a Compliance Audit Checkpoint is active
      let auditWatchBadge: Phaser.GameObjects.Container | undefined;
      if (cfg.isCloud) {
        auditWatchBadge = this.add
          .container(stationW / 2 - 10, -stationH / 2 + (compact ? 15 : 18))
          .setVisible(this.auditActive);
        const badgeBg = this.add
          .rectangle(-24, 0, compact ? 46 : 52, compact ? 15 : 17, 0x9a3412, 0.96)
          .setStrokeStyle(1.2, 0xf59e0b, 1);
        const badgeTxt = this.add
          .text(-24, 0, 'AUDIT', {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? '8px' : '9px',
            fontStyle: 'bold',
            color: '#FEF3C7',
          })
          .setOrigin(0.5);
        auditWatchBadge.add([badgeBg, badgeTxt]);
      }

      const runtime: StationRuntime = {
        config: cfg,
        x: sx,
        y: cy,
        w: stationW,
        h: stationH,
        container,
        bgRect,
        glowCircle,
        sprite,
        baseSpriteY,
        statusText,
        progressBg,
        progressFill,
        auditLockOverlay,
        auditLockTimerText,
        auditWatchBadge,
        activeTicket: null,
        processElapsed: 0,
        processDuration: cfg.processTimeSec,
        rateHeat: 0,
        cooldownRemaining: 0,
        auditLockdownRemaining: 0,
        stallRemaining: 0,
        hovered: false,
      };

      // Rate limit meter for Free Cloud API
      if (cfg.hasRateLimit) {
        const rateY = stationH / 2 - (compact ? 64 : 73);
        const rateW = barW * 0.84;
        const rateLabel = this.add
          .text(-rateW / 2, rateY - 9, 'RATE LIMIT', {
            fontFamily: '"Space Mono", monospace',
            fontSize: '9px',
            fontStyle: 'bold',
            color: '#94A3B8',
          })
          .setOrigin(0, 0.5);
        const rateBg = this.add
          .rectangle(0, rateY + 2, rateW, 7, 0x090e1a)
          .setStrokeStyle(1, 0x475569);
        const rateFill = this.add
          .rectangle(-rateW / 2 + 1, rateY + 2, 0, 5, 0x38bdf8)
          .setOrigin(0, 0.5);

        const lockOverlay = this.add
          .rectangle(0, 0, stationW - 4, stationH - 4, 0x7f1d1d, 0.78)
          .setVisible(false);
        const lockText = this.add
          .text(0, 0, 'RATE LIMITED\n0.0s', {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? '13px' : '16px',
            fontStyle: 'bold',
            color: '#FECACA',
            align: 'center',
          })
          .setOrigin(0.5)
          .setVisible(false);

        container.add([rateLabel, rateBg, rateFill, lockOverlay, lockText]);
        runtime.rateLabel = rateLabel;
        runtime.rateBg = rateBg;
        runtime.rateFill = rateFill;
        runtime.lockOverlay = lockOverlay;
        runtime.lockText = lockText;
      }

      if (auditWatchBadge) {
        container.add(auditWatchBadge);
      }
      container.add(auditLockOverlay);

      // Click-to-route hit zone (tap-pack-then-tap-monitor)
      const hitZone = this.add
        .rectangle(0, 0, stationW, stationH, 0x000000, 0)
        .setInteractive({ useHandCursor: true });
      hitZone.on('pointerdown', () => {
        if (this.screen !== 'playing' || this.paused) return;
        if (this.selectedTicketId !== null) {
          this.attemptRouteTicket(this.selectedTicketId, id);
        }
      });
      hitZone.on('pointerover', () => {
        if (this.selectedTicketId !== null) {
          runtime.hovered = true;
          this.drawStationChrome(runtime);
        }
      });
      hitZone.on('pointerout', () => {
        runtime.hovered = false;
        this.drawStationChrome(runtime);
      });
      container.add(hitZone);

      this.drawStationChrome(runtime);
      this.stations.set(id, runtime);
    });
  }

  private drawStationChrome(st: StationRuntime): void {
    const g = st.bgRect;
    g.clear();
    const hw = st.w / 2;
    const hh = st.h / 2;

    const isAuditLocked = st.auditLockdownRemaining > 0;
    const isLocked = isAuditLocked || st.cooldownRemaining > 0 || st.stallRemaining > 0;
    const isAuditWatched = this.auditActive && st.config.isCloud && !isLocked;
    const isBusy = st.activeTicket !== null;
    const borderColor = isLocked
      ? 0xef4444
      : st.hovered
        ? 0xfef08a
        : isAuditWatched
          ? 0xf59e0b
          : isBusy
            ? st.config.accentColor
            : COL_BRASS;
    const borderAlpha = isLocked ? 0.95 : st.hovered ? 1 : isAuditWatched ? 0.9 : isBusy ? 0.95 : 0.48;
    const lineW = isAuditLocked ? 2.8 : st.hovered ? 3 : isAuditWatched || isBusy ? 2.5 : 1.5;

    // Sleek dark-slate workstation pad beneath each CRT monitor
    g.fillStyle(st.hovered && !isLocked ? 0x1e293b : 0x0f172a, 0.86);
    g.fillRoundedRect(-hw, -hh, st.w, st.h, 12);
    g.lineStyle(lineW, borderColor, borderAlpha);
    g.strokeRoundedRect(-hw, -hh, st.w, st.h, 12);

    // Top phosphor/status indicator bar
    g.fillStyle(isAuditLocked ? 0xf59e0b : isLocked ? 0xef4444 : st.config.accentColor, 0.92);
    g.fillRoundedRect(-hw + 16, -hh, st.w - 32, 4, 2);
  }

  private startShift(shiftNum: number): void {
    this.audio.unlockAndStartBgm();
    this.destroyOverlays();

    this.currentShiftNumber = Math.max(1, shiftNum);
    this.shiftConfig = buildShiftConfig(this.currentShiftNumber);
    this.screen = 'playing';
    this.paused = false;

    this.tokens = this.shiftConfig.tokenBudget;
    this.maxTokens = this.shiftConfig.tokenBudget;
    this.score = 0;
    this.lives = 1;
    this.privacyStatus = 'secure';
    this.privacyStrikes = 0;
    this.auditActive = false;
    this.auditTimeRemaining = 0;
    this.auditCooldownTimer = AUDIT_INTERVAL_SEC;
    this.ticketsUntilAudit = 2;
    this.auditViolationOccurred = false;
    this.outcomeReason = null;
    this.ticketsProcessed = 0;
    this.wastedTokens = 0;
    this.errorCount = 0;
    this.selectedTicketId = null;
    this.refillTimer = 0;

    // Clear old inbox cards
    this.inboxViews.forEach((v) => v.container.destroy(true));
    this.inboxViews = [];
    this.pendingQueue = [...this.shiftConfig.tickets];

    this.layout = this.computeLayout(this.scale.width, this.scale.height);
    this.buildDeskProps();
    this.buildBoardChrome();
    this.buildWorkerCharacter();
    this.buildStations();
    this.buildHud();
    this.buildToast();

    this.setWorkerMood('idle', 0, 'Clocked in...');

    // Deal initial 4 job packs
    this.refillInbox(true);
    this.refreshHud();
    this.showToast(
      `${this.shiftConfig.name} — ${this.shiftConfig.subtitle}`,
      '#F5D08A',
      COL_BRASS
    );
  }

  private refillInbox(initial: boolean = false): void {
    const occupied = new Set(this.inboxViews.map((v) => v.slotIndex));
    let spawnedUrgent = false;

    for (let slot = 0; slot < MAX_INBOX_SLOTS; slot++) {
      if (occupied.has(slot)) continue;
      if (this.pendingQueue.length === 0) break;

      const nextTicket = this.pendingQueue.shift()!;
      const view = this.createTicketCard(nextTicket, slot);
      this.inboxViews.push(view);

      // Paper slide-in entrance
      view.container.setPosition(view.homeX, view.homeY - 30);
      view.container.setAlpha(0);
      this.tweens.add({
        targets: view.container,
        y: view.homeY,
        alpha: 1,
        duration: 240,
        delay: initial ? slot * 70 : 0,
        ease: 'Cubic.easeOut',
      });

      if (nextTicket.urgent) {
        spawnedUrgent = true;
      }
      if (nextTicket.modifier === 'emergency_bug' && !initial) {
        this.showToast(
          `⚡ EMERGENCY BUG ${nextTicket.code}! ROUTE BEFORE ${(nextTicket.timeRemainingSec ?? 18).toFixed(0)}s TIMER EXPIRES!`,
          '#FCA5A5',
          0xef4444
        );
      }
      if (!initial) {
        break;
      }
    }

    if (spawnedUrgent) {
      this.audio.playSfx('sfx_risk_alarm', 0.52);
    }
    this.refreshHud();
  }

  private createTicketCard(data: TicketData, slotIndex: number): TicketView {
    const pos = this.getInboxSlotPosition(slotIndex);
    const { cardW, cardH, compact } = this.layout;

    const container = this.add.container(pos.x, pos.y).setDepth(30);
    const cardBg = this.add.graphics();

    const view: TicketView = {
      data,
      slotIndex,
      homeX: pos.x,
      homeY: pos.y,
      w: cardW,
      h: cardH,
      container,
      cardBg,
      dragging: false,
      dragStartX: 0,
      dragStartY: 0,
    };

    this.drawTicketCardBg(view, false);

    // Work Order Code (printed on manila folder tab) + Job Title
    const topY = -cardH / 2 + (compact ? 11 : 13);
    const codeTxt = this.add
      .text(-cardW / 2 + 10, topY, data.code, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '10px' : '11px',
        fontStyle: 'bold',
        color:
          data.modifier === 'emergency_bug'
            ? '#B91C1C'
            : data.modifier === 'multi_audit'
              ? '#4338CA'
              : data.urgent
                ? '#B91C1C'
                : '#5C3A21',
      })
      .setOrigin(0, 0.5);

    let topRightTag: Phaser.GameObjects.Text | null = null;
    if (data.modifier === 'emergency_bug') {
      const rem = data.timeRemainingSec ?? data.deadlineSec ?? 20;
      topRightTag = this.add
        .text(cardW / 2 - 10, topY, `⏱ ${rem.toFixed(1)}s`, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '9px' : '10px',
          fontStyle: 'bold',
          color: '#DC2626',
        })
        .setOrigin(1, 0.5);
      view.timerText = topRightTag;
    } else if (data.modifier === 'multi_audit') {
      topRightTag = this.add
        .text(cardW / 2 - 10, topY, `STEP ${data.auditStep ?? 1}/2`, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '8px' : '9px',
          fontStyle: 'bold',
          color: data.auditStep === 2 ? '#B45309' : '#4338CA',
        })
        .setOrigin(1, 0.5);
    } else if (data.urgent) {
      topRightTag = this.add
        .text(cardW / 2 - 10, topY, 'URGENT', {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '8px' : '9px',
          fontStyle: 'bold',
          color: '#B91C1C',
        })
        .setOrigin(1, 0.5);
    }

    const titleTxt = this.add
      .text(-cardW / 2 + 10, topY + (compact ? 15 : 18), data.title, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? '11px' : '13px',
        fontStyle: 'bold',
        color: COL_INK_HEX,
        wordWrap: { width: cardW - 20 },
      })
      .setOrigin(0, 0.5);

    container.add([cardBg, codeTxt, titleTxt]);
    if (topRightTag) container.add(topRightTag);

    // Build badge list: optional Special Modifier Banner + 3 Stamped Property Tags
    const badgeW = cardW - 18;
    const badges: Array<{ label: string; bg: number; stroke: number; textHex: string; isModifier?: boolean }> = [];

    if (data.modifier === 'multi_audit') {
      const step = data.auditStep ?? 1;
      const step1Lbl = data.auditStep1Label ?? 'LOCAL/CLOUD';
      const step2Lbl = data.auditStep2Label ?? 'FRONTIER';
      if (step === 1) {
        badges.push({
          label: `★ 1/2: ${step1Lbl} → ${step2Lbl}`,
          bg: 0xe0e7ff,
          stroke: 0x4338ca,
          textHex: '#312E81',
          isModifier: true,
        });
      } else {
        badges.push({
          label: `★ 2/2: SEND TO ${step2Lbl}`,
          bg: 0xfef3c7,
          stroke: 0xd97706,
          textHex: '#92400E',
          isModifier: true,
        });
      }
    } else if (data.modifier === 'emergency_bug') {
      const targetHint = data.privacy === 'Private' ? 'VAULT' : 'FRONTIER';
      badges.push({
        label: `⚡ EMERGENCY → ${targetHint}`,
        bg: 0xfee2e2,
        stroke: 0xdc2626,
        textHex: '#991B1B',
        isModifier: true,
      });
    }

    badges.push(
      data.complexity === 'Exception'
        ? { label: '◆ EXCEPTION', bg: 0xfef3c7, stroke: 0xb45309, textHex: '#92400E' }
        : { label: '● STANDARD', bg: 0xe0e7ff, stroke: 0x3b82f6, textHex: '#1E40AF' },
      data.privacy === 'Private'
        ? { label: '■ PRIVATE / SENSITIVE', bg: 0xd1fae5, stroke: 0x047857, textHex: '#065F46' }
        : { label: '○ PUBLIC / SAFE', bg: 0xe0f2fe, stroke: 0x0284c7, textHex: '#075985' },
      data.risk === 'High'
        ? { label: '▲ HIGH RISK', bg: 0xfee2e2, stroke: 0xb91c1c, textHex: '#991B1B' }
        : { label: '▽ LOW RISK', bg: 0xe7e5e4, stroke: 0x78716c, textHex: '#44403C' }
    );

    // Dynamically fit 3 or 4 pills cleanly inside cardH without clipping
    const pillsTop = topY + (compact ? 27 : 32);
    const pillsBottom = cardH / 2 - (compact ? 6 : 8);
    const availH = Math.max(54, pillsBottom - pillsTop);
    const count = badges.length;
    const badgeGap = availH / count;
    const badgeH = Math.max(14, Math.min(compact ? 18 : 22, badgeGap - 3));
    const badgeFontSize = count === 4 ? (compact ? '8px' : '9px') : compact ? '9px' : '10px';

    badges.forEach((b, i) => {
      const by = pillsTop + badgeGap * (i + 0.5);
      const pill = this.add
        .rectangle(0, by, badgeW, badgeH, b.bg, 0.96)
        .setStrokeStyle(b.isModifier ? 1.6 : 1.2, b.stroke, 0.9);
      const txt = this.add
        .text(0, by, b.label, {
          fontFamily: '"Space Mono", monospace',
          fontSize: badgeFontSize,
          fontStyle: 'bold',
          color: b.textHex,
        })
        .setOrigin(0.5);
      if (b.isModifier) {
        view.modifierPill = pill;
      }
      container.add([pill, txt]);
    });

    // Interactive drag & click-to-select
    container.setSize(cardW, cardH);
    container.setInteractive({ draggable: true, useHandCursor: true });

    container.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.paused) return;
      this.audio.unlockAndStartBgm();
      view.dragStartX = pointer.x;
      view.dragStartY = pointer.y;
    });

    container.on('dragstart', () => {
      if (this.screen !== 'playing' || this.paused) return;
      view.dragging = true;
      this.selectedTicketId = data.id;
      this.refreshTicketSelections();
      this.audio.playSfx('sfx_pickup', 0.55);
      this.setWorkerMood('reach', 0.8);
      container.setDepth(200);
      this.tweens.killTweensOf(container);
      container.setScale(1.05);
      container.setAngle(-1.5);
    });

    container.on('drag', (_pointer: Phaser.Input.Pointer, dragX: number, dragY: number) => {
      if (!view.dragging) return;
      container.setPosition(dragX, dragY);
      this.updateHoverStation(dragX, dragY);
      this.drawTether(dragX, dragY);
    });

    container.on('dragend', (pointer: Phaser.Input.Pointer) => {
      if (!view.dragging) return;
      view.dragging = false;
      this.tetherGfx.clear();
      container.setScale(1);
      container.setAngle(0);

      const movedDist = Phaser.Math.Distance.Between(view.dragStartX, view.dragStartY, pointer.x, pointer.y);
      const targetStation = this.findStationAt(container.x, container.y);
      this.clearStationHover();

      if (targetStation) {
        const routed = this.attemptRouteTicket(data.id, targetStation.config.id);
        if (routed) return;
      } else if (movedDist < 12) {
        this.selectedTicketId = data.id;
        this.refreshTicketSelections();
        this.showToast(`SELECTED ${data.code} (${data.title}) — TAP A CRT MONITOR`, '#F5D08A', COL_BRASS);
      }

      // Spring back to inbox home
      container.setDepth(30);
      this.tweens.add({
        targets: container,
        x: view.homeX,
        y: view.homeY,
        duration: 190,
        ease: 'Back.easeOut',
      });
    });

    // Pure click without triggering drag threshold
    container.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.paused || view.dragging) return;
      const movedDist = Phaser.Math.Distance.Between(view.dragStartX, view.dragStartY, pointer.x, pointer.y);
      if (movedDist < 12) {
        this.selectedTicketId = this.selectedTicketId === data.id ? null : data.id;
        this.audio.playSfx('sfx_pickup', 0.45);
        this.refreshTicketSelections();
      }
    });

    return view;
  }

  private drawTicketCardBg(view: TicketView, selected: boolean): void {
    const g = view.cardBg;
    g.clear();
    const hw = view.w / 2;
    const hh = view.h / 2;

    const topStripe =
      view.data.modifier === 'emergency_bug'
        ? 0xdc2626
        : view.data.modifier === 'multi_audit'
          ? view.data.auditStep === 2
            ? 0xd97706
            : 0x4f46e5
          : view.data.risk === 'High'
            ? 0xdc2626
            : view.data.complexity === 'Exception'
              ? 0xd97706
              : view.data.privacy === 'Private'
                ? 0x059669
                : 0x0284c7;

    // Paper drop shadow
    g.fillStyle(COL_PAPER_SHADOW, 0.45);
    g.fillRoundedRect(-hw + 3, -hh + 4, view.w, view.h, 6);

    // Manila folder body
    g.fillStyle(selected ? COL_PAPER_SELECTED : COL_PAPER, 0.99);
    g.fillRoundedRect(-hw, -hh, view.w, view.h, 6);

    // Subtle top manila folder tab accent
    g.fillStyle(selected ? 0xfef3c7 : 0xebd4a7, 1);
    g.fillRoundedRect(-hw + 2, -hh + 1, Math.min(78, view.w * 0.42), 18, { tl: 5, tr: 5, bl: 0, br: 0 });

    // Subtle horizontal ledger lines
    g.lineStyle(1, 0xd6bfa0, 0.55);
    g.lineBetween(-hw + 8, -hh + 20, hw - 8, -hh + 20);

    // Crisp ink border (or golden highlight when selected)
    const borderCol = selected
      ? 0xf59e0b
      : view.data.modifier === 'emergency_bug'
        ? 0xdc2626
        : view.data.modifier === 'multi_audit'
          ? 0x4f46e5
          : 0x6b4f35;
    g.lineStyle(selected ? 2.5 : view.data.modifier ? 2 : 1.5, borderCol, selected ? 1 : 0.9);
    g.strokeRoundedRect(-hw, -hh, view.w, view.h, 6);

    // Left urgency/category color bar
    g.fillStyle(topStripe, 0.95);
    g.fillRoundedRect(-hw, -hh + 6, 4, view.h - 12, 2);
  }

  private refreshTicketSelections(): void {
    for (const v of this.inboxViews) {
      this.drawTicketCardBg(v, this.selectedTicketId === v.data.id);
    }
  }

  private findStationAt(x: number, y: number): StationRuntime | null {
    for (const st of this.stations.values()) {
      if (
        x >= st.x - st.w / 2 - 10 &&
        x <= st.x + st.w / 2 + 10 &&
        y >= st.y - st.h / 2 - 10 &&
        y <= st.y + st.h / 2 + 10
      ) {
        return st;
      }
    }
    return null;
  }

  private updateHoverStation(x: number, y: number): void {
    const target = this.findStationAt(x, y);
    for (const st of this.stations.values()) {
      const nextHover = st === target;
      if (st.hovered !== nextHover) {
        st.hovered = nextHover;
        this.drawStationChrome(st);
      }
    }
  }

  private clearStationHover(): void {
    for (const st of this.stations.values()) {
      if (st.hovered) {
        st.hovered = false;
        this.drawStationChrome(st);
      }
    }
  }

  private drawTether(fromX: number, fromY: number): void {
    this.tetherGfx.clear();
    const target = this.findStationAt(fromX, fromY);
    if (!target) return;
    const isLocked = target.auditLockdownRemaining > 0 || target.cooldownRemaining > 0;
    const col = isLocked ? 0xef4444 : target.config.accentColor;
    this.tetherGfx.lineStyle(3, col, 0.88);
    this.tetherGfx.beginPath();
    this.tetherGfx.moveTo(fromX, fromY);
    this.tetherGfx.lineTo(target.x, target.y);
    this.tetherGfx.strokePath();
    this.tetherGfx.fillStyle(col, 1);
    this.tetherGfx.fillCircle(target.x, target.y, 6);
  }

  public triggerAuditCheckpoint(): void {
    if (this.screen !== 'playing' || this.auditActive) return;
    this.auditActive = true;
    this.auditTimeRemaining = AUDIT_DURATION_SEC;
    this.auditViolationOccurred = false;
    this.auditCooldownTimer = AUDIT_INTERVAL_SEC;

    this.audio.playSfx('sfx_audit_chime', 0.72);
    for (const st of this.stations.values()) {
      if (st.auditWatchBadge) {
        st.auditWatchBadge.setVisible(true);
      }
      this.drawStationChrome(st);
    }
    if (this.workerMood !== 'stress' && this.workerMood !== 'sip') {
      this.setWorkerMood('reach', 1.4, 'Audit check!');
    }
    this.showToast(
      `COMPLIANCE AUDIT CHECKPOINT (${AUDIT_DURATION_SEC.toFixed(0)}s) — KEEP PRIVATE PACKS OFF CLOUD!`,
      '#FDE68A',
      0xf59e0b
    );
    this.refreshHud();
    this.refreshAuditBanner();
  }

  public attemptRouteTicket(ticketId: number, stationId: StationId): boolean {
    if (this.screen !== 'playing') return false;
    const idx = this.inboxViews.findIndex((v) => v.data.id === ticketId);
    if (idx < 0) return false;
    const view = this.inboxViews[idx];
    const ticket = view.data;
    const station = this.stations.get(stationId);
    if (!station) return false;

    // 1a. Check Compliance Audit Station Lockdown (disabled drop zone)
    if (station.auditLockdownRemaining > 0) {
      this.audio.playSfx('sfx_warning', 0.72);
      this.setWorkerMood('stress', 1.2, 'Station sealed!');
      this.showToast(
        `${station.config.name.toUpperCase()} IN AUDIT LOCKDOWN (${station.auditLockdownRemaining.toFixed(1)}s) — REROUTE!`,
        '#FCA5A5',
        0xef4444
      );
      this.spawnPopup(station.x, station.y - 30, 'LOCKED!', '#EF4444');
      return false;
    }

    // 1b. Check Rate Limit Lockdown
    if (station.cooldownRemaining > 0) {
      this.audio.playSfx('sfx_warning', 0.65);
      this.setWorkerMood('stress', 1.2, 'Rate limited!');
      this.showToast(
        `${station.config.name.toUpperCase()} RATE LIMITED (${station.cooldownRemaining.toFixed(1)}s) — REROUTE!`,
        '#FDBA74',
        0xf97316
      );
      this.spawnPopup(station.x, station.y - 30, 'LOCKED!', '#F97316');
      return false;
    }

    // 2. Check Station Stall or Busy
    if (station.stallRemaining > 0 || station.activeTicket !== null) {
      this.audio.playSfx('sfx_warning', 0.5);
      this.setWorkerMood('stress', 0.8, 'Monitor busy!');
      this.showToast(`${station.config.name.toUpperCase()} IS BUSY — WAIT OR USE ANOTHER MONITOR`, '#FDBA74', 0xf59e0b);
      this.spawnPopup(station.x, station.y - 30, 'BUSY', '#F59E0B');
      return false;
    }

    // 3. COMPLIANCE AUDIT / PRIVACY CHECK: Private ticket sent to ANY Cloud station
    if (ticket.privacy === 'Private' && station.config.isCloud) {
      this.privacyStrikes += 1;
      this.errorCount += 1;
      if (this.auditActive) {
        this.auditViolationOccurred = true;
      }

      // Check if all other cloud stations are already locked down, or max strikes hit -> escalate to full Privacy Breach
      let otherCloudLocked = true;
      for (const st of this.stations.values()) {
        if (st.config.isCloud && st.config.id !== station.config.id && st.auditLockdownRemaining <= 0) {
          otherCloudLocked = false;
          break;
        }
      }
      const shouldEscalate = this.privacyStrikes >= MAX_PRIVACY_STRIKES || otherCloudLocked;

      if (shouldEscalate) {
        this.privacyStatus = 'breach';
        this.lives = 0;
        this.audio.playSfx('sfx_lockdown', 0.9);
        this.audio.playSfx('sfx_error', 0.85);
        this.setWorkerMood('stress', 4.0, 'BREACH! ALARM!');
        this.triggerAlertFlash(0.65);
        this.cameras.main.shake(300, 0.012);
        this.refreshHud();
        const reasonDetail =
          this.privacyStrikes >= MAX_PRIVACY_STRIKES
            ? `Repeated private data violations (${this.privacyStrikes}/${MAX_PRIVACY_STRIKES} strikes) on ${ticket.code}. Cloud access revoked by Compliance Audit!`
            : `All cloud monitors locked down after routing private pack ${ticket.code} to ${station.config.name}. Private data must stay on local monitors!`;
        this.endShift(false, 'privacy_breach', 'PRIVACY BREACH DETECTED', reasonDetail);
        return true;
      }

      // Recoverable Station Lockdown: seal the offending Cloud station temporarily & bounce the ticket back
      const lockDur = this.auditActive ? LOCKDOWN_AUDIT_SEC : LOCKDOWN_NORMAL_SEC;
      const fine = this.auditActive ? 15 : 10;
      this.tokens = Math.max(0, this.tokens - fine);
      this.privacyStatus = 'warning';
      station.auditLockdownRemaining = lockDur;
      station.auditLockOverlay.setVisible(true);
      station.auditLockTimerText.setText(`${lockDur.toFixed(1)}s`);

      this.audio.playSfx('sfx_lockdown', 0.88);
      this.setWorkerMood('stress', 2.4, this.auditActive ? 'AUDIT LOCKDOWN!' : 'LOCKED DOWN!');
      this.triggerAlertFlash(0.55);
      this.cameras.main.shake(220, 0.008);
      this.spawnPopup(station.x, station.y - 36, `AUDIT LOCKDOWN ${lockDur.toFixed(0)}s!`, '#EF4444');
      this.spawnPopup(station.x, station.y - 12, `-${fine} TOK`, '#F59E0B');
      this.showToast(
        `${this.auditActive ? 'AUDIT VIOLATION! ' : 'COMPLIANCE LOCKDOWN! '}${station.config.name.toUpperCase()} SEALED ${lockDur.toFixed(0)}s (-${fine} TOK • STRIKE ${this.privacyStrikes}/${MAX_PRIVACY_STRIKES})`,
        '#FCA5A5',
        0xef4444
      );
      this.drawStationChrome(station);
      this.refreshHud();
      this.checkTokenExhaustion();
      return false;
    }

    // 3b. MULTI-PART AUDIT STEP 1 CHECK: Step 1 must run on Local Node (or Free Cloud API if Public)
    const isAuditStep1 = ticket.modifier === 'multi_audit' && ticket.auditStep === 1;
    if (isAuditStep1) {
      const validStep1 =
        ticket.privacy === 'Private' ? stationId === 'local' : stationId === 'local' || stationId === 'cloud';
      if (!validStep1) {
        this.audio.playSfx('sfx_warning', 0.65);
        this.setWorkerMood('stress', 1.1, 'Step 1 first!');
        const reqLabel = ticket.auditStep1Label ?? (ticket.privacy === 'Private' ? 'LOCAL NODE' : 'LOCAL/CLOUD');
        this.showToast(
          `AUDIT ${ticket.code} STEP 1/2 FIRST: ROUTE TO ${reqLabel} BEFORE ${ticket.auditStep2Label ?? 'TIER 1'}!`,
          '#C7D2FE',
          0x6366f1
        );
        this.spawnPopup(station.x, station.y - 30, 'STEP 1 FIRST!', '#818CF8');
        return false;
      }
    }

    // 4. HIGH-RISK FAILURE CHECK: High-Risk ticket sent to Local Tier 3 or Free Cloud Tier 2 (skipped for Audit Step 1)
    if (!isAuditStep1 && ticket.risk === 'High' && (stationId === 'local' || stationId === 'cloud')) {
      this.lives = 0;
      this.audio.playSfx('sfx_error', 0.85);
      this.setWorkerMood('stress', 4.0, 'CRITICAL FAIL!');
      this.triggerAlertFlash();
      this.cameras.main.shake(260, 0.01);
      const neededName = ticket.privacy === 'Private' ? 'Vault Core (Tier 1-L)' : 'Frontier Trial (Tier 1)';
      this.endShift(
        false,
        'high_risk_failure',
        'HIGH-RISK TASK FAILED',
        `${ticket.code} (${ticket.title}) exceeded ${station.config.name}'s capability. High-Risk packs require ${neededName}!`
      );
      return true;
    }

    // 5. EXCEPTION MISROUTE PENALTY (Low-Risk Exception sent to Local Tier 3 or Free Cloud Tier 2, skipped for Audit Step 1)
    if (!isAuditStep1 && ticket.complexity === 'Exception' && (stationId === 'local' || stationId === 'cloud')) {
      const fine = 15;
      this.tokens = Math.max(0, this.tokens - fine);
      this.errorCount += 1;
      station.stallRemaining = 1.6;
      this.audio.playSfx('sfx_error', 0.7);
      this.setWorkerMood('stress', 1.4, `-${fine} TOK fine!`);
      this.triggerAlertFlash(0.35);
      this.cameras.main.shake(150, 0.005);
      this.showToast(
        `ROUTING ERROR: -${fine} TOK FINE! EXCEPTIONS NEED FRONTIER / VAULT`,
        '#FCA5A5',
        0xef4444
      );
      this.spawnPopup(station.x, station.y - 30, `-${fine} TOK FINE`, '#EF4444');
      this.refreshHud();
      this.checkTokenExhaustion();
      return false;
    }

    // 6. Check Token Affordability
    if (this.tokens < station.config.tokenCost) {
      this.audio.playSfx('sfx_error', 0.8);
      this.setWorkerMood('stress', 4.0, 'Out of tokens!');
      this.triggerAlertFlash();
      this.endShift(
        false,
        'token_exhaustion',
        'TOKEN BUDGET EXHAUSTED',
        `Not enough tokens (${this.tokens} left) to run ${station.config.name} (${station.config.tokenCost} TOK required).`
      );
      return true;
    }

    // ACCEPT TICKET ON STATION!
    this.tokens -= station.config.tokenCost;

    // Worker physically hands the manila job pack to the monitor
    this.spawnFlyingPacket(station.x, station.y, station.config.accentColor);

    const isWaste =
      station.config.tokenCost > 0 &&
      ticket.complexity === 'Standard' &&
      ticket.risk === 'Low';

    if (isWaste) {
      this.wastedTokens += station.config.tokenCost;
      this.audio.playSfx('sfx_warning', 0.6);
      this.setWorkerMood('stress', 1.2, 'Pricey route...');
      this.showToast(
        `WASTE WARNING: SPENT ${station.config.tokenCost} TOK ON STANDARD PACK!`,
        '#FDBA74',
        0xf59e0b
      );
      this.spawnPopup(station.x, station.y - 34, `-${station.config.tokenCost} TOK (WASTE)`, '#F59E0B');
    } else {
      this.audio.playSfx('sfx_drop', 0.65);
      this.setWorkerMood('reach', 0.9, isAuditStep1 ? 'Audit Step 1...' : `Filing ${ticket.code}`);
      if (station.config.tokenCost > 0) {
        this.spawnPopup(station.x, station.y - 34, `-${station.config.tokenCost} TOK`, '#FBBF24');
      } else if (isAuditStep1) {
        this.spawnPopup(station.x, station.y - 34, 'STEP 1/2!', '#818CF8');
      } else {
        this.spawnPopup(station.x, station.y - 34, 'ZERO-WASTE!', '#34D399');
      }
      this.showToast(
        isAuditStep1
          ? `AUDIT ${ticket.code} STEP 1/2 RUNNING ON ${station.config.name.toUpperCase()}`
          : `ROUTED ${ticket.code} TO ${station.config.name.toUpperCase()}`,
        station.config.accentHex,
        station.config.accentColor
      );
    }

    // Remove card from inbox
    this.inboxViews.splice(idx, 1);
    view.container.destroy(true);
    if (this.selectedTicketId === ticket.id) {
      this.selectedTicketId = null;
    }

    // Assign to station
    station.activeTicket = ticket;
    station.processElapsed = 0;
    station.processDuration = station.config.processTimeSec;
    station.statusText.setText(
      isAuditStep1 ? `AUDIT 1/2 ${ticket.code}...` : `PROCESSING ${ticket.code}...`
    );
    station.statusText.setColor(station.config.accentHex);

    // Rate limit accumulation on Free Cloud API
    if (station.config.hasRateLimit) {
      station.rateHeat = Math.min(station.config.maxRateHeat, station.rateHeat + station.config.heatPerUse);
      if (station.rateHeat >= station.config.maxRateHeat) {
        station.cooldownRemaining = station.config.cooldownSec;
        this.audio.playSfx('sfx_warning', 0.72);
        this.setWorkerMood('stress', 1.8, 'Overheated!');
        this.showToast(
          `FREE CLOUD API RATE LIMIT HIT! COOLDOWN ${station.config.cooldownSec.toFixed(1)}s`,
          '#FCA5A5',
          0xf97316
        );
      }
    }

    this.drawStationChrome(station);
    this.refreshHud();

    // Queue next inbox refill quickly
    this.refillTimer = 0.25;

    // Check if remaining unprocessed tickets can still be paid for
    this.checkTokenExhaustion();
    return true;
  }

  private checkTokenExhaustion(): void {
    if (this.screen !== 'playing') return;
    const activeAuditStep1: TicketData[] = [];
    for (const st of this.stations.values()) {
      if (st.activeTicket && st.activeTicket.modifier === 'multi_audit' && st.activeTicket.auditStep === 1) {
        activeAuditStep1.push(st.activeTicket);
      }
    }
    const remainingTickets: TicketData[] = [
      ...this.inboxViews.map((v) => v.data),
      ...this.pendingQueue,
      ...activeAuditStep1,
    ];
    const hasVault = this.shiftConfig.stationIds.includes('vault');
    const minNeeded = getMinTokensForTickets(remainingTickets, hasVault);

    if (this.tokens < minNeeded) {
      this.lives = 0;
      this.audio.playSfx('sfx_error', 0.85);
      this.setWorkerMood('stress', 4.0, 'Budget broke!');
      this.triggerAlertFlash();
      this.cameras.main.shake(220, 0.008);
      this.endShift(
        false,
        'token_exhaustion',
        'TOKEN BUDGET EXHAUSTED',
        `Only ${this.tokens} TOK left, but remaining Exception / High-Risk packs require at least ${minNeeded} TOK. Avoid wasting Frontier Trial on Standard packs!`
      );
    }
  }

  private completeStationTicket(station: StationRuntime): void {
    const ticket = station.activeTicket;
    if (!ticket) return;

    station.activeTicket = null;
    station.processElapsed = 0;
    station.progressFill.width = 0;
    station.statusText.setText('READY — DROP PACK');
    station.statusText.setColor('#94A3B8');
    station.sprite.y = station.baseSpriteY;
    this.drawStationChrome(station);

    // Multi-Part Audit Step 1 completes -> upgrade to Step 2/2 and return to inbox!
    if (ticket.modifier === 'multi_audit' && ticket.auditStep === 1) {
      ticket.auditStep = 2;
      this.score += 100;
      this.audio.playSfx('sfx_complete', 0.6);
      this.spawnPopup(station.x, station.y - 10, 'STEP 1 DONE +100', '#818CF8');
      this.spawnBurstParticles(station.x, station.y, 0x6366f1);

      // Put Step 2 ticket directly into a free inbox slot, or front of pending queue
      const occupied = new Set(this.inboxViews.map((v) => v.slotIndex));
      let freeSlot = -1;
      for (let s = 0; s < MAX_INBOX_SLOTS; s++) {
        if (!occupied.has(s)) {
          freeSlot = s;
          break;
        }
      }
      if (freeSlot >= 0) {
        const view = this.createTicketCard(ticket, freeSlot);
        this.inboxViews.push(view);
        view.container.setPosition(station.x, station.y);
        view.container.setScale(0.75);
        this.tweens.add({
          targets: view.container,
          x: view.homeX,
          y: view.homeY,
          scaleX: 1,
          scaleY: 1,
          duration: 300,
          ease: 'Back.easeOut',
        });
      } else {
        this.pendingQueue.unshift(ticket);
      }

      if (this.workerMood !== 'stress') {
        this.setWorkerMood('reach', 1.0, 'Step 2 ready!');
      }
      this.showToast(
        `AUDIT ${ticket.code} STEP 1/2 COMPLETE — NOW SEND STEP 2/2 TO ${ticket.auditStep2Label ?? 'FRONTIER'}!`,
        '#FDE68A',
        0xd97706
      );
      this.refreshHud();
      return;
    }

    this.ticketsProcessed += 1;
    const optimal =
      !(station.config.tokenCost > 0 && ticket.complexity === 'Standard' && ticket.risk === 'Low');
    const isSpecial = ticket.modifier !== undefined;
    const pts = isSpecial ? 220 : optimal ? 150 : 60;
    this.score += pts;

    this.audio.playSfx('sfx_complete', 0.6);
    this.spawnPopup(station.x, station.y - 10, `+${pts}`, '#34D399');
    this.spawnBurstParticles(station.x, station.y, station.config.accentColor);
    this.refreshHud();

    // Check Win Condition first so victory triggers the shift-clear coffee sip
    if (this.getTicketsLeft() === 0) {
      this.handleVictory();
      return;
    }

    // Periodic Compliance Audit Checkpoint milestone trigger
    if (!this.auditActive) {
      this.ticketsUntilAudit -= 1;
      if (this.ticketsUntilAudit <= 0) {
        this.ticketsUntilAudit = AUDIT_TICKET_CADENCE;
        this.triggerAuditCheckpoint();
      } else {
        this.refreshAuditBanner();
      }
    }

    // Clerk takes a satisfied sip of coffee when completing difficult tickets (Exception, High-Risk, or Special Modifiers)
    const isDifficult =
      ticket.complexity === 'Exception' || ticket.risk === 'High' || ticket.modifier !== undefined;
    if (this.workerMood !== 'stress') {
      if (isDifficult) {
        const sipCaption =
          ticket.modifier === 'multi_audit'
            ? 'Audit cleared! *sip*'
            : ticket.modifier === 'emergency_bug'
              ? 'Bug fixed! *sip*'
              : 'Tough one! *sip*';
        this.setWorkerMood('sip', 2.85, sipCaption);
      } else {
        this.setWorkerMood('relieved', 1.1, optimal ? 'Clean route!' : 'Done.');
      }
    }
  }

  private handleEmergencyTimeout(view: TicketView): void {
    const idx = this.inboxViews.indexOf(view);
    if (idx < 0) return;

    const ticket = view.data;
    const fine = 25;
    this.inboxViews.splice(idx, 1);
    view.container.destroy(true);
    if (this.selectedTicketId === ticket.id) {
      this.selectedTicketId = null;
    }

    this.tokens = Math.max(0, this.tokens - fine);
    this.errorCount += 1;
    this.audio.playSfx('sfx_error', 0.85);
    this.setWorkerMood('stress', 1.9, 'SLA MISSED!');
    this.triggerAlertFlash(0.5);
    this.cameras.main.shake(220, 0.009);
    this.spawnPopup(view.homeX, view.homeY, `SLA FAILED -${fine} TOK`, '#EF4444');
    this.showToast(
      `EMERGENCY ${ticket.code} EXPIRED! -${fine} TOK SLA PENALTY!`,
      '#FCA5A5',
      0xef4444
    );

    this.refillTimer = 0.25;
    this.refreshHud();
    this.checkTokenExhaustion();

    if (this.screen === 'playing' && this.getTicketsLeft() === 0) {
      this.handleVictory();
    }
  }

  private handleVictory(): void {
    const efficiency = this.computeEfficiency();
    const tokenBonus = this.tokens * 4;
    this.score += tokenBonus;

    let unlockedVault = false;
    if (this.currentShiftNumber === 1 && this.saveData.highestShiftUnlocked < 2) {
      unlockedVault = true;
    }
    this.saveData.highestShiftUnlocked = Math.max(
      this.saveData.highestShiftUnlocked,
      this.currentShiftNumber + 1
    );
    this.saveData.bestScore = Math.max(this.saveData.bestScore, this.score);
    this.saveData.totalProcessed += this.ticketsProcessed;
    persistSaveData(this.saveData);

    this.setWorkerMood('sip', 3.0, 'Shift cleared!');
    this.audio.playSfx('sfx_victory', 0.72);
    this.endShift(
      true,
      'victory',
      `SHIFT ${String(this.currentShiftNumber).padStart(2, '0')} COMPLETE!`,
      unlockedVault
        ? `All ${this.shiftConfig.tickets.length} job packs sorted cleanly! NEW MONITOR UNLOCKED: Vault Core (Tier 1-L) for Shift 02!`
        : `All ${this.shiftConfig.tickets.length} job packs sorted with ${this.tokens} TOK spared (+${tokenBonus} efficiency bonus).`,
      unlockedVault,
      efficiency
    );
  }

  private computeEfficiency(): number {
    const wastePenalty = Math.min(45, Math.round(this.wastedTokens * 0.7));
    const errPenalty = Math.min(30, this.errorCount * 12);
    return Math.max(10, 100 - wastePenalty - errPenalty);
  }

  private endShift(
    won: boolean,
    reason: OutcomeReason,
    headline: string,
    detail: string,
    unlockedVault: boolean = false,
    efficiencyOverride?: number
  ): void {
    this.screen = 'gameover';
    this.outcomeReason = reason;
    this.tetherGfx.clear();

    const efficiency = won ? (efficiencyOverride ?? this.computeEfficiency()) : 0;
    const grade: GameOutcome['grade'] = !won
      ? 'F'
      : efficiency >= 95
        ? 'S'
        : efficiency >= 85
          ? 'A'
          : efficiency >= 70
            ? 'B'
            : 'C';

    const outcome: GameOutcome = {
      won,
      reason,
      headline,
      detail,
      ticketsProcessed: this.ticketsProcessed,
      totalTickets: this.shiftConfig.tickets.length,
      tokensLeft: this.tokens,
      tokenBudget: this.maxTokens,
      score: this.score,
      efficiency,
      grade,
      unlockedVault,
    };

    this.buildResultOverlay(outcome);
  }

  private getTicketsLeft(): number {
    let activeOnStations = 0;
    for (const st of this.stations.values()) {
      if (st.activeTicket) activeOnStations += 1;
    }
    return this.pendingQueue.length + this.inboxViews.length + activeOnStations;
  }

  private refreshHud(): void {
    if (!this.hudShiftText) return;
    this.hudShiftText.setText(`SHIFT ${String(this.currentShiftNumber).padStart(2, '0')}`);
    this.hudScoreText.setText(`SCORE ${this.score}`);
    this.hudTokenText.setText(`${this.tokens}/${this.maxTokens}`);

    const ratio = this.maxTokens > 0 ? Phaser.Math.Clamp(this.tokens / this.maxTokens, 0, 1) : 0;
    this.hudTokenBarFill.width = Math.max(0, (this.hudTokenBarMaxW - 2) * ratio);
    const barColor = ratio > 0.45 ? 0x34d399 : ratio > 0.2 ? 0xf59e0b : 0xef4444;
    this.hudTokenBarFill.setFillStyle(barColor);
    this.hudTokenText.setColor(ratio > 0.45 ? '#34D399' : ratio > 0.2 ? '#FBBF24' : '#F87171');

    const { pad, hudH, w, compact } = this.layout;
    const barW = w - pad * 2;
    const privX = pad + barW * (compact ? 0.56 : 0.55);
    const cy = pad + hudH / 2;
    this.drawPrivacyShield(privX, cy, this.privacyStatus);
    if (this.privacyStatus === 'breach') {
      this.hudPrivacyText.setText('BREACH!');
      this.hudPrivacyText.setColor('#F87171');
    } else if (this.privacyStatus === 'warning') {
      this.hudPrivacyText.setText(`STRIKE ${this.privacyStrikes}/${MAX_PRIVACY_STRIKES}`);
      this.hudPrivacyText.setColor('#F59E0B');
    } else if (this.auditActive) {
      this.hudPrivacyText.setText('AUDIT WATCH');
      this.hudPrivacyText.setColor('#FBBF24');
    } else {
      this.hudPrivacyText.setText('SECURE');
      this.hudPrivacyText.setColor('#34D399');
    }

    this.hudQueueText.setText(`${this.getTicketsLeft()}`);
    this.refreshAuditBanner();
  }

  private triggerAlertFlash(alpha: number = 0.48): void {
    this.tweens.killTweensOf(this.alertFlashRect);
    this.alertFlashRect.setAlpha(alpha);
    this.tweens.add({
      targets: this.alertFlashRect,
      alpha: 0,
      duration: 420,
      ease: 'Cubic.easeOut',
    });
  }

  private spawnPopup(x: number, y: number, text: string, colorHex: string): void {
    const popup = this.add
      .text(x, y, text, {
        fontFamily: '"Space Mono", monospace',
        fontSize: '14px',
        fontStyle: 'bold',
        color: colorHex,
        stroke: '#1E140E',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(220);

    this.tweens.add({
      targets: popup,
      y: y - 34,
      alpha: 0,
      duration: 750,
      ease: 'Cubic.easeOut',
      onComplete: () => popup.destroy(),
    });
  }

  private spawnBurstParticles(x: number, y: number, color: number): void {
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const dist = 26 + Math.random() * 34;
      const dot = this.add.circle(x, y, 3, color, 0.95).setDepth(180);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 420,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  private buildTitleOverlay(): void {
    this.destroyOverlays();
    const { w, h, compact } = this.layout;
    const cx = w / 2;
    const cy = h / 2;

    const overlay = this.add.container(0, 0).setDepth(300);
    const dim = this.add.rectangle(cx, cy, w, h, 0x090d16, 0.72).setInteractive();

    const panelW = Math.min(w - 32, compact ? 530 : 650);
    const panelH = Math.min(h - 32, compact ? 392 : 450);

    // Sleek slate clipboard & manila desk briefing folder
    const panelGfx = this.add.graphics();
    panelGfx.fillStyle(0x1e293b, 1);
    panelGfx.fillRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
    panelGfx.lineStyle(2, COL_BRASS, 0.85);
    panelGfx.strokeRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);

    // Cream briefing paper sheet
    panelGfx.fillStyle(COL_PAPER, 0.99);
    panelGfx.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);

    // Top metallic clipboard clip
    panelGfx.fillStyle(0x64748b, 1);
    panelGfx.fillRoundedRect(cx - 56, cy - panelH / 2 - 12, 112, 18, 5);
    panelGfx.lineStyle(1.5, 0x334155, 0.9);
    panelGfx.strokeRoundedRect(cx - 56, cy - panelH / 2 - 12, 112, 18, 5);

    const badge = this.add
      .text(cx, cy - panelH / 2 + (compact ? 24 : 30), 'NIGHT SHIFT DESK BRIEFING', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '10px' : '11px',
        fontStyle: 'bold',
        color: '#475569',
      })
      .setOrigin(0.5);

    const title = this.add
      .text(cx, cy - panelH / 2 + (compact ? 56 : 68), 'TOKEN TRIAGE LAB', {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? '31px' : '40px',
        fontStyle: 'bold',
        color: COL_INK_HEX,
      })
      .setOrigin(0.5);

    const subtitle = this.add
      .text(
        cx,
        cy - panelH / 2 + (compact ? 88 : 104),
        'Sort paper job packs into the right CRT monitors under strict token, privacy & rate-limit rules.',
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? '12px' : '14px',
          color: '#334155',
          align: 'center',
          wordWrap: { width: panelW - 48 },
        }
      )
      .setOrigin(0.5);

    // Compact monitor + special modifier legend
    const legendY = cy - (compact ? 28 : 22);
    const rules = [
      { color: '#047857', text: 'LOCAL NODE (Tier 3) • 0 TOK • Slow • Private & Standard packs' },
      { color: '#0369A1', text: 'FREE CLOUD API (Tier 2) • 0 TOK • Med • Public Standard (Rate Limited)' },
      { color: '#B45309', text: 'FRONTIER TRIAL (Tier 1) • 25 TOK • Fast • Public Exception & High-Risk' },
      { color: '#4338CA', text: '★ 2-STEP AUDITS: Run Step 1/2 first, then Step 2/2  •  ⚡ EMERGENCY: Beat timer!' },
    ];
    const ruleTexts = rules.map((r, i) =>
      this.add
        .text(cx, legendY + i * (compact ? 24 : 28), r.text, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '9px' : '11px',
          fontStyle: 'bold',
          color: r.color,
          align: 'center',
          wordWrap: { width: panelW - 36 },
        })
        .setOrigin(0.5)
    );

    const warningTxt = this.add
      .text(
        cx,
        legendY + (compact ? 104 : 120),
        'COMPLIANCE AUDITS: Private data on Cloud triggers a 7–9s Station Lockdown (3 strikes = Breach). Never send High-Risk to Tier 2/3.',
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? '11px' : '12.5px',
          fontStyle: 'bold',
          color: '#B91C1C',
          align: 'center',
          wordWrap: { width: panelW - 38 },
        }
      )
      .setOrigin(0.5);

    // Primary Start CTA stamp button
    const btnY = cy + panelH / 2 - (compact ? 42 : 48);
    const btnW = compact ? 204 : 236;
    const btnH = compact ? 42 : 48;
    const startBtn = this.add
      .rectangle(cx, btnY, btnW, btnH, 0x0f766e, 1)
      .setStrokeStyle(2, 0x0f172a)
      .setInteractive({ useHandCursor: true });

    const startLabel = this.add
      .text(cx, btnY, 'START SHIFT', {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '17px' : '20px',
        fontStyle: 'bold',
        color: '#FEF3C7',
      })
      .setOrigin(0.5);

    startBtn.on('pointerover', () => startBtn.setFillStyle(0x115e59));
    startBtn.on('pointerout', () => startBtn.setFillStyle(0x0f766e));
    startBtn.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('sfx_drop', 0.65);
      this.startShift(1);
    });

    overlay.add([dim, panelGfx, badge, title, subtitle, ...ruleTexts, warningTxt, startBtn, startLabel]);
    this.titleOverlay = overlay;
  }

  private buildResultOverlay(outcome: GameOutcome): void {
    this.destroyOverlays();
    const { w, h, compact } = this.layout;
    const cx = w / 2;
    const cy = h / 2;

    const overlay = this.add.container(0, 0).setDepth(320);
    const dim = this.add.rectangle(cx, cy, w, h, 0x090d16, 0.78).setInteractive();

    const panelW = Math.min(w - 32, compact ? 490 : 580);
    const panelH = Math.min(h - 32, compact ? 350 : 392);
    const accent = outcome.won ? 0x059669 : 0xb91c1c;
    const accentHex = outcome.won ? '#047857' : '#B91C1C';

    const panelGfx = this.add.graphics();
    panelGfx.fillStyle(0x1e293b, 1);
    panelGfx.fillRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
    panelGfx.lineStyle(2, accent, 0.9);
    panelGfx.strokeRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);

    panelGfx.fillStyle(COL_PAPER, 0.99);
    panelGfx.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);

    const headline = this.add
      .text(cx, cy - panelH / 2 + (compact ? 38 : 46), outcome.headline, {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? '26px' : '32px',
        fontStyle: 'bold',
        color: accentHex,
      })
      .setOrigin(0.5);

    const detail = this.add
      .text(cx, cy - panelH / 2 + (compact ? 88 : 102), outcome.detail, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? '13px' : '15px',
        color: '#334155',
        align: 'center',
        wordWrap: { width: panelW - 48 },
      })
      .setOrigin(0.5);

    // Ledger Stats Box
    const statsY = cy + (compact ? 18 : 22);
    const statsBg = this.add
      .rectangle(cx, statsY, panelW - 56, compact ? 86 : 98, 0xebd9b8, 0.95)
      .setStrokeStyle(1.5, 0x64748b);

    const statLine1 = this.add
      .text(
        cx,
        statsY - (compact ? 18 : 22),
        `PROCESSED: ${outcome.ticketsProcessed}/${outcome.totalTickets}   •   TOKENS LEFT: ${outcome.tokensLeft}/${outcome.tokenBudget}`,
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '11px' : '13px',
          fontStyle: 'bold',
          color: COL_INK_HEX,
        }
      )
      .setOrigin(0.5);

    const statLine2 = this.add
      .text(
        cx,
        statsY + (compact ? 16 : 20),
        `SCORE: ${outcome.score}   •   EFFICIENCY: ${outcome.efficiency}%   •   GRADE: ${outcome.grade}`,
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? '12px' : '14px',
          fontStyle: 'bold',
          color: outcome.won ? '#047857' : '#B91C1C',
        }
      )
      .setOrigin(0.5);

    const btnY = cy + panelH / 2 - (compact ? 44 : 52);
    const btnW = compact ? 190 : 224;
    const btnH = compact ? 42 : 48;

    const primaryLabel = outcome.won ? `NEXT SHIFT (${this.currentShiftNumber + 1})` : 'RETRY SHIFT';
    const primaryBtn = this.add
      .rectangle(cx, btnY, btnW, btnH, accent, 1)
      .setStrokeStyle(2, 0x0f172a)
      .setInteractive({ useHandCursor: true });

    const primaryTxt = this.add
      .text(cx, btnY, primaryLabel, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? '15px' : '17px',
        fontStyle: 'bold',
        color: '#FEF3C7',
      })
      .setOrigin(0.5);

    primaryBtn.on('pointerdown', () => {
      this.audio.playSfx('sfx_drop', 0.65);
      this.startShift(outcome.won ? this.currentShiftNumber + 1 : this.currentShiftNumber);
    });

    overlay.add([dim, panelGfx, headline, detail, statsBg, statLine1, statLine2, primaryBtn, primaryTxt]);
    this.resultOverlay = overlay;
  }

  private toggleHelpOverlay(): void {
    if (this.helpOverlay) {
      this.helpOverlay.destroy(true);
      this.helpOverlay = null;
      this.paused = false;
      return;
    }
    if (this.screen !== 'playing') return;
    this.paused = true;

    const { w, h, compact } = this.layout;
    const cx = w / 2;
    const cy = h / 2;
    const panelW = Math.min(w - 36, 600);
    const panelH = Math.min(h - 32, 412);

    const overlay = this.add.container(0, 0).setDepth(310);
    const dim = this.add.rectangle(cx, cy, w, h, 0x090d16, 0.72).setInteractive();
    const bg = this.add.graphics();
    bg.fillStyle(0x1e293b, 1);
    bg.fillRoundedRect(cx - panelW / 2 - 5, cy - panelH / 2 - 5, panelW + 10, panelH + 10, 14);
    bg.fillStyle(COL_PAPER, 0.99);
    bg.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);
    bg.lineStyle(2, COL_BRASS, 0.9);
    bg.strokeRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);

    const header = this.add
      .text(cx, cy - panelH / 2 + 26, 'DESK ROUTING MANUAL', {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? '21px' : '25px',
        fontStyle: 'bold',
        color: COL_INK_HEX,
      })
      .setOrigin(0.5);

    const body = this.add
      .text(
        cx,
        cy - 8,
        [
          '• STANDARD + PUBLIC + LOW RISK  →  Free Cloud API (0 TOK) or Local Node (0 TOK)',
          '• PRIVATE / SENSITIVE (Standard)  →  Local Node ONLY (Cloud = Station Lockdown!)',
          '• EXCEPTION or HIGH-RISK (Public)  →  Frontier Trial (25 TOK)',
          '• PRIVATE + HIGH-RISK (Shift 2+)  →  Vault Core (15 TOK, Air-Gapped Local)',
          '• COMPLIANCE AUDIT CHECKPOINTS: Periodically monitor Cloud monitors. Misrouting Private data seals that station for 7–9s (-10/-15 TOK); 3 strikes or locking all Cloud stations = Privacy Breach! Pass cleanly for +40 bonus.',
          '• ★ MULTI-PART AUDIT: Route Step 1/2 first (Local/Cloud), then Step 2/2 (Frontier/Vault).',
          '• ⚡ EMERGENCY BUG: Route to Frontier/Vault before countdown hits 0 or pay -25 TOK fine!',
          '• Keyboard: 1–4 select pack, Q/W/E/R send to monitor, M mute.',
        ].join('\n'),
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? '10.5px' : '12px',
          color: '#334155',
          lineSpacing: 5,
          wordWrap: { width: panelW - 44 },
        }
      )
      .setOrigin(0.5);

    const closeBtn = this.add
      .rectangle(cx, cy + panelH / 2 - 34, 150, 38, 0x0f766e)
      .setStrokeStyle(2, 0x0f172a)
      .setInteractive({ useHandCursor: true });
    const closeTxt = this.add
      .text(cx, cy + panelH / 2 - 34, 'RESUME', {
        fontFamily: '"Space Mono", monospace',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#FEF3C7',
      })
      .setOrigin(0.5);

    closeBtn.on('pointerdown', () => this.toggleHelpOverlay());
    dim.on('pointerdown', () => this.toggleHelpOverlay());

    overlay.add([dim, bg, header, body, closeBtn, closeTxt]);
    this.helpOverlay = overlay;
  }

  private destroyOverlays(): void {
    if (this.titleOverlay) {
      this.titleOverlay.destroy(true);
      this.titleOverlay = null;
    }
    if (this.resultOverlay) {
      this.resultOverlay.destroy(true);
      this.resultOverlay = null;
    }
    if (this.helpOverlay) {
      this.helpOverlay.destroy(true);
      this.helpOverlay = null;
    }
  }

  private bindKeyboardShortcuts(): void {
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
      if (event.code === 'KeyM') {
        const nowMuted = this.audio.toggleMute();
        this.saveData.muted = nowMuted;
        persistSaveData(this.saveData);
        if (this.hudMuteText) {
          this.hudMuteText.setText(nowMuted ? 'MUTED' : 'AUDIO');
          this.hudMuteText.setColor(nowMuted ? '#A89882' : '#F5D08A');
        }
        return;
      }

      if (this.screen === 'title' && (event.code === 'Space' || event.code === 'Enter')) {
        this.startShift(1);
        return;
      }

      if (this.screen === 'gameover' && (event.code === 'Space' || event.code === 'Enter')) {
        const won = this.outcomeReason === 'victory';
        this.startShift(won ? this.currentShiftNumber + 1 : this.currentShiftNumber);
        return;
      }

      if (this.screen !== 'playing' || this.paused) return;

      // 1-4 select inbox slot
      const digitMap: Record<string, number> = {
        Digit1: 0,
        Digit2: 1,
        Digit3: 2,
        Digit4: 3,
      };
      if (event.code in digitMap) {
        const slot = digitMap[event.code];
        const found = this.inboxViews.find((v) => v.slotIndex === slot);
        if (found) {
          this.selectedTicketId = found.data.id;
          this.audio.playSfx('sfx_pickup', 0.45);
          this.refreshTicketSelections();
        }
        return;
      }

      // Q/W/E/R route selected ticket to station 0..3
      const stKeys: Record<string, number> = { KeyQ: 0, KeyW: 1, KeyE: 2, KeyR: 3 };
      if (event.code in stKeys && this.selectedTicketId !== null) {
        const stIdx = stKeys[event.code];
        const stId = this.shiftConfig.stationIds[stIdx];
        if (stId) {
          this.attemptRouteTicket(this.selectedTicketId, stId);
        }
      }
    });
  }

  private seedDustMotes(): void {
    this.dustMotes = [];
    for (let i = 0; i < 16; i++) {
      this.dustMotes.push(this.makeDustMote());
    }
  }

  private makeDustMote(): DustMote {
    const { w, h } = this.layout;
    return {
      x: Math.random() * w * 0.65,
      y: Math.random() * h * 0.75,
      vx: 4 + Math.random() * 10,
      vy: 3 + Math.random() * 8,
      radius: 1.2 + Math.random() * 1.6,
      life: Math.random() * 4,
      maxLife: 4 + Math.random() * 4,
    };
  }

  public stepSimulation(dt: number): void {
    this.pulseClock += dt;

    // Warm desk-lamp dust motes drifting lazily
    this.ambientGfx.clear();
    for (let i = 0; i < this.dustMotes.length; i++) {
      const m = this.dustMotes[i];
      m.x += m.vx * dt;
      m.y += (m.vy + Math.sin(this.pulseClock * 1.2 + i) * 3) * dt;
      m.life += dt;
      if (m.life >= m.maxLife || m.x > this.layout.w || m.y > this.layout.h) {
        this.dustMotes[i] = this.makeDustMote();
        continue;
      }
      const alpha = Math.sin((m.life / m.maxLife) * Math.PI) * 0.28;
      this.ambientGfx.fillStyle(0xfde68a, alpha);
      this.ambientGfx.fillCircle(m.x, m.y, m.radius);
    }

    // Subtle breathing on night shift clerk (keep steady during coffee sip animation)
    if (this.workerSprite && this.workerSprite.active) {
      if (this.workerMood === 'sip') {
        this.workerSprite.y = this.workerBaseY;
      } else {
        const breathSpeed = this.workerMood === 'stress' ? 7.5 : 1.7;
        const breathAmp = this.workerMood === 'stress' ? 2.2 : 1.5;
        this.workerSprite.y = this.workerBaseY + Math.sin(this.pulseClock * breathSpeed) * breathAmp;
      }
    }

    // Worker mood & speech bubble timers
    if (this.workerMoodTimer > 0) {
      this.workerMoodTimer -= dt;
      if (this.workerMoodTimer <= 0 && this.screen === 'playing') {
        this.workerMood = 'idle';
        this.applyWorkerFrame();
      }
    }
    if (this.workerBubbleTimer > 0) {
      this.workerBubbleTimer -= dt;
      if (this.workerBubbleTimer <= 0 && this.workerBubbleContainer) {
        this.workerBubbleContainer.setAlpha(0);
      }
    }

    if (this.screen !== 'playing' || this.paused) {
      // Gentle CRT phosphor glow hum on title screen
      for (const st of this.stations.values()) {
        st.glowCircle.setAlpha(0.13 + Math.sin(this.pulseClock * 2.2 + st.x * 0.01) * 0.04);
      }
      return;
    }

    // Toast fade back to neutral hint
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0 && this.toastText) {
        this.toastText.setText('DRAG JOB PACKS TO CRT MONITORS  •  WATCH TOKENS & PRIVACY SHIELD');
        this.toastText.setColor(COL_MUTED_CREAM_HEX);
        this.toastBg.setStrokeStyle(1.5, COL_BRASS, 0.55);
      }
    }

    // Inbox refill timer
    if (this.inboxViews.length < MAX_INBOX_SLOTS && this.pendingQueue.length > 0) {
      this.refillTimer -= dt;
      if (this.refillTimer <= 0) {
        this.refillInbox(false);
        this.refillTimer = 0.32;
      }
    }

    // Tick High-Priority Emergency Bug countdown timers in inbox
    const expiredEmergencies: TicketView[] = [];
    for (const view of this.inboxViews) {
      if (view.data.modifier === 'emergency_bug' && view.data.timeRemainingSec !== undefined) {
        view.data.timeRemainingSec = Math.max(0, view.data.timeRemainingSec - dt);
        const rem = view.data.timeRemainingSec;
        if (view.timerText && view.timerText.active) {
          view.timerText.setText(`⏱ ${rem.toFixed(1)}s`);
          if (rem <= 6) {
            const flashOn = Math.floor(this.pulseClock * 6) % 2 === 0;
            view.timerText.setColor(flashOn ? '#EF4444' : '#7F1D1D');
            if (view.modifierPill && view.modifierPill.active) {
              view.modifierPill.setFillStyle(flashOn ? 0xfecaca : 0xfee2e2, 0.98);
            }
          }
        }
        if (rem <= 0) {
          expiredEmergencies.push(view);
        }
      }
    }
    for (const expView of expiredEmergencies) {
      if (this.screen === 'playing') {
        this.handleEmergencyTimeout(expView);
      }
    }
    if (this.screen !== 'playing') return;

    // Tick periodic Compliance Audit Checkpoint timer
    if (this.auditActive) {
      this.auditTimeRemaining = Math.max(0, this.auditTimeRemaining - dt);
      this.refreshAuditBanner();
      const pulseAlpha = 0.72 + Math.sin(this.pulseClock * 8) * 0.25;
      for (const st of this.stations.values()) {
        if (st.auditWatchBadge) {
          st.auditWatchBadge.setVisible(st.auditLockdownRemaining <= 0);
          st.auditWatchBadge.setAlpha(pulseAlpha);
        }
      }
      if (this.auditTimeRemaining <= 0) {
        this.auditActive = false;
        this.auditCooldownTimer = AUDIT_INTERVAL_SEC;
        for (const st of this.stations.values()) {
          if (st.auditWatchBadge) {
            st.auditWatchBadge.setVisible(false);
          }
          this.drawStationChrome(st);
        }
        if (!this.auditViolationOccurred) {
          this.score += 40;
          this.audio.playSfx('sfx_complete', 0.52);
          this.showToast('COMPLIANCE AUDIT PASSED! +40 CLEAN ROUTING BONUS', '#34D399', 0x34d399);
          if (this.workerMood !== 'stress' && this.workerMood !== 'sip') {
            this.setWorkerMood('relieved', 1.2, 'Audit passed!');
          }
        } else {
          this.showToast('COMPLIANCE AUDIT COMPLETE — KEEP PRIVATE DATA LOCAL!', '#FDBA74', 0xf59e0b);
        }
        this.refreshHud();
      }
    } else if (this.getTicketsLeft() > 0) {
      this.auditCooldownTimer -= dt;
      if (this.auditCooldownTimer <= 0) {
        this.ticketsUntilAudit = AUDIT_TICKET_CADENCE;
        this.triggerAuditCheckpoint();
      }
    }

    // Update CRT Monitor Stations
    for (const st of this.stations.values()) {
      // Compliance Audit Station Lockdown countdown
      if (st.auditLockdownRemaining > 0) {
        st.auditLockdownRemaining = Math.max(0, st.auditLockdownRemaining - dt);
        st.auditLockOverlay.setVisible(true);
        st.auditLockTimerText.setText(`${st.auditLockdownRemaining.toFixed(1)}s`);
        st.auditLockOverlay.setAlpha(0.9 + Math.sin(this.pulseClock * 7) * 0.08);
        if (st.auditLockdownRemaining === 0) {
          st.auditLockOverlay.setVisible(false);
          if (st.auditWatchBadge) {
            st.auditWatchBadge.setVisible(this.auditActive);
          }
          this.drawStationChrome(st);
          this.showToast(`${st.config.name.toUpperCase()} LOCKDOWN CLEARED — STATION ONLINE`, '#34D399', 0x34d399);
        }
      }

      // Stall timer after routing error
      if (st.stallRemaining > 0) {
        st.stallRemaining = Math.max(0, st.stallRemaining - dt);
        st.statusText.setText(`RECOVERING ${st.stallRemaining.toFixed(1)}s`);
        st.statusText.setColor('#F87171');
        if (st.stallRemaining === 0 && !st.activeTicket) {
          st.statusText.setText('READY — DROP PACK');
          st.statusText.setColor('#A89882');
          this.drawStationChrome(st);
        }
      }

      // Rate Limit cooldown & decay
      if (st.config.hasRateLimit && st.rateFill && st.rateBg) {
        if (st.cooldownRemaining > 0) {
          st.cooldownRemaining = Math.max(0, st.cooldownRemaining - dt);
          st.rateHeat = (st.cooldownRemaining / st.config.cooldownSec) * st.config.maxRateHeat;
          if (st.lockOverlay && st.lockText) {
            const showRateOverlay = st.auditLockdownRemaining <= 0;
            st.lockOverlay.setVisible(showRateOverlay);
            st.lockText.setVisible(showRateOverlay);
            st.lockText.setText(`RATE LIMITED\n${st.cooldownRemaining.toFixed(1)}s`);
          }
          if (st.cooldownRemaining === 0) {
            st.rateHeat = 0;
            if (st.lockOverlay && st.lockText) {
              st.lockOverlay.setVisible(false);
              st.lockText.setVisible(false);
            }
            this.drawStationChrome(st);
            this.showToast('FREE CLOUD API RATE LIMIT CLEARED!', '#38BDF8', 0x38bdf8);
          }
        } else if (st.rateHeat > 0) {
          st.rateHeat = Math.max(0, st.rateHeat - 7.5 * dt);
        }

        const heatRatio = st.rateHeat / st.config.maxRateHeat;
        st.rateFill.width = Math.max(0, (st.rateBg.width - 2) * heatRatio);
        st.rateFill.setFillStyle(heatRatio > 0.7 ? 0xef4444 : heatRatio > 0.4 ? 0xf59e0b : 0x38bdf8);
      }

      // Active job pack processing on CRT monitor
      if (st.activeTicket) {
        st.processElapsed += dt;
        const pct = Phaser.Math.Clamp(st.processElapsed / st.processDuration, 0, 1);
        const maxW = st.progressBg.width - 2;
        st.progressFill.width = maxW * pct;
        st.statusText.setText(`PROCESSING ${st.activeTicket.code} ${Math.round(pct * 100)}%`);
        // Active CRT screen glow pulse & subtle processing hum vibration
        st.glowCircle.setAlpha(0.24 + Math.sin(this.pulseClock * 11) * 0.08);
        st.sprite.y = st.baseSpriteY + Math.sin(this.pulseClock * 24) * 1.1;

        if (st.processElapsed >= st.processDuration) {
          this.completeStationTicket(st);
        }
      } else {
        st.glowCircle.setAlpha(0.11 + Math.sin(this.pulseClock * 2.1 + st.x * 0.01) * 0.03);
        st.sprite.y = st.baseSpriteY;
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSimulation(dt);
  }

  private handleResize(width: number, height: number): void {
    if (!this.scene || !this.scene.isActive()) return;
    this.layout = this.computeLayout(width, height);
    this.fitBackground();
    this.alertFlashRect.setPosition(width / 2, height / 2).setSize(width, height);

    this.buildDeskProps();
    this.buildHud();
    this.buildBoardChrome();
    this.buildWorkerCharacter();
    this.buildToast();

    // Preserve active station state across resize
    const savedStates = new Map<
      StationId,
      {
        activeTicket: TicketData | null;
        processElapsed: number;
        processDuration: number;
        rateHeat: number;
        cooldownRemaining: number;
        auditLockdownRemaining: number;
        stallRemaining: number;
      }
    >();
    this.stations.forEach((st, id) => {
      savedStates.set(id, {
        activeTicket: st.activeTicket,
        processElapsed: st.processElapsed,
        processDuration: st.processDuration,
        rateHeat: st.rateHeat,
        cooldownRemaining: st.cooldownRemaining,
        auditLockdownRemaining: st.auditLockdownRemaining,
        stallRemaining: st.stallRemaining,
      });
    });
    this.buildStations();
    savedStates.forEach((saved, id) => {
      const st = this.stations.get(id);
      if (st) {
        st.activeTicket = saved.activeTicket;
        st.processElapsed = saved.processElapsed;
        st.processDuration = saved.processDuration;
        st.rateHeat = saved.rateHeat;
        st.cooldownRemaining = saved.cooldownRemaining;
        st.auditLockdownRemaining = saved.auditLockdownRemaining;
        st.stallRemaining = saved.stallRemaining;
        if (st.auditLockdownRemaining > 0) {
          st.auditLockOverlay.setVisible(true);
          st.auditLockTimerText.setText(`${st.auditLockdownRemaining.toFixed(1)}s`);
        }
        this.drawStationChrome(st);
      }
    });

    // Rebuild visible inbox cards at new responsive positions
    const activeData = this.inboxViews.map((v) => ({ data: v.data, slotIndex: v.slotIndex }));
    this.inboxViews.forEach((v) => v.container.destroy(true));
    this.inboxViews = [];
    for (const item of activeData) {
      this.inboxViews.push(this.createTicketCard(item.data, item.slotIndex));
    }
    this.refreshTicketSelections();

    if (this.screen === 'title') {
      this.buildTitleOverlay();
    } else if (this.screen === 'gameover' && this.outcomeReason) {
      const won = this.outcomeReason === 'victory';
      this.buildResultOverlay({
        won,
        reason: this.outcomeReason,
        headline: won ? `SHIFT ${String(this.currentShiftNumber).padStart(2, '0')} COMPLETE!` : 'SHIFT FAILED',
        detail: won ? 'Shift completed cleanly.' : 'Review routing rules and retry the shift.',
        ticketsProcessed: this.ticketsProcessed,
        totalTickets: this.shiftConfig.tickets.length,
        tokensLeft: this.tokens,
        tokenBudget: this.maxTokens,
        score: this.score,
        efficiency: won ? this.computeEfficiency() : 0,
        grade: won ? 'A' : 'F',
        unlockedVault: false,
      });
    }
  }

  private getStateSnapshot(): GameStateSnapshot {
    const lockedStations: StationId[] = [];
    for (const st of this.stations.values()) {
      if (st.auditLockdownRemaining > 0) {
        lockedStations.push(st.config.id);
      }
    }
    return {
      screen: this.screen,
      score: this.score,
      lives: this.lives,
      shift: this.currentShiftNumber,
      tokens: this.tokens,
      maxTokens: this.maxTokens,
      ticketsLeft: this.getTicketsLeft(),
      inboxCount: this.inboxViews.length,
      privacyStatus: this.privacyStatus,
      auditActive: this.auditActive,
      auditRemaining: Number(this.auditTimeRemaining.toFixed(2)),
      privacyStrikes: this.privacyStrikes,
      maxPrivacyStrikes: MAX_PRIVACY_STRIKES,
      lockedStations,
      outcome: this.outcomeReason,
      player: { x: Math.round(this.layout.workerX), y: Math.round(this.layout.workerY) },
    };
  }

  private registerWindowGameHandle(): void {
    const self = this;
    window.game = {
      get state(): GameStateSnapshot {
        return self.getStateSnapshot();
      },
      sim(seconds: number): void {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          self.stepSimulation(dt);
        }
      },
      pause(): void {
        self.paused = true;
      },
      resume(): void {
        self.paused = false;
      },
      startShift(shiftNum?: number): void {
        self.startShift(shiftNum ?? self.currentShiftNumber);
      },
      routeTicket(ticketId: number, stationId: StationId): boolean {
        return self.attemptRouteTicket(ticketId, stationId);
      },
      triggerAuditCheckpoint(): void {
        self.triggerAuditCheckpoint();
      },
    };
  }
}
