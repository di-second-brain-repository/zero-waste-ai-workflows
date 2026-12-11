export type Complexity = 'Standard' | 'Exception';
export type Privacy = 'Public' | 'Private';
export type Risk = 'Low' | 'High';

export type StationId = 'local' | 'cloud' | 'frontier' | 'vault';

export type TicketModifier = 'multi_audit' | 'emergency_bug';

export interface TicketData {
  id: number;
  code: string;
  title: string;
  complexity: Complexity;
  privacy: Privacy;
  risk: Risk;
  urgent: boolean;
  modifier?: TicketModifier;
  auditStep?: 1 | 2;
  auditStep1Label?: string;
  auditStep2Label?: string;
  deadlineSec?: number;
  timeRemainingSec?: number;
}

export interface StationConfig {
  id: StationId;
  name: string;
  tierLabel: string;
  spriteKey: string;
  accentColor: number;
  accentHex: string;
  tokenCost: number;
  processTimeSec: number;
  speedLabel: string;
  capabilitySummary: string;
  isCloud: boolean;
  hasRateLimit: boolean;
  maxRateHeat: number;
  heatPerUse: number;
  cooldownSec: number;
  unlockShift: number;
}

export interface ShiftConfig {
  shiftNumber: number;
  name: string;
  subtitle: string;
  tokenBudget: number;
  tickets: TicketData[];
  stationIds: StationId[];
}

export type GameScreen = 'title' | 'playing' | 'gameover';

export type OutcomeReason =
  | 'victory'
  | 'privacy_breach'
  | 'token_exhaustion'
  | 'high_risk_failure';

export interface GameOutcome {
  won: boolean;
  reason: OutcomeReason;
  headline: string;
  detail: string;
  ticketsProcessed: number;
  totalTickets: number;
  tokensLeft: number;
  tokenBudget: number;
  score: number;
  efficiency: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'F';
  unlockedVault: boolean;
}

export interface SaveData {
  schemaVersion: number;
  highestShiftUnlocked: number;
  bestScore: number;
  totalProcessed: number;
  muted: boolean;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  shift: number;
  tokens: number;
  maxTokens: number;
  ticketsLeft: number;
  inboxCount: number;
  privacyStatus: 'secure' | 'warning' | 'breach';
  auditActive: boolean;
  auditRemaining: number;
  privacyStrikes: number;
  maxPrivacyStrikes: number;
  lockedStations: StationId[];
  outcome: OutcomeReason | null;
  player: { x: number; y: number };
  [key: string]: unknown;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startShift(shiftNum?: number): void;
  routeTicket(ticketId: number, stationId: StationId): boolean;
  triggerAuditCheckpoint(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T>;
        set(key: string, value: unknown): Promise<void>;
        delete(key: string): Promise<void>;
        onAutoSave?: (
          callback: () => Record<string, unknown>,
          options?: { intervalMs?: number }
        ) => () => void;
      };
      gamepad?: {
        setControls?: (config: unknown) => void;
      };
      multiplayer?: unknown;
    };
  }
}
