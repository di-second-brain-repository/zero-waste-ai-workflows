import { ShiftConfig, StationConfig, StationId, TicketData } from './types';

export const STATIONS: Record<StationId, StationConfig> = {
  local: {
    id: 'local',
    name: 'Local Node',
    tierLabel: 'Tier 3',
    spriteKey: 'crt_local',
    accentColor: 0x34d399,
    accentHex: '#34D399',
    tokenCost: 0,
    processTimeSec: 3.4,
    speedLabel: 'SLOW',
    capabilitySummary: 'PRIVATE & STANDARD',
    isCloud: false,
    hasRateLimit: false,
    maxRateHeat: 0,
    heatPerUse: 0,
    cooldownSec: 0,
    unlockShift: 1,
  },
  cloud: {
    id: 'cloud',
    name: 'Free Cloud API',
    tierLabel: 'Tier 2',
    spriteKey: 'crt_cloud',
    accentColor: 0x38bdf8,
    accentHex: '#38BDF8',
    tokenCost: 0,
    processTimeSec: 1.7,
    speedLabel: 'MEDIUM',
    capabilitySummary: 'PUBLIC STANDARD',
    isCloud: true,
    hasRateLimit: true,
    maxRateHeat: 100,
    heatPerUse: 36,
    cooldownSec: 7.5,
    unlockShift: 1,
  },
  frontier: {
    id: 'frontier',
    name: 'Frontier Trial',
    tierLabel: 'Tier 1',
    spriteKey: 'crt_frontier',
    accentColor: 0xf59e0b,
    accentHex: '#F59E0B',
    tokenCost: 25,
    processTimeSec: 0.95,
    speedLabel: 'FAST',
    capabilitySummary: 'PUBLIC EXC / HIGH-RISK',
    isCloud: true,
    hasRateLimit: false,
    maxRateHeat: 0,
    heatPerUse: 0,
    cooldownSec: 0,
    unlockShift: 1,
  },
  vault: {
    id: 'vault',
    name: 'Vault Core',
    tierLabel: 'Tier 1-L',
    spriteKey: 'crt_vault',
    accentColor: 0x6ee7b7,
    accentHex: '#6EE7B7',
    tokenCost: 15,
    processTimeSec: 2.0,
    speedLabel: 'MED-FAST',
    capabilitySummary: 'PRIVATE EXC / HIGH-RISK',
    isCloud: false,
    hasRateLimit: false,
    maxRateHeat: 0,
    heatPerUse: 0,
    cooldownSec: 0,
    unlockShift: 2,
  },
};

const STANDARD_PUBLIC_TITLES = [
  'Log Batch Parse',
  'Docs Summary',
  'Metrics Rollup',
  'FAQ Classifier',
  'JSON Format Sync',
  'Status Digest',
  'Tag Normalizer',
  'Cache Indexer',
];

const STANDARD_PRIVATE_TITLES = [
  'Client PII Mask',
  'Payroll Ledger',
  'HR Vault Audit',
  'Patient Record',
  'Internal Keys',
  'Billing Export',
];

const EXCEPTION_PUBLIC_TITLES = [
  'Anomaly Triage',
  'Zero-Day Trace',
  'Kernel Crash RCA',
  'Contract Eval',
  'API Breach Diff',
  'Novel Edge Case',
];

const PRIVATE_HIGH_TITLES = [
  'Vault Fraud Audit',
  'Med-Data Triage',
  'Secret Key Leak',
  'Exec Risk Brief',
];

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pick<T>(arr: T[], idx: number): T {
  return arr[idx % arr.length];
}

export function buildShiftConfig(shiftNumber: number): ShiftConfig {
  const safeShift = Math.max(1, Math.floor(shiftNumber));
  const hasVault = safeShift >= 2;
  const stationIds: StationId[] = hasVault
    ? ['local', 'cloud', 'frontier', 'vault']
    : ['local', 'cloud', 'frontier'];

  const rand = seededRandom(safeShift * 7919 + 1337);
  const tickets: TicketData[] = [];

  // Build balanced, mathematically solvable ticket archetypes
  interface ProtoTicket {
    complexity: 'Standard' | 'Exception';
    privacy: 'Public' | 'Private';
    risk: 'Low' | 'High';
    modifier?: 'multi_audit' | 'emergency_bug';
  }

  const pool: ProtoTicket[] = [];

  if (safeShift === 1) {
    // Shift 1: 12 tickets total (includes 1 Multi-Part Audit + 1 High-Priority Emergency Bug)
    for (let i = 0; i < 4; i++) pool.push({ complexity: 'Standard', privacy: 'Public', risk: 'Low' });
    for (let i = 0; i < 3; i++) pool.push({ complexity: 'Standard', privacy: 'Private', risk: 'Low' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low', modifier: 'multi_audit' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High', modifier: 'emergency_bug' });
    pool.push({ complexity: 'Standard', privacy: 'Public', risk: 'Low' });
  } else if (safeShift === 2) {
    // Shift 2: 15 tickets, introduces Vault Core + private/public modifiers
    for (let i = 0; i < 5; i++) pool.push({ complexity: 'Standard', privacy: 'Public', risk: 'Low' });
    for (let i = 0; i < 3; i++) pool.push({ complexity: 'Standard', privacy: 'Private', risk: 'Low' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low', modifier: 'multi_audit' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High' });
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High', modifier: 'emergency_bug' });
    pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High' });
    pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High', modifier: 'multi_audit' });
    pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High', modifier: 'emergency_bug' });
  } else {
    // Shift 3+: scaling challenge with both modifiers
    const extra = Math.min(8, (safeShift - 2) * 2);
    for (let i = 0; i < 5 + Math.floor(extra / 2); i++) {
      pool.push({ complexity: 'Standard', privacy: 'Public', risk: 'Low' });
    }
    for (let i = 0; i < 4; i++) {
      pool.push({ complexity: 'Standard', privacy: 'Private', risk: 'Low' });
    }
    for (let i = 0; i < 1 + Math.ceil(extra / 3); i++) {
      pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low' });
    }
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'Low', modifier: 'multi_audit' });
    for (let i = 0; i < 2; i++) {
      pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High' });
    }
    pool.push({ complexity: 'Exception', privacy: 'Public', risk: 'High', modifier: 'emergency_bug' });
    for (let i = 0; i < 1 + Math.floor(extra / 3); i++) {
      pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High' });
    }
    pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High', modifier: 'multi_audit' });
    pool.push({ complexity: 'Exception', privacy: 'Private', risk: 'High', modifier: 'emergency_bug' });
  }

  // Keep the first 2 tickets gentle on Shift 1 so onboarding is smooth
  const opener: ProtoTicket[] = [];
  if (safeShift === 1) {
    opener.push(pool.shift()!); // Standard Public Low
    const privIdx = pool.findIndex((t) => t.privacy === 'Private' && !t.modifier);
    if (privIdx >= 0) opener.push(pool.splice(privIdx, 1)[0]);
  }

  // Deterministic Fisher-Yates shuffle for remaining pool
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
    let title: string;
    if (p.modifier === 'multi_audit') {
      title = p.privacy === 'Private' ? '2-Step Vault Audit' : '2-Step Compliance Audit';
      minRequiredTokens +=
        p.privacy === 'Private' && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
    } else if (p.modifier === 'emergency_bug') {
      title = p.privacy === 'Private' ? 'Urgent Vault Hotfix' : 'Emergency Prod Bug';
      minRequiredTokens +=
        p.privacy === 'Private' && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
    } else if (p.privacy === 'Private' && (p.complexity === 'Exception' || p.risk === 'High')) {
      title = pick(PRIVATE_HIGH_TITLES, privHighCount++);
      minRequiredTokens += STATIONS.vault.tokenCost;
    } else if (p.privacy === 'Private') {
      title = pick(STANDARD_PRIVATE_TITLES, stdPrivCount++);
    } else if (p.complexity === 'Exception' || p.risk === 'High') {
      title = pick(EXCEPTION_PUBLIC_TITLES, excPubCount++);
      minRequiredTokens += STATIONS.frontier.tokenCost;
    } else {
      title = pick(STANDARD_PUBLIC_TITLES, stdPubCount++);
    }

    const ticket: TicketData = {
      id: index + 1,
      code: `TK-${String(index + 1).padStart(2, '0')}`,
      title,
      complexity: p.complexity,
      privacy: p.privacy,
      risk: p.risk,
      urgent: p.complexity === 'Exception' || p.risk === 'High' || p.modifier === 'emergency_bug',
    };

    if (p.modifier === 'multi_audit') {
      ticket.modifier = 'multi_audit';
      ticket.auditStep = 1;
      ticket.auditStep1Label = p.privacy === 'Private' ? 'LOCAL' : 'LOCAL/CLOUD';
      ticket.auditStep2Label = p.privacy === 'Private' ? 'VAULT' : 'FRONTIER';
    } else if (p.modifier === 'emergency_bug') {
      const deadline = safeShift === 1 ? 22 : 18;
      ticket.modifier = 'emergency_bug';
      ticket.deadlineSec = deadline;
      ticket.timeRemainingSec = deadline;
    }

    tickets.push(ticket);
  });

  // Give a clean margin above minimum required tokens (e.g., +45 on Shift 1, +40 on Shift 2+)
  const margin = safeShift === 1 ? 45 : 40;
  const tokenBudget = minRequiredTokens + margin;

  const shiftNames: Record<number, { name: string; subtitle: string }> = {
    1: {
      name: 'SHIFT 01 // CORE TRIAGE',
      subtitle: 'Route packs, 2-Step Audits & Emergency Bugs with zero waste.',
    },
    2: {
      name: 'SHIFT 02 // VAULT CORE ONLINE',
      subtitle: 'Vault Core unlocked! Handles Private High-Risk, Audits & Hotfixes locally.',
    },
    3: {
      name: 'SHIFT 03 // PEAK LOAD SURGE',
      subtitle: 'High ticket density. Watch Emergency Timers, Rate Limit & Token Budget!',
    },
  };

  const meta = shiftNames[safeShift] ?? {
    name: `SHIFT ${String(safeShift).padStart(2, '0')} // OVERDRIVE`,
    subtitle: 'Maximum throughput neural routing protocol.',
  };

  return {
    shiftNumber: safeShift,
    name: meta.name,
    subtitle: meta.subtitle,
    tokenBudget,
    tickets,
    stationIds,
  };
}

export function getMinTokensForTickets(tickets: TicketData[], hasVault: boolean): number {
  let needed = 0;
  for (const t of tickets) {
    if (t.modifier === 'multi_audit' || t.modifier === 'emergency_bug') {
      needed += t.privacy === 'Private' && hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
    } else if (t.privacy === 'Private' && (t.complexity === 'Exception' || t.risk === 'High')) {
      needed += hasVault ? STATIONS.vault.tokenCost : STATIONS.frontier.tokenCost;
    } else if (t.privacy === 'Public' && (t.complexity === 'Exception' || t.risk === 'High')) {
      needed += STATIONS.frontier.tokenCost;
    }
  }
  return needed;
}
