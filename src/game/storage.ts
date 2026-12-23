import type {
  BestRecord,
  Difficulty,
  RecordsMap,
  SavedPreferences,
} from './types';

const RECORDS_KEY = 'eawase_records_v1';
const PREFS_KEY = 'eawase_prefs_v1';

const DEFAULT_PREFS: SavedPreferences = {
  difficulty: 'easy',
  deckTheme: 'illustrated',
  gameMode: 'solo',
  muted: false,
};

export function loadRecords(): RecordsMap {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as RecordsMap;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function saveBestRecord(
  difficulty: Difficulty,
  candidate: {moves: number; timeSeconds: number; score: number}
): {isNewRecord: boolean; records: RecordsMap} {
  const records = loadRecords();
  const existing = records[difficulty];
  const isNewRecord =
    !existing ||
    candidate.score > existing.score ||
    (candidate.score === existing.score && candidate.moves < existing.moves) ||
    (candidate.score === existing.score &&
      candidate.moves === existing.moves &&
      candidate.timeSeconds < existing.timeSeconds);

  if (isNewRecord) {
    const updated: BestRecord = {
      moves: candidate.moves,
      timeSeconds: candidate.timeSeconds,
      score: candidate.score,
      updatedAt: Date.now(),
    };
    records[difficulty] = updated;
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage write errors
    }
  }

  return {isNewRecord, records};
}

export function loadPreferences(): SavedPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SavedPreferences>;
    return {
      difficulty:
        parsed.difficulty === 'easy' ||
        parsed.difficulty === 'medium' ||
        parsed.difficulty === 'hard'
          ? parsed.difficulty
          : DEFAULT_PREFS.difficulty,
      deckTheme:
        parsed.deckTheme === 'illustrated' ||
        parsed.deckTheme === 'botanical' ||
        parsed.deckTheme === 'geometric'
          ? parsed.deckTheme
          : DEFAULT_PREFS.deckTheme,
      gameMode:
        parsed.gameMode === 'solo' || parsed.gameMode === 'versus'
          ? parsed.gameMode
          : DEFAULT_PREFS.gameMode,
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : false,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: SavedPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write errors
  }
}

export function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
