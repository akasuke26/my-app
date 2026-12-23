import {
  Lightbulb,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {formatTime} from '../game/storage';
import {
  DIFFICULTY_CONFIGS,
  type Difficulty,
  type GameMode,
} from '../game/types';

interface HudBarProps {
  gameMode: GameMode;
  difficulty: Difficulty;
  moves: number;
  elapsedSeconds: number;
  matchedPairs: number;
  combo: number;
  score: number;
  activePlayer: 1 | 2;
  playerScores: {1: number; 2: number};
  hintsLeft: number;
  hintDisabled: boolean;
  muted: boolean;
  onUseHint: () => void;
  onToggleMute: () => void;
  onPause: () => void;
  onRestart: () => void;
  onGoTitle: () => void;
}

export function HudBar({
  gameMode,
  difficulty,
  moves,
  elapsedSeconds,
  matchedPairs,
  combo,
  score,
  activePlayer,
  playerScores,
  hintsLeft,
  hintDisabled,
  muted,
  onUseHint,
  onToggleMute,
  onPause,
  onRestart,
  onGoTitle,
}: HudBarProps) {
  const cfg = DIFFICULTY_CONFIGS[difficulty];

  return (
    <header className="w-full shrink-0 border-b border-[#D4A853]/18 bg-[#0D211C]/65 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-3 sm:flex-nowrap sm:px-6">
        {/* Left: Brand wordmark + quiet difficulty metadata */}
        <div className="flex shrink-0 items-baseline gap-3">
          <button
            type="button"
            onClick={onGoTitle}
            className="cursor-pointer text-lg font-bold tracking-[0.1em] text-[#FAF8F2] transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
            style={{fontFamily: 'var(--font-display)'}}
          >
            絵合わせ
          </button>
          <span className="hidden text-xs text-[#A5B8B0] md:inline whitespace-nowrap">
            {cfg.label} · {cfg.pairs}ペア
          </span>
        </div>

        {/* Center: Unboxed tabular metrics (Solo) or 2-Player score strip */}
        {gameMode === 'solo' ? (
          <div className="order-3 flex w-full items-center justify-between gap-4 border-t border-white/10 pt-2 text-xs sm:order-2 sm:w-auto sm:justify-center sm:gap-7 sm:border-t-0 sm:pt-0 sm:text-sm">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[#A5B8B0]">手数</span>
              <span className="font-mono font-semibold text-[#FAF8F2] tabular-nums">
                {moves}
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[#A5B8B0]">時間</span>
              <span className="font-mono font-semibold text-[#FAF8F2] tabular-nums">
                {formatTime(elapsedSeconds)}
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[#A5B8B0]">ペア</span>
              <span className="font-mono font-semibold text-[#FAF8F2] tabular-nums">
                {matchedPairs}/{cfg.pairs}
              </span>
            </div>
            <div className="hidden items-baseline gap-1.5 md:flex whitespace-nowrap">
              <span className="text-[#A5B8B0]">得点</span>
              <span className="font-mono font-semibold text-[#E8CF92] tabular-nums">
                {score.toLocaleString()}
              </span>
              {combo >= 2 && (
                <span className="ml-1 text-xs font-bold text-[#E8CF92]">
                  {combo}連続
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="order-3 flex w-full items-center justify-center gap-6 border-t border-white/10 pt-2 text-sm sm:order-2 sm:w-auto sm:border-t-0 sm:pt-0">
            <div
              className={`flex items-baseline gap-2 border-b-2 pb-0.5 transition-colors whitespace-nowrap ${
                activePlayer === 1
                  ? 'border-[#4FA37C] text-white'
                  : 'border-transparent text-[#9FB2AA]'
              }`}
            >
              <span className="font-medium">プレイヤー1</span>
              <span className="font-mono font-semibold tabular-nums">
                {playerScores[1]}
              </span>
              {activePlayer === 1 && (
                <span className="text-[11px] font-bold text-[#7AD1A7]">手番</span>
              )}
            </div>
            <span className="text-[#567067]" aria-hidden="true">
              /
            </span>
            <div
              className={`flex items-baseline gap-2 border-b-2 pb-0.5 transition-colors whitespace-nowrap ${
                activePlayer === 2
                  ? 'border-[#D4A853] text-white'
                  : 'border-transparent text-[#9FB2AA]'
              }`}
            >
              <span className="font-medium">プレイヤー2</span>
              <span className="font-mono font-semibold tabular-nums">
                {playerScores[2]}
              </span>
              {activePlayer === 2 && (
                <span className="text-[11px] font-bold text-[#E8CF92]">手番</span>
              )}
            </div>
          </div>
        )}

        {/* Right: Functional controls */}
        <div className="order-2 flex shrink-0 items-center gap-1 sm:order-3 sm:gap-1.5">
          <button
            type="button"
            onClick={onUseHint}
            disabled={hintDisabled || hintsLeft <= 0}
            aria-label={`ヒントを使う（残り${hintsLeft}回）`}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#E8CF92] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono tabular-nums">{hintsLeft}</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? '効果音をオンにする' : '効果音をオフにする'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#D7E0DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onRestart}
            aria-label="最初からやり直す"
            title="やり直す (R)"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#D7E0DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onPause}
            aria-label="一時停止"
            title="一時停止 (P)"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#D7E0DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none"
          >
            <Pause className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
