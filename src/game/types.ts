export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type GameMode = 'solo' | 'versus';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type DeckTheme = 'illustrated' | 'botanical' | 'geometric';

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  pairs: number;
  cols: number;
  rows: number;
  gridLabel: string;
  hints: number;
  /** Tailwind grid classes responsive from mobile to desktop */
  gridClass: string;
  /** Max board container width so cards stay balanced without scrolling */
  maxWidthClass: string;
}

export interface CardDefinition {
  id: string;
  name: string;
  reading: string;
  deck: DeckTheme;
  /** Path to generated illustration when available */
  imageUrl?: string;
  /** Optional zoom factor to crop edge margins cleanly */
  imageScale?: number;
  /** SVG artwork key for fallback or vector cards */
  svgKey: string;
  /** Primary accent hex used for subtle inner border / fallback */
  accentColor: string;
}

export interface CardInstance {
  uid: string;
  pairId: string;
  definition: CardDefinition;
  isFlipped: boolean;
  isMatched: boolean;
  matchedBy: 1 | 2 | null;
  isMismatched: boolean;
  justMatched: boolean;
  isHinted: boolean;
}

export interface BestRecord {
  moves: number;
  timeSeconds: number;
  score: number;
  updatedAt: number;
}

export type RecordsMap = Partial<Record<Difficulty, BestRecord>>;

export interface SavedPreferences {
  difficulty: Difficulty;
  deckTheme: DeckTheme;
  gameMode: GameMode;
  muted: boolean;
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    id: 'easy',
    label: 'かんたん',
    pairs: 6,
    cols: 4,
    rows: 3,
    gridLabel: '4×3 · 12枚',
    hints: 2,
    gridClass: 'grid-cols-3 sm:grid-cols-4',
    maxWidthClass: 'max-w-[540px] sm:max-w-[660px] lg:max-w-[720px]',
  },
  medium: {
    id: 'medium',
    label: 'ふつう',
    pairs: 8,
    cols: 4,
    rows: 4,
    gridLabel: '4×4 · 16枚',
    hints: 2,
    gridClass: 'grid-cols-4',
    maxWidthClass: 'max-w-[480px] sm:max-w-[520px] lg:max-w-[540px]',
  },
  hard: {
    id: 'hard',
    label: 'むずかしい',
    pairs: 12,
    cols: 6,
    rows: 4,
    gridLabel: '6×4 · 24枚',
    hints: 3,
    gridClass: 'grid-cols-4 sm:grid-cols-6',
    maxWidthClass: 'max-w-[520px] sm:max-w-[760px] lg:max-w-[840px]',
  },
};

export const DECK_THEMES: Array<{
  id: DeckTheme;
  label: string;
  description: string;
}> = [
  {
    id: 'illustrated',
    label: '和の絵札',
    description: '木版画風の彩り絵柄',
  },
  {
    id: 'botanical',
    label: '花鳥風月',
    description: '四季の草花と吉祥',
  },
  {
    id: 'geometric',
    label: '幾何文様',
    description: '伝統の和柄パターン',
  },
];
