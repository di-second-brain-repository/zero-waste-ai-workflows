import { SaveData } from './types';

const STORAGE_KEY = 'token_triage_lab_save_v1';
const memoryFallback = new Map<string, string>();

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  highestShiftUnlocked: 1,
  bestScore: 0,
  totalProcessed: 0,
  muted: false,
};

function safeLocalGet(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    // Sandboxed iframe — use in-memory fallback
  }
  const mem = memoryFallback.get(key);
  if (mem !== undefined) {
    try {
      return JSON.parse(mem);
    } catch {
      return null;
    }
  }
  return null;
}

function safeLocalSet(key: string, value: unknown): void {
  const serialized = JSON.stringify(value);
  memoryFallback.set(key, serialized);
  try {
    window.localStorage.setItem(key, serialized);
  } catch {
    // Ignore SecurityError in sandboxed iframes
  }
}

export function hydrateSave(raw: unknown): SaveData {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_SAVE };
  }
  const r = raw as Record<string, unknown>;
  return {
    schemaVersion: 1,
    highestShiftUnlocked:
      typeof r.highestShiftUnlocked === 'number' && Number.isFinite(r.highestShiftUnlocked)
        ? Math.max(1, Math.min(20, Math.floor(r.highestShiftUnlocked)))
        : DEFAULT_SAVE.highestShiftUnlocked,
    bestScore:
      typeof r.bestScore === 'number' && Number.isFinite(r.bestScore)
        ? Math.max(0, Math.floor(r.bestScore))
        : DEFAULT_SAVE.bestScore,
    totalProcessed:
      typeof r.totalProcessed === 'number' && Number.isFinite(r.totalProcessed)
        ? Math.max(0, Math.floor(r.totalProcessed))
        : DEFAULT_SAVE.totalProcessed,
    muted: typeof r.muted === 'boolean' ? r.muted : DEFAULT_SAVE.muted,
  };
}

export async function loadSaveData(): Promise<SaveData> {
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      const result = await Promise.race([
        storage.get(STORAGE_KEY, null),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 800)),
      ]);
      return hydrateSave(result);
    } catch {
      return { ...DEFAULT_SAVE };
    }
  }
  return hydrateSave(safeLocalGet(STORAGE_KEY));
}

export function persistSaveData(data: SaveData): void {
  const clean = hydrateSave(data);
  const storage = window.pillowfort?.storage;
  if (storage) {
    storage.set(STORAGE_KEY, clean).catch(() => {
      // Ignore transient IPC errors
    });
  } else {
    safeLocalSet(STORAGE_KEY, clean);
  }
}

export function registerAutoSave(getSnapshot: () => SaveData): () => void {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({
        [STORAGE_KEY]: hydrateSave(getSnapshot()),
      }),
      { intervalMs: 12000 }
    );
  }
  return () => {};
}
