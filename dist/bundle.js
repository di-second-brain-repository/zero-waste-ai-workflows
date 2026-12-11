(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-x2cLlr/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-x2cLlr/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super("BootScene");
    }
    preload() {
      const { width, height } = this.scale;
      const cx = width / 2;
      const cy = height / 2;
      this.cameras.main.setBackgroundColor("#0F172A");
      const title = this.add.text(cx, cy - 34, "TOKEN TRIAGE LAB", {
        fontFamily: '"Spectral", serif',
        fontSize: "30px",
        fontStyle: "bold",
        color: "#F5E6C8"
      }).setOrigin(0.5);
      const barBg = this.add.rectangle(cx, cy + 16, 280, 12, 1976635).setOrigin(0.5);
      barBg.setStrokeStyle(1.5, 3718648, 0.85);
      const barFill = this.add.rectangle(cx - 138, cy + 16, 2, 8, 3718648).setOrigin(0, 0.5);
      this.load.on("progress", (val) => {
        barFill.width = Math.max(2, 276 * val);
      });
      this.load.on("complete", () => {
        title.destroy();
        barBg.destroy();
        barFill.destroy();
      });
      this.load.image("office_desk_bg", "assets/backgrounds/office_desk_bg.png");
      this.load.image("crt_local", "assets/sprites/crt_local.png");
      this.load.image("crt_cloud", "assets/sprites/crt_cloud.png");
      this.load.image("crt_frontier", "assets/sprites/crt_frontier.png");
      this.load.image("crt_vault", "assets/sprites/crt_vault.png");
      this.load.image("desk_mug", "assets/sprites/desk_mug.png");
      this.load.image("desk_notes", "assets/sprites/desk_notes.png");
      this.load.spritesheet("office_worker", "assets/sprites/office_worker_sheet_2x2.png", {
        frameWidth: 1024,
        frameHeight: 1024
      });
      this.load.spritesheet("office_worker_sip", "assets/sprites/office_worker_sip_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.audio("bgm_lab", "assets/audio/bgm_lab.mp3");
      this.load.audio("sfx_pickup", "assets/audio/sfx_pickup.wav");
      this.load.audio("sfx_drop", "assets/audio/sfx_drop.wav");
      this.load.audio("sfx_complete", "assets/audio/sfx_complete.wav");
      this.load.audio("sfx_risk_alarm", "assets/audio/sfx_risk_alarm.wav");
      this.load.audio("sfx_error", "assets/audio/sfx_error.wav");
      this.load.audio("sfx_warning", "assets/audio/sfx_warning.wav");
      this.load.audio("sfx_victory", "assets/audio/sfx_victory.wav");
      this.load.audio("sfx_lockdown", "assets/audio/sfx_lockdown.wav");
      this.load.audio("sfx_audit_chime", "assets/audio/sfx_audit_chime.wav");
    }
    create() {
      this.scene.start("GameScene");
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/audio.ts
  var LabAudioManager = class {
    scene;
    bgm = null;
    muted = false;
    unlocked = false;
    constructor(scene, initialMuted) {
      this.scene = scene;
      this.muted = initialMuted;
      this.scene.sound.mute = this.muted;
    }
    unlockAndStartBgm() {
      if (this.unlocked) {
        if (this.bgm && !this.bgm.isPlaying && !this.muted) {
          this.bgm.play();
        }
        return;
      }
      this.unlocked = true;
      try {
        const existing = this.scene.sound.get("bgm_lab");
        if (existing) {
          this.bgm = existing;
        } else if (this.scene.cache.audio.exists("bgm_lab")) {
          this.bgm = this.scene.sound.add("bgm_lab", {
            loop: true,
            volume: 0.28
          });
        }
        if (this.bgm && !this.bgm.isPlaying) {
          this.bgm.play();
        }
      } catch {
      }
    }
    playSfx(key, volume = 0.65) {
      if (this.muted) return;
      try {
        if (this.scene.cache.audio.exists(key)) {
          this.scene.sound.play(key, { volume });
        }
      } catch {
      }
    }
    setMuted(muted) {
      this.muted = muted;
      this.scene.sound.mute = muted;
      if (!muted && this.unlocked && this.bgm && !this.bgm.isPlaying) {
        try {
          this.bgm.play();
        } catch {
        }
      }
    }
    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }
    isMuted() {
      return this.muted;
    }
    destroy() {
      if (this.bgm && this.bgm.isPlaying) {
        this.bgm.stop();
      }
      this.bgm = null;
    }
  };

  // src/platform.ts
  var STORAGE_KEY = "token_triage_lab_save_v1";
  var memoryFallback = /* @__PURE__ */ new Map();
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    highestShiftUnlocked: 1,
    bestScore: 0,
    totalProcessed: 0,
    muted: false
  };
  function safeLocalGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch {
    }
    const mem = memoryFallback.get(key);
    if (mem !== void 0) {
      try {
        return JSON.parse(mem);
      } catch {
        return null;
      }
    }
    return null;
  }
  function safeLocalSet(key, value) {
    const serialized = JSON.stringify(value);
    memoryFallback.set(key, serialized);
    try {
      window.localStorage.setItem(key, serialized);
    } catch {
    }
  }
  function hydrateSave(raw) {
    if (!raw || typeof raw !== "object") {
      return { ...DEFAULT_SAVE };
    }
    const r = raw;
    return {
      schemaVersion: 1,
      highestShiftUnlocked: typeof r.highestShiftUnlocked === "number" && Number.isFinite(r.highestShiftUnlocked) ? Math.max(1, Math.min(20, Math.floor(r.highestShiftUnlocked))) : DEFAULT_SAVE.highestShiftUnlocked,
      bestScore: typeof r.bestScore === "number" && Number.isFinite(r.bestScore) ? Math.max(0, Math.floor(r.bestScore)) : DEFAULT_SAVE.bestScore,
      totalProcessed: typeof r.totalProcessed === "number" && Number.isFinite(r.totalProcessed) ? Math.max(0, Math.floor(r.totalProcessed)) : DEFAULT_SAVE.totalProcessed,
      muted: typeof r.muted === "boolean" ? r.muted : DEFAULT_SAVE.muted
    };
  }
  async function loadSaveData() {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const result = await Promise.race([
          storage.get(STORAGE_KEY, null),
          new Promise((resolve) => setTimeout(() => resolve(null), 800))
        ]);
        return hydrateSave(result);
      } catch {
        return { ...DEFAULT_SAVE };
      }
    }
    return hydrateSave(safeLocalGet(STORAGE_KEY));
  }
  function persistSaveData(data) {
    const clean = hydrateSave(data);
    const storage = window.pillowfort?.storage;
    if (storage) {
      storage.set(STORAGE_KEY, clean).catch(() => {
      });
    } else {
      safeLocalSet(STORAGE_KEY, clean);
    }
  }
  function registerAutoSave(getSnapshot) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => ({
          [STORAGE_KEY]: hydrateSave(getSnapshot())
        }),
        { intervalMs: 12e3 }
      );
    }
    return () => {
    };
  }

  // src/shifts.ts
  var STATIONS = {
    local: {
      id: "local",
      name: "Local Node",
      tierLabel: "Tier 3",
      spriteKey: "crt_local",
      accentColor: 3462041,
      accentHex: "#34D399",
      tokenCost: 0,
      processTimeSec: 3.4,
      speedLabel: "SLOW",
      capabilitySummary: "PRIVATE & STANDARD",
      isCloud: false,
      hasRateLimit: false,
      maxRateHeat: 0,
      heatPerUse: 0,
      cooldownSec: 0,
      unlockShift: 1
    },
    cloud: {
      id: "cloud",
      name: "Free Cloud API",
      tierLabel: "Tier 2",
      spriteKey: "crt_cloud",
      accentColor: 3718648,
      accentHex: "#38BDF8",
      tokenCost: 0,
      processTimeSec: 1.7,
      speedLabel: "MEDIUM",
      capabilitySummary: "PUBLIC STANDARD",
      isCloud: true,
      hasRateLimit: true,
      maxRateHeat: 100,
      heatPerUse: 36,
      cooldownSec: 7.5,
      unlockShift: 1
    },
    frontier: {
      id: "frontier",
      name: "Frontier Trial",
      tierLabel: "Tier 1",
      spriteKey: "crt_frontier",
      accentColor: 16096779,
      accentHex: "#F59E0B",
      tokenCost: 25,
      processTimeSec: 0.95,
      speedLabel: "FAST",
      capabilitySummary: "PUBLIC EXC / HIGH-RISK",
      isCloud: true,
      hasRateLimit: false,
      maxRateHeat: 0,
      heatPerUse: 0,
      cooldownSec: 0,
      unlockShift: 1
    },
    vault: {
      id: "vault",
      name: "Vault Core",
      tierLabel: "Tier 1-L",
      spriteKey: "crt_vault",
      accentColor: 7268279,
      accentHex: "#6EE7B7",
      tokenCost: 15,
      processTimeSec: 2,
      speedLabel: "MED-FAST",
      capabilitySummary: "PRIVATE EXC / HIGH-RISK",
      isCloud: false,
      hasRateLimit: false,
      maxRateHeat: 0,
      heatPerUse: 0,
      cooldownSec: 0,
      unlockShift: 2
    }
  };
  var STANDARD_PUBLIC_TITLES = [
    "Log Batch Parse",
    "Docs Summary",
    "Metrics Rollup",
    "FAQ Classifier",
    "JSON Format Sync",
    "Status Digest",
    "Tag Normalizer",
    "Cache Indexer"
  ];
  var STANDARD_PRIVATE_TITLES = [
    "Client PII Mask",
    "Payroll Ledger",
    "HR Vault Audit",
    "Patient Record",
    "Internal Keys",
    "Billing Export"
  ];
  var EXCEPTION_PUBLIC_TITLES = [
    "Anomaly Triage",
    "Zero-Day Trace",
    "Kernel Crash RCA",
    "Contract Eval",
    "API Breach Diff",
    "Novel Edge Case"
  ];
  var PRIVATE_HIGH_TITLES = [
    "Vault Fraud Audit",
    "Med-Data Triage",
    "Secret Key Leak",
    "Exec Risk Brief"
  ];
  function seededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = s * 1664525 + 1013904223 >>> 0;
      return s / 4294967296;
    };
  }
  function pick(arr, idx) {
    return arr[idx % arr.length];
  }
  function buildShiftConfig(shiftNumber) {
    const safeShift = Math.max(1, Math.floor(shiftNumber));
    const hasVault = safeShift >= 2;
    const stationIds = hasVault ? ["local", "cloud", "frontier", "vault"] : ["local", "cloud", "frontier"];
    const rand = seededRandom(safeShift * 7919 + 1337);
    const tickets = [];
    const pool = [];
    if (safeShift === 1) {
      for (let i = 0; i < 4; i++) pool.push({ complexity: "Standard", privacy: "Public", risk: "Low" });
      for (let i = 0; i < 3; i++) pool.push({ complexity: "Standard", privacy: "Private", risk: "Low" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "Low" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "Low", modifier: "multi_audit" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "High" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "High", modifier: "emergency_bug" });
      pool.push({ complexity: "Standard", privacy: "Public", risk: "Low" });
    } else if (safeShift === 2) {
      for (let i = 0; i < 5; i++) pool.push({ complexity: "Standard", privacy: "Public", risk: "Low" });
      for (let i = 0; i < 3; i++) pool.push({ complexity: "Standard", privacy: "Private", risk: "Low" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "Low" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "Low", modifier: "multi_audit" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "High" });
      pool.push({ complexity: "Exception", privacy: "Public", risk: "High", modifier: "emergency_bug" });
      pool.push({ complexity: "Exception", privacy: "Private", risk: "High" });
      pool.push({ complexity: "Exception", privacy: "Private", risk: "High", modifier: "multi_audit" });
      pool.push({ complexity: "Exception", privacy: "Private", risk: "High", modifier: "emergency_bug" });
    } else {
      const extra = Math.min(8, (safeShift - 2) * 2);
      for (let i = 0; i < 5 + Math.floor(extra / 2); i++) {
        pool.push({ complexity: "Standard", privacy: "Public", risk: "Low" });
      }
      for (let i = 0; i < 4; i++) {
        pool.push({ complexity: "Standard", privacy: "Private", risk: "Low" });
      }
      for (let i = 0; i < 1 + Math.ceil(extra / 3); i++) {
        pool.push({ complexity: "Exception", privacy: "Public", risk: "Low" });
      }
      pool.push({ complexity: "Exception", privacy: "Public", risk: "Low", modifier: "multi_audit" });
      for (let i = 0; i < 2; i++) {
        pool.push({ complexity: "Exception", privacy: "Public", risk: "High" });
      }
      pool.push({ complexity: "Exception", privacy: "Public", risk: "High", modifier: "emergency_bug" });
      for (let i = 0; i < 1 + Math.floor(extra / 3); i++) {
        pool.push({ complexity: "Exception", privacy: "Private", risk: "High" });
      }
      pool.push({ complexity: "Exception", privacy: "Private", risk: "High", modifier: "multi_audit" });
      pool.push({ complexity: "Exception", privacy: "Private", risk: "High", modifier: "emergency_bug" });
    }
    const opener = [];
    if (safeShift === 1) {
      opener.push(pool.shift());
      const privIdx = pool.findIndex((t) => t.privacy === "Private" && !t.modifier);
      if (privIdx >= 0) opener.push(pool.splice(privIdx, 1)[0]);
    }
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const ordered = [...opener, ...pool];
    let minRequiredTokens = 0;
    let stdPubCount = 0;
    let stdPrivCount = 0;
    let excPubCount = 0;
    let privHighCount = 0;
    ordered.forEach((p, index) => {
      let title;
      if (p.modifier === "multi_audit") {
        title = p.privacy === "Private" ? "2-Step Vault Audit" : "2-Step Compliance Audit";
        minRequiredTokens += p.privacy === "Private" && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
      } else if (p.modifier === "emergency_bug") {
        title = p.privacy === "Private" ? "Urgent Vault Hotfix" : "Emergency Prod Bug";
        minRequiredTokens += p.privacy === "Private" && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
      } else if (p.privacy === "Private" && (p.complexity === "Exception" || p.risk === "High")) {
        title = pick(PRIVATE_HIGH_TITLES, privHighCount++);
        minRequiredTokens += STATIONS.vault.tokenCost;
      } else if (p.privacy === "Private") {
        title = pick(STANDARD_PRIVATE_TITLES, stdPrivCount++);
      } else if (p.complexity === "Exception" || p.risk === "High") {
        title = pick(EXCEPTION_PUBLIC_TITLES, excPubCount++);
        minRequiredTokens += STATIONS.frontier.tokenCost;
      } else {
        title = pick(STANDARD_PUBLIC_TITLES, stdPubCount++);
      }
      const ticket = {
        id: index + 1,
        code: `TK-${String(index + 1).padStart(2, "0")}`,
        title,
        complexity: p.complexity,
        privacy: p.privacy,
        risk: p.risk,
        urgent: p.complexity === "Exception" || p.risk === "High" || p.modifier === "emergency_bug"
      };
      if (p.modifier === "multi_audit") {
        ticket.modifier = "multi_audit";
        ticket.auditStep = 1;
        ticket.auditStep1Label = p.privacy === "Private" ? "LOCAL" : "LOCAL/CLOUD";
        ticket.auditStep2Label = p.privacy === "Private" ? "VAULT" : "FRONTIER";
      } else if (p.modifier === "emergency_bug") {
        const deadline = safeShift === 1 ? 22 : 18;
        ticket.modifier = "emergency_bug";
        ticket.deadlineSec = deadline;
        ticket.timeRemainingSec = deadline;
      }
      tickets.push(ticket);
    });
    const margin = safeShift === 1 ? 45 : 40;
    const tokenBudget = minRequiredTokens + margin;
    const shiftNames = {
      1: {
        name: "SHIFT 01 // CORE TRIAGE",
        subtitle: "Route packs, 2-Step Audits & Emergency Bugs with zero waste."
      },
      2: {
        name: "SHIFT 02 // VAULT CORE ONLINE",
        subtitle: "Vault Core unlocked! Handles Private High-Risk, Audits & Hotfixes locally."
      },
      3: {
        name: "SHIFT 03 // PEAK LOAD SURGE",
        subtitle: "High ticket density. Watch Emergency Timers, Rate Limit & Token Budget!"
      }
    };
    const meta = shiftNames[safeShift] ?? {
      name: `SHIFT ${String(safeShift).padStart(2, "0")} // OVERDRIVE`,
      subtitle: "Maximum throughput neural routing protocol."
    };
    return {
      shiftNumber: safeShift,
      name: meta.name,
      subtitle: meta.subtitle,
      tokenBudget,
      tickets,
      stationIds
    };
  }
  function getMinTokensForTickets(tickets, hasVault) {
    let needed = 0;
    for (const t of tickets) {
      if (t.modifier === "multi_audit" || t.modifier === "emergency_bug") {
        needed += t.privacy === "Private" && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
      } else if (t.privacy === "Private" && (t.complexity === "Exception" || t.risk === "High")) {
        needed += hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
      } else if (t.privacy === "Public" && (t.complexity === "Exception" || t.risk === "High")) {
        needed += STATIONS.frontier.tokenCost;
      }
    }
    return needed;
  }

  // src/scenes/GameScene.ts
  var MAX_INBOX_SLOTS = 4;
  var MAX_PRIVACY_STRIKES = 3;
  var AUDIT_DURATION_SEC = 10;
  var AUDIT_INTERVAL_SEC = 16;
  var AUDIT_TICKET_CADENCE = 3;
  var LOCKDOWN_NORMAL_SEC = 7;
  var LOCKDOWN_AUDIT_SEC = 9;
  var COL_BG_HEX = "#0F172A";
  var COL_LEDGER_FILL = 988970;
  var COL_BRASS = 9741240;
  var COL_PAPER = 16115400;
  var COL_PAPER_SELECTED = 16775138;
  var COL_PAPER_SHADOW = 593174;
  var COL_INK_HEX = "#1E293B";
  var COL_CREAM_HEX = "#F1F5F9";
  var COL_MUTED_CREAM_HEX = "#94A3B8";
  var GameScene = class extends import_phaser2.default.Scene {
    audio;
    saveData = { ...DEFAULT_SAVE };
    unsubscribeAutoSave = null;
    screen = "title";
    paused = false;
    currentShiftNumber = 1;
    shiftConfig;
    tokens = 140;
    maxTokens = 140;
    score = 0;
    lives = 1;
    privacyStatus = "secure";
    privacyStrikes = 0;
    auditActive = false;
    auditTimeRemaining = 0;
    auditCooldownTimer = AUDIT_INTERVAL_SEC;
    ticketsUntilAudit = 2;
    auditViolationOccurred = false;
    outcomeReason = null;
    ticketsProcessed = 0;
    wastedTokens = 0;
    errorCount = 0;
    pendingQueue = [];
    inboxViews = [];
    selectedTicketId = null;
    stations = /* @__PURE__ */ new Map();
    refillTimer = 0;
    // Visual layers
    bgImage;
    deskPropsContainer;
    ambientGfx;
    tetherGfx;
    alertFlashRect;
    dustMotes = [];
    // Office worker character
    workerContainer;
    workerSprite;
    workerBubbleContainer;
    workerBubbleBg;
    workerBubbleText;
    workerMood = "idle";
    workerMoodTimer = 0;
    workerBubbleTimer = 0;
    workerBaseY = 0;
    workerBaseScale = 1;
    workerSipScale = 1;
    // HUD objects
    hudContainer;
    hudShiftText;
    hudScoreText;
    hudTokenText;
    hudTokenBarFill;
    hudTokenBarMaxW = 150;
    hudPrivacyIcon;
    hudPrivacyText;
    hudQueueText;
    hudMuteText;
    // Inbox frame, Audit Checkpoint banner & Toast
    boardContainer;
    inboxHeaderText;
    auditBannerContainer;
    auditBannerBg;
    auditBannerText;
    toastContainer;
    toastBg;
    toastText;
    toastTimer = 0;
    // Overlays
    titleOverlay = null;
    resultOverlay = null;
    helpOverlay = null;
    layout;
    onResizeBound = null;
    pulseClock = 0;
    constructor() {
      super("GameScene");
    }
    init() {
      this.screen = "title";
      this.paused = false;
      this.selectedTicketId = null;
      this.outcomeReason = null;
      this.privacyStatus = "secure";
      this.privacyStrikes = 0;
      this.auditActive = false;
      this.auditTimeRemaining = 0;
      this.auditCooldownTimer = AUDIT_INTERVAL_SEC;
      this.ticketsUntilAudit = 2;
      this.auditViolationOccurred = false;
      this.inboxViews = [];
      this.stations.clear();
      this.dustMotes = [];
      this.workerMood = "idle";
      this.workerMoodTimer = 0;
      this.workerBubbleTimer = 0;
      this.titleOverlay = null;
      this.resultOverlay = null;
      this.helpOverlay = null;
    }
    create() {
      this.cameras.main.setBackgroundColor(COL_BG_HEX);
      this.audio = new LabAudioManager(this, this.saveData.muted);
      loadSaveData().then((loaded) => {
        if (!this.scene || !this.scene.isActive()) return;
        this.saveData = loaded;
        this.audio.setMuted(loaded.muted);
        if (this.hudMuteText && this.hudMuteText.active) {
          this.hudMuteText.setText(loaded.muted ? "MUTED" : "AUDIO");
        }
      });
      this.unsubscribeAutoSave = registerAutoSave(() => this.saveData);
      this.input.once("pointerdown", () => {
        this.audio.unlockAndStartBgm();
      });
      this.input.keyboard?.once("keydown", () => {
        this.audio.unlockAndStartBgm();
      });
      this.layout = this.computeLayout(this.scale.width, this.scale.height);
      this.shiftConfig = buildShiftConfig(this.currentShiftNumber);
      this.tokens = this.shiftConfig.tokenBudget;
      this.maxTokens = this.shiftConfig.tokenBudget;
      this.pendingQueue = [...this.shiftConfig.tickets];
      this.bgImage = this.add.image(this.layout.w / 2, this.layout.h / 2, "office_desk_bg").setDepth(0);
      this.fitBackground();
      this.deskPropsContainer = this.add.container(0, 0).setDepth(4);
      this.ambientGfx = this.add.graphics().setDepth(6);
      this.boardContainer = this.add.container(0, 0).setDepth(10);
      this.workerContainer = this.add.container(0, 0).setDepth(24);
      this.hudContainer = this.add.container(0, 0).setDepth(40);
      this.tetherGfx = this.add.graphics().setDepth(150);
      this.alertFlashRect = this.add.rectangle(this.layout.w / 2, this.layout.h / 2, this.layout.w, this.layout.h, 14427686, 0).setDepth(260);
      if (!this.anims.exists("clerk_sip")) {
        this.anims.create({
          key: "clerk_sip",
          frames: this.anims.generateFrameNumbers("office_worker_sip", { start: 0, end: 27 }),
          frameRate: 10,
          repeat: 0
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
      this.onResizeBound = (gameSize) => {
        this.handleResize(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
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
    computeLayout(w, h) {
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
      const workerColW = Math.max(118, Math.min(compact ? 142 : 206, Math.floor(innerW * 0.175)));
      const workerX = pad + workerColW / 2;
      const workerGap = compact ? 8 : 16;
      const stationsAreaX = pad + workerColW + workerGap;
      const stationsAreaW = Math.max(300, innerW - workerColW - workerGap);
      const stationCount = this.shiftConfig ? this.shiftConfig.stationIds.length : 3;
      const stGap = compact ? 8 : 14;
      const stationW = Math.min(315, Math.floor((stationsAreaW - stGap * (stationCount - 1)) / stationCount));
      const stationH = Math.min(286, stationsH);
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
        stationH
      };
    }
    fitBackground() {
      const { w, h } = this.layout;
      this.bgImage.setPosition(w / 2, h / 2);
      const tex = this.textures.get("office_desk_bg").getSourceImage();
      const scale = Math.max(w / tex.width, h / tex.height);
      this.bgImage.setScale(scale);
      this.bgImage.setAlpha(1);
    }
    buildDeskProps() {
      this.deskPropsContainer.removeAll(true);
      const { w, h, pad, compact } = this.layout;
      const officeGlow = this.add.graphics();
      officeGlow.fillStyle(3718648, 0.04);
      officeGlow.fillCircle(w * 0.5, pad + 80, Math.min(w, h) * 0.52);
      officeGlow.fillStyle(16096779, 0.03);
      officeGlow.fillCircle(pad + 90, h - pad - 90, Math.min(w, h) * 0.36);
      this.deskPropsContainer.add(officeGlow);
      if (!compact) {
        const notes = this.add.image(w - pad - 42, h - pad - 34, "desk_notes").setScale(0.3).setAngle(-7).setAlpha(0.88);
        const mug = this.add.image(w - pad - 104, h - pad - 30, "desk_mug").setScale(0.24).setAlpha(0.92);
        this.deskPropsContainer.add([notes, mug]);
      }
    }
    buildWorkerCharacter() {
      this.workerContainer.removeAll(true);
      const { workerColW, workerX, workerY, stationH, compact } = this.layout;
      this.workerContainer.setPosition(workerX, workerY);
      const matW = workerColW - 4;
      const matH = stationH;
      const mat = this.add.graphics();
      mat.fillStyle(988970, 0.82);
      mat.fillRoundedRect(-matW / 2, -matH / 2, matW, matH, 12);
      mat.lineStyle(1.5, COL_BRASS, 0.55);
      mat.strokeRoundedRect(-matW / 2, -matH / 2, matW, matH, 12);
      const plaqueW = Math.min(matW - 14, compact ? 112 : 154);
      const plaqueH = compact ? 20 : 24;
      const plaqueY = matH / 2 - (compact ? 18 : 22);
      const plaque = this.add.rectangle(0, plaqueY, plaqueW, plaqueH, 1976635, 0.96).setStrokeStyle(1.5, 6583435, 0.85);
      const plaqueText = this.add.text(0, plaqueY, "NIGHT SHIFT CLERK", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "9px" : "10px",
        fontStyle: "bold",
        color: "#E2E8F0"
      }).setOrigin(0.5);
      const targetSize = Math.min(matW * 0.94, matH * 0.72, compact ? 132 : 186);
      this.workerBaseScale = targetSize / 512;
      this.workerSipScale = targetSize / 371;
      this.workerBaseY = plaqueY - plaqueH / 2 - (compact ? 6 : 10);
      this.workerSprite = this.add.sprite(0, this.workerBaseY, "office_worker", 0).setScale(this.workerBaseScale).setOrigin(0.5, 1);
      this.workerSprite.on("animationcomplete-clerk_sip", () => {
        if (this.workerMood !== "sip") return;
        if (this.screen === "playing") {
          this.workerMood = "idle";
          this.workerMoodTimer = 0;
          this.applyWorkerFrame();
        } else if (this.screen === "gameover" && this.outcomeReason === "victory") {
          this.workerMood = "relieved";
          this.workerMoodTimer = 0;
          this.applyWorkerFrame();
        }
      });
      this.workerBubbleContainer = this.add.container(0, -matH / 2 + (compact ? 16 : 20)).setAlpha(0);
      this.workerBubbleBg = this.add.graphics();
      this.workerBubbleText = this.add.text(0, 0, "", {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? "10px" : "11px",
        fontStyle: "bold",
        color: COL_INK_HEX,
        align: "center"
      }).setOrigin(0.5);
      this.workerBubbleContainer.add([this.workerBubbleBg, this.workerBubbleText]);
      this.workerContainer.add([mat, this.workerSprite, plaque, plaqueText, this.workerBubbleContainer]);
      this.applyWorkerFrame();
    }
    setWorkerMood(mood, durationSec = 1.2, caption) {
      this.workerMood = mood;
      this.workerMoodTimer = mood === "sip" ? Math.max(2.85, durationSec) : durationSec;
      this.applyWorkerFrame();
      if (this.workerSprite && this.workerSprite.active && mood !== "sip") {
        this.tweens.killTweensOf(this.workerSprite);
        const targetScale = this.workerBaseScale;
        this.workerSprite.setScale(targetScale * 1.06);
        this.tweens.add({
          targets: this.workerSprite,
          scaleX: targetScale,
          scaleY: targetScale,
          duration: 180,
          ease: "Back.easeOut"
        });
      }
      if (caption && this.workerBubbleContainer && this.workerBubbleText) {
        this.workerBubbleText.setText(caption);
        const bw = Math.max(76, Math.min(this.layout.workerColW - 10, this.workerBubbleText.width + 18));
        const bh = 22;
        this.workerBubbleBg.clear();
        this.workerBubbleBg.fillStyle(16708551, 0.97);
        this.workerBubbleBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 7);
        this.workerBubbleBg.lineStyle(1.5, 3359061, 0.85);
        this.workerBubbleBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 7);
        this.workerBubbleContainer.setAlpha(1);
        this.workerBubbleTimer = Math.max(1.5, durationSec);
      }
    }
    applyWorkerFrame() {
      if (!this.workerSprite || !this.workerSprite.active) return;
      if (this.workerMood === "sip") {
        this.tweens.killTweensOf(this.workerSprite);
        this.workerSprite.setTexture("office_worker_sip", 0);
        this.workerSprite.setScale(this.workerSipScale);
        this.workerSprite.play("clerk_sip", true);
        return;
      }
      this.workerSprite.stop();
      const frameMap = {
        idle: 0,
        reach: 1,
        stress: 2,
        relieved: 3
      };
      this.workerSprite.setTexture("office_worker", frameMap[this.workerMood]);
      this.workerSprite.setScale(this.workerBaseScale);
    }
    spawnFlyingPacket(targetX, targetY, accentColor) {
      const startX = this.layout.workerX + this.layout.workerColW * 0.25;
      const startY = this.layout.workerY - 12;
      const pkt = this.add.container(startX, startY).setDepth(190);
      const gfx = this.add.graphics();
      gfx.fillStyle(COL_PAPER, 1);
      gfx.fillRoundedRect(-16, -12, 32, 24, 3);
      gfx.fillStyle(accentColor, 0.9);
      gfx.fillRoundedRect(-16, -16, 14, 5, 2);
      gfx.lineStyle(1.5, 4528643, 0.9);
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
        ease: "Cubic.easeInOut",
        onComplete: () => pkt.destroy(true)
      });
    }
    buildHud() {
      this.hudContainer.removeAll(true);
      const { w, pad, hudH, compact } = this.layout;
      const barW = w - pad * 2;
      const cy = pad + hudH / 2;
      const bg = this.add.graphics();
      bg.fillStyle(COL_LEDGER_FILL, 0.95);
      bg.fillRoundedRect(pad, pad, barW, hudH, 10);
      bg.lineStyle(2, COL_BRASS, 0.65);
      bg.strokeRoundedRect(pad, pad, barW, hudH, 10);
      bg.lineStyle(1, 16639626, 0.22);
      bg.lineBetween(pad + 12, pad + 2, pad + barW - 12, pad + 2);
      this.hudContainer.add(bg);
      const fontSmall = compact ? "11px" : "13px";
      const fontVal = compact ? "15px" : "18px";
      const leftX = pad + (compact ? 12 : 18);
      this.hudShiftText = this.add.text(leftX, cy - (compact ? 11 : 13), `SHIFT ${String(this.currentShiftNumber).padStart(2, "0")}`, {
        fontFamily: '"Spectral", serif',
        fontSize: fontVal,
        fontStyle: "bold",
        color: "#F5C469"
      }).setOrigin(0, 0.5);
      this.hudScoreText = this.add.text(leftX, cy + (compact ? 11 : 13), `SCORE ${this.score}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: fontSmall,
        fontStyle: "bold",
        color: COL_CREAM_HEX
      }).setOrigin(0, 0.5);
      this.hudContainer.add([this.hudShiftText, this.hudScoreText]);
      const tokenX = pad + barW * (compact ? 0.21 : 0.22);
      const barMaxW = Math.max(92, Math.min(205, Math.floor(barW * 0.2)));
      this.hudTokenBarMaxW = barMaxW;
      const tokenLabel = this.add.text(tokenX, cy - (compact ? 12 : 14), "DAILY TOKEN BUDGET", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "9px" : "11px",
        fontStyle: "bold",
        color: COL_MUTED_CREAM_HEX
      }).setOrigin(0, 0.5);
      const tokenBarBg = this.add.rectangle(tokenX, cy + 5, barMaxW, compact ? 10 : 12, 593434).setOrigin(0, 0.5).setStrokeStyle(1, COL_BRASS, 0.6);
      this.hudTokenBarFill = this.add.rectangle(tokenX + 1, cy + 5, barMaxW - 2, compact ? 8 : 10, 16096779).setOrigin(0, 0.5);
      this.hudTokenText = this.add.text(tokenX + barMaxW + 8, cy + 5, `${this.tokens}/${this.maxTokens}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "12px" : "14px",
        fontStyle: "bold",
        color: "#FBBF24"
      }).setOrigin(0, 0.5);
      this.hudContainer.add([tokenLabel, tokenBarBg, this.hudTokenBarFill, this.hudTokenText]);
      const privX = pad + barW * (compact ? 0.56 : 0.55);
      this.hudPrivacyIcon = this.add.graphics();
      this.drawPrivacyShield(privX, cy, this.privacyStatus);
      const privTitle = this.add.text(privX + 20, cy - (compact ? 11 : 13), "PRIVACY SHIELD", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "9px" : "11px",
        fontStyle: "bold",
        color: COL_MUTED_CREAM_HEX
      }).setOrigin(0, 0.5);
      this.hudPrivacyText = this.add.text(privX + 20, cy + (compact ? 9 : 11), "SECURE", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "12px" : "14px",
        fontStyle: "bold",
        color: "#34D399"
      }).setOrigin(0, 0.5);
      this.hudContainer.add([this.hudPrivacyIcon, privTitle, this.hudPrivacyText]);
      const rightEdge = pad + barW - (compact ? 10 : 16);
      const helpBtnW = compact ? 30 : 34;
      const helpBtnX = rightEdge - helpBtnW / 2;
      const helpBg = this.add.rectangle(helpBtnX, cy, helpBtnW, compact ? 30 : 34, 1976635).setStrokeStyle(1.5, COL_BRASS, 0.85).setInteractive({ useHandCursor: true });
      const helpTxt = this.add.text(helpBtnX, cy, "?", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "15px" : "17px",
        fontStyle: "bold",
        color: "#E2E8F0"
      }).setOrigin(0.5);
      helpBg.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("sfx_pickup", 0.45);
        this.toggleHelpOverlay();
      });
      this.hudContainer.add([helpBg, helpTxt]);
      const muteBtnW = compact ? 54 : 66;
      const muteBtnX = helpBtnX - helpBtnW / 2 - muteBtnW / 2 - 8;
      const muteBg = this.add.rectangle(muteBtnX, cy, muteBtnW, compact ? 30 : 34, 1976635).setStrokeStyle(1.5, COL_BRASS, 0.7).setInteractive({ useHandCursor: true });
      this.hudMuteText = this.add.text(muteBtnX, cy, this.audio.isMuted() ? "MUTED" : "AUDIO", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "10px" : "11px",
        fontStyle: "bold",
        color: this.audio.isMuted() ? "#94A3B8" : "#E2E8F0"
      }).setOrigin(0.5);
      muteBg.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        const nowMuted = this.audio.toggleMute();
        this.saveData.muted = nowMuted;
        persistSaveData(this.saveData);
        this.hudMuteText.setText(nowMuted ? "MUTED" : "AUDIO");
        this.hudMuteText.setColor(nowMuted ? "#94A3B8" : "#E2E8F0");
      });
      this.hudContainer.add([muteBg, this.hudMuteText]);
      const queueX = muteBtnX - muteBtnW / 2 - (compact ? 12 : 18);
      const queueLabel = this.add.text(queueX, cy - (compact ? 11 : 13), "TICKETS LEFT", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "9px" : "11px",
        fontStyle: "bold",
        color: COL_MUTED_CREAM_HEX
      }).setOrigin(1, 0.5);
      this.hudQueueText = this.add.text(queueX, cy + (compact ? 9 : 11), `${this.getTicketsLeft()}`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "15px" : "18px",
        fontStyle: "bold",
        color: COL_CREAM_HEX
      }).setOrigin(1, 0.5);
      this.hudContainer.add([queueLabel, this.hudQueueText]);
      this.refreshHud();
    }
    drawPrivacyShield(cx, cy, status) {
      const g = this.hudPrivacyIcon;
      g.clear();
      const color = status === "breach" ? 15680580 : status === "warning" || this.auditActive ? 16096779 : 3462041;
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
      if (status === "secure") {
        g.beginPath();
        g.moveTo(cx - 4.5, cy);
        g.lineTo(cx - 1, cy + 4);
        g.lineTo(cx + 5.5, cy - 4);
        g.strokePath();
      } else if (status === "warning") {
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
    buildBoardChrome() {
      this.boardContainer.removeAll(true);
      const { w, pad, inboxTop, inboxH, compact } = this.layout;
      const trayW = w - pad * 2;
      const gfx = this.add.graphics();
      gfx.fillStyle(988970, 0.8);
      gfx.fillRoundedRect(pad, inboxTop, trayW, inboxH, 12);
      gfx.lineStyle(2, 4674921, 0.78);
      gfx.strokeRoundedRect(pad, inboxTop, trayW, inboxH, 12);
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
      this.inboxHeaderText = this.add.text(
        pad + 14,
        headerY,
        compact ? "JOB PACK INBOX \u2022 DRAG OR TAP PACK" : "JOB PACK INBOX  \u2022  DRAG MANILA PACK TO CRT MONITOR (OR TAP PACK THEN MONITOR)",
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "9px" : "11px",
          fontStyle: "bold",
          color: "#CBD5E1"
        }
      ).setOrigin(0, 0.5);
      this.auditBannerContainer = this.add.container(pad + trayW - 12, headerY);
      this.auditBannerBg = this.add.graphics();
      this.auditBannerText = this.add.text(-8, 0, "", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "9px" : "10px",
        fontStyle: "bold",
        color: "#94A3B8"
      }).setOrigin(1, 0.5);
      this.auditBannerContainer.add([this.auditBannerBg, this.auditBannerText]);
      this.boardContainer.add([gfx, this.inboxHeaderText, this.auditBannerContainer]);
      this.refreshAuditBanner();
    }
    refreshAuditBanner() {
      if (!this.auditBannerBg || !this.auditBannerText || !this.auditBannerText.active) return;
      const { compact } = this.layout;
      const pillH = compact ? 18 : 20;
      if (this.auditActive) {
        const label = compact ? `\u25CF AUDIT ACTIVE \u2022 ${this.auditTimeRemaining.toFixed(1)}s` : `\u25CF COMPLIANCE AUDIT ACTIVE \u2022 ${this.auditTimeRemaining.toFixed(1)}s`;
        this.auditBannerText.setText(label);
        this.auditBannerText.setColor("#FEF3C7");
        const pillW = Math.ceil(this.auditBannerText.width + 16);
        this.auditBannerBg.clear();
        this.auditBannerBg.fillStyle(10105874, 0.92);
        this.auditBannerBg.fillRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
        this.auditBannerBg.lineStyle(1.5, 16096779, 1);
        this.auditBannerBg.strokeRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
      } else {
        const label = compact ? `NEXT AUDIT: ${this.ticketsUntilAudit} PKTS` : `COMPLIANCE CHECKPOINT IN ${this.ticketsUntilAudit} PKT${this.ticketsUntilAudit === 1 ? "" : "S"}`;
        this.auditBannerText.setText(label);
        this.auditBannerText.setColor("#94A3B8");
        const pillW = Math.ceil(this.auditBannerText.width + 16);
        this.auditBannerBg.clear();
        this.auditBannerBg.fillStyle(1976635, 0.9);
        this.auditBannerBg.fillRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
        this.auditBannerBg.lineStyle(1, 4674921, 0.75);
        this.auditBannerBg.strokeRoundedRect(-pillW, -pillH / 2, pillW, pillH, 5);
      }
    }
    getInboxSlotPosition(slotIndex) {
      const { w, inboxTop, inboxH, cardW, compact } = this.layout;
      const gap = compact ? 8 : 14;
      const totalW = cardW * MAX_INBOX_SLOTS + gap * (MAX_INBOX_SLOTS - 1);
      const startX = (w - totalW) / 2 + cardW / 2;
      const headerOffset = compact ? 23 : 27;
      const centerY = inboxTop + headerOffset + (inboxH - headerOffset) / 2;
      return {
        x: startX + slotIndex * (cardW + gap),
        y: centerY
      };
    }
    buildToast() {
      if (this.toastContainer) {
        this.toastContainer.destroy(true);
      }
      const { w, toastY, compact } = this.layout;
      this.toastContainer = this.add.container(w / 2, toastY).setDepth(60);
      const pillW = Math.min(w - 36, compact ? 470 : 620);
      this.toastBg = this.add.rectangle(0, 0, pillW, compact ? 24 : 28, 988970, 0.94).setStrokeStyle(1.5, COL_BRASS, 0.75);
      this.toastText = this.add.text(0, 0, "NIGHT SHIFT ONLINE \u2014 SORT PAPER JOB PACKS INTO THE RIGHT CRT MONITORS", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "10px" : "12px",
        fontStyle: "bold",
        color: COL_CREAM_HEX
      }).setOrigin(0.5);
      this.toastContainer.add([this.toastBg, this.toastText]);
    }
    showToast(message, colorHex = "#F5D08A", borderHex = COL_BRASS) {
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
        ease: "Back.easeOut"
      });
    }
    buildStations() {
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
        const spriteSize = cfg.hasRateLimit ? Math.min(stationW * 0.48, stationH * 0.35, compact ? 78 : 104) : Math.min(stationW * 0.56, stationH * 0.44, compact ? 92 : 128);
        const spriteScale = spriteSize / 320;
        const baseSpriteY = cfg.hasRateLimit ? -stationH * 0.14 : -stationH * 0.03;
        const glowCircle = this.add.circle(0, baseSpriteY, spriteSize * 0.58, cfg.accentColor, 0.14).setBlendMode(import_phaser2.default.BlendModes.ADD);
        const sprite = this.add.image(0, baseSpriteY, cfg.spriteKey).setScale(spriteScale);
        const nameText = this.add.text(0, -stationH / 2 + (compact ? 15 : 19), `${cfg.name}`, {
          fontFamily: '"Spectral", serif',
          fontSize: compact ? "14px" : "17px",
          fontStyle: "bold",
          color: COL_CREAM_HEX
        }).setOrigin(0.5);
        const tierText = this.add.text(
          0,
          -stationH / 2 + (compact ? 31 : 37),
          `${cfg.tierLabel} \u2022 ${cfg.tokenCost === 0 ? "0 TOK" : `${cfg.tokenCost} TOK`} \u2022 ${cfg.speedLabel}`,
          {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? "9px" : "10px",
            fontStyle: "bold",
            color: cfg.accentHex
          }
        ).setOrigin(0.5);
        const capText = this.add.text(0, stationH / 2 - (compact ? 45 : 51), cfg.capabilitySummary, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "9px" : "10px",
          fontStyle: "bold",
          color: "#E5CFA8"
        }).setOrigin(0.5);
        const barW = stationW - (compact ? 20 : 30);
        const progY = stationH / 2 - (compact ? 15 : 18);
        const progressBg = this.add.rectangle(0, progY, barW, compact ? 10 : 12, 593434).setStrokeStyle(1, 4674921);
        const progressFill = this.add.rectangle(-barW / 2 + 1, progY, 0, compact ? 8 : 10, cfg.accentColor).setOrigin(0, 0.5);
        const statusText = this.add.text(0, progY - (compact ? 14 : 16), "READY \u2014 DROP PACK", {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "9px" : "10px",
          fontStyle: "bold",
          color: "#94A3B8"
        }).setOrigin(0.5);
        container.add([bgRect, glowCircle, sprite, nameText, tierText, capText, progressBg, progressFill, statusText]);
        const auditLockOverlay = this.add.container(0, 0).setVisible(false);
        const lockGfx = this.add.graphics();
        const lw = stationW - 6;
        const lh = stationH - 6;
        lockGfx.fillStyle(4524554, 0.88);
        lockGfx.fillRoundedRect(-lw / 2, -lh / 2, lw, lh, 10);
        lockGfx.fillStyle(16096779, 0.25);
        lockGfx.fillRoundedRect(-lw / 2 + 4, -lh / 2 + 4, lw - 8, 10, 3);
        lockGfx.fillRoundedRect(-lw / 2 + 4, lh / 2 - 14, lw - 8, 10, 3);
        lockGfx.lineStyle(2.5, 16096779, 0.95);
        lockGfx.strokeRoundedRect(-lw / 2, -lh / 2, lw, lh, 10);
        const lockCy = -28;
        lockGfx.lineStyle(3.5, 16639626, 1);
        lockGfx.beginPath();
        lockGfx.arc(0, lockCy - 10, 10, Math.PI, 0, false);
        lockGfx.strokePath();
        lockGfx.fillStyle(16096779, 1);
        lockGfx.fillRoundedRect(-15, lockCy - 10, 30, 24, 5);
        lockGfx.lineStyle(2, 7877903, 1);
        lockGfx.strokeRoundedRect(-15, lockCy - 10, 30, 24, 5);
        lockGfx.fillStyle(4524554, 1);
        lockGfx.fillCircle(0, lockCy, 3.2);
        lockGfx.fillRect(-1.5, lockCy + 1, 3, 7);
        const auditLockHeader = this.add.text(0, 4, "AUDIT LOCKDOWN", {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "12px" : "14px",
          fontStyle: "bold",
          color: "#FDE68A"
        }).setOrigin(0.5);
        const auditLockTimerText = this.add.text(0, 27, "7.0s", {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "18px" : "22px",
          fontStyle: "bold",
          color: "#FECACA"
        }).setOrigin(0.5);
        const auditLockSub = this.add.text(0, 48, "PRIVATE DATA VIOLATION", {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "8px" : "9px",
          fontStyle: "bold",
          color: "#FCA5A5"
        }).setOrigin(0.5);
        auditLockOverlay.add([lockGfx, auditLockHeader, auditLockTimerText, auditLockSub]);
        let auditWatchBadge;
        if (cfg.isCloud) {
          auditWatchBadge = this.add.container(stationW / 2 - 10, -stationH / 2 + (compact ? 15 : 18)).setVisible(this.auditActive);
          const badgeBg = this.add.rectangle(-24, 0, compact ? 46 : 52, compact ? 15 : 17, 10105874, 0.96).setStrokeStyle(1.2, 16096779, 1);
          const badgeTxt = this.add.text(-24, 0, "AUDIT", {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? "8px" : "9px",
            fontStyle: "bold",
            color: "#FEF3C7"
          }).setOrigin(0.5);
          auditWatchBadge.add([badgeBg, badgeTxt]);
        }
        const runtime = {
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
          hovered: false
        };
        if (cfg.hasRateLimit) {
          const rateY = stationH / 2 - (compact ? 64 : 73);
          const rateW = barW * 0.84;
          const rateLabel = this.add.text(-rateW / 2, rateY - 9, "RATE LIMIT", {
            fontFamily: '"Space Mono", monospace',
            fontSize: "9px",
            fontStyle: "bold",
            color: "#94A3B8"
          }).setOrigin(0, 0.5);
          const rateBg = this.add.rectangle(0, rateY + 2, rateW, 7, 593434).setStrokeStyle(1, 4674921);
          const rateFill = this.add.rectangle(-rateW / 2 + 1, rateY + 2, 0, 5, 3718648).setOrigin(0, 0.5);
          const lockOverlay = this.add.rectangle(0, 0, stationW - 4, stationH - 4, 8330525, 0.78).setVisible(false);
          const lockText = this.add.text(0, 0, "RATE LIMITED\n0.0s", {
            fontFamily: '"Space Mono", monospace',
            fontSize: compact ? "13px" : "16px",
            fontStyle: "bold",
            color: "#FECACA",
            align: "center"
          }).setOrigin(0.5).setVisible(false);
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
        const hitZone = this.add.rectangle(0, 0, stationW, stationH, 0, 0).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          if (this.screen !== "playing" || this.paused) return;
          if (this.selectedTicketId !== null) {
            this.attemptRouteTicket(this.selectedTicketId, id);
          }
        });
        hitZone.on("pointerover", () => {
          if (this.selectedTicketId !== null) {
            runtime.hovered = true;
            this.drawStationChrome(runtime);
          }
        });
        hitZone.on("pointerout", () => {
          runtime.hovered = false;
          this.drawStationChrome(runtime);
        });
        container.add(hitZone);
        this.drawStationChrome(runtime);
        this.stations.set(id, runtime);
      });
    }
    drawStationChrome(st) {
      const g = st.bgRect;
      g.clear();
      const hw = st.w / 2;
      const hh = st.h / 2;
      const isAuditLocked = st.auditLockdownRemaining > 0;
      const isLocked = isAuditLocked || st.cooldownRemaining > 0 || st.stallRemaining > 0;
      const isAuditWatched = this.auditActive && st.config.isCloud && !isLocked;
      const isBusy = st.activeTicket !== null;
      const borderColor = isLocked ? 15680580 : st.hovered ? 16707722 : isAuditWatched ? 16096779 : isBusy ? st.config.accentColor : COL_BRASS;
      const borderAlpha = isLocked ? 0.95 : st.hovered ? 1 : isAuditWatched ? 0.9 : isBusy ? 0.95 : 0.48;
      const lineW = isAuditLocked ? 2.8 : st.hovered ? 3 : isAuditWatched || isBusy ? 2.5 : 1.5;
      g.fillStyle(st.hovered && !isLocked ? 1976635 : 988970, 0.86);
      g.fillRoundedRect(-hw, -hh, st.w, st.h, 12);
      g.lineStyle(lineW, borderColor, borderAlpha);
      g.strokeRoundedRect(-hw, -hh, st.w, st.h, 12);
      g.fillStyle(isAuditLocked ? 16096779 : isLocked ? 15680580 : st.config.accentColor, 0.92);
      g.fillRoundedRect(-hw + 16, -hh, st.w - 32, 4, 2);
    }
    startShift(shiftNum) {
      this.audio.unlockAndStartBgm();
      this.destroyOverlays();
      this.currentShiftNumber = Math.max(1, shiftNum);
      this.shiftConfig = buildShiftConfig(this.currentShiftNumber);
      this.screen = "playing";
      this.paused = false;
      this.tokens = this.shiftConfig.tokenBudget;
      this.maxTokens = this.shiftConfig.tokenBudget;
      this.score = 0;
      this.lives = 1;
      this.privacyStatus = "secure";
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
      this.setWorkerMood("idle", 0, "Clocked in...");
      this.refillInbox(true);
      this.refreshHud();
      this.showToast(
        `${this.shiftConfig.name} \u2014 ${this.shiftConfig.subtitle}`,
        "#F5D08A",
        COL_BRASS
      );
    }
    refillInbox(initial = false) {
      const occupied = new Set(this.inboxViews.map((v) => v.slotIndex));
      let spawnedUrgent = false;
      for (let slot = 0; slot < MAX_INBOX_SLOTS; slot++) {
        if (occupied.has(slot)) continue;
        if (this.pendingQueue.length === 0) break;
        const nextTicket = this.pendingQueue.shift();
        const view = this.createTicketCard(nextTicket, slot);
        this.inboxViews.push(view);
        view.container.setPosition(view.homeX, view.homeY - 30);
        view.container.setAlpha(0);
        this.tweens.add({
          targets: view.container,
          y: view.homeY,
          alpha: 1,
          duration: 240,
          delay: initial ? slot * 70 : 0,
          ease: "Cubic.easeOut"
        });
        if (nextTicket.urgent) {
          spawnedUrgent = true;
        }
        if (nextTicket.modifier === "emergency_bug" && !initial) {
          this.showToast(
            `\u26A1 EMERGENCY BUG ${nextTicket.code}! ROUTE BEFORE ${(nextTicket.timeRemainingSec ?? 18).toFixed(0)}s TIMER EXPIRES!`,
            "#FCA5A5",
            15680580
          );
        }
        if (!initial) {
          break;
        }
      }
      if (spawnedUrgent) {
        this.audio.playSfx("sfx_risk_alarm", 0.52);
      }
      this.refreshHud();
    }
    createTicketCard(data, slotIndex) {
      const pos = this.getInboxSlotPosition(slotIndex);
      const { cardW, cardH, compact } = this.layout;
      const container = this.add.container(pos.x, pos.y).setDepth(30);
      const cardBg = this.add.graphics();
      const view = {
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
        dragStartY: 0
      };
      this.drawTicketCardBg(view, false);
      const topY = -cardH / 2 + (compact ? 11 : 13);
      const codeTxt = this.add.text(-cardW / 2 + 10, topY, data.code, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "10px" : "11px",
        fontStyle: "bold",
        color: data.modifier === "emergency_bug" ? "#B91C1C" : data.modifier === "multi_audit" ? "#4338CA" : data.urgent ? "#B91C1C" : "#5C3A21"
      }).setOrigin(0, 0.5);
      let topRightTag = null;
      if (data.modifier === "emergency_bug") {
        const rem = data.timeRemainingSec ?? data.deadlineSec ?? 20;
        topRightTag = this.add.text(cardW / 2 - 10, topY, `\u23F1 ${rem.toFixed(1)}s`, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "9px" : "10px",
          fontStyle: "bold",
          color: "#DC2626"
        }).setOrigin(1, 0.5);
        view.timerText = topRightTag;
      } else if (data.modifier === "multi_audit") {
        topRightTag = this.add.text(cardW / 2 - 10, topY, `STEP ${data.auditStep ?? 1}/2`, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "8px" : "9px",
          fontStyle: "bold",
          color: data.auditStep === 2 ? "#B45309" : "#4338CA"
        }).setOrigin(1, 0.5);
      } else if (data.urgent) {
        topRightTag = this.add.text(cardW / 2 - 10, topY, "URGENT", {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "8px" : "9px",
          fontStyle: "bold",
          color: "#B91C1C"
        }).setOrigin(1, 0.5);
      }
      const titleTxt = this.add.text(-cardW / 2 + 10, topY + (compact ? 15 : 18), data.title, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? "11px" : "13px",
        fontStyle: "bold",
        color: COL_INK_HEX,
        wordWrap: { width: cardW - 20 }
      }).setOrigin(0, 0.5);
      container.add([cardBg, codeTxt, titleTxt]);
      if (topRightTag) container.add(topRightTag);
      const badgeW = cardW - 18;
      const badges = [];
      if (data.modifier === "multi_audit") {
        const step = data.auditStep ?? 1;
        const step1Lbl = data.auditStep1Label ?? "LOCAL/CLOUD";
        const step2Lbl = data.auditStep2Label ?? "FRONTIER";
        if (step === 1) {
          badges.push({
            label: `\u2605 1/2: ${step1Lbl} \u2192 ${step2Lbl}`,
            bg: 14739455,
            stroke: 4405450,
            textHex: "#312E81",
            isModifier: true
          });
        } else {
          badges.push({
            label: `\u2605 2/2: SEND TO ${step2Lbl}`,
            bg: 16708551,
            stroke: 14251782,
            textHex: "#92400E",
            isModifier: true
          });
        }
      } else if (data.modifier === "emergency_bug") {
        const targetHint = data.privacy === "Private" ? "VAULT" : "FRONTIER";
        badges.push({
          label: `\u26A1 EMERGENCY \u2192 ${targetHint}`,
          bg: 16704226,
          stroke: 14427686,
          textHex: "#991B1B",
          isModifier: true
        });
      }
      badges.push(
        data.complexity === "Exception" ? { label: "\u25C6 EXCEPTION", bg: 16708551, stroke: 11817737, textHex: "#92400E" } : { label: "\u25CF STANDARD", bg: 14739455, stroke: 3900150, textHex: "#1E40AF" },
        data.privacy === "Private" ? { label: "\u25A0 PRIVATE / SENSITIVE", bg: 13761253, stroke: 292951, textHex: "#065F46" } : { label: "\u25CB PUBLIC / SAFE", bg: 14742270, stroke: 165063, textHex: "#075985" },
        data.risk === "High" ? { label: "\u25B2 HIGH RISK", bg: 16704226, stroke: 12131356, textHex: "#991B1B" } : { label: "\u25BD LOW RISK", bg: 15197668, stroke: 7893356, textHex: "#44403C" }
      );
      const pillsTop = topY + (compact ? 27 : 32);
      const pillsBottom = cardH / 2 - (compact ? 6 : 8);
      const availH = Math.max(54, pillsBottom - pillsTop);
      const count = badges.length;
      const badgeGap = availH / count;
      const badgeH = Math.max(14, Math.min(compact ? 18 : 22, badgeGap - 3));
      const badgeFontSize = count === 4 ? compact ? "8px" : "9px" : compact ? "9px" : "10px";
      badges.forEach((b, i) => {
        const by = pillsTop + badgeGap * (i + 0.5);
        const pill = this.add.rectangle(0, by, badgeW, badgeH, b.bg, 0.96).setStrokeStyle(b.isModifier ? 1.6 : 1.2, b.stroke, 0.9);
        const txt = this.add.text(0, by, b.label, {
          fontFamily: '"Space Mono", monospace',
          fontSize: badgeFontSize,
          fontStyle: "bold",
          color: b.textHex
        }).setOrigin(0.5);
        if (b.isModifier) {
          view.modifierPill = pill;
        }
        container.add([pill, txt]);
      });
      container.setSize(cardW, cardH);
      container.setInteractive({ draggable: true, useHandCursor: true });
      container.on("pointerdown", (pointer) => {
        if (this.screen !== "playing" || this.paused) return;
        this.audio.unlockAndStartBgm();
        view.dragStartX = pointer.x;
        view.dragStartY = pointer.y;
      });
      container.on("dragstart", () => {
        if (this.screen !== "playing" || this.paused) return;
        view.dragging = true;
        this.selectedTicketId = data.id;
        this.refreshTicketSelections();
        this.audio.playSfx("sfx_pickup", 0.55);
        this.setWorkerMood("reach", 0.8);
        container.setDepth(200);
        this.tweens.killTweensOf(container);
        container.setScale(1.05);
        container.setAngle(-1.5);
      });
      container.on("drag", (_pointer, dragX, dragY) => {
        if (!view.dragging) return;
        container.setPosition(dragX, dragY);
        this.updateHoverStation(dragX, dragY);
        this.drawTether(dragX, dragY);
      });
      container.on("dragend", (pointer) => {
        if (!view.dragging) return;
        view.dragging = false;
        this.tetherGfx.clear();
        container.setScale(1);
        container.setAngle(0);
        const movedDist = import_phaser2.default.Math.Distance.Between(view.dragStartX, view.dragStartY, pointer.x, pointer.y);
        const targetStation = this.findStationAt(container.x, container.y);
        this.clearStationHover();
        if (targetStation) {
          const routed = this.attemptRouteTicket(data.id, targetStation.config.id);
          if (routed) return;
        } else if (movedDist < 12) {
          this.selectedTicketId = data.id;
          this.refreshTicketSelections();
          this.showToast(`SELECTED ${data.code} (${data.title}) \u2014 TAP A CRT MONITOR`, "#F5D08A", COL_BRASS);
        }
        container.setDepth(30);
        this.tweens.add({
          targets: container,
          x: view.homeX,
          y: view.homeY,
          duration: 190,
          ease: "Back.easeOut"
        });
      });
      container.on("pointerup", (pointer) => {
        if (this.screen !== "playing" || this.paused || view.dragging) return;
        const movedDist = import_phaser2.default.Math.Distance.Between(view.dragStartX, view.dragStartY, pointer.x, pointer.y);
        if (movedDist < 12) {
          this.selectedTicketId = this.selectedTicketId === data.id ? null : data.id;
          this.audio.playSfx("sfx_pickup", 0.45);
          this.refreshTicketSelections();
        }
      });
      return view;
    }
    drawTicketCardBg(view, selected) {
      const g = view.cardBg;
      g.clear();
      const hw = view.w / 2;
      const hh = view.h / 2;
      const topStripe = view.data.modifier === "emergency_bug" ? 14427686 : view.data.modifier === "multi_audit" ? view.data.auditStep === 2 ? 14251782 : 5195493 : view.data.risk === "High" ? 14427686 : view.data.complexity === "Exception" ? 14251782 : view.data.privacy === "Private" ? 366185 : 165063;
      g.fillStyle(COL_PAPER_SHADOW, 0.45);
      g.fillRoundedRect(-hw + 3, -hh + 4, view.w, view.h, 6);
      g.fillStyle(selected ? COL_PAPER_SELECTED : COL_PAPER, 0.99);
      g.fillRoundedRect(-hw, -hh, view.w, view.h, 6);
      g.fillStyle(selected ? 16708551 : 15455399, 1);
      g.fillRoundedRect(-hw + 2, -hh + 1, Math.min(78, view.w * 0.42), 18, { tl: 5, tr: 5, bl: 0, br: 0 });
      g.lineStyle(1, 14073760, 0.55);
      g.lineBetween(-hw + 8, -hh + 20, hw - 8, -hh + 20);
      const borderCol = selected ? 16096779 : view.data.modifier === "emergency_bug" ? 14427686 : view.data.modifier === "multi_audit" ? 5195493 : 7032629;
      g.lineStyle(selected ? 2.5 : view.data.modifier ? 2 : 1.5, borderCol, selected ? 1 : 0.9);
      g.strokeRoundedRect(-hw, -hh, view.w, view.h, 6);
      g.fillStyle(topStripe, 0.95);
      g.fillRoundedRect(-hw, -hh + 6, 4, view.h - 12, 2);
    }
    refreshTicketSelections() {
      for (const v of this.inboxViews) {
        this.drawTicketCardBg(v, this.selectedTicketId === v.data.id);
      }
    }
    findStationAt(x, y) {
      for (const st of this.stations.values()) {
        if (x >= st.x - st.w / 2 - 10 && x <= st.x + st.w / 2 + 10 && y >= st.y - st.h / 2 - 10 && y <= st.y + st.h / 2 + 10) {
          return st;
        }
      }
      return null;
    }
    updateHoverStation(x, y) {
      const target = this.findStationAt(x, y);
      for (const st of this.stations.values()) {
        const nextHover = st === target;
        if (st.hovered !== nextHover) {
          st.hovered = nextHover;
          this.drawStationChrome(st);
        }
      }
    }
    clearStationHover() {
      for (const st of this.stations.values()) {
        if (st.hovered) {
          st.hovered = false;
          this.drawStationChrome(st);
        }
      }
    }
    drawTether(fromX, fromY) {
      this.tetherGfx.clear();
      const target = this.findStationAt(fromX, fromY);
      if (!target) return;
      const isLocked = target.auditLockdownRemaining > 0 || target.cooldownRemaining > 0;
      const col = isLocked ? 15680580 : target.config.accentColor;
      this.tetherGfx.lineStyle(3, col, 0.88);
      this.tetherGfx.beginPath();
      this.tetherGfx.moveTo(fromX, fromY);
      this.tetherGfx.lineTo(target.x, target.y);
      this.tetherGfx.strokePath();
      this.tetherGfx.fillStyle(col, 1);
      this.tetherGfx.fillCircle(target.x, target.y, 6);
    }
    triggerAuditCheckpoint() {
      if (this.screen !== "playing" || this.auditActive) return;
      this.auditActive = true;
      this.auditTimeRemaining = AUDIT_DURATION_SEC;
      this.auditViolationOccurred = false;
      this.auditCooldownTimer = AUDIT_INTERVAL_SEC;
      this.audio.playSfx("sfx_audit_chime", 0.72);
      for (const st of this.stations.values()) {
        if (st.auditWatchBadge) {
          st.auditWatchBadge.setVisible(true);
        }
        this.drawStationChrome(st);
      }
      if (this.workerMood !== "stress" && this.workerMood !== "sip") {
        this.setWorkerMood("reach", 1.4, "Audit check!");
      }
      this.showToast(
        `COMPLIANCE AUDIT CHECKPOINT (${AUDIT_DURATION_SEC.toFixed(0)}s) \u2014 KEEP PRIVATE PACKS OFF CLOUD!`,
        "#FDE68A",
        16096779
      );
      this.refreshHud();
      this.refreshAuditBanner();
    }
    attemptRouteTicket(ticketId, stationId) {
      if (this.screen !== "playing") return false;
      const idx = this.inboxViews.findIndex((v) => v.data.id === ticketId);
      if (idx < 0) return false;
      const view = this.inboxViews[idx];
      const ticket = view.data;
      const station = this.stations.get(stationId);
      if (!station) return false;
      if (station.auditLockdownRemaining > 0) {
        this.audio.playSfx("sfx_warning", 0.72);
        this.setWorkerMood("stress", 1.2, "Station sealed!");
        this.showToast(
          `${station.config.name.toUpperCase()} IN AUDIT LOCKDOWN (${station.auditLockdownRemaining.toFixed(1)}s) \u2014 REROUTE!`,
          "#FCA5A5",
          15680580
        );
        this.spawnPopup(station.x, station.y - 30, "LOCKED!", "#EF4444");
        return false;
      }
      if (station.cooldownRemaining > 0) {
        this.audio.playSfx("sfx_warning", 0.65);
        this.setWorkerMood("stress", 1.2, "Rate limited!");
        this.showToast(
          `${station.config.name.toUpperCase()} RATE LIMITED (${station.cooldownRemaining.toFixed(1)}s) \u2014 REROUTE!`,
          "#FDBA74",
          16347926
        );
        this.spawnPopup(station.x, station.y - 30, "LOCKED!", "#F97316");
        return false;
      }
      if (station.stallRemaining > 0 || station.activeTicket !== null) {
        this.audio.playSfx("sfx_warning", 0.5);
        this.setWorkerMood("stress", 0.8, "Monitor busy!");
        this.showToast(`${station.config.name.toUpperCase()} IS BUSY \u2014 WAIT OR USE ANOTHER MONITOR`, "#FDBA74", 16096779);
        this.spawnPopup(station.x, station.y - 30, "BUSY", "#F59E0B");
        return false;
      }
      if (ticket.privacy === "Private" && station.config.isCloud) {
        this.privacyStrikes += 1;
        this.errorCount += 1;
        if (this.auditActive) {
          this.auditViolationOccurred = true;
        }
        let otherCloudLocked = true;
        for (const st of this.stations.values()) {
          if (st.config.isCloud && st.config.id !== station.config.id && st.auditLockdownRemaining <= 0) {
            otherCloudLocked = false;
            break;
          }
        }
        const shouldEscalate = this.privacyStrikes >= MAX_PRIVACY_STRIKES || otherCloudLocked;
        if (shouldEscalate) {
          this.privacyStatus = "breach";
          this.lives = 0;
          this.audio.playSfx("sfx_lockdown", 0.9);
          this.audio.playSfx("sfx_error", 0.85);
          this.setWorkerMood("stress", 4, "BREACH! ALARM!");
          this.triggerAlertFlash(0.65);
          this.cameras.main.shake(300, 0.012);
          this.refreshHud();
          const reasonDetail = this.privacyStrikes >= MAX_PRIVACY_STRIKES ? `Repeated private data violations (${this.privacyStrikes}/${MAX_PRIVACY_STRIKES} strikes) on ${ticket.code}. Cloud access revoked by Compliance Audit!` : `All cloud monitors locked down after routing private pack ${ticket.code} to ${station.config.name}. Private data must stay on local monitors!`;
          this.endShift(false, "privacy_breach", "PRIVACY BREACH DETECTED", reasonDetail);
          return true;
        }
        const lockDur = this.auditActive ? LOCKDOWN_AUDIT_SEC : LOCKDOWN_NORMAL_SEC;
        const fine = this.auditActive ? 15 : 10;
        this.tokens = Math.max(0, this.tokens - fine);
        this.privacyStatus = "warning";
        station.auditLockdownRemaining = lockDur;
        station.auditLockOverlay.setVisible(true);
        station.auditLockTimerText.setText(`${lockDur.toFixed(1)}s`);
        this.audio.playSfx("sfx_lockdown", 0.88);
        this.setWorkerMood("stress", 2.4, this.auditActive ? "AUDIT LOCKDOWN!" : "LOCKED DOWN!");
        this.triggerAlertFlash(0.55);
        this.cameras.main.shake(220, 8e-3);
        this.spawnPopup(station.x, station.y - 36, `AUDIT LOCKDOWN ${lockDur.toFixed(0)}s!`, "#EF4444");
        this.spawnPopup(station.x, station.y - 12, `-${fine} TOK`, "#F59E0B");
        this.showToast(
          `${this.auditActive ? "AUDIT VIOLATION! " : "COMPLIANCE LOCKDOWN! "}${station.config.name.toUpperCase()} SEALED ${lockDur.toFixed(0)}s (-${fine} TOK \u2022 STRIKE ${this.privacyStrikes}/${MAX_PRIVACY_STRIKES})`,
          "#FCA5A5",
          15680580
        );
        this.drawStationChrome(station);
        this.refreshHud();
        this.checkTokenExhaustion();
        return false;
      }
      const isAuditStep1 = ticket.modifier === "multi_audit" && ticket.auditStep === 1;
      if (isAuditStep1) {
        const validStep1 = ticket.privacy === "Private" ? stationId === "local" : stationId === "local" || stationId === "cloud";
        if (!validStep1) {
          this.audio.playSfx("sfx_warning", 0.65);
          this.setWorkerMood("stress", 1.1, "Step 1 first!");
          const reqLabel = ticket.auditStep1Label ?? (ticket.privacy === "Private" ? "LOCAL NODE" : "LOCAL/CLOUD");
          this.showToast(
            `AUDIT ${ticket.code} STEP 1/2 FIRST: ROUTE TO ${reqLabel} BEFORE ${ticket.auditStep2Label ?? "TIER 1"}!`,
            "#C7D2FE",
            6514417
          );
          this.spawnPopup(station.x, station.y - 30, "STEP 1 FIRST!", "#818CF8");
          return false;
        }
      }
      if (!isAuditStep1 && ticket.risk === "High" && (stationId === "local" || stationId === "cloud")) {
        this.lives = 0;
        this.audio.playSfx("sfx_error", 0.85);
        this.setWorkerMood("stress", 4, "CRITICAL FAIL!");
        this.triggerAlertFlash();
        this.cameras.main.shake(260, 0.01);
        const neededName = ticket.privacy === "Private" ? "Vault Core (Tier 1-L)" : "Frontier Trial (Tier 1)";
        this.endShift(
          false,
          "high_risk_failure",
          "HIGH-RISK TASK FAILED",
          `${ticket.code} (${ticket.title}) exceeded ${station.config.name}'s capability. High-Risk packs require ${neededName}!`
        );
        return true;
      }
      if (!isAuditStep1 && ticket.complexity === "Exception" && (stationId === "local" || stationId === "cloud")) {
        const fine = 15;
        this.tokens = Math.max(0, this.tokens - fine);
        this.errorCount += 1;
        station.stallRemaining = 1.6;
        this.audio.playSfx("sfx_error", 0.7);
        this.setWorkerMood("stress", 1.4, `-${fine} TOK fine!`);
        this.triggerAlertFlash(0.35);
        this.cameras.main.shake(150, 5e-3);
        this.showToast(
          `ROUTING ERROR: -${fine} TOK FINE! EXCEPTIONS NEED FRONTIER / VAULT`,
          "#FCA5A5",
          15680580
        );
        this.spawnPopup(station.x, station.y - 30, `-${fine} TOK FINE`, "#EF4444");
        this.refreshHud();
        this.checkTokenExhaustion();
        return false;
      }
      if (this.tokens < station.config.tokenCost) {
        this.audio.playSfx("sfx_error", 0.8);
        this.setWorkerMood("stress", 4, "Out of tokens!");
        this.triggerAlertFlash();
        this.endShift(
          false,
          "token_exhaustion",
          "TOKEN BUDGET EXHAUSTED",
          `Not enough tokens (${this.tokens} left) to run ${station.config.name} (${station.config.tokenCost} TOK required).`
        );
        return true;
      }
      this.tokens -= station.config.tokenCost;
      this.spawnFlyingPacket(station.x, station.y, station.config.accentColor);
      const isWaste = station.config.tokenCost > 0 && ticket.complexity === "Standard" && ticket.risk === "Low";
      if (isWaste) {
        this.wastedTokens += station.config.tokenCost;
        this.audio.playSfx("sfx_warning", 0.6);
        this.setWorkerMood("stress", 1.2, "Pricey route...");
        this.showToast(
          `WASTE WARNING: SPENT ${station.config.tokenCost} TOK ON STANDARD PACK!`,
          "#FDBA74",
          16096779
        );
        this.spawnPopup(station.x, station.y - 34, `-${station.config.tokenCost} TOK (WASTE)`, "#F59E0B");
      } else {
        this.audio.playSfx("sfx_drop", 0.65);
        this.setWorkerMood("reach", 0.9, isAuditStep1 ? "Audit Step 1..." : `Filing ${ticket.code}`);
        if (station.config.tokenCost > 0) {
          this.spawnPopup(station.x, station.y - 34, `-${station.config.tokenCost} TOK`, "#FBBF24");
        } else if (isAuditStep1) {
          this.spawnPopup(station.x, station.y - 34, "STEP 1/2!", "#818CF8");
        } else {
          this.spawnPopup(station.x, station.y - 34, "ZERO-WASTE!", "#34D399");
        }
        this.showToast(
          isAuditStep1 ? `AUDIT ${ticket.code} STEP 1/2 RUNNING ON ${station.config.name.toUpperCase()}` : `ROUTED ${ticket.code} TO ${station.config.name.toUpperCase()}`,
          station.config.accentHex,
          station.config.accentColor
        );
      }
      this.inboxViews.splice(idx, 1);
      view.container.destroy(true);
      if (this.selectedTicketId === ticket.id) {
        this.selectedTicketId = null;
      }
      station.activeTicket = ticket;
      station.processElapsed = 0;
      station.processDuration = station.config.processTimeSec;
      station.statusText.setText(
        isAuditStep1 ? `AUDIT 1/2 ${ticket.code}...` : `PROCESSING ${ticket.code}...`
      );
      station.statusText.setColor(station.config.accentHex);
      if (station.config.hasRateLimit) {
        station.rateHeat = Math.min(station.config.maxRateHeat, station.rateHeat + station.config.heatPerUse);
        if (station.rateHeat >= station.config.maxRateHeat) {
          station.cooldownRemaining = station.config.cooldownSec;
          this.audio.playSfx("sfx_warning", 0.72);
          this.setWorkerMood("stress", 1.8, "Overheated!");
          this.showToast(
            `FREE CLOUD API RATE LIMIT HIT! COOLDOWN ${station.config.cooldownSec.toFixed(1)}s`,
            "#FCA5A5",
            16347926
          );
        }
      }
      this.drawStationChrome(station);
      this.refreshHud();
      this.refillTimer = 0.25;
      this.checkTokenExhaustion();
      return true;
    }
    checkTokenExhaustion() {
      if (this.screen !== "playing") return;
      const activeAuditStep1 = [];
      for (const st of this.stations.values()) {
        if (st.activeTicket && st.activeTicket.modifier === "multi_audit" && st.activeTicket.auditStep === 1) {
          activeAuditStep1.push(st.activeTicket);
        }
      }
      const remainingTickets = [
        ...this.inboxViews.map((v) => v.data),
        ...this.pendingQueue,
        ...activeAuditStep1
      ];
      const hasVault = this.shiftConfig.stationIds.includes("vault");
      const minNeeded = getMinTokensForTickets(remainingTickets, hasVault);
      if (this.tokens < minNeeded) {
        this.lives = 0;
        this.audio.playSfx("sfx_error", 0.85);
        this.setWorkerMood("stress", 4, "Budget broke!");
        this.triggerAlertFlash();
        this.cameras.main.shake(220, 8e-3);
        this.endShift(
          false,
          "token_exhaustion",
          "TOKEN BUDGET EXHAUSTED",
          `Only ${this.tokens} TOK left, but remaining Exception / High-Risk packs require at least ${minNeeded} TOK. Avoid wasting Frontier Trial on Standard packs!`
        );
      }
    }
    completeStationTicket(station) {
      const ticket = station.activeTicket;
      if (!ticket) return;
      station.activeTicket = null;
      station.processElapsed = 0;
      station.progressFill.width = 0;
      station.statusText.setText("READY \u2014 DROP PACK");
      station.statusText.setColor("#94A3B8");
      station.sprite.y = station.baseSpriteY;
      this.drawStationChrome(station);
      if (ticket.modifier === "multi_audit" && ticket.auditStep === 1) {
        ticket.auditStep = 2;
        this.score += 100;
        this.audio.playSfx("sfx_complete", 0.6);
        this.spawnPopup(station.x, station.y - 10, "STEP 1 DONE +100", "#818CF8");
        this.spawnBurstParticles(station.x, station.y, 6514417);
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
            ease: "Back.easeOut"
          });
        } else {
          this.pendingQueue.unshift(ticket);
        }
        if (this.workerMood !== "stress") {
          this.setWorkerMood("reach", 1, "Step 2 ready!");
        }
        this.showToast(
          `AUDIT ${ticket.code} STEP 1/2 COMPLETE \u2014 NOW SEND STEP 2/2 TO ${ticket.auditStep2Label ?? "FRONTIER"}!`,
          "#FDE68A",
          14251782
        );
        this.refreshHud();
        return;
      }
      this.ticketsProcessed += 1;
      const optimal = !(station.config.tokenCost > 0 && ticket.complexity === "Standard" && ticket.risk === "Low");
      const isSpecial = ticket.modifier !== void 0;
      const pts = isSpecial ? 220 : optimal ? 150 : 60;
      this.score += pts;
      this.audio.playSfx("sfx_complete", 0.6);
      this.spawnPopup(station.x, station.y - 10, `+${pts}`, "#34D399");
      this.spawnBurstParticles(station.x, station.y, station.config.accentColor);
      this.refreshHud();
      if (this.getTicketsLeft() === 0) {
        this.handleVictory();
        return;
      }
      if (!this.auditActive) {
        this.ticketsUntilAudit -= 1;
        if (this.ticketsUntilAudit <= 0) {
          this.ticketsUntilAudit = AUDIT_TICKET_CADENCE;
          this.triggerAuditCheckpoint();
        } else {
          this.refreshAuditBanner();
        }
      }
      const isDifficult = ticket.complexity === "Exception" || ticket.risk === "High" || ticket.modifier !== void 0;
      if (this.workerMood !== "stress") {
        if (isDifficult) {
          const sipCaption = ticket.modifier === "multi_audit" ? "Audit cleared! *sip*" : ticket.modifier === "emergency_bug" ? "Bug fixed! *sip*" : "Tough one! *sip*";
          this.setWorkerMood("sip", 2.85, sipCaption);
        } else {
          this.setWorkerMood("relieved", 1.1, optimal ? "Clean route!" : "Done.");
        }
      }
    }
    handleEmergencyTimeout(view) {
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
      this.audio.playSfx("sfx_error", 0.85);
      this.setWorkerMood("stress", 1.9, "SLA MISSED!");
      this.triggerAlertFlash(0.5);
      this.cameras.main.shake(220, 9e-3);
      this.spawnPopup(view.homeX, view.homeY, `SLA FAILED -${fine} TOK`, "#EF4444");
      this.showToast(
        `EMERGENCY ${ticket.code} EXPIRED! -${fine} TOK SLA PENALTY!`,
        "#FCA5A5",
        15680580
      );
      this.refillTimer = 0.25;
      this.refreshHud();
      this.checkTokenExhaustion();
      if (this.screen === "playing" && this.getTicketsLeft() === 0) {
        this.handleVictory();
      }
    }
    handleVictory() {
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
      this.setWorkerMood("sip", 3, "Shift cleared!");
      this.audio.playSfx("sfx_victory", 0.72);
      this.endShift(
        true,
        "victory",
        `SHIFT ${String(this.currentShiftNumber).padStart(2, "0")} COMPLETE!`,
        unlockedVault ? `All ${this.shiftConfig.tickets.length} job packs sorted cleanly! NEW MONITOR UNLOCKED: Vault Core (Tier 1-L) for Shift 02!` : `All ${this.shiftConfig.tickets.length} job packs sorted with ${this.tokens} TOK spared (+${tokenBonus} efficiency bonus).`,
        unlockedVault,
        efficiency
      );
    }
    computeEfficiency() {
      const wastePenalty = Math.min(45, Math.round(this.wastedTokens * 0.7));
      const errPenalty = Math.min(30, this.errorCount * 12);
      return Math.max(10, 100 - wastePenalty - errPenalty);
    }
    endShift(won, reason, headline, detail, unlockedVault = false, efficiencyOverride) {
      this.screen = "gameover";
      this.outcomeReason = reason;
      this.tetherGfx.clear();
      const efficiency = won ? efficiencyOverride ?? this.computeEfficiency() : 0;
      const grade = !won ? "F" : efficiency >= 95 ? "S" : efficiency >= 85 ? "A" : efficiency >= 70 ? "B" : "C";
      const outcome = {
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
        unlockedVault
      };
      this.buildResultOverlay(outcome);
    }
    getTicketsLeft() {
      let activeOnStations = 0;
      for (const st of this.stations.values()) {
        if (st.activeTicket) activeOnStations += 1;
      }
      return this.pendingQueue.length + this.inboxViews.length + activeOnStations;
    }
    refreshHud() {
      if (!this.hudShiftText) return;
      this.hudShiftText.setText(`SHIFT ${String(this.currentShiftNumber).padStart(2, "0")}`);
      this.hudScoreText.setText(`SCORE ${this.score}`);
      this.hudTokenText.setText(`${this.tokens}/${this.maxTokens}`);
      const ratio = this.maxTokens > 0 ? import_phaser2.default.Math.Clamp(this.tokens / this.maxTokens, 0, 1) : 0;
      this.hudTokenBarFill.width = Math.max(0, (this.hudTokenBarMaxW - 2) * ratio);
      const barColor = ratio > 0.45 ? 3462041 : ratio > 0.2 ? 16096779 : 15680580;
      this.hudTokenBarFill.setFillStyle(barColor);
      this.hudTokenText.setColor(ratio > 0.45 ? "#34D399" : ratio > 0.2 ? "#FBBF24" : "#F87171");
      const { pad, hudH, w, compact } = this.layout;
      const barW = w - pad * 2;
      const privX = pad + barW * (compact ? 0.56 : 0.55);
      const cy = pad + hudH / 2;
      this.drawPrivacyShield(privX, cy, this.privacyStatus);
      if (this.privacyStatus === "breach") {
        this.hudPrivacyText.setText("BREACH!");
        this.hudPrivacyText.setColor("#F87171");
      } else if (this.privacyStatus === "warning") {
        this.hudPrivacyText.setText(`STRIKE ${this.privacyStrikes}/${MAX_PRIVACY_STRIKES}`);
        this.hudPrivacyText.setColor("#F59E0B");
      } else if (this.auditActive) {
        this.hudPrivacyText.setText("AUDIT WATCH");
        this.hudPrivacyText.setColor("#FBBF24");
      } else {
        this.hudPrivacyText.setText("SECURE");
        this.hudPrivacyText.setColor("#34D399");
      }
      this.hudQueueText.setText(`${this.getTicketsLeft()}`);
      this.refreshAuditBanner();
    }
    triggerAlertFlash(alpha = 0.48) {
      this.tweens.killTweensOf(this.alertFlashRect);
      this.alertFlashRect.setAlpha(alpha);
      this.tweens.add({
        targets: this.alertFlashRect,
        alpha: 0,
        duration: 420,
        ease: "Cubic.easeOut"
      });
    }
    spawnPopup(x, y, text, colorHex) {
      const popup = this.add.text(x, y, text, {
        fontFamily: '"Space Mono", monospace',
        fontSize: "14px",
        fontStyle: "bold",
        color: colorHex,
        stroke: "#1E140E",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(220);
      this.tweens.add({
        targets: popup,
        y: y - 34,
        alpha: 0,
        duration: 750,
        ease: "Cubic.easeOut",
        onComplete: () => popup.destroy()
      });
    }
    spawnBurstParticles(x, y, color) {
      for (let i = 0; i < 10; i++) {
        const angle = Math.PI * 2 * i / 10 + Math.random() * 0.3;
        const dist = 26 + Math.random() * 34;
        const dot = this.add.circle(x, y, 3, color, 0.95).setDepth(180);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 420,
          ease: "Cubic.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    buildTitleOverlay() {
      this.destroyOverlays();
      const { w, h, compact } = this.layout;
      const cx = w / 2;
      const cy = h / 2;
      const overlay = this.add.container(0, 0).setDepth(300);
      const dim = this.add.rectangle(cx, cy, w, h, 593174, 0.72).setInteractive();
      const panelW = Math.min(w - 32, compact ? 530 : 650);
      const panelH = Math.min(h - 32, compact ? 392 : 450);
      const panelGfx = this.add.graphics();
      panelGfx.fillStyle(1976635, 1);
      panelGfx.fillRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
      panelGfx.lineStyle(2, COL_BRASS, 0.85);
      panelGfx.strokeRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
      panelGfx.fillStyle(COL_PAPER, 0.99);
      panelGfx.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);
      panelGfx.fillStyle(6583435, 1);
      panelGfx.fillRoundedRect(cx - 56, cy - panelH / 2 - 12, 112, 18, 5);
      panelGfx.lineStyle(1.5, 3359061, 0.9);
      panelGfx.strokeRoundedRect(cx - 56, cy - panelH / 2 - 12, 112, 18, 5);
      const badge = this.add.text(cx, cy - panelH / 2 + (compact ? 24 : 30), "NIGHT SHIFT DESK BRIEFING", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "10px" : "11px",
        fontStyle: "bold",
        color: "#475569"
      }).setOrigin(0.5);
      const title = this.add.text(cx, cy - panelH / 2 + (compact ? 56 : 68), "TOKEN TRIAGE LAB", {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? "31px" : "40px",
        fontStyle: "bold",
        color: COL_INK_HEX
      }).setOrigin(0.5);
      const subtitle = this.add.text(
        cx,
        cy - panelH / 2 + (compact ? 88 : 104),
        "Sort paper job packs into the right CRT monitors under strict token, privacy & rate-limit rules.",
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? "12px" : "14px",
          color: "#334155",
          align: "center",
          wordWrap: { width: panelW - 48 }
        }
      ).setOrigin(0.5);
      const legendY = cy - (compact ? 28 : 22);
      const rules = [
        { color: "#047857", text: "LOCAL NODE (Tier 3) \u2022 0 TOK \u2022 Slow \u2022 Private & Standard packs" },
        { color: "#0369A1", text: "FREE CLOUD API (Tier 2) \u2022 0 TOK \u2022 Med \u2022 Public Standard (Rate Limited)" },
        { color: "#B45309", text: "FRONTIER TRIAL (Tier 1) \u2022 25 TOK \u2022 Fast \u2022 Public Exception & High-Risk" },
        { color: "#4338CA", text: "\u2605 2-STEP AUDITS: Run Step 1/2 first, then Step 2/2  \u2022  \u26A1 EMERGENCY: Beat timer!" }
      ];
      const ruleTexts = rules.map(
        (r, i) => this.add.text(cx, legendY + i * (compact ? 24 : 28), r.text, {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "9px" : "11px",
          fontStyle: "bold",
          color: r.color,
          align: "center",
          wordWrap: { width: panelW - 36 }
        }).setOrigin(0.5)
      );
      const warningTxt = this.add.text(
        cx,
        legendY + (compact ? 104 : 120),
        "COMPLIANCE AUDITS: Private data on Cloud triggers a 7\u20139s Station Lockdown (3 strikes = Breach). Never send High-Risk to Tier 2/3.",
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? "11px" : "12.5px",
          fontStyle: "bold",
          color: "#B91C1C",
          align: "center",
          wordWrap: { width: panelW - 38 }
        }
      ).setOrigin(0.5);
      const btnY = cy + panelH / 2 - (compact ? 42 : 48);
      const btnW = compact ? 204 : 236;
      const btnH = compact ? 42 : 48;
      const startBtn = this.add.rectangle(cx, btnY, btnW, btnH, 1013358, 1).setStrokeStyle(2, 988970).setInteractive({ useHandCursor: true });
      const startLabel = this.add.text(cx, btnY, "START SHIFT", {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "17px" : "20px",
        fontStyle: "bold",
        color: "#FEF3C7"
      }).setOrigin(0.5);
      startBtn.on("pointerover", () => startBtn.setFillStyle(1138265));
      startBtn.on("pointerout", () => startBtn.setFillStyle(1013358));
      startBtn.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("sfx_drop", 0.65);
        this.startShift(1);
      });
      overlay.add([dim, panelGfx, badge, title, subtitle, ...ruleTexts, warningTxt, startBtn, startLabel]);
      this.titleOverlay = overlay;
    }
    buildResultOverlay(outcome) {
      this.destroyOverlays();
      const { w, h, compact } = this.layout;
      const cx = w / 2;
      const cy = h / 2;
      const overlay = this.add.container(0, 0).setDepth(320);
      const dim = this.add.rectangle(cx, cy, w, h, 593174, 0.78).setInteractive();
      const panelW = Math.min(w - 32, compact ? 490 : 580);
      const panelH = Math.min(h - 32, compact ? 350 : 392);
      const accent = outcome.won ? 366185 : 12131356;
      const accentHex = outcome.won ? "#047857" : "#B91C1C";
      const panelGfx = this.add.graphics();
      panelGfx.fillStyle(1976635, 1);
      panelGfx.fillRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
      panelGfx.lineStyle(2, accent, 0.9);
      panelGfx.strokeRoundedRect(cx - panelW / 2 - 6, cy - panelH / 2 - 6, panelW + 12, panelH + 12, 16);
      panelGfx.fillStyle(COL_PAPER, 0.99);
      panelGfx.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);
      const headline = this.add.text(cx, cy - panelH / 2 + (compact ? 38 : 46), outcome.headline, {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? "26px" : "32px",
        fontStyle: "bold",
        color: accentHex
      }).setOrigin(0.5);
      const detail = this.add.text(cx, cy - panelH / 2 + (compact ? 88 : 102), outcome.detail, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: compact ? "13px" : "15px",
        color: "#334155",
        align: "center",
        wordWrap: { width: panelW - 48 }
      }).setOrigin(0.5);
      const statsY = cy + (compact ? 18 : 22);
      const statsBg = this.add.rectangle(cx, statsY, panelW - 56, compact ? 86 : 98, 15456696, 0.95).setStrokeStyle(1.5, 6583435);
      const statLine1 = this.add.text(
        cx,
        statsY - (compact ? 18 : 22),
        `PROCESSED: ${outcome.ticketsProcessed}/${outcome.totalTickets}   \u2022   TOKENS LEFT: ${outcome.tokensLeft}/${outcome.tokenBudget}`,
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "11px" : "13px",
          fontStyle: "bold",
          color: COL_INK_HEX
        }
      ).setOrigin(0.5);
      const statLine2 = this.add.text(
        cx,
        statsY + (compact ? 16 : 20),
        `SCORE: ${outcome.score}   \u2022   EFFICIENCY: ${outcome.efficiency}%   \u2022   GRADE: ${outcome.grade}`,
        {
          fontFamily: '"Space Mono", monospace',
          fontSize: compact ? "12px" : "14px",
          fontStyle: "bold",
          color: outcome.won ? "#047857" : "#B91C1C"
        }
      ).setOrigin(0.5);
      const btnY = cy + panelH / 2 - (compact ? 44 : 52);
      const btnW = compact ? 190 : 224;
      const btnH = compact ? 42 : 48;
      const primaryLabel = outcome.won ? `NEXT SHIFT (${this.currentShiftNumber + 1})` : "RETRY SHIFT";
      const primaryBtn = this.add.rectangle(cx, btnY, btnW, btnH, accent, 1).setStrokeStyle(2, 988970).setInteractive({ useHandCursor: true });
      const primaryTxt = this.add.text(cx, btnY, primaryLabel, {
        fontFamily: '"Space Mono", monospace',
        fontSize: compact ? "15px" : "17px",
        fontStyle: "bold",
        color: "#FEF3C7"
      }).setOrigin(0.5);
      primaryBtn.on("pointerdown", () => {
        this.audio.playSfx("sfx_drop", 0.65);
        this.startShift(outcome.won ? this.currentShiftNumber + 1 : this.currentShiftNumber);
      });
      overlay.add([dim, panelGfx, headline, detail, statsBg, statLine1, statLine2, primaryBtn, primaryTxt]);
      this.resultOverlay = overlay;
    }
    toggleHelpOverlay() {
      if (this.helpOverlay) {
        this.helpOverlay.destroy(true);
        this.helpOverlay = null;
        this.paused = false;
        return;
      }
      if (this.screen !== "playing") return;
      this.paused = true;
      const { w, h, compact } = this.layout;
      const cx = w / 2;
      const cy = h / 2;
      const panelW = Math.min(w - 36, 600);
      const panelH = Math.min(h - 32, 412);
      const overlay = this.add.container(0, 0).setDepth(310);
      const dim = this.add.rectangle(cx, cy, w, h, 593174, 0.72).setInteractive();
      const bg = this.add.graphics();
      bg.fillStyle(1976635, 1);
      bg.fillRoundedRect(cx - panelW / 2 - 5, cy - panelH / 2 - 5, panelW + 10, panelH + 10, 14);
      bg.fillStyle(COL_PAPER, 0.99);
      bg.fillRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);
      bg.lineStyle(2, COL_BRASS, 0.9);
      bg.strokeRoundedRect(cx - panelW / 2, cy - panelH / 2, panelW, panelH, 10);
      const header = this.add.text(cx, cy - panelH / 2 + 26, "DESK ROUTING MANUAL", {
        fontFamily: '"Spectral", serif',
        fontSize: compact ? "21px" : "25px",
        fontStyle: "bold",
        color: COL_INK_HEX
      }).setOrigin(0.5);
      const body = this.add.text(
        cx,
        cy - 8,
        [
          "\u2022 STANDARD + PUBLIC + LOW RISK  \u2192  Free Cloud API (0 TOK) or Local Node (0 TOK)",
          "\u2022 PRIVATE / SENSITIVE (Standard)  \u2192  Local Node ONLY (Cloud = Station Lockdown!)",
          "\u2022 EXCEPTION or HIGH-RISK (Public)  \u2192  Frontier Trial (25 TOK)",
          "\u2022 PRIVATE + HIGH-RISK (Shift 2+)  \u2192  Vault Core (15 TOK, Air-Gapped Local)",
          "\u2022 COMPLIANCE AUDIT CHECKPOINTS: Periodically monitor Cloud monitors. Misrouting Private data seals that station for 7\u20139s (-10/-15 TOK); 3 strikes or locking all Cloud stations = Privacy Breach! Pass cleanly for +40 bonus.",
          "\u2022 \u2605 MULTI-PART AUDIT: Route Step 1/2 first (Local/Cloud), then Step 2/2 (Frontier/Vault).",
          "\u2022 \u26A1 EMERGENCY BUG: Route to Frontier/Vault before countdown hits 0 or pay -25 TOK fine!",
          "\u2022 Keyboard: 1\u20134 select pack, Q/W/E/R send to monitor, M mute."
        ].join("\n"),
        {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: compact ? "10.5px" : "12px",
          color: "#334155",
          lineSpacing: 5,
          wordWrap: { width: panelW - 44 }
        }
      ).setOrigin(0.5);
      const closeBtn = this.add.rectangle(cx, cy + panelH / 2 - 34, 150, 38, 1013358).setStrokeStyle(2, 988970).setInteractive({ useHandCursor: true });
      const closeTxt = this.add.text(cx, cy + panelH / 2 - 34, "RESUME", {
        fontFamily: '"Space Mono", monospace',
        fontSize: "14px",
        fontStyle: "bold",
        color: "#FEF3C7"
      }).setOrigin(0.5);
      closeBtn.on("pointerdown", () => this.toggleHelpOverlay());
      dim.on("pointerdown", () => this.toggleHelpOverlay());
      overlay.add([dim, bg, header, body, closeBtn, closeTxt]);
      this.helpOverlay = overlay;
    }
    destroyOverlays() {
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
    bindKeyboardShortcuts() {
      this.input.keyboard?.on("keydown", (event) => {
        if (event.code === "KeyM") {
          const nowMuted = this.audio.toggleMute();
          this.saveData.muted = nowMuted;
          persistSaveData(this.saveData);
          if (this.hudMuteText) {
            this.hudMuteText.setText(nowMuted ? "MUTED" : "AUDIO");
            this.hudMuteText.setColor(nowMuted ? "#A89882" : "#F5D08A");
          }
          return;
        }
        if (this.screen === "title" && (event.code === "Space" || event.code === "Enter")) {
          this.startShift(1);
          return;
        }
        if (this.screen === "gameover" && (event.code === "Space" || event.code === "Enter")) {
          const won = this.outcomeReason === "victory";
          this.startShift(won ? this.currentShiftNumber + 1 : this.currentShiftNumber);
          return;
        }
        if (this.screen !== "playing" || this.paused) return;
        const digitMap = {
          Digit1: 0,
          Digit2: 1,
          Digit3: 2,
          Digit4: 3
        };
        if (event.code in digitMap) {
          const slot = digitMap[event.code];
          const found = this.inboxViews.find((v) => v.slotIndex === slot);
          if (found) {
            this.selectedTicketId = found.data.id;
            this.audio.playSfx("sfx_pickup", 0.45);
            this.refreshTicketSelections();
          }
          return;
        }
        const stKeys = { KeyQ: 0, KeyW: 1, KeyE: 2, KeyR: 3 };
        if (event.code in stKeys && this.selectedTicketId !== null) {
          const stIdx = stKeys[event.code];
          const stId = this.shiftConfig.stationIds[stIdx];
          if (stId) {
            this.attemptRouteTicket(this.selectedTicketId, stId);
          }
        }
      });
    }
    seedDustMotes() {
      this.dustMotes = [];
      for (let i = 0; i < 16; i++) {
        this.dustMotes.push(this.makeDustMote());
      }
    }
    makeDustMote() {
      const { w, h } = this.layout;
      return {
        x: Math.random() * w * 0.65,
        y: Math.random() * h * 0.75,
        vx: 4 + Math.random() * 10,
        vy: 3 + Math.random() * 8,
        radius: 1.2 + Math.random() * 1.6,
        life: Math.random() * 4,
        maxLife: 4 + Math.random() * 4
      };
    }
    stepSimulation(dt) {
      this.pulseClock += dt;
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
        const alpha = Math.sin(m.life / m.maxLife * Math.PI) * 0.28;
        this.ambientGfx.fillStyle(16639626, alpha);
        this.ambientGfx.fillCircle(m.x, m.y, m.radius);
      }
      if (this.workerSprite && this.workerSprite.active) {
        if (this.workerMood === "sip") {
          this.workerSprite.y = this.workerBaseY;
        } else {
          const breathSpeed = this.workerMood === "stress" ? 7.5 : 1.7;
          const breathAmp = this.workerMood === "stress" ? 2.2 : 1.5;
          this.workerSprite.y = this.workerBaseY + Math.sin(this.pulseClock * breathSpeed) * breathAmp;
        }
      }
      if (this.workerMoodTimer > 0) {
        this.workerMoodTimer -= dt;
        if (this.workerMoodTimer <= 0 && this.screen === "playing") {
          this.workerMood = "idle";
          this.applyWorkerFrame();
        }
      }
      if (this.workerBubbleTimer > 0) {
        this.workerBubbleTimer -= dt;
        if (this.workerBubbleTimer <= 0 && this.workerBubbleContainer) {
          this.workerBubbleContainer.setAlpha(0);
        }
      }
      if (this.screen !== "playing" || this.paused) {
        for (const st of this.stations.values()) {
          st.glowCircle.setAlpha(0.13 + Math.sin(this.pulseClock * 2.2 + st.x * 0.01) * 0.04);
        }
        return;
      }
      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0 && this.toastText) {
          this.toastText.setText("DRAG JOB PACKS TO CRT MONITORS  \u2022  WATCH TOKENS & PRIVACY SHIELD");
          this.toastText.setColor(COL_MUTED_CREAM_HEX);
          this.toastBg.setStrokeStyle(1.5, COL_BRASS, 0.55);
        }
      }
      if (this.inboxViews.length < MAX_INBOX_SLOTS && this.pendingQueue.length > 0) {
        this.refillTimer -= dt;
        if (this.refillTimer <= 0) {
          this.refillInbox(false);
          this.refillTimer = 0.32;
        }
      }
      const expiredEmergencies = [];
      for (const view of this.inboxViews) {
        if (view.data.modifier === "emergency_bug" && view.data.timeRemainingSec !== void 0) {
          view.data.timeRemainingSec = Math.max(0, view.data.timeRemainingSec - dt);
          const rem = view.data.timeRemainingSec;
          if (view.timerText && view.timerText.active) {
            view.timerText.setText(`\u23F1 ${rem.toFixed(1)}s`);
            if (rem <= 6) {
              const flashOn = Math.floor(this.pulseClock * 6) % 2 === 0;
              view.timerText.setColor(flashOn ? "#EF4444" : "#7F1D1D");
              if (view.modifierPill && view.modifierPill.active) {
                view.modifierPill.setFillStyle(flashOn ? 16698058 : 16704226, 0.98);
              }
            }
          }
          if (rem <= 0) {
            expiredEmergencies.push(view);
          }
        }
      }
      for (const expView of expiredEmergencies) {
        if (this.screen === "playing") {
          this.handleEmergencyTimeout(expView);
        }
      }
      if (this.screen !== "playing") return;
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
            this.audio.playSfx("sfx_complete", 0.52);
            this.showToast("COMPLIANCE AUDIT PASSED! +40 CLEAN ROUTING BONUS", "#34D399", 3462041);
            if (this.workerMood !== "stress" && this.workerMood !== "sip") {
              this.setWorkerMood("relieved", 1.2, "Audit passed!");
            }
          } else {
            this.showToast("COMPLIANCE AUDIT COMPLETE \u2014 KEEP PRIVATE DATA LOCAL!", "#FDBA74", 16096779);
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
      for (const st of this.stations.values()) {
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
            this.showToast(`${st.config.name.toUpperCase()} LOCKDOWN CLEARED \u2014 STATION ONLINE`, "#34D399", 3462041);
          }
        }
        if (st.stallRemaining > 0) {
          st.stallRemaining = Math.max(0, st.stallRemaining - dt);
          st.statusText.setText(`RECOVERING ${st.stallRemaining.toFixed(1)}s`);
          st.statusText.setColor("#F87171");
          if (st.stallRemaining === 0 && !st.activeTicket) {
            st.statusText.setText("READY \u2014 DROP PACK");
            st.statusText.setColor("#A89882");
            this.drawStationChrome(st);
          }
        }
        if (st.config.hasRateLimit && st.rateFill && st.rateBg) {
          if (st.cooldownRemaining > 0) {
            st.cooldownRemaining = Math.max(0, st.cooldownRemaining - dt);
            st.rateHeat = st.cooldownRemaining / st.config.cooldownSec * st.config.maxRateHeat;
            if (st.lockOverlay && st.lockText) {
              const showRateOverlay = st.auditLockdownRemaining <= 0;
              st.lockOverlay.setVisible(showRateOverlay);
              st.lockText.setVisible(showRateOverlay);
              st.lockText.setText(`RATE LIMITED
${st.cooldownRemaining.toFixed(1)}s`);
            }
            if (st.cooldownRemaining === 0) {
              st.rateHeat = 0;
              if (st.lockOverlay && st.lockText) {
                st.lockOverlay.setVisible(false);
                st.lockText.setVisible(false);
              }
              this.drawStationChrome(st);
              this.showToast("FREE CLOUD API RATE LIMIT CLEARED!", "#38BDF8", 3718648);
            }
          } else if (st.rateHeat > 0) {
            st.rateHeat = Math.max(0, st.rateHeat - 7.5 * dt);
          }
          const heatRatio = st.rateHeat / st.config.maxRateHeat;
          st.rateFill.width = Math.max(0, (st.rateBg.width - 2) * heatRatio);
          st.rateFill.setFillStyle(heatRatio > 0.7 ? 15680580 : heatRatio > 0.4 ? 16096779 : 3718648);
        }
        if (st.activeTicket) {
          st.processElapsed += dt;
          const pct = import_phaser2.default.Math.Clamp(st.processElapsed / st.processDuration, 0, 1);
          const maxW = st.progressBg.width - 2;
          st.progressFill.width = maxW * pct;
          st.statusText.setText(`PROCESSING ${st.activeTicket.code} ${Math.round(pct * 100)}%`);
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
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulation(dt);
    }
    handleResize(width, height) {
      if (!this.scene || !this.scene.isActive()) return;
      this.layout = this.computeLayout(width, height);
      this.fitBackground();
      this.alertFlashRect.setPosition(width / 2, height / 2).setSize(width, height);
      this.buildDeskProps();
      this.buildHud();
      this.buildBoardChrome();
      this.buildWorkerCharacter();
      this.buildToast();
      const savedStates = /* @__PURE__ */ new Map();
      this.stations.forEach((st, id) => {
        savedStates.set(id, {
          activeTicket: st.activeTicket,
          processElapsed: st.processElapsed,
          processDuration: st.processDuration,
          rateHeat: st.rateHeat,
          cooldownRemaining: st.cooldownRemaining,
          auditLockdownRemaining: st.auditLockdownRemaining,
          stallRemaining: st.stallRemaining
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
      const activeData = this.inboxViews.map((v) => ({ data: v.data, slotIndex: v.slotIndex }));
      this.inboxViews.forEach((v) => v.container.destroy(true));
      this.inboxViews = [];
      for (const item of activeData) {
        this.inboxViews.push(this.createTicketCard(item.data, item.slotIndex));
      }
      this.refreshTicketSelections();
      if (this.screen === "title") {
        this.buildTitleOverlay();
      } else if (this.screen === "gameover" && this.outcomeReason) {
        const won = this.outcomeReason === "victory";
        this.buildResultOverlay({
          won,
          reason: this.outcomeReason,
          headline: won ? `SHIFT ${String(this.currentShiftNumber).padStart(2, "0")} COMPLETE!` : "SHIFT FAILED",
          detail: won ? "Shift completed cleanly." : "Review routing rules and retry the shift.",
          ticketsProcessed: this.ticketsProcessed,
          totalTickets: this.shiftConfig.tickets.length,
          tokensLeft: this.tokens,
          tokenBudget: this.maxTokens,
          score: this.score,
          efficiency: won ? this.computeEfficiency() : 0,
          grade: won ? "A" : "F",
          unlockedVault: false
        });
      }
    }
    getStateSnapshot() {
      const lockedStations = [];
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
        player: { x: Math.round(this.layout.workerX), y: Math.round(this.layout.workerY) }
      };
    }
    registerWindowGameHandle() {
      const self = this;
      window.game = {
        get state() {
          return self.getStateSnapshot();
        },
        sim(seconds) {
          const steps = Math.max(1, Math.ceil(seconds / 0.05));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            self.stepSimulation(dt);
          }
        },
        pause() {
          self.paused = true;
        },
        resume() {
          self.paused = false;
        },
        startShift(shiftNum) {
          self.startShift(shiftNum ?? self.currentShiftNumber);
        },
        routeTicket(ticketId, stationId) {
          return self.attemptRouteTicket(ticketId, stationId);
        },
        triggerAuditCheckpoint() {
          self.triggerAuditCheckpoint();
        }
      };
    }
  };

  // src/main.ts
  async function launchGame() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]);
      } catch {
      }
    }
    const root = document.getElementById("game-root") ?? document.body;
    const config = {
      type: import_phaser3.default.AUTO,
      parent: root,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1E140E",
      scale: {
        mode: import_phaser3.default.Scale.RESIZE,
        autoCenter: import_phaser3.default.Scale.CENTER_BOTH
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [BootScene, GameScene]
    };
    const game = new import_phaser3.default.Game(config);
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    }
  }
  launchGame();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXgyY0xsci9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3NoaWZ0cy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcblxuYXN5bmMgZnVuY3Rpb24gbGF1bmNoR2FtZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBicmllZmx5IGZvciBvZmZsaW5lIEBmb250LWZhY2UgZm9udHMgdG8gYmUgcmVhZHkgYmVmb3JlIGRyYXdpbmcgY2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIGRvY3VtZW50LmZvbnRzLnJlYWR5LFxuICAgICAgICBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICAgIF0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBmb250c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1yb290JykgPz8gZG9jdW1lbnQuYm9keTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiByb290LFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMUUxNDBFJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5DRU5URVJfQk9USCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtCb290U2NlbmUsIEdhbWVTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEd1YXJkIGFnYWluc3QgV2ViR0wgY29udGV4dCBsb3NzXG4gIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICBpZiAoY2FudmFzKSB7XG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG59XG5cbmxhdW5jaEdhbWUoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignQm9vdFNjZW5lJyk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBjeCA9IHdpZHRoIC8gMjtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMwRjE3MkEnKTtcblxuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCBjeSAtIDM0LCAnVE9LRU4gVFJJQUdFIExBQicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzMwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRjVFNkM4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBiYXJCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3kgKyAxNiwgMjgwLCAxMiwgMHgxZTI5M2IpLnNldE9yaWdpbigwLjUpO1xuICAgIGJhckJnLnNldFN0cm9rZVN0eWxlKDEuNSwgMHgzOGJkZjgsIDAuODUpO1xuICAgIGNvbnN0IGJhckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoY3ggLSAxMzgsIGN5ICsgMTYsIDIsIDgsIDB4MzhiZGY4KS5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIHRoaXMubG9hZC5vbigncHJvZ3Jlc3MnLCAodmFsOiBudW1iZXIpID0+IHtcbiAgICAgIGJhckZpbGwud2lkdGggPSBNYXRoLm1heCgyLCAyNzYgKiB2YWwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdjb21wbGV0ZScsICgpID0+IHtcbiAgICAgIHRpdGxlLmRlc3Ryb3koKTtcbiAgICAgIGJhckJnLmRlc3Ryb3koKTtcbiAgICAgIGJhckZpbGwuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gVmlzdWFsIGFzc2V0czogbW9kZXJuIG5pZ2h0IG9mZmljZSBiYWNrZ3JvdW5kLCBDUlQgbW9uaXRvcnMsIGRlc2sgcHJvcHMsIGFuZCBvZmZpY2Ugd29ya2VyIHBvc2VzL3NpcCBhbmltYXRpb25cbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ29mZmljZV9kZXNrX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9vZmZpY2VfZGVza19iZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NydF9sb2NhbCcsICdhc3NldHMvc3ByaXRlcy9jcnRfbG9jYWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjcnRfY2xvdWQnLCAnYXNzZXRzL3Nwcml0ZXMvY3J0X2Nsb3VkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3J0X2Zyb250aWVyJywgJ2Fzc2V0cy9zcHJpdGVzL2NydF9mcm9udGllci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NydF92YXVsdCcsICdhc3NldHMvc3ByaXRlcy9jcnRfdmF1bHQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZXNrX211ZycsICdhc3NldHMvc3ByaXRlcy9kZXNrX211Zy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rlc2tfbm90ZXMnLCAnYXNzZXRzL3Nwcml0ZXMvZGVza19ub3Rlcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ29mZmljZV93b3JrZXInLCAnYXNzZXRzL3Nwcml0ZXMvb2ZmaWNlX3dvcmtlcl9zaGVldF8yeDIucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMTAyNCxcbiAgICAgIGZyYW1lSGVpZ2h0OiAxMDI0LFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnb2ZmaWNlX3dvcmtlcl9zaXAnLCAnYXNzZXRzL3Nwcml0ZXMvb2ZmaWNlX3dvcmtlcl9zaXBfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG5cbiAgICAvLyBBdWRpbyBhc3NldHNcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ2JnbV9sYWInLCAnYXNzZXRzL2F1ZGlvL2JnbV9sYWIubXAzJyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfcGlja3VwJywgJ2Fzc2V0cy9hdWRpby9zZnhfcGlja3VwLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2Ryb3AnLCAnYXNzZXRzL2F1ZGlvL3NmeF9kcm9wLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2NvbXBsZXRlJywgJ2Fzc2V0cy9hdWRpby9zZnhfY29tcGxldGUud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfcmlza19hbGFybScsICdhc3NldHMvYXVkaW8vc2Z4X3Jpc2tfYWxhcm0ud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfZXJyb3InLCAnYXNzZXRzL2F1ZGlvL3NmeF9lcnJvci53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF93YXJuaW5nJywgJ2Fzc2V0cy9hdWRpby9zZnhfd2FybmluZy53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF92aWN0b3J5JywgJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9sb2NrZG93bicsICdhc3NldHMvYXVkaW8vc2Z4X2xvY2tkb3duLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2F1ZGl0X2NoaW1lJywgJ2Fzc2V0cy9hdWRpby9zZnhfYXVkaXRfY2hpbWUud2F2Jyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS5zdGFydCgnR2FtZVNjZW5lJyk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBMYWJBdWRpb01hbmFnZXIgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBERUZBVUxUX1NBVkUsIGxvYWRTYXZlRGF0YSwgcGVyc2lzdFNhdmVEYXRhLCByZWdpc3RlckF1dG9TYXZlIH0gZnJvbSAnLi4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgYnVpbGRTaGlmdENvbmZpZywgZ2V0TWluVG9rZW5zRm9yVGlja2V0cywgU1RBVElPTlMgfSBmcm9tICcuLi9zaGlmdHMnO1xuaW1wb3J0IHtcbiAgR2FtZU91dGNvbWUsXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBPdXRjb21lUmVhc29uLFxuICBTYXZlRGF0YSxcbiAgU2hpZnRDb25maWcsXG4gIFN0YXRpb25Db25maWcsXG4gIFN0YXRpb25JZCxcbiAgVGlja2V0RGF0YSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU3RhdGlvblJ1bnRpbWUge1xuICBjb25maWc6IFN0YXRpb25Db25maWc7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB3OiBudW1iZXI7XG4gIGg6IG51bWJlcjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiZ1JlY3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgZ2xvd0NpcmNsZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhc2VTcHJpdGVZOiBudW1iZXI7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcm9ncmVzc0JnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcm9ncmVzc0ZpbGw6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHJhdGVCZz86IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHJhdGVGaWxsPzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcmF0ZUxhYmVsPzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxvY2tPdmVybGF5PzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbG9ja1RleHQ/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYXVkaXRMb2NrT3ZlcmxheTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYXVkaXRMb2NrVGltZXJUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYXVkaXRXYXRjaEJhZGdlPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYWN0aXZlVGlja2V0OiBUaWNrZXREYXRhIHwgbnVsbDtcbiAgcHJvY2Vzc0VsYXBzZWQ6IG51bWJlcjtcbiAgcHJvY2Vzc0R1cmF0aW9uOiBudW1iZXI7XG4gIHJhdGVIZWF0OiBudW1iZXI7XG4gIGNvb2xkb3duUmVtYWluaW5nOiBudW1iZXI7XG4gIGF1ZGl0TG9ja2Rvd25SZW1haW5pbmc6IG51bWJlcjtcbiAgc3RhbGxSZW1haW5pbmc6IG51bWJlcjtcbiAgaG92ZXJlZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFRpY2tldFZpZXcge1xuICBkYXRhOiBUaWNrZXREYXRhO1xuICBzbG90SW5kZXg6IG51bWJlcjtcbiAgaG9tZVg6IG51bWJlcjtcbiAgaG9tZVk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgY2FyZEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHRpbWVyVGV4dD86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBtb2RpZmllclBpbGw/OiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBkcmFnZ2luZzogYm9vbGVhbjtcbiAgZHJhZ1N0YXJ0WDogbnVtYmVyO1xuICBkcmFnU3RhcnRZOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEdXN0TW90ZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbnR5cGUgV29ya2VyTW9vZCA9ICdpZGxlJyB8ICdyZWFjaCcgfCAnc3RyZXNzJyB8ICdyZWxpZXZlZCcgfCAnc2lwJztcblxuaW50ZXJmYWNlIExheW91dE1ldHJpY3Mge1xuICB3OiBudW1iZXI7XG4gIGg6IG51bWJlcjtcbiAgY29tcGFjdDogYm9vbGVhbjtcbiAgcGFkOiBudW1iZXI7XG4gIGh1ZEg6IG51bWJlcjtcbiAgaW5ib3hUb3A6IG51bWJlcjtcbiAgaW5ib3hIOiBudW1iZXI7XG4gIHRvYXN0WTogbnVtYmVyO1xuICBzdGF0aW9uc1RvcDogbnVtYmVyO1xuICBzdGF0aW9uc0g6IG51bWJlcjtcbiAgY2FyZFc6IG51bWJlcjtcbiAgY2FyZEg6IG51bWJlcjtcbiAgd29ya2VyQ29sVzogbnVtYmVyO1xuICB3b3JrZXJYOiBudW1iZXI7XG4gIHdvcmtlclk6IG51bWJlcjtcbiAgc3RhdGlvbnNBcmVhWDogbnVtYmVyO1xuICBzdGF0aW9uc0FyZWFXOiBudW1iZXI7XG4gIHN0YXRpb25XOiBudW1iZXI7XG4gIHN0YXRpb25IOiBudW1iZXI7XG59XG5cbmNvbnN0IE1BWF9JTkJPWF9TTE9UUyA9IDQ7XG5jb25zdCBNQVhfUFJJVkFDWV9TVFJJS0VTID0gMztcbmNvbnN0IEFVRElUX0RVUkFUSU9OX1NFQyA9IDEwLjA7XG5jb25zdCBBVURJVF9JTlRFUlZBTF9TRUMgPSAxNi4wO1xuY29uc3QgQVVESVRfVElDS0VUX0NBREVOQ0UgPSAzO1xuY29uc3QgTE9DS0RPV05fTk9STUFMX1NFQyA9IDcuMDtcbmNvbnN0IExPQ0tET1dOX0FVRElUX1NFQyA9IDkuMDtcblxuLy8gTW9kZXJuIG5pZ2h0IG9mZmljZSBwYWxldHRlIGNvbnN0YW50c1xuY29uc3QgQ09MX0JHX0hFWCA9ICcjMEYxNzJBJztcbmNvbnN0IENPTF9MRURHRVJfRklMTCA9IDB4MGYxNzJhO1xuY29uc3QgQ09MX0xFREdFUl9QQU5FTCA9IDB4MWUyOTNiO1xuY29uc3QgQ09MX0JSQVNTID0gMHg5NGEzYjg7XG5jb25zdCBDT0xfUEFQRVIgPSAweGY1ZTZjODtcbmNvbnN0IENPTF9QQVBFUl9TRUxFQ1RFRCA9IDB4ZmZmN2UyO1xuY29uc3QgQ09MX1BBUEVSX1NIQURPVyA9IDB4MDkwZDE2O1xuY29uc3QgQ09MX0lOS19IRVggPSAnIzFFMjkzQic7XG5jb25zdCBDT0xfQ1JFQU1fSEVYID0gJyNGMUY1RjknO1xuY29uc3QgQ09MX01VVEVEX0NSRUFNX0hFWCA9ICcjOTRBM0I4JztcblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYXVkaW8hOiBMYWJBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgc2F2ZURhdGE6IFNhdmVEYXRhID0geyAuLi5ERUZBVUxUX1NBVkUgfTtcbiAgcHJpdmF0ZSB1bnN1YnNjcmliZUF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcGF1c2VkOiBib29sZWFuID0gZmFsc2U7XG4gIHByaXZhdGUgY3VycmVudFNoaWZ0TnVtYmVyOiBudW1iZXIgPSAxO1xuICBwcml2YXRlIHNoaWZ0Q29uZmlnITogU2hpZnRDb25maWc7XG5cbiAgcHJpdmF0ZSB0b2tlbnM6IG51bWJlciA9IDE0MDtcbiAgcHJpdmF0ZSBtYXhUb2tlbnM6IG51bWJlciA9IDE0MDtcbiAgcHJpdmF0ZSBzY29yZTogbnVtYmVyID0gMDtcbiAgcHJpdmF0ZSBsaXZlczogbnVtYmVyID0gMTtcbiAgcHJpdmF0ZSBwcml2YWN5U3RhdHVzOiAnc2VjdXJlJyB8ICd3YXJuaW5nJyB8ICdicmVhY2gnID0gJ3NlY3VyZSc7XG4gIHByaXZhdGUgcHJpdmFjeVN0cmlrZXM6IG51bWJlciA9IDA7XG4gIHByaXZhdGUgYXVkaXRBY3RpdmU6IGJvb2xlYW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBhdWRpdFRpbWVSZW1haW5pbmc6IG51bWJlciA9IDA7XG4gIHByaXZhdGUgYXVkaXRDb29sZG93blRpbWVyOiBudW1iZXIgPSBBVURJVF9JTlRFUlZBTF9TRUM7XG4gIHByaXZhdGUgdGlja2V0c1VudGlsQXVkaXQ6IG51bWJlciA9IDI7XG4gIHByaXZhdGUgYXVkaXRWaW9sYXRpb25PY2N1cnJlZDogYm9vbGVhbiA9IGZhbHNlO1xuICBwcml2YXRlIG91dGNvbWVSZWFzb246IE91dGNvbWVSZWFzb24gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0aWNrZXRzUHJvY2Vzc2VkOiBudW1iZXIgPSAwO1xuICBwcml2YXRlIHdhc3RlZFRva2VuczogbnVtYmVyID0gMDtcbiAgcHJpdmF0ZSBlcnJvckNvdW50OiBudW1iZXIgPSAwO1xuXG4gIHByaXZhdGUgcGVuZGluZ1F1ZXVlOiBUaWNrZXREYXRhW10gPSBbXTtcbiAgcHJpdmF0ZSBpbmJveFZpZXdzOiBUaWNrZXRWaWV3W10gPSBbXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZFRpY2tldElkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdGF0aW9uczogTWFwPFN0YXRpb25JZCwgU3RhdGlvblJ1bnRpbWU+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHJlZmlsbFRpbWVyOiBudW1iZXIgPSAwO1xuXG4gIC8vIFZpc3VhbCBsYXllcnNcbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGRlc2tQcm9wc0NvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYW1iaWVudEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0ZXRoZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYWxlcnRGbGFzaFJlY3QhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuXG4gIC8vIE9mZmljZSB3b3JrZXIgY2hhcmFjdGVyXG4gIHByaXZhdGUgd29ya2VyQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB3b3JrZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHdvcmtlckJ1YmJsZUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgd29ya2VyQnViYmxlQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd29ya2VyQnViYmxlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHdvcmtlck1vb2Q6IFdvcmtlck1vb2QgPSAnaWRsZSc7XG4gIHByaXZhdGUgd29ya2VyTW9vZFRpbWVyOiBudW1iZXIgPSAwO1xuICBwcml2YXRlIHdvcmtlckJ1YmJsZVRpbWVyOiBudW1iZXIgPSAwO1xuICBwcml2YXRlIHdvcmtlckJhc2VZOiBudW1iZXIgPSAwO1xuICBwcml2YXRlIHdvcmtlckJhc2VTY2FsZTogbnVtYmVyID0gMTtcbiAgcHJpdmF0ZSB3b3JrZXJTaXBTY2FsZTogbnVtYmVyID0gMTtcblxuICAvLyBIVUQgb2JqZWN0c1xuICBwcml2YXRlIGh1ZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgaHVkU2hpZnRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkU2NvcmVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkVG9rZW5UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaHVkVG9rZW5CYXJGaWxsITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBodWRUb2tlbkJhck1heFc6IG51bWJlciA9IDE1MDtcbiAgcHJpdmF0ZSBodWRQcml2YWN5SWNvbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBodWRQcml2YWN5VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGh1ZFF1ZXVlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGh1ZE11dGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gSW5ib3ggZnJhbWUsIEF1ZGl0IENoZWNrcG9pbnQgYmFubmVyICYgVG9hc3RcbiAgcHJpdmF0ZSBib2FyZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgaW5ib3hIZWFkZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYXVkaXRCYW5uZXJDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGF1ZGl0QmFubmVyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYXVkaXRCYW5uZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdG9hc3RDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHRvYXN0QmchOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHRvYXN0VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciA9IDA7XG5cbiAgLy8gT3ZlcmxheXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZXN1bHRPdmVybGF5OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaGVscE92ZXJsYXk6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGxheW91dCE6IExheW91dE1ldHJpY3M7XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZDogKChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwdWxzZUNsb2NrOiBudW1iZXIgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdHYW1lU2NlbmUnKTtcbiAgfVxuXG4gIGluaXQoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gbnVsbDtcbiAgICB0aGlzLm91dGNvbWVSZWFzb24gPSBudWxsO1xuICAgIHRoaXMucHJpdmFjeVN0YXR1cyA9ICdzZWN1cmUnO1xuICAgIHRoaXMucHJpdmFjeVN0cmlrZXMgPSAwO1xuICAgIHRoaXMuYXVkaXRBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmF1ZGl0VGltZVJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy5hdWRpdENvb2xkb3duVGltZXIgPSBBVURJVF9JTlRFUlZBTF9TRUM7XG4gICAgdGhpcy50aWNrZXRzVW50aWxBdWRpdCA9IDI7XG4gICAgdGhpcy5hdWRpdFZpb2xhdGlvbk9jY3VycmVkID0gZmFsc2U7XG4gICAgdGhpcy5pbmJveFZpZXdzID0gW107XG4gICAgdGhpcy5zdGF0aW9ucy5jbGVhcigpO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgdGhpcy53b3JrZXJNb29kID0gJ2lkbGUnO1xuICAgIHRoaXMud29ya2VyTW9vZFRpbWVyID0gMDtcbiAgICB0aGlzLndvcmtlckJ1YmJsZVRpbWVyID0gMDtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IG51bGw7XG4gICAgdGhpcy5yZXN1bHRPdmVybGF5ID0gbnVsbDtcbiAgICB0aGlzLmhlbHBPdmVybGF5ID0gbnVsbDtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoQ09MX0JHX0hFWCk7XG4gICAgdGhpcy5hdWRpbyA9IG5ldyBMYWJBdWRpb01hbmFnZXIodGhpcywgdGhpcy5zYXZlRGF0YS5tdXRlZCk7XG5cbiAgICAvLyBIeWRyYXRlIHNhdmVkIHN0YXRlIGFzeW5jaHJvbm91c2x5IHdpdGhvdXQgYmxvY2tpbmcgYm9vdFxuICAgIGxvYWRTYXZlRGF0YSgpLnRoZW4oKGxvYWRlZCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNjZW5lIHx8ICF0aGlzLnNjZW5lLmlzQWN0aXZlKCkpIHJldHVybjtcbiAgICAgIHRoaXMuc2F2ZURhdGEgPSBsb2FkZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnNldE11dGVkKGxvYWRlZC5tdXRlZCk7XG4gICAgICBpZiAodGhpcy5odWRNdXRlVGV4dCAmJiB0aGlzLmh1ZE11dGVUZXh0LmFjdGl2ZSkge1xuICAgICAgICB0aGlzLmh1ZE11dGVUZXh0LnNldFRleHQobG9hZGVkLm11dGVkID8gJ01VVEVEJyA6ICdBVURJTycpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZUF1dG9TYXZlID0gcmVnaXN0ZXJBdXRvU2F2ZSgoKSA9PiB0aGlzLnNhdmVEYXRhKTtcblxuICAgIC8vIFVubG9jayBXZWJBdWRpbyBvbiBmaXJzdCB1c2VyIGdlc3R1cmVcbiAgICB0aGlzLmlucHV0Lm9uY2UoJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIH0pO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uY2UoJ2tleWRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dCA9IHRoaXMuY29tcHV0ZUxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5zaGlmdENvbmZpZyA9IGJ1aWxkU2hpZnRDb25maWcodGhpcy5jdXJyZW50U2hpZnROdW1iZXIpO1xuICAgIHRoaXMudG9rZW5zID0gdGhpcy5zaGlmdENvbmZpZy50b2tlbkJ1ZGdldDtcbiAgICB0aGlzLm1heFRva2VucyA9IHRoaXMuc2hpZnRDb25maWcudG9rZW5CdWRnZXQ7XG4gICAgdGhpcy5wZW5kaW5nUXVldWUgPSBbLi4udGhpcy5zaGlmdENvbmZpZy50aWNrZXRzXTtcblxuICAgIC8vIEJhY2tncm91bmQgd29vZGVuIG9mZmljZSBkZXNrICYgYW1iaWVudCBsYW1wIGR1c3QgbW90ZXNcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSh0aGlzLmxheW91dC53IC8gMiwgdGhpcy5sYXlvdXQuaCAvIDIsICdvZmZpY2VfZGVza19iZycpLnNldERlcHRoKDApO1xuICAgIHRoaXMuZml0QmFja2dyb3VuZCgpO1xuXG4gICAgdGhpcy5kZXNrUHJvcHNDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5hbWJpZW50R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLmJvYXJkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwKTtcbiAgICB0aGlzLndvcmtlckNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgyNCk7XG4gICAgdGhpcy5odWRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNDApO1xuICAgIHRoaXMudGV0aGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNTApO1xuXG4gICAgdGhpcy5hbGVydEZsYXNoUmVjdCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKHRoaXMubGF5b3V0LncgLyAyLCB0aGlzLmxheW91dC5oIC8gMiwgdGhpcy5sYXlvdXQudywgdGhpcy5sYXlvdXQuaCwgMHhkYzI2MjYsIDApXG4gICAgICAuc2V0RGVwdGgoMjYwKTtcblxuICAgIGlmICghdGhpcy5hbmltcy5leGlzdHMoJ2NsZXJrX3NpcCcpKSB7XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogJ2NsZXJrX3NpcCcsXG4gICAgICAgIGZyYW1lczogdGhpcy5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycygnb2ZmaWNlX3dvcmtlcl9zaXAnLCB7IHN0YXJ0OiAwLCBlbmQ6IDI3IH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEwLFxuICAgICAgICByZXBlYXQ6IDAsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmJ1aWxkRGVza1Byb3BzKCk7XG4gICAgdGhpcy5idWlsZEh1ZCgpO1xuICAgIHRoaXMuYnVpbGRCb2FyZENocm9tZSgpO1xuICAgIHRoaXMuYnVpbGRXb3JrZXJDaGFyYWN0ZXIoKTtcbiAgICB0aGlzLmJ1aWxkU3RhdGlvbnMoKTtcbiAgICB0aGlzLmJ1aWxkVG9hc3QoKTtcbiAgICB0aGlzLmJ1aWxkVGl0bGVPdmVybGF5KCk7XG5cbiAgICB0aGlzLmJpbmRLZXlib2FyZFNob3J0Y3V0cygpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmhhbmRsZVJlc2l6ZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm9uUmVzaXplQm91bmQpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICAgIHRoaXMub25SZXNpemVCb3VuZCA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy51bnN1YnNjcmliZUF1dG9TYXZlKSB7XG4gICAgICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZSgpO1xuICAgICAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSBudWxsO1xuICAgICAgfVxuICAgICAgdGhpcy5hdWRpbz8uZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0dhbWVIYW5kbGUoKTtcbiAgICB0aGlzLnNlZWREdXN0TW90ZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUxheW91dCh3OiBudW1iZXIsIGg6IG51bWJlcik6IExheW91dE1ldHJpY3Mge1xuICAgIGNvbnN0IGNvbXBhY3QgPSB3IDwgOTAwIHx8IGggPCA1NjA7XG4gICAgY29uc3QgcGFkID0gY29tcGFjdCA/IDEwIDogMTg7XG4gICAgY29uc3QgaHVkSCA9IGNvbXBhY3QgPyA1NCA6IDY0O1xuICAgIGNvbnN0IGluYm94VG9wID0gcGFkICsgaHVkSCArIChjb21wYWN0ID8gOCA6IDEyKTtcbiAgICBjb25zdCB1c2FibGVIID0gaCAtIGluYm94VG9wIC0gcGFkO1xuICAgIGNvbnN0IGluYm94SCA9IE1hdGgubWF4KDE0NiwgTWF0aC5taW4oMjEyLCBNYXRoLmZsb29yKHVzYWJsZUggKiAwLjM5KSkpO1xuICAgIGNvbnN0IHRvYXN0WSA9IGluYm94VG9wICsgaW5ib3hIICsgKGNvbXBhY3QgPyAxNyA6IDIxKTtcbiAgICBjb25zdCBzdGF0aW9uc1RvcCA9IHRvYXN0WSArIChjb21wYWN0ID8gMTcgOiAyMSk7XG4gICAgY29uc3Qgc3RhdGlvbnNIID0gTWF0aC5tYXgoMTcwLCBoIC0gc3RhdGlvbnNUb3AgLSBwYWQpO1xuXG4gICAgY29uc3QgaW5uZXJXID0gdyAtIHBhZCAqIDI7XG4gICAgY29uc3QgY2FyZEdhcCA9IGNvbXBhY3QgPyA4IDogMTQ7XG4gICAgY29uc3QgY2FyZFcgPSBNYXRoLm1pbigyNDgsIE1hdGguZmxvb3IoKGlubmVyVyAtIGNhcmRHYXAgKiAoTUFYX0lOQk9YX1NMT1RTIC0gMSkgLSAyNCkgLyBNQVhfSU5CT1hfU0xPVFMpKTtcbiAgICBjb25zdCBjYXJkSCA9IE1hdGgubWF4KDExMiwgaW5ib3hIIC0gKGNvbXBhY3QgPyAzNCA6IDQyKSk7XG5cbiAgICAvLyBSZXNlcnZlIGxlZnQgY29sdW1uIG9mIHRoZSBsb3dlciBkZXNrIGZvciBvdXIgZXhoYXVzdGVkIG9mZmljZSB3b3JrZXJcbiAgICBjb25zdCB3b3JrZXJDb2xXID0gTWF0aC5tYXgoMTE4LCBNYXRoLm1pbihjb21wYWN0ID8gMTQyIDogMjA2LCBNYXRoLmZsb29yKGlubmVyVyAqIDAuMTc1KSkpO1xuICAgIGNvbnN0IHdvcmtlclggPSBwYWQgKyB3b3JrZXJDb2xXIC8gMjtcblxuICAgIGNvbnN0IHdvcmtlckdhcCA9IGNvbXBhY3QgPyA4IDogMTY7XG4gICAgY29uc3Qgc3RhdGlvbnNBcmVhWCA9IHBhZCArIHdvcmtlckNvbFcgKyB3b3JrZXJHYXA7XG4gICAgY29uc3Qgc3RhdGlvbnNBcmVhVyA9IE1hdGgubWF4KDMwMCwgaW5uZXJXIC0gd29ya2VyQ29sVyAtIHdvcmtlckdhcCk7XG5cbiAgICBjb25zdCBzdGF0aW9uQ291bnQgPSB0aGlzLnNoaWZ0Q29uZmlnID8gdGhpcy5zaGlmdENvbmZpZy5zdGF0aW9uSWRzLmxlbmd0aCA6IDM7XG4gICAgY29uc3Qgc3RHYXAgPSBjb21wYWN0ID8gOCA6IDE0O1xuICAgIGNvbnN0IHN0YXRpb25XID0gTWF0aC5taW4oMzE1LCBNYXRoLmZsb29yKChzdGF0aW9uc0FyZWFXIC0gc3RHYXAgKiAoc3RhdGlvbkNvdW50IC0gMSkpIC8gc3RhdGlvbkNvdW50KSk7XG4gICAgY29uc3Qgc3RhdGlvbkggPSBNYXRoLm1pbigyODYsIHN0YXRpb25zSCk7XG5cbiAgICAvLyBBbGlnbiB3b3JrZXIgdmVydGljYWxseSB3aXRoIHRoZSBDUlQgbW9uaXRvciByb3dcbiAgICBjb25zdCB3b3JrZXJZID0gc3RhdGlvbnNUb3AgKyBzdGF0aW9uSCAvIDI7XG5cbiAgICByZXR1cm4ge1xuICAgICAgdyxcbiAgICAgIGgsXG4gICAgICBjb21wYWN0LFxuICAgICAgcGFkLFxuICAgICAgaHVkSCxcbiAgICAgIGluYm94VG9wLFxuICAgICAgaW5ib3hILFxuICAgICAgdG9hc3RZLFxuICAgICAgc3RhdGlvbnNUb3AsXG4gICAgICBzdGF0aW9uc0gsXG4gICAgICBjYXJkVyxcbiAgICAgIGNhcmRILFxuICAgICAgd29ya2VyQ29sVyxcbiAgICAgIHdvcmtlclgsXG4gICAgICB3b3JrZXJZLFxuICAgICAgc3RhdGlvbnNBcmVhWCxcbiAgICAgIHN0YXRpb25zQXJlYVcsXG4gICAgICBzdGF0aW9uVyxcbiAgICAgIHN0YXRpb25ILFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGZpdEJhY2tncm91bmQoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3LCBoIH0gPSB0aGlzLmxheW91dDtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKTtcbiAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVzLmdldCgnb2ZmaWNlX2Rlc2tfYmcnKS5nZXRTb3VyY2VJbWFnZSgpO1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgodyAvIHRleC53aWR0aCwgaCAvIHRleC5oZWlnaHQpO1xuICAgIHRoaXMuYmdJbWFnZS5zZXRTY2FsZShzY2FsZSk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldEFscGhhKDEpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERlc2tQcm9wcygpOiB2b2lkIHtcbiAgICB0aGlzLmRlc2tQcm9wc0NvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgY29uc3QgeyB3LCBoLCBwYWQsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuXG4gICAgLy8gU3VidGxlIGNvb2wgbmlnaHQtb2ZmaWNlIHJlY2Vzc2VkIGNlaWxpbmcgYW1iaWVudCBnbG93XG4gICAgY29uc3Qgb2ZmaWNlR2xvdyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgb2ZmaWNlR2xvdy5maWxsU3R5bGUoMHgzOGJkZjgsIDAuMDQpO1xuICAgIG9mZmljZUdsb3cuZmlsbENpcmNsZSh3ICogMC41LCBwYWQgKyA4MCwgTWF0aC5taW4odywgaCkgKiAwLjUyKTtcbiAgICBvZmZpY2VHbG93LmZpbGxTdHlsZSgweGY1OWUwYiwgMC4wMyk7XG4gICAgb2ZmaWNlR2xvdy5maWxsQ2lyY2xlKHBhZCArIDkwLCBoIC0gcGFkIC0gOTAsIE1hdGgubWluKHcsIGgpICogMC4zNik7XG4gICAgdGhpcy5kZXNrUHJvcHNDb250YWluZXIuYWRkKG9mZmljZUdsb3cpO1xuXG4gICAgLy8gU3VidGxlIHN0aWNreSBub3RlcyAmIGNvZmZlZSBtdWcgdHVja2VkIGluIHVub2JzdHJ1Y3RlZCBvdXRlciBkZXNrIGNvcm5lcnNcbiAgICBpZiAoIWNvbXBhY3QpIHtcbiAgICAgIGNvbnN0IG5vdGVzID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHcgLSBwYWQgLSA0MiwgaCAtIHBhZCAtIDM0LCAnZGVza19ub3RlcycpXG4gICAgICAgIC5zZXRTY2FsZSgwLjMpXG4gICAgICAgIC5zZXRBbmdsZSgtNylcbiAgICAgICAgLnNldEFscGhhKDAuODgpO1xuICAgICAgY29uc3QgbXVnID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHcgLSBwYWQgLSAxMDQsIGggLSBwYWQgLSAzMCwgJ2Rlc2tfbXVnJylcbiAgICAgICAgLnNldFNjYWxlKDAuMjQpXG4gICAgICAgIC5zZXRBbHBoYSgwLjkyKTtcbiAgICAgIHRoaXMuZGVza1Byb3BzQ29udGFpbmVyLmFkZChbbm90ZXMsIG11Z10pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRXb3JrZXJDaGFyYWN0ZXIoKTogdm9pZCB7XG4gICAgdGhpcy53b3JrZXJDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuICAgIGNvbnN0IHsgd29ya2VyQ29sVywgd29ya2VyWCwgd29ya2VyWSwgc3RhdGlvbkgsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuXG4gICAgdGhpcy53b3JrZXJDb250YWluZXIuc2V0UG9zaXRpb24od29ya2VyWCwgd29ya2VyWSk7XG5cbiAgICAvLyBTbGVlayBtb2Rlcm4gZGFyay1zbGF0ZSB3b3Jrc3RhdGlvbiBwYWQgdW5kZXIgY2xlcmssIGZsdXNoIHdpdGggQ1JUIG1vbml0b3IgcGFkc1xuICAgIGNvbnN0IG1hdFcgPSB3b3JrZXJDb2xXIC0gNDtcbiAgICBjb25zdCBtYXRIID0gc3RhdGlvbkg7XG4gICAgY29uc3QgbWF0ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBtYXQuZmlsbFN0eWxlKDB4MGYxNzJhLCAwLjgyKTtcbiAgICBtYXQuZmlsbFJvdW5kZWRSZWN0KC1tYXRXIC8gMiwgLW1hdEggLyAyLCBtYXRXLCBtYXRILCAxMik7XG4gICAgbWF0LmxpbmVTdHlsZSgxLjUsIENPTF9CUkFTUywgMC41NSk7XG4gICAgbWF0LnN0cm9rZVJvdW5kZWRSZWN0KC1tYXRXIC8gMiwgLW1hdEggLyAyLCBtYXRXLCBtYXRILCAxMik7XG5cbiAgICAvLyBEZXNrIG5hbWVwbGF0ZSBiZWxvdyB3b3JrZXJcbiAgICBjb25zdCBwbGFxdWVXID0gTWF0aC5taW4obWF0VyAtIDE0LCBjb21wYWN0ID8gMTEyIDogMTU0KTtcbiAgICBjb25zdCBwbGFxdWVIID0gY29tcGFjdCA/IDIwIDogMjQ7XG4gICAgY29uc3QgcGxhcXVlWSA9IG1hdEggLyAyIC0gKGNvbXBhY3QgPyAxOCA6IDIyKTtcbiAgICBjb25zdCBwbGFxdWUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCBwbGFxdWVZLCBwbGFxdWVXLCBwbGFxdWVILCAweDFlMjkzYiwgMC45NilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4NjQ3NDhiLCAwLjg1KTtcbiAgICBjb25zdCBwbGFxdWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIHBsYXF1ZVksICdOSUdIVCBTSElGVCBDTEVSSycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICc5cHgnIDogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRTJFOEYwJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyBXb3JrZXIgc3ByaXRlOiBib3R0b20tY2VudGVyIGFuY2hvcmVkICgwLjUsIDEpIHdpdGggMToxIG9wYXF1ZSBib2R5IGhlaWdodCBzY2FsZSBtYXRjaGluZ1xuICAgIC8vIG9mZmljZV93b3JrZXIgKDEwMjR4MTAyNCBjZWxsLCBvcGFxdWUgaGVpZ2h0IDUxMnB4KSB2cyBvZmZpY2Vfd29ya2VyX3NpcCAoNTEyeDUxMiBjZWxsLCBvcGFxdWUgaGVpZ2h0IDM3MXB4KVxuICAgIGNvbnN0IHRhcmdldFNpemUgPSBNYXRoLm1pbihtYXRXICogMC45NCwgbWF0SCAqIDAuNzIsIGNvbXBhY3QgPyAxMzIgOiAxODYpO1xuICAgIHRoaXMud29ya2VyQmFzZVNjYWxlID0gdGFyZ2V0U2l6ZSAvIDUxMjtcbiAgICB0aGlzLndvcmtlclNpcFNjYWxlID0gdGFyZ2V0U2l6ZSAvIDM3MTtcbiAgICB0aGlzLndvcmtlckJhc2VZID0gcGxhcXVlWSAtIHBsYXF1ZUggLyAyIC0gKGNvbXBhY3QgPyA2IDogMTApO1xuXG4gICAgdGhpcy53b3JrZXJTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSgwLCB0aGlzLndvcmtlckJhc2VZLCAnb2ZmaWNlX3dvcmtlcicsIDApXG4gICAgICAuc2V0U2NhbGUodGhpcy53b3JrZXJCYXNlU2NhbGUpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSk7XG5cbiAgICB0aGlzLndvcmtlclNwcml0ZS5vbignYW5pbWF0aW9uY29tcGxldGUtY2xlcmtfc2lwJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMud29ya2VyTW9vZCAhPT0gJ3NpcCcpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMud29ya2VyTW9vZCA9ICdpZGxlJztcbiAgICAgICAgdGhpcy53b3JrZXJNb29kVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmFwcGx5V29ya2VyRnJhbWUoKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgdGhpcy5vdXRjb21lUmVhc29uID09PSAndmljdG9yeScpIHtcbiAgICAgICAgdGhpcy53b3JrZXJNb29kID0gJ3JlbGlldmVkJztcbiAgICAgICAgdGhpcy53b3JrZXJNb29kVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmFwcGx5V29ya2VyRnJhbWUoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENvbWljIHNwZWVjaC9yZWFjdGlvbiBidWJibGUgKGhpZGRlbiBieSBkZWZhdWx0KVxuICAgIHRoaXMud29ya2VyQnViYmxlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIC1tYXRIIC8gMiArIChjb21wYWN0ID8gMTYgOiAyMCkpLnNldEFscGhhKDApO1xuICAgIHRoaXMud29ya2VyQnViYmxlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMud29ya2VyQnViYmxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJWYXJlbGEgUm91bmRcIiwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEwcHgnIDogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IENPTF9JTktfSEVYLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMud29ya2VyQnViYmxlQ29udGFpbmVyLmFkZChbdGhpcy53b3JrZXJCdWJibGVCZywgdGhpcy53b3JrZXJCdWJibGVUZXh0XSk7XG5cbiAgICB0aGlzLndvcmtlckNvbnRhaW5lci5hZGQoW21hdCwgdGhpcy53b3JrZXJTcHJpdGUsIHBsYXF1ZSwgcGxhcXVlVGV4dCwgdGhpcy53b3JrZXJCdWJibGVDb250YWluZXJdKTtcbiAgICB0aGlzLmFwcGx5V29ya2VyRnJhbWUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0V29ya2VyTW9vZChtb29kOiBXb3JrZXJNb29kLCBkdXJhdGlvblNlYzogbnVtYmVyID0gMS4yLCBjYXB0aW9uPzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy53b3JrZXJNb29kID0gbW9vZDtcbiAgICB0aGlzLndvcmtlck1vb2RUaW1lciA9IG1vb2QgPT09ICdzaXAnID8gTWF0aC5tYXgoMi44NSwgZHVyYXRpb25TZWMpIDogZHVyYXRpb25TZWM7XG4gICAgdGhpcy5hcHBseVdvcmtlckZyYW1lKCk7XG5cbiAgICBpZiAodGhpcy53b3JrZXJTcHJpdGUgJiYgdGhpcy53b3JrZXJTcHJpdGUuYWN0aXZlICYmIG1vb2QgIT09ICdzaXAnKSB7XG4gICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy53b3JrZXJTcHJpdGUpO1xuICAgICAgY29uc3QgdGFyZ2V0U2NhbGUgPSB0aGlzLndvcmtlckJhc2VTY2FsZTtcbiAgICAgIHRoaXMud29ya2VyU3ByaXRlLnNldFNjYWxlKHRhcmdldFNjYWxlICogMS4wNik7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLndvcmtlclNwcml0ZSxcbiAgICAgICAgc2NhbGVYOiB0YXJnZXRTY2FsZSxcbiAgICAgICAgc2NhbGVZOiB0YXJnZXRTY2FsZSxcbiAgICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAoY2FwdGlvbiAmJiB0aGlzLndvcmtlckJ1YmJsZUNvbnRhaW5lciAmJiB0aGlzLndvcmtlckJ1YmJsZVRleHQpIHtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlVGV4dC5zZXRUZXh0KGNhcHRpb24pO1xuICAgICAgY29uc3QgYncgPSBNYXRoLm1heCg3NiwgTWF0aC5taW4odGhpcy5sYXlvdXQud29ya2VyQ29sVyAtIDEwLCB0aGlzLndvcmtlckJ1YmJsZVRleHQud2lkdGggKyAxOCkpO1xuICAgICAgY29uc3QgYmggPSAyMjtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlQmcuY2xlYXIoKTtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlQmcuZmlsbFN0eWxlKDB4ZmVmM2M3LCAwLjk3KTtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlQmcuZmlsbFJvdW5kZWRSZWN0KC1idyAvIDIsIC1iaCAvIDIsIGJ3LCBiaCwgNyk7XG4gICAgICB0aGlzLndvcmtlckJ1YmJsZUJnLmxpbmVTdHlsZSgxLjUsIDB4MzM0MTU1LCAwLjg1KTtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLWJ3IC8gMiwgLWJoIC8gMiwgYncsIGJoLCA3KTtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlQ29udGFpbmVyLnNldEFscGhhKDEpO1xuICAgICAgdGhpcy53b3JrZXJCdWJibGVUaW1lciA9IE1hdGgubWF4KDEuNSwgZHVyYXRpb25TZWMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlXb3JrZXJGcmFtZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMud29ya2VyU3ByaXRlIHx8ICF0aGlzLndvcmtlclNwcml0ZS5hY3RpdmUpIHJldHVybjtcbiAgICBpZiAodGhpcy53b3JrZXJNb29kID09PSAnc2lwJykge1xuICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHRoaXMud29ya2VyU3ByaXRlKTtcbiAgICAgIHRoaXMud29ya2VyU3ByaXRlLnNldFRleHR1cmUoJ29mZmljZV93b3JrZXJfc2lwJywgMCk7XG4gICAgICB0aGlzLndvcmtlclNwcml0ZS5zZXRTY2FsZSh0aGlzLndvcmtlclNpcFNjYWxlKTtcbiAgICAgIHRoaXMud29ya2VyU3ByaXRlLnBsYXkoJ2NsZXJrX3NpcCcsIHRydWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMud29ya2VyU3ByaXRlLnN0b3AoKTtcbiAgICBjb25zdCBmcmFtZU1hcDogUmVjb3JkPEV4Y2x1ZGU8V29ya2VyTW9vZCwgJ3NpcCc+LCBudW1iZXI+ID0ge1xuICAgICAgaWRsZTogMCxcbiAgICAgIHJlYWNoOiAxLFxuICAgICAgc3RyZXNzOiAyLFxuICAgICAgcmVsaWV2ZWQ6IDMsXG4gICAgfTtcbiAgICB0aGlzLndvcmtlclNwcml0ZS5zZXRUZXh0dXJlKCdvZmZpY2Vfd29ya2VyJywgZnJhbWVNYXBbdGhpcy53b3JrZXJNb29kXSk7XG4gICAgdGhpcy53b3JrZXJTcHJpdGUuc2V0U2NhbGUodGhpcy53b3JrZXJCYXNlU2NhbGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZseWluZ1BhY2tldCh0YXJnZXRYOiBudW1iZXIsIHRhcmdldFk6IG51bWJlciwgYWNjZW50Q29sb3I6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0WCA9IHRoaXMubGF5b3V0LndvcmtlclggKyB0aGlzLmxheW91dC53b3JrZXJDb2xXICogMC4yNTtcbiAgICBjb25zdCBzdGFydFkgPSB0aGlzLmxheW91dC53b3JrZXJZIC0gMTI7XG5cbiAgICBjb25zdCBwa3QgPSB0aGlzLmFkZC5jb250YWluZXIoc3RhcnRYLCBzdGFydFkpLnNldERlcHRoKDE5MCk7XG4gICAgY29uc3QgZ2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBnZnguZmlsbFN0eWxlKENPTF9QQVBFUiwgMSk7XG4gICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdCgtMTYsIC0xMiwgMzIsIDI0LCAzKTtcbiAgICBnZnguZmlsbFN0eWxlKGFjY2VudENvbG9yLCAwLjkpO1xuICAgIGdmeC5maWxsUm91bmRlZFJlY3QoLTE2LCAtMTYsIDE0LCA1LCAyKTtcbiAgICBnZngubGluZVN0eWxlKDEuNSwgMHg0NTFhMDMsIDAuOSk7XG4gICAgZ2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xNiwgLTEyLCAzMiwgMjQsIDMpO1xuICAgIHBrdC5hZGQoZ2Z4KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwa3QsXG4gICAgICB4OiB0YXJnZXRYLFxuICAgICAgeTogdGFyZ2V0WSAtIDEwLFxuICAgICAgYW5nbGU6IDE0LFxuICAgICAgc2NhbGVYOiAwLjQ1LFxuICAgICAgc2NhbGVZOiAwLjQ1LFxuICAgICAgYWxwaGE6IDAuMixcbiAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHBrdC5kZXN0cm95KHRydWUpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEh1ZCgpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZENvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgY29uc3QgeyB3LCBwYWQsIGh1ZEgsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuICAgIGNvbnN0IGJhclcgPSB3IC0gcGFkICogMjtcbiAgICBjb25zdCBjeSA9IHBhZCArIGh1ZEggLyAyO1xuXG4gICAgLy8gV2FybSBkYXJrIHdhbG51dCAmIGJyYXNzLXRyaW1tZWQgZGVzayBsZWRnZXIgYmFyXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGJnLmZpbGxTdHlsZShDT0xfTEVER0VSX0ZJTEwsIDAuOTUpO1xuICAgIGJnLmZpbGxSb3VuZGVkUmVjdChwYWQsIHBhZCwgYmFyVywgaHVkSCwgMTApO1xuICAgIGJnLmxpbmVTdHlsZSgyLCBDT0xfQlJBU1MsIDAuNjUpO1xuICAgIGJnLnN0cm9rZVJvdW5kZWRSZWN0KHBhZCwgcGFkLCBiYXJXLCBodWRILCAxMCk7XG4gICAgLy8gU3VidGxlIHRvcCBicmFzcyBoaWdobGlnaHRcbiAgICBiZy5saW5lU3R5bGUoMSwgMHhmZGU2OGEsIDAuMjIpO1xuICAgIGJnLmxpbmVCZXR3ZWVuKHBhZCArIDEyLCBwYWQgKyAyLCBwYWQgKyBiYXJXIC0gMTIsIHBhZCArIDIpO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChiZyk7XG5cbiAgICBjb25zdCBmb250U21hbGwgPSBjb21wYWN0ID8gJzExcHgnIDogJzEzcHgnO1xuICAgIGNvbnN0IGZvbnRWYWwgPSBjb21wYWN0ID8gJzE1cHgnIDogJzE4cHgnO1xuXG4gICAgLy8gMS4gU2hpZnQgJiBTY29yZSAoTGVmdClcbiAgICBjb25zdCBsZWZ0WCA9IHBhZCArIChjb21wYWN0ID8gMTIgOiAxOCk7XG4gICAgdGhpcy5odWRTaGlmdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQobGVmdFgsIGN5IC0gKGNvbXBhY3QgPyAxMSA6IDEzKSwgYFNISUZUICR7U3RyaW5nKHRoaXMuY3VycmVudFNoaWZ0TnVtYmVyKS5wYWRTdGFydCgyLCAnMCcpfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogZm9udFZhbCxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI0Y1QzQ2OScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5odWRTY29yZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQobGVmdFgsIGN5ICsgKGNvbXBhY3QgPyAxMSA6IDEzKSwgYFNDT1JFICR7dGhpcy5zY29yZX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGZvbnRTbWFsbCxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBDT0xfQ1JFQU1fSEVYLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbdGhpcy5odWRTaGlmdFRleHQsIHRoaXMuaHVkU2NvcmVUZXh0XSk7XG5cbiAgICAvLyAyLiBEYWlseSBUb2tlbiBCdWRnZXQgKENlbnRlci1MZWZ0KVxuICAgIGNvbnN0IHRva2VuWCA9IHBhZCArIGJhclcgKiAoY29tcGFjdCA/IDAuMjEgOiAwLjIyKTtcbiAgICBjb25zdCBiYXJNYXhXID0gTWF0aC5tYXgoOTIsIE1hdGgubWluKDIwNSwgTWF0aC5mbG9vcihiYXJXICogMC4yMCkpKTtcbiAgICB0aGlzLmh1ZFRva2VuQmFyTWF4VyA9IGJhck1heFc7XG5cbiAgICBjb25zdCB0b2tlbkxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHRva2VuWCwgY3kgLSAoY29tcGFjdCA/IDEyIDogMTQpLCAnREFJTFkgVE9LRU4gQlVER0VUJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzlweCcgOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogQ09MX01VVEVEX0NSRUFNX0hFWCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICBjb25zdCB0b2tlbkJhckJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUodG9rZW5YLCBjeSArIDUsIGJhck1heFcsIGNvbXBhY3QgPyAxMCA6IDEyLCAweDA5MGUxYSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIENPTF9CUkFTUywgMC42KTtcblxuICAgIHRoaXMuaHVkVG9rZW5CYXJGaWxsID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUodG9rZW5YICsgMSwgY3kgKyA1LCBiYXJNYXhXIC0gMiwgY29tcGFjdCA/IDggOiAxMCwgMHhmNTllMGIpXG4gICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICB0aGlzLmh1ZFRva2VuVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh0b2tlblggKyBiYXJNYXhXICsgOCwgY3kgKyA1LCBgJHt0aGlzLnRva2Vuc30vJHt0aGlzLm1heFRva2Vuc31gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGQkJGMjQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbdG9rZW5MYWJlbCwgdG9rZW5CYXJCZywgdGhpcy5odWRUb2tlbkJhckZpbGwsIHRoaXMuaHVkVG9rZW5UZXh0XSk7XG5cbiAgICAvLyAzLiBQcml2YWN5IFNoaWVsZCBTdGF0dXMgKENlbnRlci1SaWdodClcbiAgICBjb25zdCBwcml2WCA9IHBhZCArIGJhclcgKiAoY29tcGFjdCA/IDAuNTYgOiAwLjU1KTtcbiAgICB0aGlzLmh1ZFByaXZhY3lJY29uID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmRyYXdQcml2YWN5U2hpZWxkKHByaXZYLCBjeSwgdGhpcy5wcml2YWN5U3RhdHVzKTtcblxuICAgIGNvbnN0IHByaXZUaXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwcml2WCArIDIwLCBjeSAtIChjb21wYWN0ID8gMTEgOiAxMyksICdQUklWQUNZIFNISUVMRCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICc5cHgnIDogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IENPTF9NVVRFRF9DUkVBTV9IRVgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5odWRQcml2YWN5VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwcml2WCArIDIwLCBjeSArIChjb21wYWN0ID8gOSA6IDExKSwgJ1NFQ1VSRScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxMnB4JyA6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzM0RDM5OScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKFt0aGlzLmh1ZFByaXZhY3lJY29uLCBwcml2VGl0bGUsIHRoaXMuaHVkUHJpdmFjeVRleHRdKTtcblxuICAgIC8vIDQuIFRpY2tldHMgTGVmdCAmIEF1ZGlvL0hlbHAgQ29udHJvbHMgKFJpZ2h0KVxuICAgIGNvbnN0IHJpZ2h0RWRnZSA9IHBhZCArIGJhclcgLSAoY29tcGFjdCA/IDEwIDogMTYpO1xuXG4gICAgLy8gSGVscCAnPycgYnV0dG9uXG4gICAgY29uc3QgaGVscEJ0blcgPSBjb21wYWN0ID8gMzAgOiAzNDtcbiAgICBjb25zdCBoZWxwQnRuWCA9IHJpZ2h0RWRnZSAtIGhlbHBCdG5XIC8gMjtcbiAgICBjb25zdCBoZWxwQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShoZWxwQnRuWCwgY3ksIGhlbHBCdG5XLCBjb21wYWN0ID8gMzAgOiAzNCwgMHgxZTI5M2IpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCBDT0xfQlJBU1MsIDAuODUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnN0IGhlbHBUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoaGVscEJ0blgsIGN5LCAnPycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxNXB4JyA6ICcxN3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI0UyRThGMCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGhlbHBCZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9waWNrdXAnLCAwLjQ1KTtcbiAgICAgIHRoaXMudG9nZ2xlSGVscE92ZXJsYXkoKTtcbiAgICB9KTtcbiAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQoW2hlbHBCZywgaGVscFR4dF0pO1xuXG4gICAgLy8gQXVkaW8gTXV0ZSBidXR0b25cbiAgICBjb25zdCBtdXRlQnRuVyA9IGNvbXBhY3QgPyA1NCA6IDY2O1xuICAgIGNvbnN0IG11dGVCdG5YID0gaGVscEJ0blggLSBoZWxwQnRuVyAvIDIgLSBtdXRlQnRuVyAvIDIgLSA4O1xuICAgIGNvbnN0IG11dGVCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKG11dGVCdG5YLCBjeSwgbXV0ZUJ0blcsIGNvbXBhY3QgPyAzMCA6IDM0LCAweDFlMjkzYilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIENPTF9CUkFTUywgMC43KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLmh1ZE11dGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KG11dGVCdG5YLCBjeSwgdGhpcy5hdWRpby5pc011dGVkKCkgPyAnTVVURUQnIDogJ0FVRElPJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEwcHgnIDogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJyM5NEEzQjgnIDogJyNFMkU4RjAnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBtdXRlQmcub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3Qgbm93TXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2F2ZURhdGEubXV0ZWQgPSBub3dNdXRlZDtcbiAgICAgIHBlcnNpc3RTYXZlRGF0YSh0aGlzLnNhdmVEYXRhKTtcbiAgICAgIHRoaXMuaHVkTXV0ZVRleHQuc2V0VGV4dChub3dNdXRlZCA/ICdNVVRFRCcgOiAnQVVESU8nKTtcbiAgICAgIHRoaXMuaHVkTXV0ZVRleHQuc2V0Q29sb3Iobm93TXV0ZWQgPyAnIzk0QTNCOCcgOiAnI0UyRThGMCcpO1xuICAgIH0pO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbbXV0ZUJnLCB0aGlzLmh1ZE11dGVUZXh0XSk7XG5cbiAgICAvLyBRdWV1ZSBjb3VudGVyXG4gICAgY29uc3QgcXVldWVYID0gbXV0ZUJ0blggLSBtdXRlQnRuVyAvIDIgLSAoY29tcGFjdCA/IDEyIDogMTgpO1xuICAgIGNvbnN0IHF1ZXVlTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQocXVldWVYLCBjeSAtIChjb21wYWN0ID8gMTEgOiAxMyksICdUSUNLRVRTIExFRlQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnOXB4JyA6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBDT0xfTVVURURfQ1JFQU1fSEVYLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMSwgMC41KTtcblxuICAgIHRoaXMuaHVkUXVldWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHF1ZXVlWCwgY3kgKyAoY29tcGFjdCA/IDkgOiAxMSksIGAke3RoaXMuZ2V0VGlja2V0c0xlZnQoKX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTVweCcgOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogQ09MX0NSRUFNX0hFWCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDAuNSk7XG5cbiAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQoW3F1ZXVlTGFiZWwsIHRoaXMuaHVkUXVldWVUZXh0XSk7XG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdQcml2YWN5U2hpZWxkKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHN0YXR1czogJ3NlY3VyZScgfCAnd2FybmluZycgfCAnYnJlYWNoJyk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmh1ZFByaXZhY3lJY29uO1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCBjb2xvciA9XG4gICAgICBzdGF0dXMgPT09ICdicmVhY2gnXG4gICAgICAgID8gMHhlZjQ0NDRcbiAgICAgICAgOiBzdGF0dXMgPT09ICd3YXJuaW5nJyB8fCB0aGlzLmF1ZGl0QWN0aXZlXG4gICAgICAgICAgPyAweGY1OWUwYlxuICAgICAgICAgIDogMHgzNGQzOTk7XG4gICAgZy5maWxsU3R5bGUoY29sb3IsIDAuMjIpO1xuICAgIGcubGluZVN0eWxlKDIsIGNvbG9yLCAxKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKGN4LCBjeSAtIDEzKTtcbiAgICBnLmxpbmVUbyhjeCArIDExLCBjeSAtIDgpO1xuICAgIGcubGluZVRvKGN4ICsgOSwgY3kgKyA1KTtcbiAgICBnLmxpbmVUbyhjeCwgY3kgKyAxMyk7XG4gICAgZy5saW5lVG8oY3ggLSA5LCBjeSArIDUpO1xuICAgIGcubGluZVRvKGN4IC0gMTEsIGN5IC0gOCk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICBnLmxpbmVTdHlsZSgyLjIsIGNvbG9yLCAxKTtcbiAgICBpZiAoc3RhdHVzID09PSAnc2VjdXJlJykge1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGN4IC0gNC41LCBjeSk7XG4gICAgICBnLmxpbmVUbyhjeCAtIDEsIGN5ICsgNCk7XG4gICAgICBnLmxpbmVUbyhjeCArIDUuNSwgY3kgLSA0KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH0gZWxzZSBpZiAoc3RhdHVzID09PSAnd2FybmluZycpIHtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhjeCwgY3kgLSA2KTtcbiAgICAgIGcubGluZVRvKGN4LCBjeSArIDEuNSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIGcuZmlsbFN0eWxlKGNvbG9yLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZShjeCwgY3kgKyA1LjUsIDEuNSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhjeCAtIDQuNSwgY3kgLSA0LjUpO1xuICAgICAgZy5saW5lVG8oY3ggKyA0LjUsIGN5ICsgNC41KTtcbiAgICAgIGcubW92ZVRvKGN4ICsgNC41LCBjeSAtIDQuNSk7XG4gICAgICBnLmxpbmVUbyhjeCAtIDQuNSwgY3kgKyA0LjUpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJvYXJkQ2hyb21lKCk6IHZvaWQge1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuICAgIGNvbnN0IHsgdywgcGFkLCBpbmJveFRvcCwgaW5ib3hILCBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCB0cmF5VyA9IHcgLSBwYWQgKiAyO1xuXG4gICAgLy8gU2xlZWsgZGFyay1zbGF0ZSBpbmJveCB0cmF5IHdpdGggcmVjZXNzZWQgaW50ZXJpb3JcbiAgICBjb25zdCBnZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGdmeC5maWxsU3R5bGUoMHgwZjE3MmEsIDAuOCk7XG4gICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdChwYWQsIGluYm94VG9wLCB0cmF5VywgaW5ib3hILCAxMik7XG4gICAgZ2Z4LmxpbmVTdHlsZSgyLCAweDQ3NTU2OSwgMC43OCk7XG4gICAgZ2Z4LnN0cm9rZVJvdW5kZWRSZWN0KHBhZCwgaW5ib3hUb3AsIHRyYXlXLCBpbmJveEgsIDEyKTtcblxuICAgIC8vIFN1YnRsZSBwYXBlciB0cmF5IHNsb3Qgb3V0bGluZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1BWF9JTkJPWF9TTE9UUzsgaSsrKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdldEluYm94U2xvdFBvc2l0aW9uKGkpO1xuICAgICAgZ2Z4LmxpbmVTdHlsZSgxLCBDT0xfQlJBU1MsIDAuMjIpO1xuICAgICAgZ2Z4LnN0cm9rZVJvdW5kZWRSZWN0KFxuICAgICAgICBwb3MueCAtIHRoaXMubGF5b3V0LmNhcmRXIC8gMixcbiAgICAgICAgcG9zLnkgLSB0aGlzLmxheW91dC5jYXJkSCAvIDIsXG4gICAgICAgIHRoaXMubGF5b3V0LmNhcmRXLFxuICAgICAgICB0aGlzLmxheW91dC5jYXJkSCxcbiAgICAgICAgNlxuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCBoZWFkZXJZID0gaW5ib3hUb3AgKyAoY29tcGFjdCA/IDEzIDogMTUpO1xuICAgIHRoaXMuaW5ib3hIZWFkZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICBwYWQgKyAxNCxcbiAgICAgICAgaGVhZGVyWSxcbiAgICAgICAgY29tcGFjdFxuICAgICAgICAgID8gJ0pPQiBQQUNLIElOQk9YIFx1MjAyMiBEUkFHIE9SIFRBUCBQQUNLJ1xuICAgICAgICAgIDogJ0pPQiBQQUNLIElOQk9YICBcdTIwMjIgIERSQUcgTUFOSUxBIFBBQ0sgVE8gQ1JUIE1PTklUT1IgKE9SIFRBUCBQQUNLIFRIRU4gTU9OSVRPUiknLFxuICAgICAgICB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzlweCcgOiAnMTFweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjQ0JENUUxJyxcbiAgICAgICAgfVxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgLy8gUmlnaHQtYWxpZ25lZCBDb21wbGlhbmNlIEF1ZGl0IENoZWNrcG9pbnQgYmFkZ2UgaW4gdGhlIGluYm94IGhlYWRlclxuICAgIHRoaXMuYXVkaXRCYW5uZXJDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIocGFkICsgdHJheVcgLSAxMiwgaGVhZGVyWSk7XG4gICAgdGhpcy5hdWRpdEJhbm5lckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmF1ZGl0QmFubmVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgtOCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICc5cHgnIDogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjOTRBM0I4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDAuNSk7XG4gICAgdGhpcy5hdWRpdEJhbm5lckNvbnRhaW5lci5hZGQoW3RoaXMuYXVkaXRCYW5uZXJCZywgdGhpcy5hdWRpdEJhbm5lclRleHRdKTtcblxuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKFtnZngsIHRoaXMuaW5ib3hIZWFkZXJUZXh0LCB0aGlzLmF1ZGl0QmFubmVyQ29udGFpbmVyXSk7XG4gICAgdGhpcy5yZWZyZXNoQXVkaXRCYW5uZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEF1ZGl0QmFubmVyKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hdWRpdEJhbm5lckJnIHx8ICF0aGlzLmF1ZGl0QmFubmVyVGV4dCB8fCAhdGhpcy5hdWRpdEJhbm5lclRleHQuYWN0aXZlKSByZXR1cm47XG4gICAgY29uc3QgeyBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCBwaWxsSCA9IGNvbXBhY3QgPyAxOCA6IDIwO1xuXG4gICAgaWYgKHRoaXMuYXVkaXRBY3RpdmUpIHtcbiAgICAgIGNvbnN0IGxhYmVsID0gY29tcGFjdFxuICAgICAgICA/IGBcdTI1Q0YgQVVESVQgQUNUSVZFIFx1MjAyMiAke3RoaXMuYXVkaXRUaW1lUmVtYWluaW5nLnRvRml4ZWQoMSl9c2BcbiAgICAgICAgOiBgXHUyNUNGIENPTVBMSUFOQ0UgQVVESVQgQUNUSVZFIFx1MjAyMiAke3RoaXMuYXVkaXRUaW1lUmVtYWluaW5nLnRvRml4ZWQoMSl9c2A7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyVGV4dC5zZXRUZXh0KGxhYmVsKTtcbiAgICAgIHRoaXMuYXVkaXRCYW5uZXJUZXh0LnNldENvbG9yKCcjRkVGM0M3Jyk7XG4gICAgICBjb25zdCBwaWxsVyA9IE1hdGguY2VpbCh0aGlzLmF1ZGl0QmFubmVyVGV4dC53aWR0aCArIDE2KTtcbiAgICAgIHRoaXMuYXVkaXRCYW5uZXJCZy5jbGVhcigpO1xuICAgICAgdGhpcy5hdWRpdEJhbm5lckJnLmZpbGxTdHlsZSgweDlhMzQxMiwgMC45Mik7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyQmcuZmlsbFJvdW5kZWRSZWN0KC1waWxsVywgLXBpbGxIIC8gMiwgcGlsbFcsIHBpbGxILCA1KTtcbiAgICAgIHRoaXMuYXVkaXRCYW5uZXJCZy5saW5lU3R5bGUoMS41LCAweGY1OWUwYiwgMSk7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXBpbGxXLCAtcGlsbEggLyAyLCBwaWxsVywgcGlsbEgsIDUpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBsYWJlbCA9IGNvbXBhY3RcbiAgICAgICAgPyBgTkVYVCBBVURJVDogJHt0aGlzLnRpY2tldHNVbnRpbEF1ZGl0fSBQS1RTYFxuICAgICAgICA6IGBDT01QTElBTkNFIENIRUNLUE9JTlQgSU4gJHt0aGlzLnRpY2tldHNVbnRpbEF1ZGl0fSBQS1Qke3RoaXMudGlja2V0c1VudGlsQXVkaXQgPT09IDEgPyAnJyA6ICdTJ31gO1xuICAgICAgdGhpcy5hdWRpdEJhbm5lclRleHQuc2V0VGV4dChsYWJlbCk7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyVGV4dC5zZXRDb2xvcignIzk0QTNCOCcpO1xuICAgICAgY29uc3QgcGlsbFcgPSBNYXRoLmNlaWwodGhpcy5hdWRpdEJhbm5lclRleHQud2lkdGggKyAxNik7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyQmcuY2xlYXIoKTtcbiAgICAgIHRoaXMuYXVkaXRCYW5uZXJCZy5maWxsU3R5bGUoMHgxZTI5M2IsIDAuOSk7XG4gICAgICB0aGlzLmF1ZGl0QmFubmVyQmcuZmlsbFJvdW5kZWRSZWN0KC1waWxsVywgLXBpbGxIIC8gMiwgcGlsbFcsIHBpbGxILCA1KTtcbiAgICAgIHRoaXMuYXVkaXRCYW5uZXJCZy5saW5lU3R5bGUoMSwgMHg0NzU1NjksIDAuNzUpO1xuICAgICAgdGhpcy5hdWRpdEJhbm5lckJnLnN0cm9rZVJvdW5kZWRSZWN0KC1waWxsVywgLXBpbGxIIC8gMiwgcGlsbFcsIHBpbGxILCA1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldEluYm94U2xvdFBvc2l0aW9uKHNsb3RJbmRleDogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCB7IHcsIGluYm94VG9wLCBpbmJveEgsIGNhcmRXLCBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCBnYXAgPSBjb21wYWN0ID8gOCA6IDE0O1xuICAgIGNvbnN0IHRvdGFsVyA9IGNhcmRXICogTUFYX0lOQk9YX1NMT1RTICsgZ2FwICogKE1BWF9JTkJPWF9TTE9UUyAtIDEpO1xuICAgIGNvbnN0IHN0YXJ0WCA9ICh3IC0gdG90YWxXKSAvIDIgKyBjYXJkVyAvIDI7XG4gICAgY29uc3QgaGVhZGVyT2Zmc2V0ID0gY29tcGFjdCA/IDIzIDogMjc7XG4gICAgY29uc3QgY2VudGVyWSA9IGluYm94VG9wICsgaGVhZGVyT2Zmc2V0ICsgKGluYm94SCAtIGhlYWRlck9mZnNldCkgLyAyO1xuICAgIHJldHVybiB7XG4gICAgICB4OiBzdGFydFggKyBzbG90SW5kZXggKiAoY2FyZFcgKyBnYXApLFxuICAgICAgeTogY2VudGVyWSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFRvYXN0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnRvYXN0Q29udGFpbmVyKSB7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmRlc3Ryb3kodHJ1ZSk7XG4gICAgfVxuICAgIGNvbnN0IHsgdywgdG9hc3RZLCBjb21wYWN0IH0gPSB0aGlzLmxheW91dDtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHcgLyAyLCB0b2FzdFkpLnNldERlcHRoKDYwKTtcbiAgICBjb25zdCBwaWxsVyA9IE1hdGgubWluKHcgLSAzNiwgY29tcGFjdCA/IDQ3MCA6IDYyMCk7XG4gICAgdGhpcy50b2FzdEJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgcGlsbFcsIGNvbXBhY3QgPyAyNCA6IDI4LCAweDBmMTcyYSwgMC45NClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIENPTF9CUkFTUywgMC43NSk7XG4gICAgdGhpcy50b2FzdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ05JR0hUIFNISUZUIE9OTElORSBcdTIwMTQgU09SVCBQQVBFUiBKT0IgUEFDS1MgSU5UTyBUSEUgUklHSFQgQ1JUIE1PTklUT1JTJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEwcHgnIDogJzEycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IENPTF9DUkVBTV9IRVgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMudG9hc3RDb250YWluZXIuYWRkKFt0aGlzLnRvYXN0QmcsIHRoaXMudG9hc3RUZXh0XSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcsIGNvbG9ySGV4OiBzdHJpbmcgPSAnI0Y1RDA4QScsIGJvcmRlckhleDogbnVtYmVyID0gQ09MX0JSQVNTKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRvYXN0VGV4dCB8fCAhdGhpcy50b2FzdEJnKSByZXR1cm47XG4gICAgdGhpcy50b2FzdFRleHQuc2V0VGV4dChtZXNzYWdlKTtcbiAgICB0aGlzLnRvYXN0VGV4dC5zZXRDb2xvcihjb2xvckhleCk7XG4gICAgY29uc3QgbWluUGlsbFcgPSBNYXRoLm1pbih0aGlzLmxheW91dC53IC0gMzYsIHRoaXMubGF5b3V0LmNvbXBhY3QgPyA0NzAgOiA2MjApO1xuICAgIGNvbnN0IGZpdFcgPSBNYXRoLm1pbih0aGlzLmxheW91dC53IC0gMjgsIE1hdGgubWF4KG1pblBpbGxXLCBNYXRoLmNlaWwodGhpcy50b2FzdFRleHQud2lkdGggKyAzMikpKTtcbiAgICB0aGlzLnRvYXN0Qmcuc2V0U2l6ZShmaXRXLCB0aGlzLnRvYXN0QmcuaGVpZ2h0KTtcbiAgICB0aGlzLnRvYXN0Qmcuc2V0U3Ryb2tlU3R5bGUoMS41LCBib3JkZXJIZXgsIDAuOTUpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IDMuMjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy50b2FzdENvbnRhaW5lcik7XG4gICAgdGhpcy50b2FzdENvbnRhaW5lci5zZXRTY2FsZSgwLjk2KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy50b2FzdENvbnRhaW5lcixcbiAgICAgIHNjYWxlWDogMSxcbiAgICAgIHNjYWxlWTogMSxcbiAgICAgIGR1cmF0aW9uOiAxNDAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTdGF0aW9ucygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRpb25zLmZvckVhY2goKHN0KSA9PiBzdC5jb250YWluZXIuZGVzdHJveSh0cnVlKSk7XG4gICAgdGhpcy5zdGF0aW9ucy5jbGVhcigpO1xuXG4gICAgY29uc3QgaWRzID0gdGhpcy5zaGlmdENvbmZpZy5zdGF0aW9uSWRzO1xuICAgIGNvbnN0IGNvdW50ID0gaWRzLmxlbmd0aDtcbiAgICBjb25zdCB7IHN0YXRpb25zQXJlYVgsIHN0YXRpb25zQXJlYVcsIHN0YXRpb25zVG9wLCBzdGF0aW9uVywgc3RhdGlvbkgsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuICAgIGNvbnN0IGdhcCA9IGNvbXBhY3QgPyA4IDogMTQ7XG4gICAgY29uc3QgdG90YWxXID0gc3RhdGlvblcgKiBjb3VudCArIGdhcCAqIChjb3VudCAtIDEpO1xuICAgIGNvbnN0IHN0YXJ0WCA9IHN0YXRpb25zQXJlYVggKyAoc3RhdGlvbnNBcmVhVyAtIHRvdGFsVykgLyAyICsgc3RhdGlvblcgLyAyO1xuICAgIGNvbnN0IGN5ID0gc3RhdGlvbnNUb3AgKyBzdGF0aW9uSCAvIDI7XG5cbiAgICBpZHMuZm9yRWFjaCgoaWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgY2ZnID0gU1RBVElPTlNbaWRdO1xuICAgICAgY29uc3Qgc3ggPSBzdGFydFggKyBpZHggKiAoc3RhdGlvblcgKyBnYXApO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHN4LCBjeSkuc2V0RGVwdGgoMjApO1xuXG4gICAgICBjb25zdCBiZ1JlY3QgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3Qgc3ByaXRlU2l6ZSA9IGNmZy5oYXNSYXRlTGltaXRcbiAgICAgICAgPyBNYXRoLm1pbihzdGF0aW9uVyAqIDAuNDgsIHN0YXRpb25IICogMC4zNSwgY29tcGFjdCA/IDc4IDogMTA0KVxuICAgICAgICA6IE1hdGgubWluKHN0YXRpb25XICogMC41Niwgc3RhdGlvbkggKiAwLjQ0LCBjb21wYWN0ID8gOTIgOiAxMjgpO1xuICAgICAgY29uc3Qgc3ByaXRlU2NhbGUgPSBzcHJpdGVTaXplIC8gMzIwOyAvLyBDUlQgYm9keSBpcyB+MzE4cHggaW5zaWRlIDUxMng1MTIgUE9UIGNhbnZhc1xuXG4gICAgICBjb25zdCBiYXNlU3ByaXRlWSA9IGNmZy5oYXNSYXRlTGltaXQgPyAtc3RhdGlvbkggKiAwLjE0IDogLXN0YXRpb25IICogMC4wMztcblxuICAgICAgLy8gU3VidGxlIENSVCBwaG9zcGhvciBzY3JlZW4gZ2xvdyBoYWxvIGJlaGluZCB0aGUgbW9uaXRvclxuICAgICAgY29uc3QgZ2xvd0NpcmNsZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgYmFzZVNwcml0ZVksIHNwcml0ZVNpemUgKiAwLjU4LCBjZmcuYWNjZW50Q29sb3IsIDAuMTQpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgYmFzZVNwcml0ZVksIGNmZy5zcHJpdGVLZXkpLnNldFNjYWxlKHNwcml0ZVNjYWxlKTtcblxuICAgICAgLy8gTW9uaXRvciBOYW1lICsgVGllci9Db3N0L1NwZWVkIGJyYXNzIGJlemVsIGhlYWRlclxuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAtc3RhdGlvbkggLyAyICsgKGNvbXBhY3QgPyAxNSA6IDE5KSwgYCR7Y2ZnLm5hbWV9YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxNHB4JyA6ICcxN3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogQ09MX0NSRUFNX0hFWCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCB0aWVyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KFxuICAgICAgICAgIDAsXG4gICAgICAgICAgLXN0YXRpb25IIC8gMiArIChjb21wYWN0ID8gMzEgOiAzNyksXG4gICAgICAgICAgYCR7Y2ZnLnRpZXJMYWJlbH0gXHUyMDIyICR7Y2ZnLnRva2VuQ29zdCA9PT0gMCA/ICcwIFRPSycgOiBgJHtjZmcudG9rZW5Db3N0fSBUT0tgfSBcdTIwMjIgJHtjZmcuc3BlZWRMYWJlbH1gLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzlweCcgOiAnMTBweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiBjZmcuYWNjZW50SGV4LFxuICAgICAgICAgIH1cbiAgICAgICAgKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGNhcFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBzdGF0aW9uSCAvIDIgLSAoY29tcGFjdCA/IDQ1IDogNTEpLCBjZmcuY2FwYWJpbGl0eVN1bW1hcnksIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnOXB4JyA6ICcxMHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNFNUNGQTgnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIC8vIExFRCBwcm9jZXNzaW5nIGJhclxuICAgICAgY29uc3QgYmFyVyA9IHN0YXRpb25XIC0gKGNvbXBhY3QgPyAyMCA6IDMwKTtcbiAgICAgIGNvbnN0IHByb2dZID0gc3RhdGlvbkggLyAyIC0gKGNvbXBhY3QgPyAxNSA6IDE4KTtcbiAgICAgIGNvbnN0IHByb2dyZXNzQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIHByb2dZLCBiYXJXLCBjb21wYWN0ID8gMTAgOiAxMiwgMHgwOTBlMWEpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweDQ3NTU2OSk7XG4gICAgICBjb25zdCBwcm9ncmVzc0ZpbGwgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKC1iYXJXIC8gMiArIDEsIHByb2dZLCAwLCBjb21wYWN0ID8gOCA6IDEwLCBjZmcuYWNjZW50Q29sb3IpXG4gICAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIHByb2dZIC0gKGNvbXBhY3QgPyAxNCA6IDE2KSwgJ1JFQURZIFx1MjAxNCBEUk9QIFBBQ0snLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzlweCcgOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjOTRBM0I4JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtiZ1JlY3QsIGdsb3dDaXJjbGUsIHNwcml0ZSwgbmFtZVRleHQsIHRpZXJUZXh0LCBjYXBUZXh0LCBwcm9ncmVzc0JnLCBwcm9ncmVzc0ZpbGwsIHN0YXR1c1RleHRdKTtcblxuICAgICAgLy8gQ29tcGxpYW5jZSBBdWRpdCBMb2NrZG93biBvdmVybGF5IChyZWQvYW1iZXIgaGF6YXJkIHBsYXRlICsgcGFkbG9jayBpY29uICsgY291bnRkb3duKVxuICAgICAgY29uc3QgYXVkaXRMb2NrT3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IGxvY2tHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbHcgPSBzdGF0aW9uVyAtIDY7XG4gICAgICBjb25zdCBsaCA9IHN0YXRpb25IIC0gNjtcbiAgICAgIGxvY2tHZnguZmlsbFN0eWxlKDB4NDUwYTBhLCAwLjg4KTtcbiAgICAgIGxvY2tHZnguZmlsbFJvdW5kZWRSZWN0KC1sdyAvIDIsIC1saCAvIDIsIGx3LCBsaCwgMTApO1xuICAgICAgLy8gU3VidGxlIHRvcCAmIGJvdHRvbSBhbWJlciBoYXphcmQgc3RyaXBlc1xuICAgICAgbG9ja0dmeC5maWxsU3R5bGUoMHhmNTllMGIsIDAuMjUpO1xuICAgICAgbG9ja0dmeC5maWxsUm91bmRlZFJlY3QoLWx3IC8gMiArIDQsIC1saCAvIDIgKyA0LCBsdyAtIDgsIDEwLCAzKTtcbiAgICAgIGxvY2tHZnguZmlsbFJvdW5kZWRSZWN0KC1sdyAvIDIgKyA0LCBsaCAvIDIgLSAxNCwgbHcgLSA4LCAxMCwgMyk7XG4gICAgICBsb2NrR2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZjU5ZTBiLCAwLjk1KTtcbiAgICAgIGxvY2tHZnguc3Ryb2tlUm91bmRlZFJlY3QoLWx3IC8gMiwgLWxoIC8gMiwgbHcsIGxoLCAxMCk7XG5cbiAgICAgIC8vIERyYXduIHBhZGxvY2sgaWNvbiBjZW50ZXJlZCBhYm92ZSB0ZXh0XG4gICAgICBjb25zdCBsb2NrQ3kgPSAtMjg7XG4gICAgICBsb2NrR2Z4LmxpbmVTdHlsZSgzLjUsIDB4ZmRlNjhhLCAxKTtcbiAgICAgIGxvY2tHZnguYmVnaW5QYXRoKCk7XG4gICAgICBsb2NrR2Z4LmFyYygwLCBsb2NrQ3kgLSAxMCwgMTAsIE1hdGguUEksIDAsIGZhbHNlKTtcbiAgICAgIGxvY2tHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgbG9ja0dmeC5maWxsU3R5bGUoMHhmNTllMGIsIDEpO1xuICAgICAgbG9ja0dmeC5maWxsUm91bmRlZFJlY3QoLTE1LCBsb2NrQ3kgLSAxMCwgMzAsIDI0LCA1KTtcbiAgICAgIGxvY2tHZngubGluZVN0eWxlKDIsIDB4NzgzNTBmLCAxKTtcbiAgICAgIGxvY2tHZnguc3Ryb2tlUm91bmRlZFJlY3QoLTE1LCBsb2NrQ3kgLSAxMCwgMzAsIDI0LCA1KTtcbiAgICAgIC8vIEtleWhvbGVcbiAgICAgIGxvY2tHZnguZmlsbFN0eWxlKDB4NDUwYTBhLCAxKTtcbiAgICAgIGxvY2tHZnguZmlsbENpcmNsZSgwLCBsb2NrQ3ksIDMuMik7XG4gICAgICBsb2NrR2Z4LmZpbGxSZWN0KC0xLjUsIGxvY2tDeSArIDEsIDMsIDcpO1xuXG4gICAgICBjb25zdCBhdWRpdExvY2tIZWFkZXIgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA0LCAnQVVESVQgTE9DS0RPV04nLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEycHgnIDogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0ZERTY4QScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgYXVkaXRMb2NrVGltZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjcsICc3LjBzJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxOHB4JyA6ICcyMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGRUNBQ0EnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGF1ZGl0TG9ja1N1YiA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDQ4LCAnUFJJVkFURSBEQVRBIFZJT0xBVElPTicsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnOHB4JyA6ICc5cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0ZDQTVBNScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgYXVkaXRMb2NrT3ZlcmxheS5hZGQoW2xvY2tHZngsIGF1ZGl0TG9ja0hlYWRlciwgYXVkaXRMb2NrVGltZXJUZXh0LCBhdWRpdExvY2tTdWJdKTtcblxuICAgICAgLy8gQ2xvdWQtb25seSBcIkFVRElUIFdBVENIXCIgYmFkZ2Ugc2hvd24gd2hlbiBhIENvbXBsaWFuY2UgQXVkaXQgQ2hlY2twb2ludCBpcyBhY3RpdmVcbiAgICAgIGxldCBhdWRpdFdhdGNoQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoY2ZnLmlzQ2xvdWQpIHtcbiAgICAgICAgYXVkaXRXYXRjaEJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgICAuY29udGFpbmVyKHN0YXRpb25XIC8gMiAtIDEwLCAtc3RhdGlvbkggLyAyICsgKGNvbXBhY3QgPyAxNSA6IDE4KSlcbiAgICAgICAgICAuc2V0VmlzaWJsZSh0aGlzLmF1ZGl0QWN0aXZlKTtcbiAgICAgICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLnJlY3RhbmdsZSgtMjQsIDAsIGNvbXBhY3QgPyA0NiA6IDUyLCBjb21wYWN0ID8gMTUgOiAxNywgMHg5YTM0MTIsIDAuOTYpXG4gICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuMiwgMHhmNTllMGIsIDEpO1xuICAgICAgICBjb25zdCBiYWRnZVR4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoLTI0LCAwLCAnQVVESVQnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICc4cHgnIDogJzlweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI0ZFRjNDNycsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICAgIGF1ZGl0V2F0Y2hCYWRnZS5hZGQoW2JhZGdlQmcsIGJhZGdlVHh0XSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJ1bnRpbWU6IFN0YXRpb25SdW50aW1lID0ge1xuICAgICAgICBjb25maWc6IGNmZyxcbiAgICAgICAgeDogc3gsXG4gICAgICAgIHk6IGN5LFxuICAgICAgICB3OiBzdGF0aW9uVyxcbiAgICAgICAgaDogc3RhdGlvbkgsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgYmdSZWN0LFxuICAgICAgICBnbG93Q2lyY2xlLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGJhc2VTcHJpdGVZLFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgICBwcm9ncmVzc0JnLFxuICAgICAgICBwcm9ncmVzc0ZpbGwsXG4gICAgICAgIGF1ZGl0TG9ja092ZXJsYXksXG4gICAgICAgIGF1ZGl0TG9ja1RpbWVyVGV4dCxcbiAgICAgICAgYXVkaXRXYXRjaEJhZGdlLFxuICAgICAgICBhY3RpdmVUaWNrZXQ6IG51bGwsXG4gICAgICAgIHByb2Nlc3NFbGFwc2VkOiAwLFxuICAgICAgICBwcm9jZXNzRHVyYXRpb246IGNmZy5wcm9jZXNzVGltZVNlYyxcbiAgICAgICAgcmF0ZUhlYXQ6IDAsXG4gICAgICAgIGNvb2xkb3duUmVtYWluaW5nOiAwLFxuICAgICAgICBhdWRpdExvY2tkb3duUmVtYWluaW5nOiAwLFxuICAgICAgICBzdGFsbFJlbWFpbmluZzogMCxcbiAgICAgICAgaG92ZXJlZDogZmFsc2UsXG4gICAgICB9O1xuXG4gICAgICAvLyBSYXRlIGxpbWl0IG1ldGVyIGZvciBGcmVlIENsb3VkIEFQSVxuICAgICAgaWYgKGNmZy5oYXNSYXRlTGltaXQpIHtcbiAgICAgICAgY29uc3QgcmF0ZVkgPSBzdGF0aW9uSCAvIDIgLSAoY29tcGFjdCA/IDY0IDogNzMpO1xuICAgICAgICBjb25zdCByYXRlVyA9IGJhclcgKiAwLjg0O1xuICAgICAgICBjb25zdCByYXRlTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KC1yYXRlVyAvIDIsIHJhdGVZIC0gOSwgJ1JBVEUgTElNSVQnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgICBmb250U2l6ZTogJzlweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzk0QTNCOCcsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG4gICAgICAgIGNvbnN0IHJhdGVCZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLnJlY3RhbmdsZSgwLCByYXRlWSArIDIsIHJhdGVXLCA3LCAweDA5MGUxYSlcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgMHg0NzU1NjkpO1xuICAgICAgICBjb25zdCByYXRlRmlsbCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnJlY3RhbmdsZSgtcmF0ZVcgLyAyICsgMSwgcmF0ZVkgKyAyLCAwLCA1LCAweDM4YmRmOClcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgICAgY29uc3QgbG9ja092ZXJsYXkgPSB0aGlzLmFkZFxuICAgICAgICAgIC5yZWN0YW5nbGUoMCwgMCwgc3RhdGlvblcgLSA0LCBzdGF0aW9uSCAtIDQsIDB4N2YxZDFkLCAwLjc4KVxuICAgICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29uc3QgbG9ja1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KDAsIDAsICdSQVRFIExJTUlURURcXG4wLjBzJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTNweCcgOiAnMTZweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI0ZFQ0FDQScsXG4gICAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgICAgY29udGFpbmVyLmFkZChbcmF0ZUxhYmVsLCByYXRlQmcsIHJhdGVGaWxsLCBsb2NrT3ZlcmxheSwgbG9ja1RleHRdKTtcbiAgICAgICAgcnVudGltZS5yYXRlTGFiZWwgPSByYXRlTGFiZWw7XG4gICAgICAgIHJ1bnRpbWUucmF0ZUJnID0gcmF0ZUJnO1xuICAgICAgICBydW50aW1lLnJhdGVGaWxsID0gcmF0ZUZpbGw7XG4gICAgICAgIHJ1bnRpbWUubG9ja092ZXJsYXkgPSBsb2NrT3ZlcmxheTtcbiAgICAgICAgcnVudGltZS5sb2NrVGV4dCA9IGxvY2tUZXh0O1xuICAgICAgfVxuXG4gICAgICBpZiAoYXVkaXRXYXRjaEJhZGdlKSB7XG4gICAgICAgIGNvbnRhaW5lci5hZGQoYXVkaXRXYXRjaEJhZGdlKTtcbiAgICAgIH1cbiAgICAgIGNvbnRhaW5lci5hZGQoYXVkaXRMb2NrT3ZlcmxheSk7XG5cbiAgICAgIC8vIENsaWNrLXRvLXJvdXRlIGhpdCB6b25lICh0YXAtcGFjay10aGVuLXRhcC1tb25pdG9yKVxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMCwgc3RhdGlvblcsIHN0YXRpb25ILCAweDAwMDAwMCwgMClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZFRpY2tldElkICE9PSBudWxsKSB7XG4gICAgICAgICAgdGhpcy5hdHRlbXB0Um91dGVUaWNrZXQodGhpcy5zZWxlY3RlZFRpY2tldElkLCBpZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkVGlja2V0SWQgIT09IG51bGwpIHtcbiAgICAgICAgICBydW50aW1lLmhvdmVyZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUocnVudGltZSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgcnVudGltZS5ob3ZlcmVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUocnVudGltZSk7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5hZGQoaGl0Wm9uZSk7XG5cbiAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUocnVudGltZSk7XG4gICAgICB0aGlzLnN0YXRpb25zLnNldChpZCwgcnVudGltZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTdGF0aW9uQ2hyb21lKHN0OiBTdGF0aW9uUnVudGltZSk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSBzdC5iZ1JlY3Q7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IGh3ID0gc3QudyAvIDI7XG4gICAgY29uc3QgaGggPSBzdC5oIC8gMjtcblxuICAgIGNvbnN0IGlzQXVkaXRMb2NrZWQgPSBzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID4gMDtcbiAgICBjb25zdCBpc0xvY2tlZCA9IGlzQXVkaXRMb2NrZWQgfHwgc3QuY29vbGRvd25SZW1haW5pbmcgPiAwIHx8IHN0LnN0YWxsUmVtYWluaW5nID4gMDtcbiAgICBjb25zdCBpc0F1ZGl0V2F0Y2hlZCA9IHRoaXMuYXVkaXRBY3RpdmUgJiYgc3QuY29uZmlnLmlzQ2xvdWQgJiYgIWlzTG9ja2VkO1xuICAgIGNvbnN0IGlzQnVzeSA9IHN0LmFjdGl2ZVRpY2tldCAhPT0gbnVsbDtcbiAgICBjb25zdCBib3JkZXJDb2xvciA9IGlzTG9ja2VkXG4gICAgICA/IDB4ZWY0NDQ0XG4gICAgICA6IHN0LmhvdmVyZWRcbiAgICAgICAgPyAweGZlZjA4YVxuICAgICAgICA6IGlzQXVkaXRXYXRjaGVkXG4gICAgICAgICAgPyAweGY1OWUwYlxuICAgICAgICAgIDogaXNCdXN5XG4gICAgICAgICAgICA/IHN0LmNvbmZpZy5hY2NlbnRDb2xvclxuICAgICAgICAgICAgOiBDT0xfQlJBU1M7XG4gICAgY29uc3QgYm9yZGVyQWxwaGEgPSBpc0xvY2tlZCA/IDAuOTUgOiBzdC5ob3ZlcmVkID8gMSA6IGlzQXVkaXRXYXRjaGVkID8gMC45IDogaXNCdXN5ID8gMC45NSA6IDAuNDg7XG4gICAgY29uc3QgbGluZVcgPSBpc0F1ZGl0TG9ja2VkID8gMi44IDogc3QuaG92ZXJlZCA/IDMgOiBpc0F1ZGl0V2F0Y2hlZCB8fCBpc0J1c3kgPyAyLjUgOiAxLjU7XG5cbiAgICAvLyBTbGVlayBkYXJrLXNsYXRlIHdvcmtzdGF0aW9uIHBhZCBiZW5lYXRoIGVhY2ggQ1JUIG1vbml0b3JcbiAgICBnLmZpbGxTdHlsZShzdC5ob3ZlcmVkICYmICFpc0xvY2tlZCA/IDB4MWUyOTNiIDogMHgwZjE3MmEsIDAuODYpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC1odywgLWhoLCBzdC53LCBzdC5oLCAxMik7XG4gICAgZy5saW5lU3R5bGUobGluZVcsIGJvcmRlckNvbG9yLCBib3JkZXJBbHBoYSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCgtaHcsIC1oaCwgc3Qudywgc3QuaCwgMTIpO1xuXG4gICAgLy8gVG9wIHBob3NwaG9yL3N0YXR1cyBpbmRpY2F0b3IgYmFyXG4gICAgZy5maWxsU3R5bGUoaXNBdWRpdExvY2tlZCA/IDB4ZjU5ZTBiIDogaXNMb2NrZWQgPyAweGVmNDQ0NCA6IHN0LmNvbmZpZy5hY2NlbnRDb2xvciwgMC45Mik7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLWh3ICsgMTYsIC1oaCwgc3QudyAtIDMyLCA0LCAyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRTaGlmdChzaGlmdE51bTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuZGVzdHJveU92ZXJsYXlzKCk7XG5cbiAgICB0aGlzLmN1cnJlbnRTaGlmdE51bWJlciA9IE1hdGgubWF4KDEsIHNoaWZ0TnVtKTtcbiAgICB0aGlzLnNoaWZ0Q29uZmlnID0gYnVpbGRTaGlmdENvbmZpZyh0aGlzLmN1cnJlbnRTaGlmdE51bWJlcik7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcblxuICAgIHRoaXMudG9rZW5zID0gdGhpcy5zaGlmdENvbmZpZy50b2tlbkJ1ZGdldDtcbiAgICB0aGlzLm1heFRva2VucyA9IHRoaXMuc2hpZnRDb25maWcudG9rZW5CdWRnZXQ7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5saXZlcyA9IDE7XG4gICAgdGhpcy5wcml2YWN5U3RhdHVzID0gJ3NlY3VyZSc7XG4gICAgdGhpcy5wcml2YWN5U3RyaWtlcyA9IDA7XG4gICAgdGhpcy5hdWRpdEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuYXVkaXRUaW1lUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLmF1ZGl0Q29vbGRvd25UaW1lciA9IEFVRElUX0lOVEVSVkFMX1NFQztcbiAgICB0aGlzLnRpY2tldHNVbnRpbEF1ZGl0ID0gMjtcbiAgICB0aGlzLmF1ZGl0VmlvbGF0aW9uT2NjdXJyZWQgPSBmYWxzZTtcbiAgICB0aGlzLm91dGNvbWVSZWFzb24gPSBudWxsO1xuICAgIHRoaXMudGlja2V0c1Byb2Nlc3NlZCA9IDA7XG4gICAgdGhpcy53YXN0ZWRUb2tlbnMgPSAwO1xuICAgIHRoaXMuZXJyb3JDb3VudCA9IDA7XG4gICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gbnVsbDtcbiAgICB0aGlzLnJlZmlsbFRpbWVyID0gMDtcblxuICAgIC8vIENsZWFyIG9sZCBpbmJveCBjYXJkc1xuICAgIHRoaXMuaW5ib3hWaWV3cy5mb3JFYWNoKCh2KSA9PiB2LmNvbnRhaW5lci5kZXN0cm95KHRydWUpKTtcbiAgICB0aGlzLmluYm94Vmlld3MgPSBbXTtcbiAgICB0aGlzLnBlbmRpbmdRdWV1ZSA9IFsuLi50aGlzLnNoaWZ0Q29uZmlnLnRpY2tldHNdO1xuXG4gICAgdGhpcy5sYXlvdXQgPSB0aGlzLmNvbXB1dGVMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuYnVpbGREZXNrUHJvcHMoKTtcbiAgICB0aGlzLmJ1aWxkQm9hcmRDaHJvbWUoKTtcbiAgICB0aGlzLmJ1aWxkV29ya2VyQ2hhcmFjdGVyKCk7XG4gICAgdGhpcy5idWlsZFN0YXRpb25zKCk7XG4gICAgdGhpcy5idWlsZEh1ZCgpO1xuICAgIHRoaXMuYnVpbGRUb2FzdCgpO1xuXG4gICAgdGhpcy5zZXRXb3JrZXJNb29kKCdpZGxlJywgMCwgJ0Nsb2NrZWQgaW4uLi4nKTtcblxuICAgIC8vIERlYWwgaW5pdGlhbCA0IGpvYiBwYWNrc1xuICAgIHRoaXMucmVmaWxsSW5ib3godHJ1ZSk7XG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICBgJHt0aGlzLnNoaWZ0Q29uZmlnLm5hbWV9IFx1MjAxNCAke3RoaXMuc2hpZnRDb25maWcuc3VidGl0bGV9YCxcbiAgICAgICcjRjVEMDhBJyxcbiAgICAgIENPTF9CUkFTU1xuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHJlZmlsbEluYm94KGluaXRpYWw6IGJvb2xlYW4gPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IG9jY3VwaWVkID0gbmV3IFNldCh0aGlzLmluYm94Vmlld3MubWFwKCh2KSA9PiB2LnNsb3RJbmRleCkpO1xuICAgIGxldCBzcGF3bmVkVXJnZW50ID0gZmFsc2U7XG5cbiAgICBmb3IgKGxldCBzbG90ID0gMDsgc2xvdCA8IE1BWF9JTkJPWF9TTE9UUzsgc2xvdCsrKSB7XG4gICAgICBpZiAob2NjdXBpZWQuaGFzKHNsb3QpKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLnBlbmRpbmdRdWV1ZS5sZW5ndGggPT09IDApIGJyZWFrO1xuXG4gICAgICBjb25zdCBuZXh0VGlja2V0ID0gdGhpcy5wZW5kaW5nUXVldWUuc2hpZnQoKSE7XG4gICAgICBjb25zdCB2aWV3ID0gdGhpcy5jcmVhdGVUaWNrZXRDYXJkKG5leHRUaWNrZXQsIHNsb3QpO1xuICAgICAgdGhpcy5pbmJveFZpZXdzLnB1c2godmlldyk7XG5cbiAgICAgIC8vIFBhcGVyIHNsaWRlLWluIGVudHJhbmNlXG4gICAgICB2aWV3LmNvbnRhaW5lci5zZXRQb3NpdGlvbih2aWV3LmhvbWVYLCB2aWV3LmhvbWVZIC0gMzApO1xuICAgICAgdmlldy5jb250YWluZXIuc2V0QWxwaGEoMCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB2aWV3LmNvbnRhaW5lcixcbiAgICAgICAgeTogdmlldy5ob21lWSxcbiAgICAgICAgYWxwaGE6IDEsXG4gICAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICAgIGRlbGF5OiBpbml0aWFsID8gc2xvdCAqIDcwIDogMCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgfSk7XG5cbiAgICAgIGlmIChuZXh0VGlja2V0LnVyZ2VudCkge1xuICAgICAgICBzcGF3bmVkVXJnZW50ID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmIChuZXh0VGlja2V0Lm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZycgJiYgIWluaXRpYWwpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgICAgYFx1MjZBMSBFTUVSR0VOQ1kgQlVHICR7bmV4dFRpY2tldC5jb2RlfSEgUk9VVEUgQkVGT1JFICR7KG5leHRUaWNrZXQudGltZVJlbWFpbmluZ1NlYyA/PyAxOCkudG9GaXhlZCgwKX1zIFRJTUVSIEVYUElSRVMhYCxcbiAgICAgICAgICAnI0ZDQTVBNScsXG4gICAgICAgICAgMHhlZjQ0NDRcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmICghaW5pdGlhbCkge1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoc3Bhd25lZFVyZ2VudCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZnhfcmlza19hbGFybScsIDAuNTIpO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlVGlja2V0Q2FyZChkYXRhOiBUaWNrZXREYXRhLCBzbG90SW5kZXg6IG51bWJlcik6IFRpY2tldFZpZXcge1xuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ2V0SW5ib3hTbG90UG9zaXRpb24oc2xvdEluZGV4KTtcbiAgICBjb25zdCB7IGNhcmRXLCBjYXJkSCwgY29tcGFjdCB9ID0gdGhpcy5sYXlvdXQ7XG5cbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIocG9zLngsIHBvcy55KS5zZXREZXB0aCgzMCk7XG4gICAgY29uc3QgY2FyZEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIGNvbnN0IHZpZXc6IFRpY2tldFZpZXcgPSB7XG4gICAgICBkYXRhLFxuICAgICAgc2xvdEluZGV4LFxuICAgICAgaG9tZVg6IHBvcy54LFxuICAgICAgaG9tZVk6IHBvcy55LFxuICAgICAgdzogY2FyZFcsXG4gICAgICBoOiBjYXJkSCxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIGNhcmRCZyxcbiAgICAgIGRyYWdnaW5nOiBmYWxzZSxcbiAgICAgIGRyYWdTdGFydFg6IDAsXG4gICAgICBkcmFnU3RhcnRZOiAwLFxuICAgIH07XG5cbiAgICB0aGlzLmRyYXdUaWNrZXRDYXJkQmcodmlldywgZmFsc2UpO1xuXG4gICAgLy8gV29yayBPcmRlciBDb2RlIChwcmludGVkIG9uIG1hbmlsYSBmb2xkZXIgdGFiKSArIEpvYiBUaXRsZVxuICAgIGNvbnN0IHRvcFkgPSAtY2FyZEggLyAyICsgKGNvbXBhY3QgPyAxMSA6IDEzKTtcbiAgICBjb25zdCBjb2RlVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KC1jYXJkVyAvIDIgKyAxMCwgdG9wWSwgZGF0YS5jb2RlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTBweCcgOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjpcbiAgICAgICAgICBkYXRhLm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZydcbiAgICAgICAgICAgID8gJyNCOTFDMUMnXG4gICAgICAgICAgICA6IGRhdGEubW9kaWZpZXIgPT09ICdtdWx0aV9hdWRpdCdcbiAgICAgICAgICAgICAgPyAnIzQzMzhDQSdcbiAgICAgICAgICAgICAgOiBkYXRhLnVyZ2VudFxuICAgICAgICAgICAgICAgID8gJyNCOTFDMUMnXG4gICAgICAgICAgICAgICAgOiAnIzVDM0EyMScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgbGV0IHRvcFJpZ2h0VGFnOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB8IG51bGwgPSBudWxsO1xuICAgIGlmIChkYXRhLm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZycpIHtcbiAgICAgIGNvbnN0IHJlbSA9IGRhdGEudGltZVJlbWFpbmluZ1NlYyA/PyBkYXRhLmRlYWRsaW5lU2VjID8/IDIwO1xuICAgICAgdG9wUmlnaHRUYWcgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChjYXJkVyAvIDIgLSAxMCwgdG9wWSwgYFx1MjNGMSAke3JlbS50b0ZpeGVkKDEpfXNgLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzlweCcgOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjREMyNjI2JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigxLCAwLjUpO1xuICAgICAgdmlldy50aW1lclRleHQgPSB0b3BSaWdodFRhZztcbiAgICB9IGVsc2UgaWYgKGRhdGEubW9kaWZpZXIgPT09ICdtdWx0aV9hdWRpdCcpIHtcbiAgICAgIHRvcFJpZ2h0VGFnID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoY2FyZFcgLyAyIC0gMTAsIHRvcFksIGBTVEVQICR7ZGF0YS5hdWRpdFN0ZXAgPz8gMX0vMmAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnOHB4JyA6ICc5cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBkYXRhLmF1ZGl0U3RlcCA9PT0gMiA/ICcjQjQ1MzA5JyA6ICcjNDMzOENBJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigxLCAwLjUpO1xuICAgIH0gZWxzZSBpZiAoZGF0YS51cmdlbnQpIHtcbiAgICAgIHRvcFJpZ2h0VGFnID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoY2FyZFcgLyAyIC0gMTAsIHRvcFksICdVUkdFTlQnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzhweCcgOiAnOXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNCOTFDMUMnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDEsIDAuNSk7XG4gICAgfVxuXG4gICAgY29uc3QgdGl0bGVUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoLWNhcmRXIC8gMiArIDEwLCB0b3BZICsgKGNvbXBhY3QgPyAxNSA6IDE4KSwgZGF0YS50aXRsZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJWYXJlbGEgUm91bmRcIiwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzExcHgnIDogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IENPTF9JTktfSEVYLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogY2FyZFcgLSAyMCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW2NhcmRCZywgY29kZVR4dCwgdGl0bGVUeHRdKTtcbiAgICBpZiAodG9wUmlnaHRUYWcpIGNvbnRhaW5lci5hZGQodG9wUmlnaHRUYWcpO1xuXG4gICAgLy8gQnVpbGQgYmFkZ2UgbGlzdDogb3B0aW9uYWwgU3BlY2lhbCBNb2RpZmllciBCYW5uZXIgKyAzIFN0YW1wZWQgUHJvcGVydHkgVGFnc1xuICAgIGNvbnN0IGJhZGdlVyA9IGNhcmRXIC0gMTg7XG4gICAgY29uc3QgYmFkZ2VzOiBBcnJheTx7IGxhYmVsOiBzdHJpbmc7IGJnOiBudW1iZXI7IHN0cm9rZTogbnVtYmVyOyB0ZXh0SGV4OiBzdHJpbmc7IGlzTW9kaWZpZXI/OiBib29sZWFuIH0+ID0gW107XG5cbiAgICBpZiAoZGF0YS5tb2RpZmllciA9PT0gJ211bHRpX2F1ZGl0Jykge1xuICAgICAgY29uc3Qgc3RlcCA9IGRhdGEuYXVkaXRTdGVwID8/IDE7XG4gICAgICBjb25zdCBzdGVwMUxibCA9IGRhdGEuYXVkaXRTdGVwMUxhYmVsID8/ICdMT0NBTC9DTE9VRCc7XG4gICAgICBjb25zdCBzdGVwMkxibCA9IGRhdGEuYXVkaXRTdGVwMkxhYmVsID8/ICdGUk9OVElFUic7XG4gICAgICBpZiAoc3RlcCA9PT0gMSkge1xuICAgICAgICBiYWRnZXMucHVzaCh7XG4gICAgICAgICAgbGFiZWw6IGBcdTI2MDUgMS8yOiAke3N0ZXAxTGJsfSBcdTIxOTIgJHtzdGVwMkxibH1gLFxuICAgICAgICAgIGJnOiAweGUwZTdmZixcbiAgICAgICAgICBzdHJva2U6IDB4NDMzOGNhLFxuICAgICAgICAgIHRleHRIZXg6ICcjMzEyRTgxJyxcbiAgICAgICAgICBpc01vZGlmaWVyOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgICAgICBsYWJlbDogYFx1MjYwNSAyLzI6IFNFTkQgVE8gJHtzdGVwMkxibH1gLFxuICAgICAgICAgIGJnOiAweGZlZjNjNyxcbiAgICAgICAgICBzdHJva2U6IDB4ZDk3NzA2LFxuICAgICAgICAgIHRleHRIZXg6ICcjOTI0MDBFJyxcbiAgICAgICAgICBpc01vZGlmaWVyOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGRhdGEubW9kaWZpZXIgPT09ICdlbWVyZ2VuY3lfYnVnJykge1xuICAgICAgY29uc3QgdGFyZ2V0SGludCA9IGRhdGEucHJpdmFjeSA9PT0gJ1ByaXZhdGUnID8gJ1ZBVUxUJyA6ICdGUk9OVElFUic7XG4gICAgICBiYWRnZXMucHVzaCh7XG4gICAgICAgIGxhYmVsOiBgXHUyNkExIEVNRVJHRU5DWSBcdTIxOTIgJHt0YXJnZXRIaW50fWAsXG4gICAgICAgIGJnOiAweGZlZTJlMixcbiAgICAgICAgc3Ryb2tlOiAweGRjMjYyNixcbiAgICAgICAgdGV4dEhleDogJyM5OTFCMUInLFxuICAgICAgICBpc01vZGlmaWVyOiB0cnVlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgYmFkZ2VzLnB1c2goXG4gICAgICBkYXRhLmNvbXBsZXhpdHkgPT09ICdFeGNlcHRpb24nXG4gICAgICAgID8geyBsYWJlbDogJ1x1MjVDNiBFWENFUFRJT04nLCBiZzogMHhmZWYzYzcsIHN0cm9rZTogMHhiNDUzMDksIHRleHRIZXg6ICcjOTI0MDBFJyB9XG4gICAgICAgIDogeyBsYWJlbDogJ1x1MjVDRiBTVEFOREFSRCcsIGJnOiAweGUwZTdmZiwgc3Ryb2tlOiAweDNiODJmNiwgdGV4dEhleDogJyMxRTQwQUYnIH0sXG4gICAgICBkYXRhLnByaXZhY3kgPT09ICdQcml2YXRlJ1xuICAgICAgICA/IHsgbGFiZWw6ICdcdTI1QTAgUFJJVkFURSAvIFNFTlNJVElWRScsIGJnOiAweGQxZmFlNSwgc3Ryb2tlOiAweDA0Nzg1NywgdGV4dEhleDogJyMwNjVGNDYnIH1cbiAgICAgICAgOiB7IGxhYmVsOiAnXHUyNUNCIFBVQkxJQyAvIFNBRkUnLCBiZzogMHhlMGYyZmUsIHN0cm9rZTogMHgwMjg0YzcsIHRleHRIZXg6ICcjMDc1OTg1JyB9LFxuICAgICAgZGF0YS5yaXNrID09PSAnSGlnaCdcbiAgICAgICAgPyB7IGxhYmVsOiAnXHUyNUIyIEhJR0ggUklTSycsIGJnOiAweGZlZTJlMiwgc3Ryb2tlOiAweGI5MWMxYywgdGV4dEhleDogJyM5OTFCMUInIH1cbiAgICAgICAgOiB7IGxhYmVsOiAnXHUyNUJEIExPVyBSSVNLJywgYmc6IDB4ZTdlNWU0LCBzdHJva2U6IDB4Nzg3MTZjLCB0ZXh0SGV4OiAnIzQ0NDAzQycgfVxuICAgICk7XG5cbiAgICAvLyBEeW5hbWljYWxseSBmaXQgMyBvciA0IHBpbGxzIGNsZWFubHkgaW5zaWRlIGNhcmRIIHdpdGhvdXQgY2xpcHBpbmdcbiAgICBjb25zdCBwaWxsc1RvcCA9IHRvcFkgKyAoY29tcGFjdCA/IDI3IDogMzIpO1xuICAgIGNvbnN0IHBpbGxzQm90dG9tID0gY2FyZEggLyAyIC0gKGNvbXBhY3QgPyA2IDogOCk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoNTQsIHBpbGxzQm90dG9tIC0gcGlsbHNUb3ApO1xuICAgIGNvbnN0IGNvdW50ID0gYmFkZ2VzLmxlbmd0aDtcbiAgICBjb25zdCBiYWRnZUdhcCA9IGF2YWlsSCAvIGNvdW50O1xuICAgIGNvbnN0IGJhZGdlSCA9IE1hdGgubWF4KDE0LCBNYXRoLm1pbihjb21wYWN0ID8gMTggOiAyMiwgYmFkZ2VHYXAgLSAzKSk7XG4gICAgY29uc3QgYmFkZ2VGb250U2l6ZSA9IGNvdW50ID09PSA0ID8gKGNvbXBhY3QgPyAnOHB4JyA6ICc5cHgnKSA6IGNvbXBhY3QgPyAnOXB4JyA6ICcxMHB4JztcblxuICAgIGJhZGdlcy5mb3JFYWNoKChiLCBpKSA9PiB7XG4gICAgICBjb25zdCBieSA9IHBpbGxzVG9wICsgYmFkZ2VHYXAgKiAoaSArIDAuNSk7XG4gICAgICBjb25zdCBwaWxsID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCBieSwgYmFkZ2VXLCBiYWRnZUgsIGIuYmcsIDAuOTYpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZShiLmlzTW9kaWZpZXIgPyAxLjYgOiAxLjIsIGIuc3Ryb2tlLCAwLjkpO1xuICAgICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgYnksIGIubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGJhZGdlRm9udFNpemUsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IGIudGV4dEhleCxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgaWYgKGIuaXNNb2RpZmllcikge1xuICAgICAgICB2aWV3Lm1vZGlmaWVyUGlsbCA9IHBpbGw7XG4gICAgICB9XG4gICAgICBjb250YWluZXIuYWRkKFtwaWxsLCB0eHRdKTtcbiAgICB9KTtcblxuICAgIC8vIEludGVyYWN0aXZlIGRyYWcgJiBjbGljay10by1zZWxlY3RcbiAgICBjb250YWluZXIuc2V0U2l6ZShjYXJkVywgY2FyZEgpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IGRyYWdnYWJsZTogdHJ1ZSwgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB2aWV3LmRyYWdTdGFydFggPSBwb2ludGVyLng7XG4gICAgICB2aWV3LmRyYWdTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgfSk7XG5cbiAgICBjb250YWluZXIub24oJ2RyYWdzdGFydCcsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgICB2aWV3LmRyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2VsZWN0ZWRUaWNrZXRJZCA9IGRhdGEuaWQ7XG4gICAgICB0aGlzLnJlZnJlc2hUaWNrZXRTZWxlY3Rpb25zKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9waWNrdXAnLCAwLjU1KTtcbiAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgncmVhY2gnLCAwLjgpO1xuICAgICAgY29udGFpbmVyLnNldERlcHRoKDIwMCk7XG4gICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YoY29udGFpbmVyKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSgxLjA1KTtcbiAgICAgIGNvbnRhaW5lci5zZXRBbmdsZSgtMS41KTtcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5vbignZHJhZycsIChfcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGRyYWdYOiBudW1iZXIsIGRyYWdZOiBudW1iZXIpID0+IHtcbiAgICAgIGlmICghdmlldy5kcmFnZ2luZykgcmV0dXJuO1xuICAgICAgY29udGFpbmVyLnNldFBvc2l0aW9uKGRyYWdYLCBkcmFnWSk7XG4gICAgICB0aGlzLnVwZGF0ZUhvdmVyU3RhdGlvbihkcmFnWCwgZHJhZ1kpO1xuICAgICAgdGhpcy5kcmF3VGV0aGVyKGRyYWdYLCBkcmFnWSk7XG4gICAgfSk7XG5cbiAgICBjb250YWluZXIub24oJ2RyYWdlbmQnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdmlldy5kcmFnZ2luZykgcmV0dXJuO1xuICAgICAgdmlldy5kcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgdGhpcy50ZXRoZXJHZnguY2xlYXIoKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSgxKTtcbiAgICAgIGNvbnRhaW5lci5zZXRBbmdsZSgwKTtcblxuICAgICAgY29uc3QgbW92ZWREaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih2aWV3LmRyYWdTdGFydFgsIHZpZXcuZHJhZ1N0YXJ0WSwgcG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgY29uc3QgdGFyZ2V0U3RhdGlvbiA9IHRoaXMuZmluZFN0YXRpb25BdChjb250YWluZXIueCwgY29udGFpbmVyLnkpO1xuICAgICAgdGhpcy5jbGVhclN0YXRpb25Ib3ZlcigpO1xuXG4gICAgICBpZiAodGFyZ2V0U3RhdGlvbikge1xuICAgICAgICBjb25zdCByb3V0ZWQgPSB0aGlzLmF0dGVtcHRSb3V0ZVRpY2tldChkYXRhLmlkLCB0YXJnZXRTdGF0aW9uLmNvbmZpZy5pZCk7XG4gICAgICAgIGlmIChyb3V0ZWQpIHJldHVybjtcbiAgICAgIH0gZWxzZSBpZiAobW92ZWREaXN0IDwgMTIpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gZGF0YS5pZDtcbiAgICAgICAgdGhpcy5yZWZyZXNoVGlja2V0U2VsZWN0aW9ucygpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgU0VMRUNURUQgJHtkYXRhLmNvZGV9ICgke2RhdGEudGl0bGV9KSBcdTIwMTQgVEFQIEEgQ1JUIE1PTklUT1JgLCAnI0Y1RDA4QScsIENPTF9CUkFTUyk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNwcmluZyBiYWNrIHRvIGluYm94IGhvbWVcbiAgICAgIGNvbnRhaW5lci5zZXREZXB0aCgzMCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICAgIHg6IHZpZXcuaG9tZVgsXG4gICAgICAgIHk6IHZpZXcuaG9tZVksXG4gICAgICAgIGR1cmF0aW9uOiAxOTAsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBQdXJlIGNsaWNrIHdpdGhvdXQgdHJpZ2dlcmluZyBkcmFnIHRocmVzaG9sZFxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB2aWV3LmRyYWdnaW5nKSByZXR1cm47XG4gICAgICBjb25zdCBtb3ZlZERpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHZpZXcuZHJhZ1N0YXJ0WCwgdmlldy5kcmFnU3RhcnRZLCBwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBpZiAobW92ZWREaXN0IDwgMTIpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gdGhpcy5zZWxlY3RlZFRpY2tldElkID09PSBkYXRhLmlkID8gbnVsbCA6IGRhdGEuaWQ7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X3BpY2t1cCcsIDAuNDUpO1xuICAgICAgICB0aGlzLnJlZnJlc2hUaWNrZXRTZWxlY3Rpb25zKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICByZXR1cm4gdmlldztcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RpY2tldENhcmRCZyh2aWV3OiBUaWNrZXRWaWV3LCBzZWxlY3RlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB2aWV3LmNhcmRCZztcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3QgaHcgPSB2aWV3LncgLyAyO1xuICAgIGNvbnN0IGhoID0gdmlldy5oIC8gMjtcblxuICAgIGNvbnN0IHRvcFN0cmlwZSA9XG4gICAgICB2aWV3LmRhdGEubW9kaWZpZXIgPT09ICdlbWVyZ2VuY3lfYnVnJ1xuICAgICAgICA/IDB4ZGMyNjI2XG4gICAgICAgIDogdmlldy5kYXRhLm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnXG4gICAgICAgICAgPyB2aWV3LmRhdGEuYXVkaXRTdGVwID09PSAyXG4gICAgICAgICAgICA/IDB4ZDk3NzA2XG4gICAgICAgICAgICA6IDB4NGY0NmU1XG4gICAgICAgICAgOiB2aWV3LmRhdGEucmlzayA9PT0gJ0hpZ2gnXG4gICAgICAgICAgICA/IDB4ZGMyNjI2XG4gICAgICAgICAgICA6IHZpZXcuZGF0YS5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJ1xuICAgICAgICAgICAgICA/IDB4ZDk3NzA2XG4gICAgICAgICAgICAgIDogdmlldy5kYXRhLnByaXZhY3kgPT09ICdQcml2YXRlJ1xuICAgICAgICAgICAgICAgID8gMHgwNTk2NjlcbiAgICAgICAgICAgICAgICA6IDB4MDI4NGM3O1xuXG4gICAgLy8gUGFwZXIgZHJvcCBzaGFkb3dcbiAgICBnLmZpbGxTdHlsZShDT0xfUEFQRVJfU0hBRE9XLCAwLjQ1KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtaHcgKyAzLCAtaGggKyA0LCB2aWV3LncsIHZpZXcuaCwgNik7XG5cbiAgICAvLyBNYW5pbGEgZm9sZGVyIGJvZHlcbiAgICBnLmZpbGxTdHlsZShzZWxlY3RlZCA/IENPTF9QQVBFUl9TRUxFQ1RFRCA6IENPTF9QQVBFUiwgMC45OSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLWh3LCAtaGgsIHZpZXcudywgdmlldy5oLCA2KTtcblxuICAgIC8vIFN1YnRsZSB0b3AgbWFuaWxhIGZvbGRlciB0YWIgYWNjZW50XG4gICAgZy5maWxsU3R5bGUoc2VsZWN0ZWQgPyAweGZlZjNjNyA6IDB4ZWJkNGE3LCAxKTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtaHcgKyAyLCAtaGggKyAxLCBNYXRoLm1pbig3OCwgdmlldy53ICogMC40MiksIDE4LCB7IHRsOiA1LCB0cjogNSwgYmw6IDAsIGJyOiAwIH0pO1xuXG4gICAgLy8gU3VidGxlIGhvcml6b250YWwgbGVkZ2VyIGxpbmVzXG4gICAgZy5saW5lU3R5bGUoMSwgMHhkNmJmYTAsIDAuNTUpO1xuICAgIGcubGluZUJldHdlZW4oLWh3ICsgOCwgLWhoICsgMjAsIGh3IC0gOCwgLWhoICsgMjApO1xuXG4gICAgLy8gQ3Jpc3AgaW5rIGJvcmRlciAob3IgZ29sZGVuIGhpZ2hsaWdodCB3aGVuIHNlbGVjdGVkKVxuICAgIGNvbnN0IGJvcmRlckNvbCA9IHNlbGVjdGVkXG4gICAgICA/IDB4ZjU5ZTBiXG4gICAgICA6IHZpZXcuZGF0YS5tb2RpZmllciA9PT0gJ2VtZXJnZW5jeV9idWcnXG4gICAgICAgID8gMHhkYzI2MjZcbiAgICAgICAgOiB2aWV3LmRhdGEubW9kaWZpZXIgPT09ICdtdWx0aV9hdWRpdCdcbiAgICAgICAgICA/IDB4NGY0NmU1XG4gICAgICAgICAgOiAweDZiNGYzNTtcbiAgICBnLmxpbmVTdHlsZShzZWxlY3RlZCA/IDIuNSA6IHZpZXcuZGF0YS5tb2RpZmllciA/IDIgOiAxLjUsIGJvcmRlckNvbCwgc2VsZWN0ZWQgPyAxIDogMC45KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KC1odywgLWhoLCB2aWV3LncsIHZpZXcuaCwgNik7XG5cbiAgICAvLyBMZWZ0IHVyZ2VuY3kvY2F0ZWdvcnkgY29sb3IgYmFyXG4gICAgZy5maWxsU3R5bGUodG9wU3RyaXBlLCAwLjk1KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtaHcsIC1oaCArIDYsIDQsIHZpZXcuaCAtIDEyLCAyKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaFRpY2tldFNlbGVjdGlvbnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuaW5ib3hWaWV3cykge1xuICAgICAgdGhpcy5kcmF3VGlja2V0Q2FyZEJnKHYsIHRoaXMuc2VsZWN0ZWRUaWNrZXRJZCA9PT0gdi5kYXRhLmlkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmRTdGF0aW9uQXQoeDogbnVtYmVyLCB5OiBudW1iZXIpOiBTdGF0aW9uUnVudGltZSB8IG51bGwge1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgaWYgKFxuICAgICAgICB4ID49IHN0LnggLSBzdC53IC8gMiAtIDEwICYmXG4gICAgICAgIHggPD0gc3QueCArIHN0LncgLyAyICsgMTAgJiZcbiAgICAgICAgeSA+PSBzdC55IC0gc3QuaCAvIDIgLSAxMCAmJlxuICAgICAgICB5IDw9IHN0LnkgKyBzdC5oIC8gMiArIDEwXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIHN0O1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlSG92ZXJTdGF0aW9uKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5maW5kU3RhdGlvbkF0KHgsIHkpO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgbmV4dEhvdmVyID0gc3QgPT09IHRhcmdldDtcbiAgICAgIGlmIChzdC5ob3ZlcmVkICE9PSBuZXh0SG92ZXIpIHtcbiAgICAgICAgc3QuaG92ZXJlZCA9IG5leHRIb3ZlcjtcbiAgICAgICAgdGhpcy5kcmF3U3RhdGlvbkNocm9tZShzdCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclN0YXRpb25Ib3ZlcigpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChzdC5ob3ZlcmVkKSB7XG4gICAgICAgIHN0LmhvdmVyZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5kcmF3U3RhdGlvbkNocm9tZShzdCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3VGV0aGVyKGZyb21YOiBudW1iZXIsIGZyb21ZOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRldGhlckdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZmluZFN0YXRpb25BdChmcm9tWCwgZnJvbVkpO1xuICAgIGlmICghdGFyZ2V0KSByZXR1cm47XG4gICAgY29uc3QgaXNMb2NrZWQgPSB0YXJnZXQuYXVkaXRMb2NrZG93blJlbWFpbmluZyA+IDAgfHwgdGFyZ2V0LmNvb2xkb3duUmVtYWluaW5nID4gMDtcbiAgICBjb25zdCBjb2wgPSBpc0xvY2tlZCA/IDB4ZWY0NDQ0IDogdGFyZ2V0LmNvbmZpZy5hY2NlbnRDb2xvcjtcbiAgICB0aGlzLnRldGhlckdmeC5saW5lU3R5bGUoMywgY29sLCAwLjg4KTtcbiAgICB0aGlzLnRldGhlckdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLnRldGhlckdmeC5tb3ZlVG8oZnJvbVgsIGZyb21ZKTtcbiAgICB0aGlzLnRldGhlckdmeC5saW5lVG8odGFyZ2V0LngsIHRhcmdldC55KTtcbiAgICB0aGlzLnRldGhlckdmeC5zdHJva2VQYXRoKCk7XG4gICAgdGhpcy50ZXRoZXJHZnguZmlsbFN0eWxlKGNvbCwgMSk7XG4gICAgdGhpcy50ZXRoZXJHZnguZmlsbENpcmNsZSh0YXJnZXQueCwgdGFyZ2V0LnksIDYpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJBdWRpdENoZWNrcG9pbnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hdWRpdEFjdGl2ZSkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaXRBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMuYXVkaXRUaW1lUmVtYWluaW5nID0gQVVESVRfRFVSQVRJT05fU0VDO1xuICAgIHRoaXMuYXVkaXRWaW9sYXRpb25PY2N1cnJlZCA9IGZhbHNlO1xuICAgIHRoaXMuYXVkaXRDb29sZG93blRpbWVyID0gQVVESVRfSU5URVJWQUxfU0VDO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZnhfYXVkaXRfY2hpbWUnLCAwLjcyKTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChzdC5hdWRpdFdhdGNoQmFkZ2UpIHtcbiAgICAgICAgc3QuYXVkaXRXYXRjaEJhZGdlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9XG4gICAgICB0aGlzLmRyYXdTdGF0aW9uQ2hyb21lKHN0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMud29ya2VyTW9vZCAhPT0gJ3N0cmVzcycgJiYgdGhpcy53b3JrZXJNb29kICE9PSAnc2lwJykge1xuICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdyZWFjaCcsIDEuNCwgJ0F1ZGl0IGNoZWNrIScpO1xuICAgIH1cbiAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgIGBDT01QTElBTkNFIEFVRElUIENIRUNLUE9JTlQgKCR7QVVESVRfRFVSQVRJT05fU0VDLnRvRml4ZWQoMCl9cykgXHUyMDE0IEtFRVAgUFJJVkFURSBQQUNLUyBPRkYgQ0xPVUQhYCxcbiAgICAgICcjRkRFNjhBJyxcbiAgICAgIDB4ZjU5ZTBiXG4gICAgKTtcbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgICB0aGlzLnJlZnJlc2hBdWRpdEJhbm5lcigpO1xuICB9XG5cbiAgcHVibGljIGF0dGVtcHRSb3V0ZVRpY2tldCh0aWNrZXRJZDogbnVtYmVyLCBzdGF0aW9uSWQ6IFN0YXRpb25JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgaWR4ID0gdGhpcy5pbmJveFZpZXdzLmZpbmRJbmRleCgodikgPT4gdi5kYXRhLmlkID09PSB0aWNrZXRJZCk7XG4gICAgaWYgKGlkeCA8IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB2aWV3ID0gdGhpcy5pbmJveFZpZXdzW2lkeF07XG4gICAgY29uc3QgdGlja2V0ID0gdmlldy5kYXRhO1xuICAgIGNvbnN0IHN0YXRpb24gPSB0aGlzLnN0YXRpb25zLmdldChzdGF0aW9uSWQpO1xuICAgIGlmICghc3RhdGlvbikgcmV0dXJuIGZhbHNlO1xuXG4gICAgLy8gMWEuIENoZWNrIENvbXBsaWFuY2UgQXVkaXQgU3RhdGlvbiBMb2NrZG93biAoZGlzYWJsZWQgZHJvcCB6b25lKVxuICAgIGlmIChzdGF0aW9uLmF1ZGl0TG9ja2Rvd25SZW1haW5pbmcgPiAwKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF93YXJuaW5nJywgMC43Mik7XG4gICAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3N0cmVzcycsIDEuMiwgJ1N0YXRpb24gc2VhbGVkIScpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIGAke3N0YXRpb24uY29uZmlnLm5hbWUudG9VcHBlckNhc2UoKX0gSU4gQVVESVQgTE9DS0RPV04gKCR7c3RhdGlvbi5hdWRpdExvY2tkb3duUmVtYWluaW5nLnRvRml4ZWQoMSl9cykgXHUyMDE0IFJFUk9VVEUhYCxcbiAgICAgICAgJyNGQ0E1QTUnLFxuICAgICAgICAweGVmNDQ0NFxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25Qb3B1cChzdGF0aW9uLngsIHN0YXRpb24ueSAtIDMwLCAnTE9DS0VEIScsICcjRUY0NDQ0Jyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gMWIuIENoZWNrIFJhdGUgTGltaXQgTG9ja2Rvd25cbiAgICBpZiAoc3RhdGlvbi5jb29sZG93blJlbWFpbmluZyA+IDApIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X3dhcm5pbmcnLCAwLjY1KTtcbiAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc3RyZXNzJywgMS4yLCAnUmF0ZSBsaW1pdGVkIScpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIGAke3N0YXRpb24uY29uZmlnLm5hbWUudG9VcHBlckNhc2UoKX0gUkFURSBMSU1JVEVEICgke3N0YXRpb24uY29vbGRvd25SZW1haW5pbmcudG9GaXhlZCgxKX1zKSBcdTIwMTQgUkVST1VURSFgLFxuICAgICAgICAnI0ZEQkE3NCcsXG4gICAgICAgIDB4Zjk3MzE2XG4gICAgICApO1xuICAgICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMzAsICdMT0NLRUQhJywgJyNGOTczMTYnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyAyLiBDaGVjayBTdGF0aW9uIFN0YWxsIG9yIEJ1c3lcbiAgICBpZiAoc3RhdGlvbi5zdGFsbFJlbWFpbmluZyA+IDAgfHwgc3RhdGlvbi5hY3RpdmVUaWNrZXQgIT09IG51bGwpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X3dhcm5pbmcnLCAwLjUpO1xuICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdzdHJlc3MnLCAwLjgsICdNb25pdG9yIGJ1c3khJyk7XG4gICAgICB0aGlzLnNob3dUb2FzdChgJHtzdGF0aW9uLmNvbmZpZy5uYW1lLnRvVXBwZXJDYXNlKCl9IElTIEJVU1kgXHUyMDE0IFdBSVQgT1IgVVNFIEFOT1RIRVIgTU9OSVRPUmAsICcjRkRCQTc0JywgMHhmNTllMGIpO1xuICAgICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMzAsICdCVVNZJywgJyNGNTlFMEInKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyAzLiBDT01QTElBTkNFIEFVRElUIC8gUFJJVkFDWSBDSEVDSzogUHJpdmF0ZSB0aWNrZXQgc2VudCB0byBBTlkgQ2xvdWQgc3RhdGlvblxuICAgIGlmICh0aWNrZXQucHJpdmFjeSA9PT0gJ1ByaXZhdGUnICYmIHN0YXRpb24uY29uZmlnLmlzQ2xvdWQpIHtcbiAgICAgIHRoaXMucHJpdmFjeVN0cmlrZXMgKz0gMTtcbiAgICAgIHRoaXMuZXJyb3JDb3VudCArPSAxO1xuICAgICAgaWYgKHRoaXMuYXVkaXRBY3RpdmUpIHtcbiAgICAgICAgdGhpcy5hdWRpdFZpb2xhdGlvbk9jY3VycmVkID0gdHJ1ZTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgaWYgYWxsIG90aGVyIGNsb3VkIHN0YXRpb25zIGFyZSBhbHJlYWR5IGxvY2tlZCBkb3duLCBvciBtYXggc3RyaWtlcyBoaXQgLT4gZXNjYWxhdGUgdG8gZnVsbCBQcml2YWN5IEJyZWFjaFxuICAgICAgbGV0IG90aGVyQ2xvdWRMb2NrZWQgPSB0cnVlO1xuICAgICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRpb25zLnZhbHVlcygpKSB7XG4gICAgICAgIGlmIChzdC5jb25maWcuaXNDbG91ZCAmJiBzdC5jb25maWcuaWQgIT09IHN0YXRpb24uY29uZmlnLmlkICYmIHN0LmF1ZGl0TG9ja2Rvd25SZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIG90aGVyQ2xvdWRMb2NrZWQgPSBmYWxzZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgY29uc3Qgc2hvdWxkRXNjYWxhdGUgPSB0aGlzLnByaXZhY3lTdHJpa2VzID49IE1BWF9QUklWQUNZX1NUUklLRVMgfHwgb3RoZXJDbG91ZExvY2tlZDtcblxuICAgICAgaWYgKHNob3VsZEVzY2FsYXRlKSB7XG4gICAgICAgIHRoaXMucHJpdmFjeVN0YXR1cyA9ICdicmVhY2gnO1xuICAgICAgICB0aGlzLmxpdmVzID0gMDtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZnhfbG9ja2Rvd24nLCAwLjkpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9lcnJvcicsIDAuODUpO1xuICAgICAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3N0cmVzcycsIDQuMCwgJ0JSRUFDSCEgQUxBUk0hJyk7XG4gICAgICAgIHRoaXMudHJpZ2dlckFsZXJ0Rmxhc2goMC42NSk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDMwMCwgMC4wMTIpO1xuICAgICAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgICAgICAgY29uc3QgcmVhc29uRGV0YWlsID1cbiAgICAgICAgICB0aGlzLnByaXZhY3lTdHJpa2VzID49IE1BWF9QUklWQUNZX1NUUklLRVNcbiAgICAgICAgICAgID8gYFJlcGVhdGVkIHByaXZhdGUgZGF0YSB2aW9sYXRpb25zICgke3RoaXMucHJpdmFjeVN0cmlrZXN9LyR7TUFYX1BSSVZBQ1lfU1RSSUtFU30gc3RyaWtlcykgb24gJHt0aWNrZXQuY29kZX0uIENsb3VkIGFjY2VzcyByZXZva2VkIGJ5IENvbXBsaWFuY2UgQXVkaXQhYFxuICAgICAgICAgICAgOiBgQWxsIGNsb3VkIG1vbml0b3JzIGxvY2tlZCBkb3duIGFmdGVyIHJvdXRpbmcgcHJpdmF0ZSBwYWNrICR7dGlja2V0LmNvZGV9IHRvICR7c3RhdGlvbi5jb25maWcubmFtZX0uIFByaXZhdGUgZGF0YSBtdXN0IHN0YXkgb24gbG9jYWwgbW9uaXRvcnMhYDtcbiAgICAgICAgdGhpcy5lbmRTaGlmdChmYWxzZSwgJ3ByaXZhY3lfYnJlYWNoJywgJ1BSSVZBQ1kgQlJFQUNIIERFVEVDVEVEJywgcmVhc29uRGV0YWlsKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFJlY292ZXJhYmxlIFN0YXRpb24gTG9ja2Rvd246IHNlYWwgdGhlIG9mZmVuZGluZyBDbG91ZCBzdGF0aW9uIHRlbXBvcmFyaWx5ICYgYm91bmNlIHRoZSB0aWNrZXQgYmFja1xuICAgICAgY29uc3QgbG9ja0R1ciA9IHRoaXMuYXVkaXRBY3RpdmUgPyBMT0NLRE9XTl9BVURJVF9TRUMgOiBMT0NLRE9XTl9OT1JNQUxfU0VDO1xuICAgICAgY29uc3QgZmluZSA9IHRoaXMuYXVkaXRBY3RpdmUgPyAxNSA6IDEwO1xuICAgICAgdGhpcy50b2tlbnMgPSBNYXRoLm1heCgwLCB0aGlzLnRva2VucyAtIGZpbmUpO1xuICAgICAgdGhpcy5wcml2YWN5U3RhdHVzID0gJ3dhcm5pbmcnO1xuICAgICAgc3RhdGlvbi5hdWRpdExvY2tkb3duUmVtYWluaW5nID0gbG9ja0R1cjtcbiAgICAgIHN0YXRpb24uYXVkaXRMb2NrT3ZlcmxheS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgc3RhdGlvbi5hdWRpdExvY2tUaW1lclRleHQuc2V0VGV4dChgJHtsb2NrRHVyLnRvRml4ZWQoMSl9c2ApO1xuXG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9sb2NrZG93bicsIDAuODgpO1xuICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdzdHJlc3MnLCAyLjQsIHRoaXMuYXVkaXRBY3RpdmUgPyAnQVVESVQgTE9DS0RPV04hJyA6ICdMT0NLRUQgRE9XTiEnKTtcbiAgICAgIHRoaXMudHJpZ2dlckFsZXJ0Rmxhc2goMC41NSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMjAsIDAuMDA4KTtcbiAgICAgIHRoaXMuc3Bhd25Qb3B1cChzdGF0aW9uLngsIHN0YXRpb24ueSAtIDM2LCBgQVVESVQgTE9DS0RPV04gJHtsb2NrRHVyLnRvRml4ZWQoMCl9cyFgLCAnI0VGNDQ0NCcpO1xuICAgICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMTIsIGAtJHtmaW5lfSBUT0tgLCAnI0Y1OUUwQicpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIGAke3RoaXMuYXVkaXRBY3RpdmUgPyAnQVVESVQgVklPTEFUSU9OISAnIDogJ0NPTVBMSUFOQ0UgTE9DS0RPV04hICd9JHtzdGF0aW9uLmNvbmZpZy5uYW1lLnRvVXBwZXJDYXNlKCl9IFNFQUxFRCAke2xvY2tEdXIudG9GaXhlZCgwKX1zICgtJHtmaW5lfSBUT0sgXHUyMDIyIFNUUklLRSAke3RoaXMucHJpdmFjeVN0cmlrZXN9LyR7TUFYX1BSSVZBQ1lfU1RSSUtFU30pYCxcbiAgICAgICAgJyNGQ0E1QTUnLFxuICAgICAgICAweGVmNDQ0NFxuICAgICAgKTtcbiAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUoc3RhdGlvbik7XG4gICAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgICAgIHRoaXMuY2hlY2tUb2tlbkV4aGF1c3Rpb24oKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyAzYi4gTVVMVEktUEFSVCBBVURJVCBTVEVQIDEgQ0hFQ0s6IFN0ZXAgMSBtdXN0IHJ1biBvbiBMb2NhbCBOb2RlIChvciBGcmVlIENsb3VkIEFQSSBpZiBQdWJsaWMpXG4gICAgY29uc3QgaXNBdWRpdFN0ZXAxID0gdGlja2V0Lm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnICYmIHRpY2tldC5hdWRpdFN0ZXAgPT09IDE7XG4gICAgaWYgKGlzQXVkaXRTdGVwMSkge1xuICAgICAgY29uc3QgdmFsaWRTdGVwMSA9XG4gICAgICAgIHRpY2tldC5wcml2YWN5ID09PSAnUHJpdmF0ZScgPyBzdGF0aW9uSWQgPT09ICdsb2NhbCcgOiBzdGF0aW9uSWQgPT09ICdsb2NhbCcgfHwgc3RhdGlvbklkID09PSAnY2xvdWQnO1xuICAgICAgaWYgKCF2YWxpZFN0ZXAxKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X3dhcm5pbmcnLCAwLjY1KTtcbiAgICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdzdHJlc3MnLCAxLjEsICdTdGVwIDEgZmlyc3QhJyk7XG4gICAgICAgIGNvbnN0IHJlcUxhYmVsID0gdGlja2V0LmF1ZGl0U3RlcDFMYWJlbCA/PyAodGlja2V0LnByaXZhY3kgPT09ICdQcml2YXRlJyA/ICdMT0NBTCBOT0RFJyA6ICdMT0NBTC9DTE9VRCcpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgICAgICBgQVVESVQgJHt0aWNrZXQuY29kZX0gU1RFUCAxLzIgRklSU1Q6IFJPVVRFIFRPICR7cmVxTGFiZWx9IEJFRk9SRSAke3RpY2tldC5hdWRpdFN0ZXAyTGFiZWwgPz8gJ1RJRVIgMSd9IWAsXG4gICAgICAgICAgJyNDN0QyRkUnLFxuICAgICAgICAgIDB4NjM2NmYxXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuc3Bhd25Qb3B1cChzdGF0aW9uLngsIHN0YXRpb24ueSAtIDMwLCAnU1RFUCAxIEZJUlNUIScsICcjODE4Q0Y4Jyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBISUdILVJJU0sgRkFJTFVSRSBDSEVDSzogSGlnaC1SaXNrIHRpY2tldCBzZW50IHRvIExvY2FsIFRpZXIgMyBvciBGcmVlIENsb3VkIFRpZXIgMiAoc2tpcHBlZCBmb3IgQXVkaXQgU3RlcCAxKVxuICAgIGlmICghaXNBdWRpdFN0ZXAxICYmIHRpY2tldC5yaXNrID09PSAnSGlnaCcgJiYgKHN0YXRpb25JZCA9PT0gJ2xvY2FsJyB8fCBzdGF0aW9uSWQgPT09ICdjbG91ZCcpKSB7XG4gICAgICB0aGlzLmxpdmVzID0gMDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X2Vycm9yJywgMC44NSk7XG4gICAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3N0cmVzcycsIDQuMCwgJ0NSSVRJQ0FMIEZBSUwhJyk7XG4gICAgICB0aGlzLnRyaWdnZXJBbGVydEZsYXNoKCk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDEpO1xuICAgICAgY29uc3QgbmVlZGVkTmFtZSA9IHRpY2tldC5wcml2YWN5ID09PSAnUHJpdmF0ZScgPyAnVmF1bHQgQ29yZSAoVGllciAxLUwpJyA6ICdGcm9udGllciBUcmlhbCAoVGllciAxKSc7XG4gICAgICB0aGlzLmVuZFNoaWZ0KFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ2hpZ2hfcmlza19mYWlsdXJlJyxcbiAgICAgICAgJ0hJR0gtUklTSyBUQVNLIEZBSUxFRCcsXG4gICAgICAgIGAke3RpY2tldC5jb2RlfSAoJHt0aWNrZXQudGl0bGV9KSBleGNlZWRlZCAke3N0YXRpb24uY29uZmlnLm5hbWV9J3MgY2FwYWJpbGl0eS4gSGlnaC1SaXNrIHBhY2tzIHJlcXVpcmUgJHtuZWVkZWROYW1lfSFgXG4gICAgICApO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gNS4gRVhDRVBUSU9OIE1JU1JPVVRFIFBFTkFMVFkgKExvdy1SaXNrIEV4Y2VwdGlvbiBzZW50IHRvIExvY2FsIFRpZXIgMyBvciBGcmVlIENsb3VkIFRpZXIgMiwgc2tpcHBlZCBmb3IgQXVkaXQgU3RlcCAxKVxuICAgIGlmICghaXNBdWRpdFN0ZXAxICYmIHRpY2tldC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyAmJiAoc3RhdGlvbklkID09PSAnbG9jYWwnIHx8IHN0YXRpb25JZCA9PT0gJ2Nsb3VkJykpIHtcbiAgICAgIGNvbnN0IGZpbmUgPSAxNTtcbiAgICAgIHRoaXMudG9rZW5zID0gTWF0aC5tYXgoMCwgdGhpcy50b2tlbnMgLSBmaW5lKTtcbiAgICAgIHRoaXMuZXJyb3JDb3VudCArPSAxO1xuICAgICAgc3RhdGlvbi5zdGFsbFJlbWFpbmluZyA9IDEuNjtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X2Vycm9yJywgMC43KTtcbiAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc3RyZXNzJywgMS40LCBgLSR7ZmluZX0gVE9LIGZpbmUhYCk7XG4gICAgICB0aGlzLnRyaWdnZXJBbGVydEZsYXNoKDAuMzUpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTUwLCAwLjAwNSk7XG4gICAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgICAgYFJPVVRJTkcgRVJST1I6IC0ke2ZpbmV9IFRPSyBGSU5FISBFWENFUFRJT05TIE5FRUQgRlJPTlRJRVIgLyBWQVVMVGAsXG4gICAgICAgICcjRkNBNUE1JyxcbiAgICAgICAgMHhlZjQ0NDRcbiAgICAgICk7XG4gICAgICB0aGlzLnNwYXduUG9wdXAoc3RhdGlvbi54LCBzdGF0aW9uLnkgLSAzMCwgYC0ke2ZpbmV9IFRPSyBGSU5FYCwgJyNFRjQ0NDQnKTtcbiAgICAgIHRoaXMucmVmcmVzaEh1ZCgpO1xuICAgICAgdGhpcy5jaGVja1Rva2VuRXhoYXVzdGlvbigpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIDYuIENoZWNrIFRva2VuIEFmZm9yZGFiaWxpdHlcbiAgICBpZiAodGhpcy50b2tlbnMgPCBzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3QpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X2Vycm9yJywgMC44KTtcbiAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc3RyZXNzJywgNC4wLCAnT3V0IG9mIHRva2VucyEnKTtcbiAgICAgIHRoaXMudHJpZ2dlckFsZXJ0Rmxhc2goKTtcbiAgICAgIHRoaXMuZW5kU2hpZnQoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAndG9rZW5fZXhoYXVzdGlvbicsXG4gICAgICAgICdUT0tFTiBCVURHRVQgRVhIQVVTVEVEJyxcbiAgICAgICAgYE5vdCBlbm91Z2ggdG9rZW5zICgke3RoaXMudG9rZW5zfSBsZWZ0KSB0byBydW4gJHtzdGF0aW9uLmNvbmZpZy5uYW1lfSAoJHtzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3R9IFRPSyByZXF1aXJlZCkuYFxuICAgICAgKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIEFDQ0VQVCBUSUNLRVQgT04gU1RBVElPTiFcbiAgICB0aGlzLnRva2VucyAtPSBzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3Q7XG5cbiAgICAvLyBXb3JrZXIgcGh5c2ljYWxseSBoYW5kcyB0aGUgbWFuaWxhIGpvYiBwYWNrIHRvIHRoZSBtb25pdG9yXG4gICAgdGhpcy5zcGF3bkZseWluZ1BhY2tldChzdGF0aW9uLngsIHN0YXRpb24ueSwgc3RhdGlvbi5jb25maWcuYWNjZW50Q29sb3IpO1xuXG4gICAgY29uc3QgaXNXYXN0ZSA9XG4gICAgICBzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3QgPiAwICYmXG4gICAgICB0aWNrZXQuY29tcGxleGl0eSA9PT0gJ1N0YW5kYXJkJyAmJlxuICAgICAgdGlja2V0LnJpc2sgPT09ICdMb3cnO1xuXG4gICAgaWYgKGlzV2FzdGUpIHtcbiAgICAgIHRoaXMud2FzdGVkVG9rZW5zICs9IHN0YXRpb24uY29uZmlnLnRva2VuQ29zdDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X3dhcm5pbmcnLCAwLjYpO1xuICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdzdHJlc3MnLCAxLjIsICdQcmljZXkgcm91dGUuLi4nKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgICBgV0FTVEUgV0FSTklORzogU1BFTlQgJHtzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3R9IFRPSyBPTiBTVEFOREFSRCBQQUNLIWAsXG4gICAgICAgICcjRkRCQTc0JyxcbiAgICAgICAgMHhmNTllMGJcbiAgICAgICk7XG4gICAgICB0aGlzLnNwYXduUG9wdXAoc3RhdGlvbi54LCBzdGF0aW9uLnkgLSAzNCwgYC0ke3N0YXRpb24uY29uZmlnLnRva2VuQ29zdH0gVE9LIChXQVNURSlgLCAnI0Y1OUUwQicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9kcm9wJywgMC42NSk7XG4gICAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3JlYWNoJywgMC45LCBpc0F1ZGl0U3RlcDEgPyAnQXVkaXQgU3RlcCAxLi4uJyA6IGBGaWxpbmcgJHt0aWNrZXQuY29kZX1gKTtcbiAgICAgIGlmIChzdGF0aW9uLmNvbmZpZy50b2tlbkNvc3QgPiAwKSB7XG4gICAgICAgIHRoaXMuc3Bhd25Qb3B1cChzdGF0aW9uLngsIHN0YXRpb24ueSAtIDM0LCBgLSR7c3RhdGlvbi5jb25maWcudG9rZW5Db3N0fSBUT0tgLCAnI0ZCQkYyNCcpO1xuICAgICAgfSBlbHNlIGlmIChpc0F1ZGl0U3RlcDEpIHtcbiAgICAgICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMzQsICdTVEVQIDEvMiEnLCAnIzgxOENGOCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMzQsICdaRVJPLVdBU1RFIScsICcjMzREMzk5Jyk7XG4gICAgICB9XG4gICAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgICAgaXNBdWRpdFN0ZXAxXG4gICAgICAgICAgPyBgQVVESVQgJHt0aWNrZXQuY29kZX0gU1RFUCAxLzIgUlVOTklORyBPTiAke3N0YXRpb24uY29uZmlnLm5hbWUudG9VcHBlckNhc2UoKX1gXG4gICAgICAgICAgOiBgUk9VVEVEICR7dGlja2V0LmNvZGV9IFRPICR7c3RhdGlvbi5jb25maWcubmFtZS50b1VwcGVyQ2FzZSgpfWAsXG4gICAgICAgIHN0YXRpb24uY29uZmlnLmFjY2VudEhleCxcbiAgICAgICAgc3RhdGlvbi5jb25maWcuYWNjZW50Q29sb3JcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gUmVtb3ZlIGNhcmQgZnJvbSBpbmJveFxuICAgIHRoaXMuaW5ib3hWaWV3cy5zcGxpY2UoaWR4LCAxKTtcbiAgICB2aWV3LmNvbnRhaW5lci5kZXN0cm95KHRydWUpO1xuICAgIGlmICh0aGlzLnNlbGVjdGVkVGlja2V0SWQgPT09IHRpY2tldC5pZCkge1xuICAgICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyBBc3NpZ24gdG8gc3RhdGlvblxuICAgIHN0YXRpb24uYWN0aXZlVGlja2V0ID0gdGlja2V0O1xuICAgIHN0YXRpb24ucHJvY2Vzc0VsYXBzZWQgPSAwO1xuICAgIHN0YXRpb24ucHJvY2Vzc0R1cmF0aW9uID0gc3RhdGlvbi5jb25maWcucHJvY2Vzc1RpbWVTZWM7XG4gICAgc3RhdGlvbi5zdGF0dXNUZXh0LnNldFRleHQoXG4gICAgICBpc0F1ZGl0U3RlcDEgPyBgQVVESVQgMS8yICR7dGlja2V0LmNvZGV9Li4uYCA6IGBQUk9DRVNTSU5HICR7dGlja2V0LmNvZGV9Li4uYFxuICAgICk7XG4gICAgc3RhdGlvbi5zdGF0dXNUZXh0LnNldENvbG9yKHN0YXRpb24uY29uZmlnLmFjY2VudEhleCk7XG5cbiAgICAvLyBSYXRlIGxpbWl0IGFjY3VtdWxhdGlvbiBvbiBGcmVlIENsb3VkIEFQSVxuICAgIGlmIChzdGF0aW9uLmNvbmZpZy5oYXNSYXRlTGltaXQpIHtcbiAgICAgIHN0YXRpb24ucmF0ZUhlYXQgPSBNYXRoLm1pbihzdGF0aW9uLmNvbmZpZy5tYXhSYXRlSGVhdCwgc3RhdGlvbi5yYXRlSGVhdCArIHN0YXRpb24uY29uZmlnLmhlYXRQZXJVc2UpO1xuICAgICAgaWYgKHN0YXRpb24ucmF0ZUhlYXQgPj0gc3RhdGlvbi5jb25maWcubWF4UmF0ZUhlYXQpIHtcbiAgICAgICAgc3RhdGlvbi5jb29sZG93blJlbWFpbmluZyA9IHN0YXRpb24uY29uZmlnLmNvb2xkb3duU2VjO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF93YXJuaW5nJywgMC43Mik7XG4gICAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc3RyZXNzJywgMS44LCAnT3ZlcmhlYXRlZCEnKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgICAgYEZSRUUgQ0xPVUQgQVBJIFJBVEUgTElNSVQgSElUISBDT09MRE9XTiAke3N0YXRpb24uY29uZmlnLmNvb2xkb3duU2VjLnRvRml4ZWQoMSl9c2AsXG4gICAgICAgICAgJyNGQ0E1QTUnLFxuICAgICAgICAgIDB4Zjk3MzE2XG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3U3RhdGlvbkNocm9tZShzdGF0aW9uKTtcbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcblxuICAgIC8vIFF1ZXVlIG5leHQgaW5ib3ggcmVmaWxsIHF1aWNrbHlcbiAgICB0aGlzLnJlZmlsbFRpbWVyID0gMC4yNTtcblxuICAgIC8vIENoZWNrIGlmIHJlbWFpbmluZyB1bnByb2Nlc3NlZCB0aWNrZXRzIGNhbiBzdGlsbCBiZSBwYWlkIGZvclxuICAgIHRoaXMuY2hlY2tUb2tlbkV4aGF1c3Rpb24oKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tUb2tlbkV4aGF1c3Rpb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmVBdWRpdFN0ZXAxOiBUaWNrZXREYXRhW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChzdC5hY3RpdmVUaWNrZXQgJiYgc3QuYWN0aXZlVGlja2V0Lm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnICYmIHN0LmFjdGl2ZVRpY2tldC5hdWRpdFN0ZXAgPT09IDEpIHtcbiAgICAgICAgYWN0aXZlQXVkaXRTdGVwMS5wdXNoKHN0LmFjdGl2ZVRpY2tldCk7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHJlbWFpbmluZ1RpY2tldHM6IFRpY2tldERhdGFbXSA9IFtcbiAgICAgIC4uLnRoaXMuaW5ib3hWaWV3cy5tYXAoKHYpID0+IHYuZGF0YSksXG4gICAgICAuLi50aGlzLnBlbmRpbmdRdWV1ZSxcbiAgICAgIC4uLmFjdGl2ZUF1ZGl0U3RlcDEsXG4gICAgXTtcbiAgICBjb25zdCBoYXNWYXVsdCA9IHRoaXMuc2hpZnRDb25maWcuc3RhdGlvbklkcy5pbmNsdWRlcygndmF1bHQnKTtcbiAgICBjb25zdCBtaW5OZWVkZWQgPSBnZXRNaW5Ub2tlbnNGb3JUaWNrZXRzKHJlbWFpbmluZ1RpY2tldHMsIGhhc1ZhdWx0KTtcblxuICAgIGlmICh0aGlzLnRva2VucyA8IG1pbk5lZWRlZCkge1xuICAgICAgdGhpcy5saXZlcyA9IDA7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9lcnJvcicsIDAuODUpO1xuICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdzdHJlc3MnLCA0LjAsICdCdWRnZXQgYnJva2UhJyk7XG4gICAgICB0aGlzLnRyaWdnZXJBbGVydEZsYXNoKCk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMjAsIDAuMDA4KTtcbiAgICAgIHRoaXMuZW5kU2hpZnQoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAndG9rZW5fZXhoYXVzdGlvbicsXG4gICAgICAgICdUT0tFTiBCVURHRVQgRVhIQVVTVEVEJyxcbiAgICAgICAgYE9ubHkgJHt0aGlzLnRva2Vuc30gVE9LIGxlZnQsIGJ1dCByZW1haW5pbmcgRXhjZXB0aW9uIC8gSGlnaC1SaXNrIHBhY2tzIHJlcXVpcmUgYXQgbGVhc3QgJHttaW5OZWVkZWR9IFRPSy4gQXZvaWQgd2FzdGluZyBGcm9udGllciBUcmlhbCBvbiBTdGFuZGFyZCBwYWNrcyFgXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVTdGF0aW9uVGlja2V0KHN0YXRpb246IFN0YXRpb25SdW50aW1lKTogdm9pZCB7XG4gICAgY29uc3QgdGlja2V0ID0gc3RhdGlvbi5hY3RpdmVUaWNrZXQ7XG4gICAgaWYgKCF0aWNrZXQpIHJldHVybjtcblxuICAgIHN0YXRpb24uYWN0aXZlVGlja2V0ID0gbnVsbDtcbiAgICBzdGF0aW9uLnByb2Nlc3NFbGFwc2VkID0gMDtcbiAgICBzdGF0aW9uLnByb2dyZXNzRmlsbC53aWR0aCA9IDA7XG4gICAgc3RhdGlvbi5zdGF0dXNUZXh0LnNldFRleHQoJ1JFQURZIFx1MjAxNCBEUk9QIFBBQ0snKTtcbiAgICBzdGF0aW9uLnN0YXR1c1RleHQuc2V0Q29sb3IoJyM5NEEzQjgnKTtcbiAgICBzdGF0aW9uLnNwcml0ZS55ID0gc3RhdGlvbi5iYXNlU3ByaXRlWTtcbiAgICB0aGlzLmRyYXdTdGF0aW9uQ2hyb21lKHN0YXRpb24pO1xuXG4gICAgLy8gTXVsdGktUGFydCBBdWRpdCBTdGVwIDEgY29tcGxldGVzIC0+IHVwZ3JhZGUgdG8gU3RlcCAyLzIgYW5kIHJldHVybiB0byBpbmJveCFcbiAgICBpZiAodGlja2V0Lm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnICYmIHRpY2tldC5hdWRpdFN0ZXAgPT09IDEpIHtcbiAgICAgIHRpY2tldC5hdWRpdFN0ZXAgPSAyO1xuICAgICAgdGhpcy5zY29yZSArPSAxMDA7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9jb21wbGV0ZScsIDAuNik7XG4gICAgICB0aGlzLnNwYXduUG9wdXAoc3RhdGlvbi54LCBzdGF0aW9uLnkgLSAxMCwgJ1NURVAgMSBET05FICsxMDAnLCAnIzgxOENGOCcpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0UGFydGljbGVzKHN0YXRpb24ueCwgc3RhdGlvbi55LCAweDYzNjZmMSk7XG5cbiAgICAgIC8vIFB1dCBTdGVwIDIgdGlja2V0IGRpcmVjdGx5IGludG8gYSBmcmVlIGluYm94IHNsb3QsIG9yIGZyb250IG9mIHBlbmRpbmcgcXVldWVcbiAgICAgIGNvbnN0IG9jY3VwaWVkID0gbmV3IFNldCh0aGlzLmluYm94Vmlld3MubWFwKCh2KSA9PiB2LnNsb3RJbmRleCkpO1xuICAgICAgbGV0IGZyZWVTbG90ID0gLTE7XG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IE1BWF9JTkJPWF9TTE9UUzsgcysrKSB7XG4gICAgICAgIGlmICghb2NjdXBpZWQuaGFzKHMpKSB7XG4gICAgICAgICAgZnJlZVNsb3QgPSBzO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoZnJlZVNsb3QgPj0gMCkge1xuICAgICAgICBjb25zdCB2aWV3ID0gdGhpcy5jcmVhdGVUaWNrZXRDYXJkKHRpY2tldCwgZnJlZVNsb3QpO1xuICAgICAgICB0aGlzLmluYm94Vmlld3MucHVzaCh2aWV3KTtcbiAgICAgICAgdmlldy5jb250YWluZXIuc2V0UG9zaXRpb24oc3RhdGlvbi54LCBzdGF0aW9uLnkpO1xuICAgICAgICB2aWV3LmNvbnRhaW5lci5zZXRTY2FsZSgwLjc1KTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB2aWV3LmNvbnRhaW5lcixcbiAgICAgICAgICB4OiB2aWV3LmhvbWVYLFxuICAgICAgICAgIHk6IHZpZXcuaG9tZVksXG4gICAgICAgICAgc2NhbGVYOiAxLFxuICAgICAgICAgIHNjYWxlWTogMSxcbiAgICAgICAgICBkdXJhdGlvbjogMzAwLFxuICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucGVuZGluZ1F1ZXVlLnVuc2hpZnQodGlja2V0KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMud29ya2VyTW9vZCAhPT0gJ3N0cmVzcycpIHtcbiAgICAgICAgdGhpcy5zZXRXb3JrZXJNb29kKCdyZWFjaCcsIDEuMCwgJ1N0ZXAgMiByZWFkeSEnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgICBgQVVESVQgJHt0aWNrZXQuY29kZX0gU1RFUCAxLzIgQ09NUExFVEUgXHUyMDE0IE5PVyBTRU5EIFNURVAgMi8yIFRPICR7dGlja2V0LmF1ZGl0U3RlcDJMYWJlbCA/PyAnRlJPTlRJRVInfSFgLFxuICAgICAgICAnI0ZERTY4QScsXG4gICAgICAgIDB4ZDk3NzA2XG4gICAgICApO1xuICAgICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aWNrZXRzUHJvY2Vzc2VkICs9IDE7XG4gICAgY29uc3Qgb3B0aW1hbCA9XG4gICAgICAhKHN0YXRpb24uY29uZmlnLnRva2VuQ29zdCA+IDAgJiYgdGlja2V0LmNvbXBsZXhpdHkgPT09ICdTdGFuZGFyZCcgJiYgdGlja2V0LnJpc2sgPT09ICdMb3cnKTtcbiAgICBjb25zdCBpc1NwZWNpYWwgPSB0aWNrZXQubW9kaWZpZXIgIT09IHVuZGVmaW5lZDtcbiAgICBjb25zdCBwdHMgPSBpc1NwZWNpYWwgPyAyMjAgOiBvcHRpbWFsID8gMTUwIDogNjA7XG4gICAgdGhpcy5zY29yZSArPSBwdHM7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9jb21wbGV0ZScsIDAuNik7XG4gICAgdGhpcy5zcGF3blBvcHVwKHN0YXRpb24ueCwgc3RhdGlvbi55IC0gMTAsIGArJHtwdHN9YCwgJyMzNEQzOTknKTtcbiAgICB0aGlzLnNwYXduQnVyc3RQYXJ0aWNsZXMoc3RhdGlvbi54LCBzdGF0aW9uLnksIHN0YXRpb24uY29uZmlnLmFjY2VudENvbG9yKTtcbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcblxuICAgIC8vIENoZWNrIFdpbiBDb25kaXRpb24gZmlyc3Qgc28gdmljdG9yeSB0cmlnZ2VycyB0aGUgc2hpZnQtY2xlYXIgY29mZmVlIHNpcFxuICAgIGlmICh0aGlzLmdldFRpY2tldHNMZWZ0KCkgPT09IDApIHtcbiAgICAgIHRoaXMuaGFuZGxlVmljdG9yeSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIENvbXBsaWFuY2UgQXVkaXQgQ2hlY2twb2ludCBtaWxlc3RvbmUgdHJpZ2dlclxuICAgIGlmICghdGhpcy5hdWRpdEFjdGl2ZSkge1xuICAgICAgdGhpcy50aWNrZXRzVW50aWxBdWRpdCAtPSAxO1xuICAgICAgaWYgKHRoaXMudGlja2V0c1VudGlsQXVkaXQgPD0gMCkge1xuICAgICAgICB0aGlzLnRpY2tldHNVbnRpbEF1ZGl0ID0gQVVESVRfVElDS0VUX0NBREVOQ0U7XG4gICAgICAgIHRoaXMudHJpZ2dlckF1ZGl0Q2hlY2twb2ludCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yZWZyZXNoQXVkaXRCYW5uZXIoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDbGVyayB0YWtlcyBhIHNhdGlzZmllZCBzaXAgb2YgY29mZmVlIHdoZW4gY29tcGxldGluZyBkaWZmaWN1bHQgdGlja2V0cyAoRXhjZXB0aW9uLCBIaWdoLVJpc2ssIG9yIFNwZWNpYWwgTW9kaWZpZXJzKVxuICAgIGNvbnN0IGlzRGlmZmljdWx0ID1cbiAgICAgIHRpY2tldC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyB8fCB0aWNrZXQucmlzayA9PT0gJ0hpZ2gnIHx8IHRpY2tldC5tb2RpZmllciAhPT0gdW5kZWZpbmVkO1xuICAgIGlmICh0aGlzLndvcmtlck1vb2QgIT09ICdzdHJlc3MnKSB7XG4gICAgICBpZiAoaXNEaWZmaWN1bHQpIHtcbiAgICAgICAgY29uc3Qgc2lwQ2FwdGlvbiA9XG4gICAgICAgICAgdGlja2V0Lm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnXG4gICAgICAgICAgICA/ICdBdWRpdCBjbGVhcmVkISAqc2lwKidcbiAgICAgICAgICAgIDogdGlja2V0Lm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZydcbiAgICAgICAgICAgICAgPyAnQnVnIGZpeGVkISAqc2lwKidcbiAgICAgICAgICAgICAgOiAnVG91Z2ggb25lISAqc2lwKic7XG4gICAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc2lwJywgMi44NSwgc2lwQ2FwdGlvbik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3JlbGlldmVkJywgMS4xLCBvcHRpbWFsID8gJ0NsZWFuIHJvdXRlIScgOiAnRG9uZS4nKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUVtZXJnZW5jeVRpbWVvdXQodmlldzogVGlja2V0Vmlldyk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuaW5ib3hWaWV3cy5pbmRleE9mKHZpZXcpO1xuICAgIGlmIChpZHggPCAwKSByZXR1cm47XG5cbiAgICBjb25zdCB0aWNrZXQgPSB2aWV3LmRhdGE7XG4gICAgY29uc3QgZmluZSA9IDI1O1xuICAgIHRoaXMuaW5ib3hWaWV3cy5zcGxpY2UoaWR4LCAxKTtcbiAgICB2aWV3LmNvbnRhaW5lci5kZXN0cm95KHRydWUpO1xuICAgIGlmICh0aGlzLnNlbGVjdGVkVGlja2V0SWQgPT09IHRpY2tldC5pZCkge1xuICAgICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gbnVsbDtcbiAgICB9XG5cbiAgICB0aGlzLnRva2VucyA9IE1hdGgubWF4KDAsIHRoaXMudG9rZW5zIC0gZmluZSk7XG4gICAgdGhpcy5lcnJvckNvdW50ICs9IDE7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZnhfZXJyb3InLCAwLjg1KTtcbiAgICB0aGlzLnNldFdvcmtlck1vb2QoJ3N0cmVzcycsIDEuOSwgJ1NMQSBNSVNTRUQhJyk7XG4gICAgdGhpcy50cmlnZ2VyQWxlcnRGbGFzaCgwLjUpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDkpO1xuICAgIHRoaXMuc3Bhd25Qb3B1cCh2aWV3LmhvbWVYLCB2aWV3LmhvbWVZLCBgU0xBIEZBSUxFRCAtJHtmaW5lfSBUT0tgLCAnI0VGNDQ0NCcpO1xuICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgYEVNRVJHRU5DWSAke3RpY2tldC5jb2RlfSBFWFBJUkVEISAtJHtmaW5lfSBUT0sgU0xBIFBFTkFMVFkhYCxcbiAgICAgICcjRkNBNUE1JyxcbiAgICAgIDB4ZWY0NDQ0XG4gICAgKTtcblxuICAgIHRoaXMucmVmaWxsVGltZXIgPSAwLjI1O1xuICAgIHRoaXMucmVmcmVzaEh1ZCgpO1xuICAgIHRoaXMuY2hlY2tUb2tlbkV4aGF1c3Rpb24oKTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuZ2V0VGlja2V0c0xlZnQoKSA9PT0gMCkge1xuICAgICAgdGhpcy5oYW5kbGVWaWN0b3J5KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVWaWN0b3J5KCk6IHZvaWQge1xuICAgIGNvbnN0IGVmZmljaWVuY3kgPSB0aGlzLmNvbXB1dGVFZmZpY2llbmN5KCk7XG4gICAgY29uc3QgdG9rZW5Cb251cyA9IHRoaXMudG9rZW5zICogNDtcbiAgICB0aGlzLnNjb3JlICs9IHRva2VuQm9udXM7XG5cbiAgICBsZXQgdW5sb2NrZWRWYXVsdCA9IGZhbHNlO1xuICAgIGlmICh0aGlzLmN1cnJlbnRTaGlmdE51bWJlciA9PT0gMSAmJiB0aGlzLnNhdmVEYXRhLmhpZ2hlc3RTaGlmdFVubG9ja2VkIDwgMikge1xuICAgICAgdW5sb2NrZWRWYXVsdCA9IHRydWU7XG4gICAgfVxuICAgIHRoaXMuc2F2ZURhdGEuaGlnaGVzdFNoaWZ0VW5sb2NrZWQgPSBNYXRoLm1heChcbiAgICAgIHRoaXMuc2F2ZURhdGEuaGlnaGVzdFNoaWZ0VW5sb2NrZWQsXG4gICAgICB0aGlzLmN1cnJlbnRTaGlmdE51bWJlciArIDFcbiAgICApO1xuICAgIHRoaXMuc2F2ZURhdGEuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5zYXZlRGF0YS5iZXN0U2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgIHRoaXMuc2F2ZURhdGEudG90YWxQcm9jZXNzZWQgKz0gdGhpcy50aWNrZXRzUHJvY2Vzc2VkO1xuICAgIHBlcnNpc3RTYXZlRGF0YSh0aGlzLnNhdmVEYXRhKTtcblxuICAgIHRoaXMuc2V0V29ya2VyTW9vZCgnc2lwJywgMy4wLCAnU2hpZnQgY2xlYXJlZCEnKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF92aWN0b3J5JywgMC43Mik7XG4gICAgdGhpcy5lbmRTaGlmdChcbiAgICAgIHRydWUsXG4gICAgICAndmljdG9yeScsXG4gICAgICBgU0hJRlQgJHtTdHJpbmcodGhpcy5jdXJyZW50U2hpZnROdW1iZXIpLnBhZFN0YXJ0KDIsICcwJyl9IENPTVBMRVRFIWAsXG4gICAgICB1bmxvY2tlZFZhdWx0XG4gICAgICAgID8gYEFsbCAke3RoaXMuc2hpZnRDb25maWcudGlja2V0cy5sZW5ndGh9IGpvYiBwYWNrcyBzb3J0ZWQgY2xlYW5seSEgTkVXIE1PTklUT1IgVU5MT0NLRUQ6IFZhdWx0IENvcmUgKFRpZXIgMS1MKSBmb3IgU2hpZnQgMDIhYFxuICAgICAgICA6IGBBbGwgJHt0aGlzLnNoaWZ0Q29uZmlnLnRpY2tldHMubGVuZ3RofSBqb2IgcGFja3Mgc29ydGVkIHdpdGggJHt0aGlzLnRva2Vuc30gVE9LIHNwYXJlZCAoKyR7dG9rZW5Cb251c30gZWZmaWNpZW5jeSBib251cykuYCxcbiAgICAgIHVubG9ja2VkVmF1bHQsXG4gICAgICBlZmZpY2llbmN5XG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUVmZmljaWVuY3koKTogbnVtYmVyIHtcbiAgICBjb25zdCB3YXN0ZVBlbmFsdHkgPSBNYXRoLm1pbig0NSwgTWF0aC5yb3VuZCh0aGlzLndhc3RlZFRva2VucyAqIDAuNykpO1xuICAgIGNvbnN0IGVyclBlbmFsdHkgPSBNYXRoLm1pbigzMCwgdGhpcy5lcnJvckNvdW50ICogMTIpO1xuICAgIHJldHVybiBNYXRoLm1heCgxMCwgMTAwIC0gd2FzdGVQZW5hbHR5IC0gZXJyUGVuYWx0eSk7XG4gIH1cblxuICBwcml2YXRlIGVuZFNoaWZ0KFxuICAgIHdvbjogYm9vbGVhbixcbiAgICByZWFzb246IE91dGNvbWVSZWFzb24sXG4gICAgaGVhZGxpbmU6IHN0cmluZyxcbiAgICBkZXRhaWw6IHN0cmluZyxcbiAgICB1bmxvY2tlZFZhdWx0OiBib29sZWFuID0gZmFsc2UsXG4gICAgZWZmaWNpZW5jeU92ZXJyaWRlPzogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLm91dGNvbWVSZWFzb24gPSByZWFzb247XG4gICAgdGhpcy50ZXRoZXJHZnguY2xlYXIoKTtcblxuICAgIGNvbnN0IGVmZmljaWVuY3kgPSB3b24gPyAoZWZmaWNpZW5jeU92ZXJyaWRlID8/IHRoaXMuY29tcHV0ZUVmZmljaWVuY3koKSkgOiAwO1xuICAgIGNvbnN0IGdyYWRlOiBHYW1lT3V0Y29tZVsnZ3JhZGUnXSA9ICF3b25cbiAgICAgID8gJ0YnXG4gICAgICA6IGVmZmljaWVuY3kgPj0gOTVcbiAgICAgICAgPyAnUydcbiAgICAgICAgOiBlZmZpY2llbmN5ID49IDg1XG4gICAgICAgICAgPyAnQSdcbiAgICAgICAgICA6IGVmZmljaWVuY3kgPj0gNzBcbiAgICAgICAgICAgID8gJ0InXG4gICAgICAgICAgICA6ICdDJztcblxuICAgIGNvbnN0IG91dGNvbWU6IEdhbWVPdXRjb21lID0ge1xuICAgICAgd29uLFxuICAgICAgcmVhc29uLFxuICAgICAgaGVhZGxpbmUsXG4gICAgICBkZXRhaWwsXG4gICAgICB0aWNrZXRzUHJvY2Vzc2VkOiB0aGlzLnRpY2tldHNQcm9jZXNzZWQsXG4gICAgICB0b3RhbFRpY2tldHM6IHRoaXMuc2hpZnRDb25maWcudGlja2V0cy5sZW5ndGgsXG4gICAgICB0b2tlbnNMZWZ0OiB0aGlzLnRva2VucyxcbiAgICAgIHRva2VuQnVkZ2V0OiB0aGlzLm1heFRva2VucyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgZWZmaWNpZW5jeSxcbiAgICAgIGdyYWRlLFxuICAgICAgdW5sb2NrZWRWYXVsdCxcbiAgICB9O1xuXG4gICAgdGhpcy5idWlsZFJlc3VsdE92ZXJsYXkob3V0Y29tZSk7XG4gIH1cblxuICBwcml2YXRlIGdldFRpY2tldHNMZWZ0KCk6IG51bWJlciB7XG4gICAgbGV0IGFjdGl2ZU9uU3RhdGlvbnMgPSAwO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHN0LmFjdGl2ZVRpY2tldCkgYWN0aXZlT25TdGF0aW9ucyArPSAxO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5wZW5kaW5nUXVldWUubGVuZ3RoICsgdGhpcy5pbmJveFZpZXdzLmxlbmd0aCArIGFjdGl2ZU9uU3RhdGlvbnM7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hIdWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmh1ZFNoaWZ0VGV4dCkgcmV0dXJuO1xuICAgIHRoaXMuaHVkU2hpZnRUZXh0LnNldFRleHQoYFNISUZUICR7U3RyaW5nKHRoaXMuY3VycmVudFNoaWZ0TnVtYmVyKS5wYWRTdGFydCgyLCAnMCcpfWApO1xuICAgIHRoaXMuaHVkU2NvcmVUZXh0LnNldFRleHQoYFNDT1JFICR7dGhpcy5zY29yZX1gKTtcbiAgICB0aGlzLmh1ZFRva2VuVGV4dC5zZXRUZXh0KGAke3RoaXMudG9rZW5zfS8ke3RoaXMubWF4VG9rZW5zfWApO1xuXG4gICAgY29uc3QgcmF0aW8gPSB0aGlzLm1heFRva2VucyA+IDAgPyBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnRva2VucyAvIHRoaXMubWF4VG9rZW5zLCAwLCAxKSA6IDA7XG4gICAgdGhpcy5odWRUb2tlbkJhckZpbGwud2lkdGggPSBNYXRoLm1heCgwLCAodGhpcy5odWRUb2tlbkJhck1heFcgLSAyKSAqIHJhdGlvKTtcbiAgICBjb25zdCBiYXJDb2xvciA9IHJhdGlvID4gMC40NSA/IDB4MzRkMzk5IDogcmF0aW8gPiAwLjIgPyAweGY1OWUwYiA6IDB4ZWY0NDQ0O1xuICAgIHRoaXMuaHVkVG9rZW5CYXJGaWxsLnNldEZpbGxTdHlsZShiYXJDb2xvcik7XG4gICAgdGhpcy5odWRUb2tlblRleHQuc2V0Q29sb3IocmF0aW8gPiAwLjQ1ID8gJyMzNEQzOTknIDogcmF0aW8gPiAwLjIgPyAnI0ZCQkYyNCcgOiAnI0Y4NzE3MScpO1xuXG4gICAgY29uc3QgeyBwYWQsIGh1ZEgsIHcsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuICAgIGNvbnN0IGJhclcgPSB3IC0gcGFkICogMjtcbiAgICBjb25zdCBwcml2WCA9IHBhZCArIGJhclcgKiAoY29tcGFjdCA/IDAuNTYgOiAwLjU1KTtcbiAgICBjb25zdCBjeSA9IHBhZCArIGh1ZEggLyAyO1xuICAgIHRoaXMuZHJhd1ByaXZhY3lTaGllbGQocHJpdlgsIGN5LCB0aGlzLnByaXZhY3lTdGF0dXMpO1xuICAgIGlmICh0aGlzLnByaXZhY3lTdGF0dXMgPT09ICdicmVhY2gnKSB7XG4gICAgICB0aGlzLmh1ZFByaXZhY3lUZXh0LnNldFRleHQoJ0JSRUFDSCEnKTtcbiAgICAgIHRoaXMuaHVkUHJpdmFjeVRleHQuc2V0Q29sb3IoJyNGODcxNzEnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucHJpdmFjeVN0YXR1cyA9PT0gJ3dhcm5pbmcnKSB7XG4gICAgICB0aGlzLmh1ZFByaXZhY3lUZXh0LnNldFRleHQoYFNUUklLRSAke3RoaXMucHJpdmFjeVN0cmlrZXN9LyR7TUFYX1BSSVZBQ1lfU1RSSUtFU31gKTtcbiAgICAgIHRoaXMuaHVkUHJpdmFjeVRleHQuc2V0Q29sb3IoJyNGNTlFMEInKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYXVkaXRBY3RpdmUpIHtcbiAgICAgIHRoaXMuaHVkUHJpdmFjeVRleHQuc2V0VGV4dCgnQVVESVQgV0FUQ0gnKTtcbiAgICAgIHRoaXMuaHVkUHJpdmFjeVRleHQuc2V0Q29sb3IoJyNGQkJGMjQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRQcml2YWN5VGV4dC5zZXRUZXh0KCdTRUNVUkUnKTtcbiAgICAgIHRoaXMuaHVkUHJpdmFjeVRleHQuc2V0Q29sb3IoJyMzNEQzOTknKTtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZFF1ZXVlVGV4dC5zZXRUZXh0KGAke3RoaXMuZ2V0VGlja2V0c0xlZnQoKX1gKTtcbiAgICB0aGlzLnJlZnJlc2hBdWRpdEJhbm5lcigpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQWxlcnRGbGFzaChhbHBoYTogbnVtYmVyID0gMC40OCk6IHZvaWQge1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmFsZXJ0Rmxhc2hSZWN0KTtcbiAgICB0aGlzLmFsZXJ0Rmxhc2hSZWN0LnNldEFscGhhKGFscGhhKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5hbGVydEZsYXNoUmVjdCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Qb3B1cCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvckhleDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcG9wdXAgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogY29sb3JIZXgsXG4gICAgICAgIHN0cm9rZTogJyMxRTE0MEUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjIwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwb3B1cCxcbiAgICAgIHk6IHkgLSAzNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDc1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHBvcHVwLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdXJzdFBhcnRpY2xlcyh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDEwICsgTWF0aC5yYW5kb20oKSAqIDAuMztcbiAgICAgIGNvbnN0IGRpc3QgPSAyNiArIE1hdGgucmFuZG9tKCkgKiAzNDtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCAzLCBjb2xvciwgMC45NSkuc2V0RGVwdGgoMTgwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGRvdCxcbiAgICAgICAgeDogeCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBkb3QuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFRpdGxlT3ZlcmxheSgpOiB2b2lkIHtcbiAgICB0aGlzLmRlc3Ryb3lPdmVybGF5cygpO1xuICAgIGNvbnN0IHsgdywgaCwgY29tcGFjdCB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgY3ggPSB3IC8gMjtcbiAgICBjb25zdCBjeSA9IGggLyAyO1xuXG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzMDApO1xuICAgIGNvbnN0IGRpbSA9IHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHcsIGgsIDB4MDkwZDE2LCAwLjcyKS5zZXRJbnRlcmFjdGl2ZSgpO1xuXG4gICAgY29uc3QgcGFuZWxXID0gTWF0aC5taW4odyAtIDMyLCBjb21wYWN0ID8gNTMwIDogNjUwKTtcbiAgICBjb25zdCBwYW5lbEggPSBNYXRoLm1pbihoIC0gMzIsIGNvbXBhY3QgPyAzOTIgOiA0NTApO1xuXG4gICAgLy8gU2xlZWsgc2xhdGUgY2xpcGJvYXJkICYgbWFuaWxhIGRlc2sgYnJpZWZpbmcgZm9sZGVyXG4gICAgY29uc3QgcGFuZWxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHBhbmVsR2Z4LmZpbGxTdHlsZSgweDFlMjkzYiwgMSk7XG4gICAgcGFuZWxHZnguZmlsbFJvdW5kZWRSZWN0KGN4IC0gcGFuZWxXIC8gMiAtIDYsIGN5IC0gcGFuZWxIIC8gMiAtIDYsIHBhbmVsVyArIDEyLCBwYW5lbEggKyAxMiwgMTYpO1xuICAgIHBhbmVsR2Z4LmxpbmVTdHlsZSgyLCBDT0xfQlJBU1MsIDAuODUpO1xuICAgIHBhbmVsR2Z4LnN0cm9rZVJvdW5kZWRSZWN0KGN4IC0gcGFuZWxXIC8gMiAtIDYsIGN5IC0gcGFuZWxIIC8gMiAtIDYsIHBhbmVsVyArIDEyLCBwYW5lbEggKyAxMiwgMTYpO1xuXG4gICAgLy8gQ3JlYW0gYnJpZWZpbmcgcGFwZXIgc2hlZXRcbiAgICBwYW5lbEdmeC5maWxsU3R5bGUoQ09MX1BBUEVSLCAwLjk5KTtcbiAgICBwYW5lbEdmeC5maWxsUm91bmRlZFJlY3QoY3ggLSBwYW5lbFcgLyAyLCBjeSAtIHBhbmVsSCAvIDIsIHBhbmVsVywgcGFuZWxILCAxMCk7XG5cbiAgICAvLyBUb3AgbWV0YWxsaWMgY2xpcGJvYXJkIGNsaXBcbiAgICBwYW5lbEdmeC5maWxsU3R5bGUoMHg2NDc0OGIsIDEpO1xuICAgIHBhbmVsR2Z4LmZpbGxSb3VuZGVkUmVjdChjeCAtIDU2LCBjeSAtIHBhbmVsSCAvIDIgLSAxMiwgMTEyLCAxOCwgNSk7XG4gICAgcGFuZWxHZngubGluZVN0eWxlKDEuNSwgMHgzMzQxNTUsIDAuOSk7XG4gICAgcGFuZWxHZnguc3Ryb2tlUm91bmRlZFJlY3QoY3ggLSA1NiwgY3kgLSBwYW5lbEggLyAyIC0gMTIsIDExMiwgMTgsIDUpO1xuXG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5IC0gcGFuZWxIIC8gMiArIChjb21wYWN0ID8gMjQgOiAzMCksICdOSUdIVCBTSElGVCBERVNLIEJSSUVGSU5HJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzEwcHgnIDogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjNDc1NTY5JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSBwYW5lbEggLyAyICsgKGNvbXBhY3QgPyA1NiA6IDY4KSwgJ1RPS0VOIFRSSUFHRSBMQUInLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMzFweCcgOiAnNDBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogQ09MX0lOS19IRVgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3Qgc3VidGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIGN4LFxuICAgICAgICBjeSAtIHBhbmVsSCAvIDIgKyAoY29tcGFjdCA/IDg4IDogMTA0KSxcbiAgICAgICAgJ1NvcnQgcGFwZXIgam9iIHBhY2tzIGludG8gdGhlIHJpZ2h0IENSVCBtb25pdG9ycyB1bmRlciBzdHJpY3QgdG9rZW4sIHByaXZhY3kgJiByYXRlLWxpbWl0IHJ1bGVzLicsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJWYXJlbGEgUm91bmRcIiwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjMzM0MTU1JyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBhbmVsVyAtIDQ4IH0sXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIENvbXBhY3QgbW9uaXRvciArIHNwZWNpYWwgbW9kaWZpZXIgbGVnZW5kXG4gICAgY29uc3QgbGVnZW5kWSA9IGN5IC0gKGNvbXBhY3QgPyAyOCA6IDIyKTtcbiAgICBjb25zdCBydWxlcyA9IFtcbiAgICAgIHsgY29sb3I6ICcjMDQ3ODU3JywgdGV4dDogJ0xPQ0FMIE5PREUgKFRpZXIgMykgXHUyMDIyIDAgVE9LIFx1MjAyMiBTbG93IFx1MjAyMiBQcml2YXRlICYgU3RhbmRhcmQgcGFja3MnIH0sXG4gICAgICB7IGNvbG9yOiAnIzAzNjlBMScsIHRleHQ6ICdGUkVFIENMT1VEIEFQSSAoVGllciAyKSBcdTIwMjIgMCBUT0sgXHUyMDIyIE1lZCBcdTIwMjIgUHVibGljIFN0YW5kYXJkIChSYXRlIExpbWl0ZWQpJyB9LFxuICAgICAgeyBjb2xvcjogJyNCNDUzMDknLCB0ZXh0OiAnRlJPTlRJRVIgVFJJQUwgKFRpZXIgMSkgXHUyMDIyIDI1IFRPSyBcdTIwMjIgRmFzdCBcdTIwMjIgUHVibGljIEV4Y2VwdGlvbiAmIEhpZ2gtUmlzaycgfSxcbiAgICAgIHsgY29sb3I6ICcjNDMzOENBJywgdGV4dDogJ1x1MjYwNSAyLVNURVAgQVVESVRTOiBSdW4gU3RlcCAxLzIgZmlyc3QsIHRoZW4gU3RlcCAyLzIgIFx1MjAyMiAgXHUyNkExIEVNRVJHRU5DWTogQmVhdCB0aW1lciEnIH0sXG4gICAgXTtcbiAgICBjb25zdCBydWxlVGV4dHMgPSBydWxlcy5tYXAoKHIsIGkpID0+XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChjeCwgbGVnZW5kWSArIGkgKiAoY29tcGFjdCA/IDI0IDogMjgpLCByLnRleHQsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnOXB4JyA6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogci5jb2xvcixcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBhbmVsVyAtIDM2IH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICk7XG5cbiAgICBjb25zdCB3YXJuaW5nVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICBjeCxcbiAgICAgICAgbGVnZW5kWSArIChjb21wYWN0ID8gMTA0IDogMTIwKSxcbiAgICAgICAgJ0NPTVBMSUFOQ0UgQVVESVRTOiBQcml2YXRlIGRhdGEgb24gQ2xvdWQgdHJpZ2dlcnMgYSA3XHUyMDEzOXMgU3RhdGlvbiBMb2NrZG93biAoMyBzdHJpa2VzID0gQnJlYWNoKS4gTmV2ZXIgc2VuZCBIaWdoLVJpc2sgdG8gVGllciAyLzMuJyxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlZhcmVsYSBSb3VuZFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxMXB4JyA6ICcxMi41cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0I5MUMxQycsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwYW5lbFcgLSAzOCB9LFxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyBQcmltYXJ5IFN0YXJ0IENUQSBzdGFtcCBidXR0b25cbiAgICBjb25zdCBidG5ZID0gY3kgKyBwYW5lbEggLyAyIC0gKGNvbXBhY3QgPyA0MiA6IDQ4KTtcbiAgICBjb25zdCBidG5XID0gY29tcGFjdCA/IDIwNCA6IDIzNjtcbiAgICBjb25zdCBidG5IID0gY29tcGFjdCA/IDQyIDogNDg7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShjeCwgYnRuWSwgYnRuVywgYnRuSCwgMHgwZjc2NmUsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgwZjE3MmEpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3Qgc3RhcnRMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgYnRuWSwgJ1NUQVJUIFNISUZUJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzE3cHgnIDogJzIwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRkVGM0M3JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBzdGFydEJ0bi5vbigncG9pbnRlcm92ZXInLCAoKSA9PiBzdGFydEJ0bi5zZXRGaWxsU3R5bGUoMHgxMTVlNTkpKTtcbiAgICBzdGFydEJ0bi5vbigncG9pbnRlcm91dCcsICgpID0+IHN0YXJ0QnRuLnNldEZpbGxTdHlsZSgweDBmNzY2ZSkpO1xuICAgIHN0YXJ0QnRuLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X2Ryb3AnLCAwLjY1KTtcbiAgICAgIHRoaXMuc3RhcnRTaGlmdCgxKTtcbiAgICB9KTtcblxuICAgIG92ZXJsYXkuYWRkKFtkaW0sIHBhbmVsR2Z4LCBiYWRnZSwgdGl0bGUsIHN1YnRpdGxlLCAuLi5ydWxlVGV4dHMsIHdhcm5pbmdUeHQsIHN0YXJ0QnRuLCBzdGFydExhYmVsXSk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBvdmVybGF5O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFJlc3VsdE92ZXJsYXkob3V0Y29tZTogR2FtZU91dGNvbWUpOiB2b2lkIHtcbiAgICB0aGlzLmRlc3Ryb3lPdmVybGF5cygpO1xuICAgIGNvbnN0IHsgdywgaCwgY29tcGFjdCB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgY3ggPSB3IC8gMjtcbiAgICBjb25zdCBjeSA9IGggLyAyO1xuXG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzMjApO1xuICAgIGNvbnN0IGRpbSA9IHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHcsIGgsIDB4MDkwZDE2LCAwLjc4KS5zZXRJbnRlcmFjdGl2ZSgpO1xuXG4gICAgY29uc3QgcGFuZWxXID0gTWF0aC5taW4odyAtIDMyLCBjb21wYWN0ID8gNDkwIDogNTgwKTtcbiAgICBjb25zdCBwYW5lbEggPSBNYXRoLm1pbihoIC0gMzIsIGNvbXBhY3QgPyAzNTAgOiAzOTIpO1xuICAgIGNvbnN0IGFjY2VudCA9IG91dGNvbWUud29uID8gMHgwNTk2NjkgOiAweGI5MWMxYztcbiAgICBjb25zdCBhY2NlbnRIZXggPSBvdXRjb21lLndvbiA/ICcjMDQ3ODU3JyA6ICcjQjkxQzFDJztcblxuICAgIGNvbnN0IHBhbmVsR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBwYW5lbEdmeC5maWxsU3R5bGUoMHgxZTI5M2IsIDEpO1xuICAgIHBhbmVsR2Z4LmZpbGxSb3VuZGVkUmVjdChjeCAtIHBhbmVsVyAvIDIgLSA2LCBjeSAtIHBhbmVsSCAvIDIgLSA2LCBwYW5lbFcgKyAxMiwgcGFuZWxIICsgMTIsIDE2KTtcbiAgICBwYW5lbEdmeC5saW5lU3R5bGUoMiwgYWNjZW50LCAwLjkpO1xuICAgIHBhbmVsR2Z4LnN0cm9rZVJvdW5kZWRSZWN0KGN4IC0gcGFuZWxXIC8gMiAtIDYsIGN5IC0gcGFuZWxIIC8gMiAtIDYsIHBhbmVsVyArIDEyLCBwYW5lbEggKyAxMiwgMTYpO1xuXG4gICAgcGFuZWxHZnguZmlsbFN0eWxlKENPTF9QQVBFUiwgMC45OSk7XG4gICAgcGFuZWxHZnguZmlsbFJvdW5kZWRSZWN0KGN4IC0gcGFuZWxXIC8gMiwgY3kgLSBwYW5lbEggLyAyLCBwYW5lbFcsIHBhbmVsSCwgMTApO1xuXG4gICAgY29uc3QgaGVhZGxpbmUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5IC0gcGFuZWxIIC8gMiArIChjb21wYWN0ID8gMzggOiA0NiksIG91dGNvbWUuaGVhZGxpbmUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcyNnB4JyA6ICczMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBhY2NlbnRIZXgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgZGV0YWlsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCBjeSAtIHBhbmVsSCAvIDIgKyAoY29tcGFjdCA/IDg4IDogMTAyKSwgb3V0Y29tZS5kZXRhaWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiVmFyZWxhIFJvdW5kXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxM3B4JyA6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjMzM0MTU1JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogcGFuZWxXIC0gNDggfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAvLyBMZWRnZXIgU3RhdHMgQm94XG4gICAgY29uc3Qgc3RhdHNZID0gY3kgKyAoY29tcGFjdCA/IDE4IDogMjIpO1xuICAgIGNvbnN0IHN0YXRzQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShjeCwgc3RhdHNZLCBwYW5lbFcgLSA1NiwgY29tcGFjdCA/IDg2IDogOTgsIDB4ZWJkOWI4LCAwLjk1KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHg2NDc0OGIpO1xuXG4gICAgY29uc3Qgc3RhdExpbmUxID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KFxuICAgICAgICBjeCxcbiAgICAgICAgc3RhdHNZIC0gKGNvbXBhY3QgPyAxOCA6IDIyKSxcbiAgICAgICAgYFBST0NFU1NFRDogJHtvdXRjb21lLnRpY2tldHNQcm9jZXNzZWR9LyR7b3V0Y29tZS50b3RhbFRpY2tldHN9ICAgXHUyMDIyICAgVE9LRU5TIExFRlQ6ICR7b3V0Y29tZS50b2tlbnNMZWZ0fS8ke291dGNvbWUudG9rZW5CdWRnZXR9YCxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogY29tcGFjdCA/ICcxMXB4JyA6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogQ09MX0lOS19IRVgsXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHN0YXRMaW5lMiA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgY3gsXG4gICAgICAgIHN0YXRzWSArIChjb21wYWN0ID8gMTYgOiAyMCksXG4gICAgICAgIGBTQ09SRTogJHtvdXRjb21lLnNjb3JlfSAgIFx1MjAyMiAgIEVGRklDSUVOQ1k6ICR7b3V0Y29tZS5lZmZpY2llbmN5fSUgICBcdTIwMjIgICBHUkFERTogJHtvdXRjb21lLmdyYWRlfWAsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTJweCcgOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IG91dGNvbWUud29uID8gJyMwNDc4NTcnIDogJyNCOTFDMUMnLFxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBidG5ZID0gY3kgKyBwYW5lbEggLyAyIC0gKGNvbXBhY3QgPyA0NCA6IDUyKTtcbiAgICBjb25zdCBidG5XID0gY29tcGFjdCA/IDE5MCA6IDIyNDtcbiAgICBjb25zdCBidG5IID0gY29tcGFjdCA/IDQyIDogNDg7XG5cbiAgICBjb25zdCBwcmltYXJ5TGFiZWwgPSBvdXRjb21lLndvbiA/IGBORVhUIFNISUZUICgke3RoaXMuY3VycmVudFNoaWZ0TnVtYmVyICsgMX0pYCA6ICdSRVRSWSBTSElGVCc7XG4gICAgY29uc3QgcHJpbWFyeUJ0biA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKGN4LCBidG5ZLCBidG5XLCBidG5ILCBhY2NlbnQsIDEpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgwZjE3MmEpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3QgcHJpbWFyeVR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgYnRuWSwgcHJpbWFyeUxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTVweCcgOiAnMTdweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGRUYzQzcnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHByaW1hcnlCdG4ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZnhfZHJvcCcsIDAuNjUpO1xuICAgICAgdGhpcy5zdGFydFNoaWZ0KG91dGNvbWUud29uID8gdGhpcy5jdXJyZW50U2hpZnROdW1iZXIgKyAxIDogdGhpcy5jdXJyZW50U2hpZnROdW1iZXIpO1xuICAgIH0pO1xuXG4gICAgb3ZlcmxheS5hZGQoW2RpbSwgcGFuZWxHZngsIGhlYWRsaW5lLCBkZXRhaWwsIHN0YXRzQmcsIHN0YXRMaW5lMSwgc3RhdExpbmUyLCBwcmltYXJ5QnRuLCBwcmltYXJ5VHh0XSk7XG4gICAgdGhpcy5yZXN1bHRPdmVybGF5ID0gb3ZlcmxheTtcbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlSGVscE92ZXJsYXkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaGVscE92ZXJsYXkpIHtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuZGVzdHJveSh0cnVlKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkgPSBudWxsO1xuICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG5cbiAgICBjb25zdCB7IHcsIGgsIGNvbXBhY3QgfSA9IHRoaXMubGF5b3V0O1xuICAgIGNvbnN0IGN4ID0gdyAvIDI7XG4gICAgY29uc3QgY3kgPSBoIC8gMjtcbiAgICBjb25zdCBwYW5lbFcgPSBNYXRoLm1pbih3IC0gMzYsIDYwMCk7XG4gICAgY29uc3QgcGFuZWxIID0gTWF0aC5taW4oaCAtIDMyLCA0MTIpO1xuXG4gICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgzMTApO1xuICAgIGNvbnN0IGRpbSA9IHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHcsIGgsIDB4MDkwZDE2LCAwLjcyKS5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBiZy5maWxsU3R5bGUoMHgxZTI5M2IsIDEpO1xuICAgIGJnLmZpbGxSb3VuZGVkUmVjdChjeCAtIHBhbmVsVyAvIDIgLSA1LCBjeSAtIHBhbmVsSCAvIDIgLSA1LCBwYW5lbFcgKyAxMCwgcGFuZWxIICsgMTAsIDE0KTtcbiAgICBiZy5maWxsU3R5bGUoQ09MX1BBUEVSLCAwLjk5KTtcbiAgICBiZy5maWxsUm91bmRlZFJlY3QoY3ggLSBwYW5lbFcgLyAyLCBjeSAtIHBhbmVsSCAvIDIsIHBhbmVsVywgcGFuZWxILCAxMCk7XG4gICAgYmcubGluZVN0eWxlKDIsIENPTF9CUkFTUywgMC45KTtcbiAgICBiZy5zdHJva2VSb3VuZGVkUmVjdChjeCAtIHBhbmVsVyAvIDIsIGN5IC0gcGFuZWxIIC8gMiwgcGFuZWxXLCBwYW5lbEgsIDEwKTtcblxuICAgIGNvbnN0IGhlYWRlciA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSBwYW5lbEggLyAyICsgMjYsICdERVNLIFJPVVRJTkcgTUFOVUFMJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBjb21wYWN0ID8gJzIxcHgnIDogJzI1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IENPTF9JTktfSEVYLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGJvZHkgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIGN4LFxuICAgICAgICBjeSAtIDgsXG4gICAgICAgIFtcbiAgICAgICAgICAnXHUyMDIyIFNUQU5EQVJEICsgUFVCTElDICsgTE9XIFJJU0sgIFx1MjE5MiAgRnJlZSBDbG91ZCBBUEkgKDAgVE9LKSBvciBMb2NhbCBOb2RlICgwIFRPSyknLFxuICAgICAgICAgICdcdTIwMjIgUFJJVkFURSAvIFNFTlNJVElWRSAoU3RhbmRhcmQpICBcdTIxOTIgIExvY2FsIE5vZGUgT05MWSAoQ2xvdWQgPSBTdGF0aW9uIExvY2tkb3duISknLFxuICAgICAgICAgICdcdTIwMjIgRVhDRVBUSU9OIG9yIEhJR0gtUklTSyAoUHVibGljKSAgXHUyMTkyICBGcm9udGllciBUcmlhbCAoMjUgVE9LKScsXG4gICAgICAgICAgJ1x1MjAyMiBQUklWQVRFICsgSElHSC1SSVNLIChTaGlmdCAyKykgIFx1MjE5MiAgVmF1bHQgQ29yZSAoMTUgVE9LLCBBaXItR2FwcGVkIExvY2FsKScsXG4gICAgICAgICAgJ1x1MjAyMiBDT01QTElBTkNFIEFVRElUIENIRUNLUE9JTlRTOiBQZXJpb2RpY2FsbHkgbW9uaXRvciBDbG91ZCBtb25pdG9ycy4gTWlzcm91dGluZyBQcml2YXRlIGRhdGEgc2VhbHMgdGhhdCBzdGF0aW9uIGZvciA3XHUyMDEzOXMgKC0xMC8tMTUgVE9LKTsgMyBzdHJpa2VzIG9yIGxvY2tpbmcgYWxsIENsb3VkIHN0YXRpb25zID0gUHJpdmFjeSBCcmVhY2ghIFBhc3MgY2xlYW5seSBmb3IgKzQwIGJvbnVzLicsXG4gICAgICAgICAgJ1x1MjAyMiBcdTI2MDUgTVVMVEktUEFSVCBBVURJVDogUm91dGUgU3RlcCAxLzIgZmlyc3QgKExvY2FsL0Nsb3VkKSwgdGhlbiBTdGVwIDIvMiAoRnJvbnRpZXIvVmF1bHQpLicsXG4gICAgICAgICAgJ1x1MjAyMiBcdTI2QTEgRU1FUkdFTkNZIEJVRzogUm91dGUgdG8gRnJvbnRpZXIvVmF1bHQgYmVmb3JlIGNvdW50ZG93biBoaXRzIDAgb3IgcGF5IC0yNSBUT0sgZmluZSEnLFxuICAgICAgICAgICdcdTIwMjIgS2V5Ym9hcmQ6IDFcdTIwMTM0IHNlbGVjdCBwYWNrLCBRL1cvRS9SIHNlbmQgdG8gbW9uaXRvciwgTSBtdXRlLicsXG4gICAgICAgIF0uam9pbignXFxuJyksXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJWYXJlbGEgUm91bmRcIiwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6IGNvbXBhY3QgPyAnMTAuNXB4JyA6ICcxMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyMzMzQxNTUnLFxuICAgICAgICAgIGxpbmVTcGFjaW5nOiA1LFxuICAgICAgICAgIHdvcmRXcmFwOiB7IHdpZHRoOiBwYW5lbFcgLSA0NCB9LFxuICAgICAgICB9XG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBjbG9zZUJ0biA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKGN4LCBjeSArIHBhbmVsSCAvIDIgLSAzNCwgMTUwLCAzOCwgMHgwZjc2NmUpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHgwZjE3MmEpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnN0IGNsb3NlVHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCBjeSArIHBhbmVsSCAvIDIgLSAzNCwgJ1JFU1VNRScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2UgTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRkVGM0M3JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjbG9zZUJ0bi5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLnRvZ2dsZUhlbHBPdmVybGF5KCkpO1xuICAgIGRpbS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLnRvZ2dsZUhlbHBPdmVybGF5KCkpO1xuXG4gICAgb3ZlcmxheS5hZGQoW2RpbSwgYmcsIGhlYWRlciwgYm9keSwgY2xvc2VCdG4sIGNsb3NlVHh0XSk7XG4gICAgdGhpcy5oZWxwT3ZlcmxheSA9IG92ZXJsYXk7XG4gIH1cblxuICBwcml2YXRlIGRlc3Ryb3lPdmVybGF5cygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50aXRsZU92ZXJsYXkpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmRlc3Ryb3kodHJ1ZSk7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IG51bGw7XG4gICAgfVxuICAgIGlmICh0aGlzLnJlc3VsdE92ZXJsYXkpIHtcbiAgICAgIHRoaXMucmVzdWx0T3ZlcmxheS5kZXN0cm95KHRydWUpO1xuICAgICAgdGhpcy5yZXN1bHRPdmVybGF5ID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMuaGVscE92ZXJsYXkpIHtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuZGVzdHJveSh0cnVlKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEtleWJvYXJkU2hvcnRjdXRzKCk6IHZvaWQge1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duJywgKGV2ZW50OiBLZXlib2FyZEV2ZW50KSA9PiB7XG4gICAgICBpZiAoZXZlbnQuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICAgIGNvbnN0IG5vd011dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuc2F2ZURhdGEubXV0ZWQgPSBub3dNdXRlZDtcbiAgICAgICAgcGVyc2lzdFNhdmVEYXRhKHRoaXMuc2F2ZURhdGEpO1xuICAgICAgICBpZiAodGhpcy5odWRNdXRlVGV4dCkge1xuICAgICAgICAgIHRoaXMuaHVkTXV0ZVRleHQuc2V0VGV4dChub3dNdXRlZCA/ICdNVVRFRCcgOiAnQVVESU8nKTtcbiAgICAgICAgICB0aGlzLmh1ZE11dGVUZXh0LnNldENvbG9yKG5vd011dGVkID8gJyNBODk4ODInIDogJyNGNUQwOEEnKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZXZlbnQuY29kZSA9PT0gJ1NwYWNlJyB8fCBldmVudC5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgICB0aGlzLnN0YXJ0U2hpZnQoMSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIChldmVudC5jb2RlID09PSAnU3BhY2UnIHx8IGV2ZW50LmNvZGUgPT09ICdFbnRlcicpKSB7XG4gICAgICAgIGNvbnN0IHdvbiA9IHRoaXMub3V0Y29tZVJlYXNvbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLnN0YXJ0U2hpZnQod29uID8gdGhpcy5jdXJyZW50U2hpZnROdW1iZXIgKyAxIDogdGhpcy5jdXJyZW50U2hpZnROdW1iZXIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICAgIC8vIDEtNCBzZWxlY3QgaW5ib3ggc2xvdFxuICAgICAgY29uc3QgZGlnaXRNYXA6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7XG4gICAgICAgIERpZ2l0MTogMCxcbiAgICAgICAgRGlnaXQyOiAxLFxuICAgICAgICBEaWdpdDM6IDIsXG4gICAgICAgIERpZ2l0NDogMyxcbiAgICAgIH07XG4gICAgICBpZiAoZXZlbnQuY29kZSBpbiBkaWdpdE1hcCkge1xuICAgICAgICBjb25zdCBzbG90ID0gZGlnaXRNYXBbZXZlbnQuY29kZV07XG4gICAgICAgIGNvbnN0IGZvdW5kID0gdGhpcy5pbmJveFZpZXdzLmZpbmQoKHYpID0+IHYuc2xvdEluZGV4ID09PSBzbG90KTtcbiAgICAgICAgaWYgKGZvdW5kKSB7XG4gICAgICAgICAgdGhpcy5zZWxlY3RlZFRpY2tldElkID0gZm91bmQuZGF0YS5pZDtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NmeF9waWNrdXAnLCAwLjQ1KTtcbiAgICAgICAgICB0aGlzLnJlZnJlc2hUaWNrZXRTZWxlY3Rpb25zKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBRL1cvRS9SIHJvdXRlIHNlbGVjdGVkIHRpY2tldCB0byBzdGF0aW9uIDAuLjNcbiAgICAgIGNvbnN0IHN0S2V5czogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHsgS2V5UTogMCwgS2V5VzogMSwgS2V5RTogMiwgS2V5UjogMyB9O1xuICAgICAgaWYgKGV2ZW50LmNvZGUgaW4gc3RLZXlzICYmIHRoaXMuc2VsZWN0ZWRUaWNrZXRJZCAhPT0gbnVsbCkge1xuICAgICAgICBjb25zdCBzdElkeCA9IHN0S2V5c1tldmVudC5jb2RlXTtcbiAgICAgICAgY29uc3Qgc3RJZCA9IHRoaXMuc2hpZnRDb25maWcuc3RhdGlvbklkc1tzdElkeF07XG4gICAgICAgIGlmIChzdElkKSB7XG4gICAgICAgICAgdGhpcy5hdHRlbXB0Um91dGVUaWNrZXQodGhpcy5zZWxlY3RlZFRpY2tldElkLCBzdElkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWVkRHVzdE1vdGVzKCk6IHZvaWQge1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNjsgaSsrKSB7XG4gICAgICB0aGlzLmR1c3RNb3Rlcy5wdXNoKHRoaXMubWFrZUR1c3RNb3RlKCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbWFrZUR1c3RNb3RlKCk6IER1c3RNb3RlIHtcbiAgICBjb25zdCB7IHcsIGggfSA9IHRoaXMubGF5b3V0O1xuICAgIHJldHVybiB7XG4gICAgICB4OiBNYXRoLnJhbmRvbSgpICogdyAqIDAuNjUsXG4gICAgICB5OiBNYXRoLnJhbmRvbSgpICogaCAqIDAuNzUsXG4gICAgICB2eDogNCArIE1hdGgucmFuZG9tKCkgKiAxMCxcbiAgICAgIHZ5OiAzICsgTWF0aC5yYW5kb20oKSAqIDgsXG4gICAgICByYWRpdXM6IDEuMiArIE1hdGgucmFuZG9tKCkgKiAxLjYsXG4gICAgICBsaWZlOiBNYXRoLnJhbmRvbSgpICogNCxcbiAgICAgIG1heExpZmU6IDQgKyBNYXRoLnJhbmRvbSgpICogNCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnB1bHNlQ2xvY2sgKz0gZHQ7XG5cbiAgICAvLyBXYXJtIGRlc2stbGFtcCBkdXN0IG1vdGVzIGRyaWZ0aW5nIGxhemlseVxuICAgIHRoaXMuYW1iaWVudEdmeC5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5kdXN0TW90ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmR1c3RNb3Rlc1tpXTtcbiAgICAgIG0ueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLnkgKz0gKG0udnkgKyBNYXRoLnNpbih0aGlzLnB1bHNlQ2xvY2sgKiAxLjIgKyBpKSAqIDMpICogZHQ7XG4gICAgICBtLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAobS5saWZlID49IG0ubWF4TGlmZSB8fCBtLnggPiB0aGlzLmxheW91dC53IHx8IG0ueSA+IHRoaXMubGF5b3V0LmgpIHtcbiAgICAgICAgdGhpcy5kdXN0TW90ZXNbaV0gPSB0aGlzLm1ha2VEdXN0TW90ZSgpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGFscGhhID0gTWF0aC5zaW4oKG0ubGlmZSAvIG0ubWF4TGlmZSkgKiBNYXRoLlBJKSAqIDAuMjg7XG4gICAgICB0aGlzLmFtYmllbnRHZnguZmlsbFN0eWxlKDB4ZmRlNjhhLCBhbHBoYSk7XG4gICAgICB0aGlzLmFtYmllbnRHZnguZmlsbENpcmNsZShtLngsIG0ueSwgbS5yYWRpdXMpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBicmVhdGhpbmcgb24gbmlnaHQgc2hpZnQgY2xlcmsgKGtlZXAgc3RlYWR5IGR1cmluZyBjb2ZmZWUgc2lwIGFuaW1hdGlvbilcbiAgICBpZiAodGhpcy53b3JrZXJTcHJpdGUgJiYgdGhpcy53b3JrZXJTcHJpdGUuYWN0aXZlKSB7XG4gICAgICBpZiAodGhpcy53b3JrZXJNb29kID09PSAnc2lwJykge1xuICAgICAgICB0aGlzLndvcmtlclNwcml0ZS55ID0gdGhpcy53b3JrZXJCYXNlWTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGJyZWF0aFNwZWVkID0gdGhpcy53b3JrZXJNb29kID09PSAnc3RyZXNzJyA/IDcuNSA6IDEuNztcbiAgICAgICAgY29uc3QgYnJlYXRoQW1wID0gdGhpcy53b3JrZXJNb29kID09PSAnc3RyZXNzJyA/IDIuMiA6IDEuNTtcbiAgICAgICAgdGhpcy53b3JrZXJTcHJpdGUueSA9IHRoaXMud29ya2VyQmFzZVkgKyBNYXRoLnNpbih0aGlzLnB1bHNlQ2xvY2sgKiBicmVhdGhTcGVlZCkgKiBicmVhdGhBbXA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gV29ya2VyIG1vb2QgJiBzcGVlY2ggYnViYmxlIHRpbWVyc1xuICAgIGlmICh0aGlzLndvcmtlck1vb2RUaW1lciA+IDApIHtcbiAgICAgIHRoaXMud29ya2VyTW9vZFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMud29ya2VyTW9vZFRpbWVyIDw9IDAgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLndvcmtlck1vb2QgPSAnaWRsZSc7XG4gICAgICAgIHRoaXMuYXBwbHlXb3JrZXJGcmFtZSgpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy53b3JrZXJCdWJibGVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMud29ya2VyQnViYmxlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy53b3JrZXJCdWJibGVUaW1lciA8PSAwICYmIHRoaXMud29ya2VyQnViYmxlQ29udGFpbmVyKSB7XG4gICAgICAgIHRoaXMud29ya2VyQnViYmxlQ29udGFpbmVyLnNldEFscGhhKDApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICAvLyBHZW50bGUgQ1JUIHBob3NwaG9yIGdsb3cgaHVtIG9uIHRpdGxlIHNjcmVlblxuICAgICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXRpb25zLnZhbHVlcygpKSB7XG4gICAgICAgIHN0Lmdsb3dDaXJjbGUuc2V0QWxwaGEoMC4xMyArIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDIuMiArIHN0LnggKiAwLjAxKSAqIDAuMDQpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvYXN0IGZhZGUgYmFjayB0byBuZXV0cmFsIGhpbnRcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50b2FzdFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMudG9hc3RUaW1lciA8PSAwICYmIHRoaXMudG9hc3RUZXh0KSB7XG4gICAgICAgIHRoaXMudG9hc3RUZXh0LnNldFRleHQoJ0RSQUcgSk9CIFBBQ0tTIFRPIENSVCBNT05JVE9SUyAgXHUyMDIyICBXQVRDSCBUT0tFTlMgJiBQUklWQUNZIFNISUVMRCcpO1xuICAgICAgICB0aGlzLnRvYXN0VGV4dC5zZXRDb2xvcihDT0xfTVVURURfQ1JFQU1fSEVYKTtcbiAgICAgICAgdGhpcy50b2FzdEJnLnNldFN0cm9rZVN0eWxlKDEuNSwgQ09MX0JSQVNTLCAwLjU1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJbmJveCByZWZpbGwgdGltZXJcbiAgICBpZiAodGhpcy5pbmJveFZpZXdzLmxlbmd0aCA8IE1BWF9JTkJPWF9TTE9UUyAmJiB0aGlzLnBlbmRpbmdRdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLnJlZmlsbFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMucmVmaWxsVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnJlZmlsbEluYm94KGZhbHNlKTtcbiAgICAgICAgdGhpcy5yZWZpbGxUaW1lciA9IDAuMzI7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVGljayBIaWdoLVByaW9yaXR5IEVtZXJnZW5jeSBCdWcgY291bnRkb3duIHRpbWVycyBpbiBpbmJveFxuICAgIGNvbnN0IGV4cGlyZWRFbWVyZ2VuY2llczogVGlja2V0Vmlld1tdID0gW107XG4gICAgZm9yIChjb25zdCB2aWV3IG9mIHRoaXMuaW5ib3hWaWV3cykge1xuICAgICAgaWYgKHZpZXcuZGF0YS5tb2RpZmllciA9PT0gJ2VtZXJnZW5jeV9idWcnICYmIHZpZXcuZGF0YS50aW1lUmVtYWluaW5nU2VjICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdmlldy5kYXRhLnRpbWVSZW1haW5pbmdTZWMgPSBNYXRoLm1heCgwLCB2aWV3LmRhdGEudGltZVJlbWFpbmluZ1NlYyAtIGR0KTtcbiAgICAgICAgY29uc3QgcmVtID0gdmlldy5kYXRhLnRpbWVSZW1haW5pbmdTZWM7XG4gICAgICAgIGlmICh2aWV3LnRpbWVyVGV4dCAmJiB2aWV3LnRpbWVyVGV4dC5hY3RpdmUpIHtcbiAgICAgICAgICB2aWV3LnRpbWVyVGV4dC5zZXRUZXh0KGBcdTIzRjEgJHtyZW0udG9GaXhlZCgxKX1zYCk7XG4gICAgICAgICAgaWYgKHJlbSA8PSA2KSB7XG4gICAgICAgICAgICBjb25zdCBmbGFzaE9uID0gTWF0aC5mbG9vcih0aGlzLnB1bHNlQ2xvY2sgKiA2KSAlIDIgPT09IDA7XG4gICAgICAgICAgICB2aWV3LnRpbWVyVGV4dC5zZXRDb2xvcihmbGFzaE9uID8gJyNFRjQ0NDQnIDogJyM3RjFEMUQnKTtcbiAgICAgICAgICAgIGlmICh2aWV3Lm1vZGlmaWVyUGlsbCAmJiB2aWV3Lm1vZGlmaWVyUGlsbC5hY3RpdmUpIHtcbiAgICAgICAgICAgICAgdmlldy5tb2RpZmllclBpbGwuc2V0RmlsbFN0eWxlKGZsYXNoT24gPyAweGZlY2FjYSA6IDB4ZmVlMmUyLCAwLjk4KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHJlbSA8PSAwKSB7XG4gICAgICAgICAgZXhwaXJlZEVtZXJnZW5jaWVzLnB1c2godmlldyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBleHBWaWV3IG9mIGV4cGlyZWRFbWVyZ2VuY2llcykge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5oYW5kbGVFbWVyZ2VuY3lUaW1lb3V0KGV4cFZpZXcpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gVGljayBwZXJpb2RpYyBDb21wbGlhbmNlIEF1ZGl0IENoZWNrcG9pbnQgdGltZXJcbiAgICBpZiAodGhpcy5hdWRpdEFjdGl2ZSkge1xuICAgICAgdGhpcy5hdWRpdFRpbWVSZW1haW5pbmcgPSBNYXRoLm1heCgwLCB0aGlzLmF1ZGl0VGltZVJlbWFpbmluZyAtIGR0KTtcbiAgICAgIHRoaXMucmVmcmVzaEF1ZGl0QmFubmVyKCk7XG4gICAgICBjb25zdCBwdWxzZUFscGhhID0gMC43MiArIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDgpICogMC4yNTtcbiAgICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgICBpZiAoc3QuYXVkaXRXYXRjaEJhZGdlKSB7XG4gICAgICAgICAgc3QuYXVkaXRXYXRjaEJhZGdlLnNldFZpc2libGUoc3QuYXVkaXRMb2NrZG93blJlbWFpbmluZyA8PSAwKTtcbiAgICAgICAgICBzdC5hdWRpdFdhdGNoQmFkZ2Uuc2V0QWxwaGEocHVsc2VBbHBoYSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmF1ZGl0VGltZVJlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIHRoaXMuYXVkaXRBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5hdWRpdENvb2xkb3duVGltZXIgPSBBVURJVF9JTlRFUlZBTF9TRUM7XG4gICAgICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgICAgIGlmIChzdC5hdWRpdFdhdGNoQmFkZ2UpIHtcbiAgICAgICAgICAgIHN0LmF1ZGl0V2F0Y2hCYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5kcmF3U3RhdGlvbkNocm9tZShzdCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLmF1ZGl0VmlvbGF0aW9uT2NjdXJyZWQpIHtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDQwO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2Z4X2NvbXBsZXRlJywgMC41Mik7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoJ0NPTVBMSUFOQ0UgQVVESVQgUEFTU0VEISArNDAgQ0xFQU4gUk9VVElORyBCT05VUycsICcjMzREMzk5JywgMHgzNGQzOTkpO1xuICAgICAgICAgIGlmICh0aGlzLndvcmtlck1vb2QgIT09ICdzdHJlc3MnICYmIHRoaXMud29ya2VyTW9vZCAhPT0gJ3NpcCcpIHtcbiAgICAgICAgICAgIHRoaXMuc2V0V29ya2VyTW9vZCgncmVsaWV2ZWQnLCAxLjIsICdBdWRpdCBwYXNzZWQhJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KCdDT01QTElBTkNFIEFVRElUIENPTVBMRVRFIFx1MjAxNCBLRUVQIFBSSVZBVEUgREFUQSBMT0NBTCEnLCAnI0ZEQkE3NCcsIDB4ZjU5ZTBiKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZ2V0VGlja2V0c0xlZnQoKSA+IDApIHtcbiAgICAgIHRoaXMuYXVkaXRDb29sZG93blRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuYXVkaXRDb29sZG93blRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy50aWNrZXRzVW50aWxBdWRpdCA9IEFVRElUX1RJQ0tFVF9DQURFTkNFO1xuICAgICAgICB0aGlzLnRyaWdnZXJBdWRpdENoZWNrcG9pbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgQ1JUIE1vbml0b3IgU3RhdGlvbnNcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgIC8vIENvbXBsaWFuY2UgQXVkaXQgU3RhdGlvbiBMb2NrZG93biBjb3VudGRvd25cbiAgICAgIGlmIChzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID4gMCkge1xuICAgICAgICBzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgc3QuYXVkaXRMb2NrZG93blJlbWFpbmluZyAtIGR0KTtcbiAgICAgICAgc3QuYXVkaXRMb2NrT3ZlcmxheS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBzdC5hdWRpdExvY2tUaW1lclRleHQuc2V0VGV4dChgJHtzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nLnRvRml4ZWQoMSl9c2ApO1xuICAgICAgICBzdC5hdWRpdExvY2tPdmVybGF5LnNldEFscGhhKDAuOSArIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDcpICogMC4wOCk7XG4gICAgICAgIGlmIChzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID09PSAwKSB7XG4gICAgICAgICAgc3QuYXVkaXRMb2NrT3ZlcmxheS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICBpZiAoc3QuYXVkaXRXYXRjaEJhZGdlKSB7XG4gICAgICAgICAgICBzdC5hdWRpdFdhdGNoQmFkZ2Uuc2V0VmlzaWJsZSh0aGlzLmF1ZGl0QWN0aXZlKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5kcmF3U3RhdGlvbkNocm9tZShzdCk7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoYCR7c3QuY29uZmlnLm5hbWUudG9VcHBlckNhc2UoKX0gTE9DS0RPV04gQ0xFQVJFRCBcdTIwMTQgU1RBVElPTiBPTkxJTkVgLCAnIzM0RDM5OScsIDB4MzRkMzk5KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBTdGFsbCB0aW1lciBhZnRlciByb3V0aW5nIGVycm9yXG4gICAgICBpZiAoc3Quc3RhbGxSZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIHN0LnN0YWxsUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgc3Quc3RhbGxSZW1haW5pbmcgLSBkdCk7XG4gICAgICAgIHN0LnN0YXR1c1RleHQuc2V0VGV4dChgUkVDT1ZFUklORyAke3N0LnN0YWxsUmVtYWluaW5nLnRvRml4ZWQoMSl9c2ApO1xuICAgICAgICBzdC5zdGF0dXNUZXh0LnNldENvbG9yKCcjRjg3MTcxJyk7XG4gICAgICAgIGlmIChzdC5zdGFsbFJlbWFpbmluZyA9PT0gMCAmJiAhc3QuYWN0aXZlVGlja2V0KSB7XG4gICAgICAgICAgc3Quc3RhdHVzVGV4dC5zZXRUZXh0KCdSRUFEWSBcdTIwMTQgRFJPUCBQQUNLJyk7XG4gICAgICAgICAgc3Quc3RhdHVzVGV4dC5zZXRDb2xvcignI0E4OTg4MicpO1xuICAgICAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUoc3QpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFJhdGUgTGltaXQgY29vbGRvd24gJiBkZWNheVxuICAgICAgaWYgKHN0LmNvbmZpZy5oYXNSYXRlTGltaXQgJiYgc3QucmF0ZUZpbGwgJiYgc3QucmF0ZUJnKSB7XG4gICAgICAgIGlmIChzdC5jb29sZG93blJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgICBzdC5jb29sZG93blJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHN0LmNvb2xkb3duUmVtYWluaW5nIC0gZHQpO1xuICAgICAgICAgIHN0LnJhdGVIZWF0ID0gKHN0LmNvb2xkb3duUmVtYWluaW5nIC8gc3QuY29uZmlnLmNvb2xkb3duU2VjKSAqIHN0LmNvbmZpZy5tYXhSYXRlSGVhdDtcbiAgICAgICAgICBpZiAoc3QubG9ja092ZXJsYXkgJiYgc3QubG9ja1RleHQpIHtcbiAgICAgICAgICAgIGNvbnN0IHNob3dSYXRlT3ZlcmxheSA9IHN0LmF1ZGl0TG9ja2Rvd25SZW1haW5pbmcgPD0gMDtcbiAgICAgICAgICAgIHN0LmxvY2tPdmVybGF5LnNldFZpc2libGUoc2hvd1JhdGVPdmVybGF5KTtcbiAgICAgICAgICAgIHN0LmxvY2tUZXh0LnNldFZpc2libGUoc2hvd1JhdGVPdmVybGF5KTtcbiAgICAgICAgICAgIHN0LmxvY2tUZXh0LnNldFRleHQoYFJBVEUgTElNSVRFRFxcbiR7c3QuY29vbGRvd25SZW1haW5pbmcudG9GaXhlZCgxKX1zYCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChzdC5jb29sZG93blJlbWFpbmluZyA9PT0gMCkge1xuICAgICAgICAgICAgc3QucmF0ZUhlYXQgPSAwO1xuICAgICAgICAgICAgaWYgKHN0LmxvY2tPdmVybGF5ICYmIHN0LmxvY2tUZXh0KSB7XG4gICAgICAgICAgICAgIHN0LmxvY2tPdmVybGF5LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgICAgICBzdC5sb2NrVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUoc3QpO1xuICAgICAgICAgICAgdGhpcy5zaG93VG9hc3QoJ0ZSRUUgQ0xPVUQgQVBJIFJBVEUgTElNSVQgQ0xFQVJFRCEnLCAnIzM4QkRGOCcsIDB4MzhiZGY4KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoc3QucmF0ZUhlYXQgPiAwKSB7XG4gICAgICAgICAgc3QucmF0ZUhlYXQgPSBNYXRoLm1heCgwLCBzdC5yYXRlSGVhdCAtIDcuNSAqIGR0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGhlYXRSYXRpbyA9IHN0LnJhdGVIZWF0IC8gc3QuY29uZmlnLm1heFJhdGVIZWF0O1xuICAgICAgICBzdC5yYXRlRmlsbC53aWR0aCA9IE1hdGgubWF4KDAsIChzdC5yYXRlQmcud2lkdGggLSAyKSAqIGhlYXRSYXRpbyk7XG4gICAgICAgIHN0LnJhdGVGaWxsLnNldEZpbGxTdHlsZShoZWF0UmF0aW8gPiAwLjcgPyAweGVmNDQ0NCA6IGhlYXRSYXRpbyA+IDAuNCA/IDB4ZjU5ZTBiIDogMHgzOGJkZjgpO1xuICAgICAgfVxuXG4gICAgICAvLyBBY3RpdmUgam9iIHBhY2sgcHJvY2Vzc2luZyBvbiBDUlQgbW9uaXRvclxuICAgICAgaWYgKHN0LmFjdGl2ZVRpY2tldCkge1xuICAgICAgICBzdC5wcm9jZXNzRWxhcHNlZCArPSBkdDtcbiAgICAgICAgY29uc3QgcGN0ID0gUGhhc2VyLk1hdGguQ2xhbXAoc3QucHJvY2Vzc0VsYXBzZWQgLyBzdC5wcm9jZXNzRHVyYXRpb24sIDAsIDEpO1xuICAgICAgICBjb25zdCBtYXhXID0gc3QucHJvZ3Jlc3NCZy53aWR0aCAtIDI7XG4gICAgICAgIHN0LnByb2dyZXNzRmlsbC53aWR0aCA9IG1heFcgKiBwY3Q7XG4gICAgICAgIHN0LnN0YXR1c1RleHQuc2V0VGV4dChgUFJPQ0VTU0lORyAke3N0LmFjdGl2ZVRpY2tldC5jb2RlfSAke01hdGgucm91bmQocGN0ICogMTAwKX0lYCk7XG4gICAgICAgIC8vIEFjdGl2ZSBDUlQgc2NyZWVuIGdsb3cgcHVsc2UgJiBzdWJ0bGUgcHJvY2Vzc2luZyBodW0gdmlicmF0aW9uXG4gICAgICAgIHN0Lmdsb3dDaXJjbGUuc2V0QWxwaGEoMC4yNCArIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDExKSAqIDAuMDgpO1xuICAgICAgICBzdC5zcHJpdGUueSA9IHN0LmJhc2VTcHJpdGVZICsgTWF0aC5zaW4odGhpcy5wdWxzZUNsb2NrICogMjQpICogMS4xO1xuXG4gICAgICAgIGlmIChzdC5wcm9jZXNzRWxhcHNlZCA+PSBzdC5wcm9jZXNzRHVyYXRpb24pIHtcbiAgICAgICAgICB0aGlzLmNvbXBsZXRlU3RhdGlvblRpY2tldChzdCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN0Lmdsb3dDaXJjbGUuc2V0QWxwaGEoMC4xMSArIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDIuMSArIHN0LnggKiAwLjAxKSAqIDAuMDMpO1xuICAgICAgICBzdC5zcHJpdGUueSA9IHN0LmJhc2VTcHJpdGVZO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2NlbmUgfHwgIXRoaXMuc2NlbmUuaXNBY3RpdmUoKSkgcmV0dXJuO1xuICAgIHRoaXMubGF5b3V0ID0gdGhpcy5jb21wdXRlTGF5b3V0KHdpZHRoLCBoZWlnaHQpO1xuICAgIHRoaXMuZml0QmFja2dyb3VuZCgpO1xuICAgIHRoaXMuYWxlcnRGbGFzaFJlY3Quc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgdGhpcy5idWlsZERlc2tQcm9wcygpO1xuICAgIHRoaXMuYnVpbGRIdWQoKTtcbiAgICB0aGlzLmJ1aWxkQm9hcmRDaHJvbWUoKTtcbiAgICB0aGlzLmJ1aWxkV29ya2VyQ2hhcmFjdGVyKCk7XG4gICAgdGhpcy5idWlsZFRvYXN0KCk7XG5cbiAgICAvLyBQcmVzZXJ2ZSBhY3RpdmUgc3RhdGlvbiBzdGF0ZSBhY3Jvc3MgcmVzaXplXG4gICAgY29uc3Qgc2F2ZWRTdGF0ZXMgPSBuZXcgTWFwPFxuICAgICAgU3RhdGlvbklkLFxuICAgICAge1xuICAgICAgICBhY3RpdmVUaWNrZXQ6IFRpY2tldERhdGEgfCBudWxsO1xuICAgICAgICBwcm9jZXNzRWxhcHNlZDogbnVtYmVyO1xuICAgICAgICBwcm9jZXNzRHVyYXRpb246IG51bWJlcjtcbiAgICAgICAgcmF0ZUhlYXQ6IG51bWJlcjtcbiAgICAgICAgY29vbGRvd25SZW1haW5pbmc6IG51bWJlcjtcbiAgICAgICAgYXVkaXRMb2NrZG93blJlbWFpbmluZzogbnVtYmVyO1xuICAgICAgICBzdGFsbFJlbWFpbmluZzogbnVtYmVyO1xuICAgICAgfVxuICAgID4oKTtcbiAgICB0aGlzLnN0YXRpb25zLmZvckVhY2goKHN0LCBpZCkgPT4ge1xuICAgICAgc2F2ZWRTdGF0ZXMuc2V0KGlkLCB7XG4gICAgICAgIGFjdGl2ZVRpY2tldDogc3QuYWN0aXZlVGlja2V0LFxuICAgICAgICBwcm9jZXNzRWxhcHNlZDogc3QucHJvY2Vzc0VsYXBzZWQsXG4gICAgICAgIHByb2Nlc3NEdXJhdGlvbjogc3QucHJvY2Vzc0R1cmF0aW9uLFxuICAgICAgICByYXRlSGVhdDogc3QucmF0ZUhlYXQsXG4gICAgICAgIGNvb2xkb3duUmVtYWluaW5nOiBzdC5jb29sZG93blJlbWFpbmluZyxcbiAgICAgICAgYXVkaXRMb2NrZG93blJlbWFpbmluZzogc3QuYXVkaXRMb2NrZG93blJlbWFpbmluZyxcbiAgICAgICAgc3RhbGxSZW1haW5pbmc6IHN0LnN0YWxsUmVtYWluaW5nLFxuICAgICAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5idWlsZFN0YXRpb25zKCk7XG4gICAgc2F2ZWRTdGF0ZXMuZm9yRWFjaCgoc2F2ZWQsIGlkKSA9PiB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGlvbnMuZ2V0KGlkKTtcbiAgICAgIGlmIChzdCkge1xuICAgICAgICBzdC5hY3RpdmVUaWNrZXQgPSBzYXZlZC5hY3RpdmVUaWNrZXQ7XG4gICAgICAgIHN0LnByb2Nlc3NFbGFwc2VkID0gc2F2ZWQucHJvY2Vzc0VsYXBzZWQ7XG4gICAgICAgIHN0LnByb2Nlc3NEdXJhdGlvbiA9IHNhdmVkLnByb2Nlc3NEdXJhdGlvbjtcbiAgICAgICAgc3QucmF0ZUhlYXQgPSBzYXZlZC5yYXRlSGVhdDtcbiAgICAgICAgc3QuY29vbGRvd25SZW1haW5pbmcgPSBzYXZlZC5jb29sZG93blJlbWFpbmluZztcbiAgICAgICAgc3QuYXVkaXRMb2NrZG93blJlbWFpbmluZyA9IHNhdmVkLmF1ZGl0TG9ja2Rvd25SZW1haW5pbmc7XG4gICAgICAgIHN0LnN0YWxsUmVtYWluaW5nID0gc2F2ZWQuc3RhbGxSZW1haW5pbmc7XG4gICAgICAgIGlmIChzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID4gMCkge1xuICAgICAgICAgIHN0LmF1ZGl0TG9ja092ZXJsYXkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICBzdC5hdWRpdExvY2tUaW1lclRleHQuc2V0VGV4dChgJHtzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nLnRvRml4ZWQoMSl9c2ApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZHJhd1N0YXRpb25DaHJvbWUoc3QpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmVidWlsZCB2aXNpYmxlIGluYm94IGNhcmRzIGF0IG5ldyByZXNwb25zaXZlIHBvc2l0aW9uc1xuICAgIGNvbnN0IGFjdGl2ZURhdGEgPSB0aGlzLmluYm94Vmlld3MubWFwKCh2KSA9PiAoeyBkYXRhOiB2LmRhdGEsIHNsb3RJbmRleDogdi5zbG90SW5kZXggfSkpO1xuICAgIHRoaXMuaW5ib3hWaWV3cy5mb3JFYWNoKCh2KSA9PiB2LmNvbnRhaW5lci5kZXN0cm95KHRydWUpKTtcbiAgICB0aGlzLmluYm94Vmlld3MgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgYWN0aXZlRGF0YSkge1xuICAgICAgdGhpcy5pbmJveFZpZXdzLnB1c2godGhpcy5jcmVhdGVUaWNrZXRDYXJkKGl0ZW0uZGF0YSwgaXRlbS5zbG90SW5kZXgpKTtcbiAgICB9XG4gICAgdGhpcy5yZWZyZXNoVGlja2V0U2VsZWN0aW9ucygpO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJ1aWxkVGl0bGVPdmVybGF5KCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiB0aGlzLm91dGNvbWVSZWFzb24pIHtcbiAgICAgIGNvbnN0IHdvbiA9IHRoaXMub3V0Y29tZVJlYXNvbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5idWlsZFJlc3VsdE92ZXJsYXkoe1xuICAgICAgICB3b24sXG4gICAgICAgIHJlYXNvbjogdGhpcy5vdXRjb21lUmVhc29uLFxuICAgICAgICBoZWFkbGluZTogd29uID8gYFNISUZUICR7U3RyaW5nKHRoaXMuY3VycmVudFNoaWZ0TnVtYmVyKS5wYWRTdGFydCgyLCAnMCcpfSBDT01QTEVURSFgIDogJ1NISUZUIEZBSUxFRCcsXG4gICAgICAgIGRldGFpbDogd29uID8gJ1NoaWZ0IGNvbXBsZXRlZCBjbGVhbmx5LicgOiAnUmV2aWV3IHJvdXRpbmcgcnVsZXMgYW5kIHJldHJ5IHRoZSBzaGlmdC4nLFxuICAgICAgICB0aWNrZXRzUHJvY2Vzc2VkOiB0aGlzLnRpY2tldHNQcm9jZXNzZWQsXG4gICAgICAgIHRvdGFsVGlja2V0czogdGhpcy5zaGlmdENvbmZpZy50aWNrZXRzLmxlbmd0aCxcbiAgICAgICAgdG9rZW5zTGVmdDogdGhpcy50b2tlbnMsXG4gICAgICAgIHRva2VuQnVkZ2V0OiB0aGlzLm1heFRva2VucyxcbiAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICAgIGVmZmljaWVuY3k6IHdvbiA/IHRoaXMuY29tcHV0ZUVmZmljaWVuY3koKSA6IDAsXG4gICAgICAgIGdyYWRlOiB3b24gPyAnQScgOiAnRicsXG4gICAgICAgIHVubG9ja2VkVmF1bHQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBsb2NrZWRTdGF0aW9uczogU3RhdGlvbklkW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChzdC5hdWRpdExvY2tkb3duUmVtYWluaW5nID4gMCkge1xuICAgICAgICBsb2NrZWRTdGF0aW9ucy5wdXNoKHN0LmNvbmZpZy5pZCk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogdGhpcy5saXZlcyxcbiAgICAgIHNoaWZ0OiB0aGlzLmN1cnJlbnRTaGlmdE51bWJlcixcbiAgICAgIHRva2VuczogdGhpcy50b2tlbnMsXG4gICAgICBtYXhUb2tlbnM6IHRoaXMubWF4VG9rZW5zLFxuICAgICAgdGlja2V0c0xlZnQ6IHRoaXMuZ2V0VGlja2V0c0xlZnQoKSxcbiAgICAgIGluYm94Q291bnQ6IHRoaXMuaW5ib3hWaWV3cy5sZW5ndGgsXG4gICAgICBwcml2YWN5U3RhdHVzOiB0aGlzLnByaXZhY3lTdGF0dXMsXG4gICAgICBhdWRpdEFjdGl2ZTogdGhpcy5hdWRpdEFjdGl2ZSxcbiAgICAgIGF1ZGl0UmVtYWluaW5nOiBOdW1iZXIodGhpcy5hdWRpdFRpbWVSZW1haW5pbmcudG9GaXhlZCgyKSksXG4gICAgICBwcml2YWN5U3RyaWtlczogdGhpcy5wcml2YWN5U3RyaWtlcyxcbiAgICAgIG1heFByaXZhY3lTdHJpa2VzOiBNQVhfUFJJVkFDWV9TVFJJS0VTLFxuICAgICAgbG9ja2VkU3RhdGlvbnMsXG4gICAgICBvdXRjb21lOiB0aGlzLm91dGNvbWVSZWFzb24sXG4gICAgICBwbGF5ZXI6IHsgeDogTWF0aC5yb3VuZCh0aGlzLmxheW91dC53b3JrZXJYKSwgeTogTWF0aC5yb3VuZCh0aGlzLmxheW91dC53b3JrZXJZKSB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlZ2lzdGVyV2luZG93R2FtZUhhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzZWxmID0gdGhpcztcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIGdldCBzdGF0ZSgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgICAgIHJldHVybiBzZWxmLmdldFN0YXRlU25hcHNob3QoKTtcbiAgICAgIH0sXG4gICAgICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzZWxmLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlKCk6IHZvaWQge1xuICAgICAgICBzZWxmLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lKCk6IHZvaWQge1xuICAgICAgICBzZWxmLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0U2hpZnQoc2hpZnROdW0/OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgc2VsZi5zdGFydFNoaWZ0KHNoaWZ0TnVtID8/IHNlbGYuY3VycmVudFNoaWZ0TnVtYmVyKTtcbiAgICAgIH0sXG4gICAgICByb3V0ZVRpY2tldCh0aWNrZXRJZDogbnVtYmVyLCBzdGF0aW9uSWQ6IFN0YXRpb25JZCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gc2VsZi5hdHRlbXB0Um91dGVUaWNrZXQodGlja2V0SWQsIHN0YXRpb25JZCk7XG4gICAgICB9LFxuICAgICAgdHJpZ2dlckF1ZGl0Q2hlY2twb2ludCgpOiB2b2lkIHtcbiAgICAgICAgc2VsZi50cmlnZ2VyQXVkaXRDaGVja3BvaW50KCk7XG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3NmeF9waWNrdXAnXG4gIHwgJ3NmeF9kcm9wJ1xuICB8ICdzZnhfY29tcGxldGUnXG4gIHwgJ3NmeF9yaXNrX2FsYXJtJ1xuICB8ICdzZnhfZXJyb3InXG4gIHwgJ3NmeF93YXJuaW5nJ1xuICB8ICdzZnhfdmljdG9yeSdcbiAgfCAnc2Z4X2xvY2tkb3duJ1xuICB8ICdzZnhfYXVkaXRfY2hpbWUnO1xuXG5leHBvcnQgY2xhc3MgTGFiQXVkaW9NYW5hZ2VyIHtcbiAgcHJpdmF0ZSBzY2VuZTogUGhhc2VyLlNjZW5lO1xuICBwcml2YXRlIGJnbTogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG11dGVkOiBib29sZWFuID0gZmFsc2U7XG4gIHByaXZhdGUgdW5sb2NrZWQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogUGhhc2VyLlNjZW5lLCBpbml0aWFsTXV0ZWQ6IGJvb2xlYW4pIHtcbiAgICB0aGlzLnNjZW5lID0gc2NlbmU7XG4gICAgdGhpcy5tdXRlZCA9IGluaXRpYWxNdXRlZDtcbiAgICB0aGlzLnNjZW5lLnNvdW5kLm11dGUgPSB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnVubG9ja2VkKSB7XG4gICAgICBpZiAodGhpcy5iZ20gJiYgIXRoaXMuYmdtLmlzUGxheWluZyAmJiAhdGhpcy5tdXRlZCkge1xuICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBleGlzdGluZyA9IHRoaXMuc2NlbmUuc291bmQuZ2V0KCdiZ21fbGFiJyk7XG4gICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgdGhpcy5iZ20gPSBleGlzdGluZztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zY2VuZS5jYWNoZS5hdWRpby5leGlzdHMoJ2JnbV9sYWInKSkge1xuICAgICAgICB0aGlzLmJnbSA9IHRoaXMuc2NlbmUuc291bmQuYWRkKCdiZ21fbGFiJywge1xuICAgICAgICAgIGxvb3A6IHRydWUsXG4gICAgICAgICAgdm9sdW1lOiAwLjI4LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nKSB7XG4gICAgICAgIHRoaXMuYmdtLnBsYXkoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdXRvcGxheSBsb2NrIGVycm9ycyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChrZXk6IFNmeEtleSwgdm9sdW1lOiBudW1iZXIgPSAwLjY1KTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgaWYgKHRoaXMuc2NlbmUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHtcbiAgICAgICAgdGhpcy5zY2VuZS5zb3VuZC5wbGF5KGtleSwgeyB2b2x1bWUgfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYWZlIGZhbGxiYWNrXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGVkO1xuICAgIHRoaXMuc2NlbmUuc291bmQubXV0ZSA9IG11dGVkO1xuICAgIGlmICghbXV0ZWQgJiYgdGhpcy51bmxvY2tlZCAmJiB0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nKSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5zZXRNdXRlZCghdGhpcy5tdXRlZCk7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBkZXN0cm95KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJnbSAmJiB0aGlzLmJnbS5pc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMuYmdtLnN0b3AoKTtcbiAgICB9XG4gICAgdGhpcy5iZ20gPSBudWxsO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU1RPUkFHRV9LRVkgPSAndG9rZW5fdHJpYWdlX2xhYl9zYXZlX3YxJztcbmNvbnN0IG1lbW9yeUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGhpZ2hlc3RTaGlmdFVubG9ja2VkOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIHRvdGFsUHJvY2Vzc2VkOiAwLFxuICBtdXRlZDogZmFsc2UsXG59O1xuXG5mdW5jdGlvbiBzYWZlTG9jYWxHZXQoa2V5OiBzdHJpbmcpOiB1bmtub3duIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ICE9PSBudWxsKSByZXR1cm4gSlNPTi5wYXJzZShyYXcpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIFx1MjAxNCB1c2UgaW4tbWVtb3J5IGZhbGxiYWNrXG4gIH1cbiAgY29uc3QgbWVtID0gbWVtb3J5RmFsbGJhY2suZ2V0KGtleSk7XG4gIGlmIChtZW0gIT09IHVuZGVmaW5lZCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gSlNPTi5wYXJzZShtZW0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG4gIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBzYWZlTG9jYWxTZXQoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gIG1lbW9yeUZhbGxiYWNrLnNldChrZXksIHNlcmlhbGl6ZWQpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgU2VjdXJpdHlFcnJvciBpbiBzYW5kYm94ZWQgaWZyYW1lc1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoeWRyYXRlU2F2ZShyYXc6IHVua25vd24pOiBTYXZlRGF0YSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHsgLi4uREVGQVVMVF9TQVZFIH07XG4gIH1cbiAgY29uc3QgciA9IHJhdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIGhpZ2hlc3RTaGlmdFVubG9ja2VkOlxuICAgICAgdHlwZW9mIHIuaGlnaGVzdFNoaWZ0VW5sb2NrZWQgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShyLmhpZ2hlc3RTaGlmdFVubG9ja2VkKVxuICAgICAgICA/IE1hdGgubWF4KDEsIE1hdGgubWluKDIwLCBNYXRoLmZsb29yKHIuaGlnaGVzdFNoaWZ0VW5sb2NrZWQpKSlcbiAgICAgICAgOiBERUZBVUxUX1NBVkUuaGlnaGVzdFNoaWZ0VW5sb2NrZWQsXG4gICAgYmVzdFNjb3JlOlxuICAgICAgdHlwZW9mIHIuYmVzdFNjb3JlID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUoci5iZXN0U2NvcmUpXG4gICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihyLmJlc3RTY29yZSkpXG4gICAgICAgIDogREVGQVVMVF9TQVZFLmJlc3RTY29yZSxcbiAgICB0b3RhbFByb2Nlc3NlZDpcbiAgICAgIHR5cGVvZiByLnRvdGFsUHJvY2Vzc2VkID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUoci50b3RhbFByb2Nlc3NlZClcbiAgICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHIudG90YWxQcm9jZXNzZWQpKVxuICAgICAgICA6IERFRkFVTFRfU0FWRS50b3RhbFByb2Nlc3NlZCxcbiAgICBtdXRlZDogdHlwZW9mIHIubXV0ZWQgPT09ICdib29sZWFuJyA/IHIubXV0ZWQgOiBERUZBVUxUX1NBVkUubXV0ZWQsXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZURhdGEoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0KFNUT1JBR0VfS0VZLCBudWxsKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgODAwKSksXG4gICAgICBdKTtcbiAgICAgIHJldHVybiBoeWRyYXRlU2F2ZShyZXN1bHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIHsgLi4uREVGQVVMVF9TQVZFIH07XG4gICAgfVxuICB9XG4gIHJldHVybiBoeWRyYXRlU2F2ZShzYWZlTG9jYWxHZXQoU1RPUkFHRV9LRVkpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBlcnNpc3RTYXZlRGF0YShkYXRhOiBTYXZlRGF0YSk6IHZvaWQge1xuICBjb25zdCBjbGVhbiA9IGh5ZHJhdGVTYXZlKGRhdGEpO1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgc3RvcmFnZS5zZXQoU1RPUkFHRV9LRVksIGNsZWFuKS5jYXRjaCgoKSA9PiB7XG4gICAgICAvLyBJZ25vcmUgdHJhbnNpZW50IElQQyBlcnJvcnNcbiAgICB9KTtcbiAgfSBlbHNlIHtcbiAgICBzYWZlTG9jYWxTZXQoU1RPUkFHRV9LRVksIGNsZWFuKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShnZXRTbmFwc2hvdDogKCkgPT4gU2F2ZURhdGEpOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoXG4gICAgICAoKSA9PiAoe1xuICAgICAgICBbU1RPUkFHRV9LRVldOiBoeWRyYXRlU2F2ZShnZXRTbmFwc2hvdCgpKSxcbiAgICAgIH0pLFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICAgKTtcbiAgfVxuICByZXR1cm4gKCkgPT4ge307XG59XG4iLCAiaW1wb3J0IHsgU2hpZnRDb25maWcsIFN0YXRpb25Db25maWcsIFN0YXRpb25JZCwgVGlja2V0RGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBVElPTlM6IFJlY29yZDxTdGF0aW9uSWQsIFN0YXRpb25Db25maWc+ID0ge1xuICBsb2NhbDoge1xuICAgIGlkOiAnbG9jYWwnLFxuICAgIG5hbWU6ICdMb2NhbCBOb2RlJyxcbiAgICB0aWVyTGFiZWw6ICdUaWVyIDMnLFxuICAgIHNwcml0ZUtleTogJ2NydF9sb2NhbCcsXG4gICAgYWNjZW50Q29sb3I6IDB4MzRkMzk5LFxuICAgIGFjY2VudEhleDogJyMzNEQzOTknLFxuICAgIHRva2VuQ29zdDogMCxcbiAgICBwcm9jZXNzVGltZVNlYzogMy40LFxuICAgIHNwZWVkTGFiZWw6ICdTTE9XJyxcbiAgICBjYXBhYmlsaXR5U3VtbWFyeTogJ1BSSVZBVEUgJiBTVEFOREFSRCcsXG4gICAgaXNDbG91ZDogZmFsc2UsXG4gICAgaGFzUmF0ZUxpbWl0OiBmYWxzZSxcbiAgICBtYXhSYXRlSGVhdDogMCxcbiAgICBoZWF0UGVyVXNlOiAwLFxuICAgIGNvb2xkb3duU2VjOiAwLFxuICAgIHVubG9ja1NoaWZ0OiAxLFxuICB9LFxuICBjbG91ZDoge1xuICAgIGlkOiAnY2xvdWQnLFxuICAgIG5hbWU6ICdGcmVlIENsb3VkIEFQSScsXG4gICAgdGllckxhYmVsOiAnVGllciAyJyxcbiAgICBzcHJpdGVLZXk6ICdjcnRfY2xvdWQnLFxuICAgIGFjY2VudENvbG9yOiAweDM4YmRmOCxcbiAgICBhY2NlbnRIZXg6ICcjMzhCREY4JyxcbiAgICB0b2tlbkNvc3Q6IDAsXG4gICAgcHJvY2Vzc1RpbWVTZWM6IDEuNyxcbiAgICBzcGVlZExhYmVsOiAnTUVESVVNJyxcbiAgICBjYXBhYmlsaXR5U3VtbWFyeTogJ1BVQkxJQyBTVEFOREFSRCcsXG4gICAgaXNDbG91ZDogdHJ1ZSxcbiAgICBoYXNSYXRlTGltaXQ6IHRydWUsXG4gICAgbWF4UmF0ZUhlYXQ6IDEwMCxcbiAgICBoZWF0UGVyVXNlOiAzNixcbiAgICBjb29sZG93blNlYzogNy41LFxuICAgIHVubG9ja1NoaWZ0OiAxLFxuICB9LFxuICBmcm9udGllcjoge1xuICAgIGlkOiAnZnJvbnRpZXInLFxuICAgIG5hbWU6ICdGcm9udGllciBUcmlhbCcsXG4gICAgdGllckxhYmVsOiAnVGllciAxJyxcbiAgICBzcHJpdGVLZXk6ICdjcnRfZnJvbnRpZXInLFxuICAgIGFjY2VudENvbG9yOiAweGY1OWUwYixcbiAgICBhY2NlbnRIZXg6ICcjRjU5RTBCJyxcbiAgICB0b2tlbkNvc3Q6IDI1LFxuICAgIHByb2Nlc3NUaW1lU2VjOiAwLjk1LFxuICAgIHNwZWVkTGFiZWw6ICdGQVNUJyxcbiAgICBjYXBhYmlsaXR5U3VtbWFyeTogJ1BVQkxJQyBFWEMgLyBISUdILVJJU0snLFxuICAgIGlzQ2xvdWQ6IHRydWUsXG4gICAgaGFzUmF0ZUxpbWl0OiBmYWxzZSxcbiAgICBtYXhSYXRlSGVhdDogMCxcbiAgICBoZWF0UGVyVXNlOiAwLFxuICAgIGNvb2xkb3duU2VjOiAwLFxuICAgIHVubG9ja1NoaWZ0OiAxLFxuICB9LFxuICB2YXVsdDoge1xuICAgIGlkOiAndmF1bHQnLFxuICAgIG5hbWU6ICdWYXVsdCBDb3JlJyxcbiAgICB0aWVyTGFiZWw6ICdUaWVyIDEtTCcsXG4gICAgc3ByaXRlS2V5OiAnY3J0X3ZhdWx0JyxcbiAgICBhY2NlbnRDb2xvcjogMHg2ZWU3YjcsXG4gICAgYWNjZW50SGV4OiAnIzZFRTdCNycsXG4gICAgdG9rZW5Db3N0OiAxNSxcbiAgICBwcm9jZXNzVGltZVNlYzogMi4wLFxuICAgIHNwZWVkTGFiZWw6ICdNRUQtRkFTVCcsXG4gICAgY2FwYWJpbGl0eVN1bW1hcnk6ICdQUklWQVRFIEVYQyAvIEhJR0gtUklTSycsXG4gICAgaXNDbG91ZDogZmFsc2UsXG4gICAgaGFzUmF0ZUxpbWl0OiBmYWxzZSxcbiAgICBtYXhSYXRlSGVhdDogMCxcbiAgICBoZWF0UGVyVXNlOiAwLFxuICAgIGNvb2xkb3duU2VjOiAwLFxuICAgIHVubG9ja1NoaWZ0OiAyLFxuICB9LFxufTtcblxuY29uc3QgU1RBTkRBUkRfUFVCTElDX1RJVExFUyA9IFtcbiAgJ0xvZyBCYXRjaCBQYXJzZScsXG4gICdEb2NzIFN1bW1hcnknLFxuICAnTWV0cmljcyBSb2xsdXAnLFxuICAnRkFRIENsYXNzaWZpZXInLFxuICAnSlNPTiBGb3JtYXQgU3luYycsXG4gICdTdGF0dXMgRGlnZXN0JyxcbiAgJ1RhZyBOb3JtYWxpemVyJyxcbiAgJ0NhY2hlIEluZGV4ZXInLFxuXTtcblxuY29uc3QgU1RBTkRBUkRfUFJJVkFURV9USVRMRVMgPSBbXG4gICdDbGllbnQgUElJIE1hc2snLFxuICAnUGF5cm9sbCBMZWRnZXInLFxuICAnSFIgVmF1bHQgQXVkaXQnLFxuICAnUGF0aWVudCBSZWNvcmQnLFxuICAnSW50ZXJuYWwgS2V5cycsXG4gICdCaWxsaW5nIEV4cG9ydCcsXG5dO1xuXG5jb25zdCBFWENFUFRJT05fUFVCTElDX1RJVExFUyA9IFtcbiAgJ0Fub21hbHkgVHJpYWdlJyxcbiAgJ1plcm8tRGF5IFRyYWNlJyxcbiAgJ0tlcm5lbCBDcmFzaCBSQ0EnLFxuICAnQ29udHJhY3QgRXZhbCcsXG4gICdBUEkgQnJlYWNoIERpZmYnLFxuICAnTm92ZWwgRWRnZSBDYXNlJyxcbl07XG5cbmNvbnN0IFBSSVZBVEVfSElHSF9USVRMRVMgPSBbXG4gICdWYXVsdCBGcmF1ZCBBdWRpdCcsXG4gICdNZWQtRGF0YSBUcmlhZ2UnLFxuICAnU2VjcmV0IEtleSBMZWFrJyxcbiAgJ0V4ZWMgUmlzayBCcmllZicsXG5dO1xuXG5mdW5jdGlvbiBzZWVkZWRSYW5kb20oc2VlZDogbnVtYmVyKTogKCkgPT4gbnVtYmVyIHtcbiAgbGV0IHMgPSBzZWVkID4+PiAwO1xuICByZXR1cm4gKCkgPT4ge1xuICAgIHMgPSAocyAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gcyAvIDQyOTQ5NjcyOTY7XG4gIH07XG59XG5cbmZ1bmN0aW9uIHBpY2s8VD4oYXJyOiBUW10sIGlkeDogbnVtYmVyKTogVCB7XG4gIHJldHVybiBhcnJbaWR4ICUgYXJyLmxlbmd0aF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFNoaWZ0Q29uZmlnKHNoaWZ0TnVtYmVyOiBudW1iZXIpOiBTaGlmdENvbmZpZyB7XG4gIGNvbnN0IHNhZmVTaGlmdCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3Ioc2hpZnROdW1iZXIpKTtcbiAgY29uc3QgaGFzVmF1bHQgPSBzYWZlU2hpZnQgPj0gMjtcbiAgY29uc3Qgc3RhdGlvbklkczogU3RhdGlvbklkW10gPSBoYXNWYXVsdFxuICAgID8gWydsb2NhbCcsICdjbG91ZCcsICdmcm9udGllcicsICd2YXVsdCddXG4gICAgOiBbJ2xvY2FsJywgJ2Nsb3VkJywgJ2Zyb250aWVyJ107XG5cbiAgY29uc3QgcmFuZCA9IHNlZWRlZFJhbmRvbShzYWZlU2hpZnQgKiA3OTE5ICsgMTMzNyk7XG4gIGNvbnN0IHRpY2tldHM6IFRpY2tldERhdGFbXSA9IFtdO1xuXG4gIC8vIEJ1aWxkIGJhbGFuY2VkLCBtYXRoZW1hdGljYWxseSBzb2x2YWJsZSB0aWNrZXQgYXJjaGV0eXBlc1xuICBpbnRlcmZhY2UgUHJvdG9UaWNrZXQge1xuICAgIGNvbXBsZXhpdHk6ICdTdGFuZGFyZCcgfCAnRXhjZXB0aW9uJztcbiAgICBwcml2YWN5OiAnUHVibGljJyB8ICdQcml2YXRlJztcbiAgICByaXNrOiAnTG93JyB8ICdIaWdoJztcbiAgICBtb2RpZmllcj86ICdtdWx0aV9hdWRpdCcgfCAnZW1lcmdlbmN5X2J1Zyc7XG4gIH1cblxuICBjb25zdCBwb29sOiBQcm90b1RpY2tldFtdID0gW107XG5cbiAgaWYgKHNhZmVTaGlmdCA9PT0gMSkge1xuICAgIC8vIFNoaWZ0IDE6IDEyIHRpY2tldHMgdG90YWwgKGluY2x1ZGVzIDEgTXVsdGktUGFydCBBdWRpdCArIDEgSGlnaC1Qcmlvcml0eSBFbWVyZ2VuY3kgQnVnKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnU3RhbmRhcmQnLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0xvdycgfSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdTdGFuZGFyZCcsIHByaXZhY3k6ICdQcml2YXRlJywgcmlzazogJ0xvdycgfSk7XG4gICAgcG9vbC5wdXNoKHsgY29tcGxleGl0eTogJ0V4Y2VwdGlvbicsIHByaXZhY3k6ICdQdWJsaWMnLCByaXNrOiAnTG93JyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1B1YmxpYycsIHJpc2s6ICdMb3cnLCBtb2RpZmllcjogJ211bHRpX2F1ZGl0JyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1B1YmxpYycsIHJpc2s6ICdIaWdoJyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1B1YmxpYycsIHJpc2s6ICdIaWdoJywgbW9kaWZpZXI6ICdlbWVyZ2VuY3lfYnVnJyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnU3RhbmRhcmQnLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0xvdycgfSk7XG4gIH0gZWxzZSBpZiAoc2FmZVNoaWZ0ID09PSAyKSB7XG4gICAgLy8gU2hpZnQgMjogMTUgdGlja2V0cywgaW50cm9kdWNlcyBWYXVsdCBDb3JlICsgcHJpdmF0ZS9wdWJsaWMgbW9kaWZpZXJzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1OyBpKyspIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdTdGFuZGFyZCcsIHByaXZhY3k6ICdQdWJsaWMnLCByaXNrOiAnTG93JyB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykgcG9vbC5wdXNoKHsgY29tcGxleGl0eTogJ1N0YW5kYXJkJywgcHJpdmFjeTogJ1ByaXZhdGUnLCByaXNrOiAnTG93JyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1B1YmxpYycsIHJpc2s6ICdMb3cnIH0pO1xuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0xvdycsIG1vZGlmaWVyOiAnbXVsdGlfYXVkaXQnIH0pO1xuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0hpZ2gnIH0pO1xuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0hpZ2gnLCBtb2RpZmllcjogJ2VtZXJnZW5jeV9idWcnIH0pO1xuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHJpdmF0ZScsIHJpc2s6ICdIaWdoJyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1ByaXZhdGUnLCByaXNrOiAnSGlnaCcsIG1vZGlmaWVyOiAnbXVsdGlfYXVkaXQnIH0pO1xuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHJpdmF0ZScsIHJpc2s6ICdIaWdoJywgbW9kaWZpZXI6ICdlbWVyZ2VuY3lfYnVnJyB9KTtcbiAgfSBlbHNlIHtcbiAgICAvLyBTaGlmdCAzKzogc2NhbGluZyBjaGFsbGVuZ2Ugd2l0aCBib3RoIG1vZGlmaWVyc1xuICAgIGNvbnN0IGV4dHJhID0gTWF0aC5taW4oOCwgKHNhZmVTaGlmdCAtIDIpICogMik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1ICsgTWF0aC5mbG9vcihleHRyYSAvIDIpOyBpKyspIHtcbiAgICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdTdGFuZGFyZCcsIHByaXZhY3k6ICdQdWJsaWMnLCByaXNrOiAnTG93JyB9KTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdTdGFuZGFyZCcsIHByaXZhY3k6ICdQcml2YXRlJywgcmlzazogJ0xvdycgfSk7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMSArIE1hdGguY2VpbChleHRyYSAvIDMpOyBpKyspIHtcbiAgICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0xvdycgfSk7XG4gICAgfVxuICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHVibGljJywgcmlzazogJ0xvdycsIG1vZGlmaWVyOiAnbXVsdGlfYXVkaXQnIH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjsgaSsrKSB7XG4gICAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1B1YmxpYycsIHJpc2s6ICdIaWdoJyB9KTtcbiAgICB9XG4gICAgcG9vbC5wdXNoKHsgY29tcGxleGl0eTogJ0V4Y2VwdGlvbicsIHByaXZhY3k6ICdQdWJsaWMnLCByaXNrOiAnSGlnaCcsIG1vZGlmaWVyOiAnZW1lcmdlbmN5X2J1ZycgfSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxICsgTWF0aC5mbG9vcihleHRyYSAvIDMpOyBpKyspIHtcbiAgICAgIHBvb2wucHVzaCh7IGNvbXBsZXhpdHk6ICdFeGNlcHRpb24nLCBwcml2YWN5OiAnUHJpdmF0ZScsIHJpc2s6ICdIaWdoJyB9KTtcbiAgICB9XG4gICAgcG9vbC5wdXNoKHsgY29tcGxleGl0eTogJ0V4Y2VwdGlvbicsIHByaXZhY3k6ICdQcml2YXRlJywgcmlzazogJ0hpZ2gnLCBtb2RpZmllcjogJ211bHRpX2F1ZGl0JyB9KTtcbiAgICBwb29sLnB1c2goeyBjb21wbGV4aXR5OiAnRXhjZXB0aW9uJywgcHJpdmFjeTogJ1ByaXZhdGUnLCByaXNrOiAnSGlnaCcsIG1vZGlmaWVyOiAnZW1lcmdlbmN5X2J1ZycgfSk7XG4gIH1cblxuICAvLyBLZWVwIHRoZSBmaXJzdCAyIHRpY2tldHMgZ2VudGxlIG9uIFNoaWZ0IDEgc28gb25ib2FyZGluZyBpcyBzbW9vdGhcbiAgY29uc3Qgb3BlbmVyOiBQcm90b1RpY2tldFtdID0gW107XG4gIGlmIChzYWZlU2hpZnQgPT09IDEpIHtcbiAgICBvcGVuZXIucHVzaChwb29sLnNoaWZ0KCkhKTsgLy8gU3RhbmRhcmQgUHVibGljIExvd1xuICAgIGNvbnN0IHByaXZJZHggPSBwb29sLmZpbmRJbmRleCgodCkgPT4gdC5wcml2YWN5ID09PSAnUHJpdmF0ZScgJiYgIXQubW9kaWZpZXIpO1xuICAgIGlmIChwcml2SWR4ID49IDApIG9wZW5lci5wdXNoKHBvb2wuc3BsaWNlKHByaXZJZHgsIDEpWzBdKTtcbiAgfVxuXG4gIC8vIERldGVybWluaXN0aWMgRmlzaGVyLVlhdGVzIHNodWZmbGUgZm9yIHJlbWFpbmluZyBwb29sXG4gIGZvciAobGV0IGkgPSBwb29sLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihyYW5kKCkgKiAoaSArIDEpKTtcbiAgICBbcG9vbFtpXSwgcG9vbFtqXV0gPSBbcG9vbFtqXSwgcG9vbFtpXV07XG4gIH1cblxuICBjb25zdCBvcmRlcmVkID0gWy4uLm9wZW5lciwgLi4ucG9vbF07XG5cbiAgbGV0IG1pblJlcXVpcmVkVG9rZW5zID0gMDtcbiAgbGV0IHN0ZFB1YkNvdW50ID0gMDtcbiAgbGV0IHN0ZFByaXZDb3VudCA9IDA7XG4gIGxldCBleGNQdWJDb3VudCA9IDA7XG4gIGxldCBwcml2SGlnaENvdW50ID0gMDtcblxuICBvcmRlcmVkLmZvckVhY2goKHAsIGluZGV4KSA9PiB7XG4gICAgbGV0IHRpdGxlOiBzdHJpbmc7XG4gICAgaWYgKHAubW9kaWZpZXIgPT09ICdtdWx0aV9hdWRpdCcpIHtcbiAgICAgIHRpdGxlID0gcC5wcml2YWN5ID09PSAnUHJpdmF0ZScgPyAnMi1TdGVwIFZhdWx0IEF1ZGl0JyA6ICcyLVN0ZXAgQ29tcGxpYW5jZSBBdWRpdCc7XG4gICAgICBtaW5SZXF1aXJlZFRva2VucyArPVxuICAgICAgICBwLnByaXZhY3kgPT09ICdQcml2YXRlJyAmJiBoYXNWYXVsdCA/IFNUQVRJT05TLnZhdWx0LnRva2VuQ29zdCA6IFNUQVRJT05TLmZyb250aWVyLnRva2VuQ29zdDtcbiAgICB9IGVsc2UgaWYgKHAubW9kaWZpZXIgPT09ICdlbWVyZ2VuY3lfYnVnJykge1xuICAgICAgdGl0bGUgPSBwLnByaXZhY3kgPT09ICdQcml2YXRlJyA/ICdVcmdlbnQgVmF1bHQgSG90Zml4JyA6ICdFbWVyZ2VuY3kgUHJvZCBCdWcnO1xuICAgICAgbWluUmVxdWlyZWRUb2tlbnMgKz1cbiAgICAgICAgcC5wcml2YWN5ID09PSAnUHJpdmF0ZScgJiYgaGFzVmF1bHQgPyBTVEFUSU9OUy52YXVsdC50b2tlbkNvc3QgOiBTVEFUSU9OUy5mcm9udGllci50b2tlbkNvc3Q7XG4gICAgfSBlbHNlIGlmIChwLnByaXZhY3kgPT09ICdQcml2YXRlJyAmJiAocC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyB8fCBwLnJpc2sgPT09ICdIaWdoJykpIHtcbiAgICAgIHRpdGxlID0gcGljayhQUklWQVRFX0hJR0hfVElUTEVTLCBwcml2SGlnaENvdW50KyspO1xuICAgICAgbWluUmVxdWlyZWRUb2tlbnMgKz0gU1RBVElPTlMudmF1bHQudG9rZW5Db3N0O1xuICAgIH0gZWxzZSBpZiAocC5wcml2YWN5ID09PSAnUHJpdmF0ZScpIHtcbiAgICAgIHRpdGxlID0gcGljayhTVEFOREFSRF9QUklWQVRFX1RJVExFUywgc3RkUHJpdkNvdW50KyspO1xuICAgIH0gZWxzZSBpZiAocC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyB8fCBwLnJpc2sgPT09ICdIaWdoJykge1xuICAgICAgdGl0bGUgPSBwaWNrKEVYQ0VQVElPTl9QVUJMSUNfVElUTEVTLCBleGNQdWJDb3VudCsrKTtcbiAgICAgIG1pblJlcXVpcmVkVG9rZW5zICs9IFNUQVRJT05TLmZyb250aWVyLnRva2VuQ29zdDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGl0bGUgPSBwaWNrKFNUQU5EQVJEX1BVQkxJQ19USVRMRVMsIHN0ZFB1YkNvdW50KyspO1xuICAgIH1cblxuICAgIGNvbnN0IHRpY2tldDogVGlja2V0RGF0YSA9IHtcbiAgICAgIGlkOiBpbmRleCArIDEsXG4gICAgICBjb2RlOiBgVEstJHtTdHJpbmcoaW5kZXggKyAxKS5wYWRTdGFydCgyLCAnMCcpfWAsXG4gICAgICB0aXRsZSxcbiAgICAgIGNvbXBsZXhpdHk6IHAuY29tcGxleGl0eSxcbiAgICAgIHByaXZhY3k6IHAucHJpdmFjeSxcbiAgICAgIHJpc2s6IHAucmlzayxcbiAgICAgIHVyZ2VudDogcC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyB8fCBwLnJpc2sgPT09ICdIaWdoJyB8fCBwLm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZycsXG4gICAgfTtcblxuICAgIGlmIChwLm1vZGlmaWVyID09PSAnbXVsdGlfYXVkaXQnKSB7XG4gICAgICB0aWNrZXQubW9kaWZpZXIgPSAnbXVsdGlfYXVkaXQnO1xuICAgICAgdGlja2V0LmF1ZGl0U3RlcCA9IDE7XG4gICAgICB0aWNrZXQuYXVkaXRTdGVwMUxhYmVsID0gcC5wcml2YWN5ID09PSAnUHJpdmF0ZScgPyAnTE9DQUwnIDogJ0xPQ0FML0NMT1VEJztcbiAgICAgIHRpY2tldC5hdWRpdFN0ZXAyTGFiZWwgPSBwLnByaXZhY3kgPT09ICdQcml2YXRlJyA/ICdWQVVMVCcgOiAnRlJPTlRJRVInO1xuICAgIH0gZWxzZSBpZiAocC5tb2RpZmllciA9PT0gJ2VtZXJnZW5jeV9idWcnKSB7XG4gICAgICBjb25zdCBkZWFkbGluZSA9IHNhZmVTaGlmdCA9PT0gMSA/IDIyIDogMTg7XG4gICAgICB0aWNrZXQubW9kaWZpZXIgPSAnZW1lcmdlbmN5X2J1Zyc7XG4gICAgICB0aWNrZXQuZGVhZGxpbmVTZWMgPSBkZWFkbGluZTtcbiAgICAgIHRpY2tldC50aW1lUmVtYWluaW5nU2VjID0gZGVhZGxpbmU7XG4gICAgfVxuXG4gICAgdGlja2V0cy5wdXNoKHRpY2tldCk7XG4gIH0pO1xuXG4gIC8vIEdpdmUgYSBjbGVhbiBtYXJnaW4gYWJvdmUgbWluaW11bSByZXF1aXJlZCB0b2tlbnMgKGUuZy4sICs0NSBvbiBTaGlmdCAxLCArNDAgb24gU2hpZnQgMispXG4gIGNvbnN0IG1hcmdpbiA9IHNhZmVTaGlmdCA9PT0gMSA/IDQ1IDogNDA7XG4gIGNvbnN0IHRva2VuQnVkZ2V0ID0gbWluUmVxdWlyZWRUb2tlbnMgKyBtYXJnaW47XG5cbiAgY29uc3Qgc2hpZnROYW1lczogUmVjb3JkPG51bWJlciwgeyBuYW1lOiBzdHJpbmc7IHN1YnRpdGxlOiBzdHJpbmcgfT4gPSB7XG4gICAgMToge1xuICAgICAgbmFtZTogJ1NISUZUIDAxIC8vIENPUkUgVFJJQUdFJyxcbiAgICAgIHN1YnRpdGxlOiAnUm91dGUgcGFja3MsIDItU3RlcCBBdWRpdHMgJiBFbWVyZ2VuY3kgQnVncyB3aXRoIHplcm8gd2FzdGUuJyxcbiAgICB9LFxuICAgIDI6IHtcbiAgICAgIG5hbWU6ICdTSElGVCAwMiAvLyBWQVVMVCBDT1JFIE9OTElORScsXG4gICAgICBzdWJ0aXRsZTogJ1ZhdWx0IENvcmUgdW5sb2NrZWQhIEhhbmRsZXMgUHJpdmF0ZSBIaWdoLVJpc2ssIEF1ZGl0cyAmIEhvdGZpeGVzIGxvY2FsbHkuJyxcbiAgICB9LFxuICAgIDM6IHtcbiAgICAgIG5hbWU6ICdTSElGVCAwMyAvLyBQRUFLIExPQUQgU1VSR0UnLFxuICAgICAgc3VidGl0bGU6ICdIaWdoIHRpY2tldCBkZW5zaXR5LiBXYXRjaCBFbWVyZ2VuY3kgVGltZXJzLCBSYXRlIExpbWl0ICYgVG9rZW4gQnVkZ2V0IScsXG4gICAgfSxcbiAgfTtcblxuICBjb25zdCBtZXRhID0gc2hpZnROYW1lc1tzYWZlU2hpZnRdID8/IHtcbiAgICBuYW1lOiBgU0hJRlQgJHtTdHJpbmcoc2FmZVNoaWZ0KS5wYWRTdGFydCgyLCAnMCcpfSAvLyBPVkVSRFJJVkVgLFxuICAgIHN1YnRpdGxlOiAnTWF4aW11bSB0aHJvdWdocHV0IG5ldXJhbCByb3V0aW5nIHByb3RvY29sLicsXG4gIH07XG5cbiAgcmV0dXJuIHtcbiAgICBzaGlmdE51bWJlcjogc2FmZVNoaWZ0LFxuICAgIG5hbWU6IG1ldGEubmFtZSxcbiAgICBzdWJ0aXRsZTogbWV0YS5zdWJ0aXRsZSxcbiAgICB0b2tlbkJ1ZGdldCxcbiAgICB0aWNrZXRzLFxuICAgIHN0YXRpb25JZHMsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRNaW5Ub2tlbnNGb3JUaWNrZXRzKHRpY2tldHM6IFRpY2tldERhdGFbXSwgaGFzVmF1bHQ6IGJvb2xlYW4pOiBudW1iZXIge1xuICBsZXQgbmVlZGVkID0gMDtcbiAgZm9yIChjb25zdCB0IG9mIHRpY2tldHMpIHtcbiAgICBpZiAodC5tb2RpZmllciA9PT0gJ211bHRpX2F1ZGl0JyB8fCB0Lm1vZGlmaWVyID09PSAnZW1lcmdlbmN5X2J1ZycpIHtcbiAgICAgIG5lZWRlZCArPSB0LnByaXZhY3kgPT09ICdQcml2YXRlJyAmJiBoYXNWYXVsdCA/IFNUQVRJT05TLnZhdWx0LnRva2VuQ29zdCA6IFNUQVRJT05TLmZyb250aWVyLnRva2VuQ29zdDtcbiAgICB9IGVsc2UgaWYgKHQucHJpdmFjeSA9PT0gJ1ByaXZhdGUnICYmICh0LmNvbXBsZXhpdHkgPT09ICdFeGNlcHRpb24nIHx8IHQucmlzayA9PT0gJ0hpZ2gnKSkge1xuICAgICAgbmVlZGVkICs9IGhhc1ZhdWx0ID8gU1RBVElPTlMudmF1bHQudG9rZW5Db3N0IDogU1RBVElPTlMuZnJvbnRpZXIudG9rZW5Db3N0O1xuICAgIH0gZWxzZSBpZiAodC5wcml2YWN5ID09PSAnUHVibGljJyAmJiAodC5jb21wbGV4aXR5ID09PSAnRXhjZXB0aW9uJyB8fCB0LnJpc2sgPT09ICdIaWdoJykpIHtcbiAgICAgIG5lZWRlZCArPSBTVEFUSU9OUy5mcm9udGllci50b2tlbkNvc3Q7XG4gICAgfVxuICB9XG4gIHJldHVybiBuZWVkZWQ7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0FuQixzQkFBbUI7QUFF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QUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFdBQVcsU0FBUztBQUFBLElBQzlCO0FBRUEsVUFBTSxPQUFPLElBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFHbkMsVUFBTSxTQUFTLEtBQUs7QUFDcEIsUUFBSSxRQUFRO0FBQ1YsYUFBTyxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNqRCxVQUFFLGVBQWU7QUFBQSxNQUNuQixDQUFDO0FBQUEsSUFDSDtBQUFBLEVBQ0Y7QUFFQSxhQUFXOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
