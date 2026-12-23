import {Play, RotateCcw, Home, Trophy} from 'lucide-react';
import {formatTime} from '../game/storage';
import {
  DIFFICULTY_CONFIGS,
  type BestRecord,
  type Difficulty,
  type GameMode,
} from '../game/types';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onGoTitle: () => void;
}

export function PauseModal({onResume, onRestart, onGoTitle}: PauseModalProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-5 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="w-full max-w-[340px] rounded-[14px] border border-[#D4A853]/30 bg-[#143028] p-7 text-center shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        <h2
          id="pause-title"
          className="text-2xl font-bold tracking-[0.12em] text-[#FAF8F2]"
          style={{fontFamily: 'var(--font-display)'}}
        >
          一時停止
        </h2>
        <p className="mt-2 text-sm text-[#B7C7C0]">
          準備ができたら続きから再開できます。
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-[#C84232] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B23728] focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            再開する
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#ECF0ED] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            最初からやり直す
          </button>
          <button
            type="button"
            onClick={onGoTitle}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] px-5 py-2.5 text-sm font-medium text-[#AFC0B9] transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            タイトルへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}

interface VictoryModalProps {
  gameMode: GameMode;
  difficulty: Difficulty;
  moves: number;
  elapsedSeconds: number;
  score: number;
  maxCombo: number;
  hintsUsed: number;
  isNewRecord: boolean;
  bestRecord?: BestRecord;
  playerScores: {1: number; 2: number};
  onPlayAgain: () => void;
  onGoTitle: () => void;
}

export function VictoryModal({
  gameMode,
  difficulty,
  moves,
  elapsedSeconds,
  score,
  maxCombo,
  hintsUsed,
  isNewRecord,
  bestRecord,
  playerScores,
  onPlayAgain,
  onGoTitle,
}: VictoryModalProps) {
  const cfg = DIFFICULTY_CONFIGS[difficulty];
  const versusResult =
    playerScores[1] > playerScores[2]
      ? 'プレイヤー1の勝利'
      : playerScores[2] > playerScores[1]
        ? 'プレイヤー2の勝利'
        : '引き分け';

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/62 px-5 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="w-full max-w-[400px] rounded-[14px] border border-[#D4A853]/40 bg-[#143028] p-7 text-center shadow-[0_24px_60px_rgba(0,0,0,0.58)]">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#D4A853]/18 text-[#E8CF92]">
          <Trophy className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2
          id="victory-title"
          className="text-2xl font-bold tracking-[0.1em] text-[#FAF8F2]"
          style={{fontFamily: 'var(--font-display)'}}
        >
          {gameMode === 'solo' ? 'すべて揃いました' : versusResult}
        </h2>

        <p className="mt-1.5 text-xs text-[#AFC0B9]">
          {cfg.label} · {cfg.pairs}ペア
          {gameMode === 'solo' && isNewRecord ? ' · 自己記録更新' : ''}
        </p>

        {/* Clean divider */}
        <div className="my-5 h-px w-full bg-[#D4A853]/22" />

        {gameMode === 'solo' ? (
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-xs text-[#AFC0B9]">手数</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-[#FAF8F2] tabular-nums">
                {moves}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#AFC0B9]">時間</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-[#FAF8F2] tabular-nums">
                {formatTime(elapsedSeconds)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#AFC0B9]">得点</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-[#E8CF92] tabular-nums">
                {score.toLocaleString()}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xs text-[#AFC0B9]">プレイヤー1</div>
              <div
                className={`mt-1 font-mono text-3xl font-semibold tabular-nums ${
                  playerScores[1] >= playerScores[2]
                    ? 'text-[#7AD1A7]'
                    : 'text-[#C8D4CE]'
                }`}
              >
                {playerScores[1]}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#AFC0B9]">プレイヤー2</div>
              <div
                className={`mt-1 font-mono text-3xl font-semibold tabular-nums ${
                  playerScores[2] >= playerScores[1]
                    ? 'text-[#E8CF92]'
                    : 'text-[#C8D4CE]'
                }`}
              >
                {playerScores[2]}
              </div>
            </div>
          </div>
        )}

        {/* Quiet secondary breakdown */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#A5B8B0]">
          {gameMode === 'solo' ? (
            <>
              <span>最大連続 {maxCombo}</span>
              <span aria-hidden="true">·</span>
              <span>ヒント使用 {hintsUsed}</span>
              {bestRecord && !isNewRecord && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    最高 {bestRecord.score.toLocaleString()}点
                  </span>
                </>
              )}
            </>
          ) : (
            <>
              <span className="font-mono tabular-nums">総手数 {moves}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatTime(elapsedSeconds)}
              </span>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-[#C84232] px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#B23728] focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            もう一度遊ぶ
          </button>
          <button
            type="button"
            onClick={onGoTitle}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#ECF0ED] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none whitespace-nowrap"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            タイトルへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
