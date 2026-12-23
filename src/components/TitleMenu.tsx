import {Play, Volume2, VolumeX} from 'lucide-react';
import {getShowcaseCards} from '../game/decks';
import {formatTime} from '../game/storage';
import {
  DECK_THEMES,
  DIFFICULTY_CONFIGS,
  type DeckTheme,
  type Difficulty,
  type GameMode,
  type RecordsMap,
} from '../game/types';
import {CardFrontArt} from './CardArtwork';

interface TitleMenuProps {
  gameMode: GameMode;
  difficulty: Difficulty;
  deckTheme: DeckTheme;
  muted: boolean;
  records: RecordsMap;
  onChangeMode: (mode: GameMode) => void;
  onChangeDifficulty: (difficulty: Difficulty) => void;
  onChangeDeck: (theme: DeckTheme) => void;
  onToggleMute: () => void;
  onStartGame: () => void;
}

export function TitleMenu({
  gameMode,
  difficulty,
  deckTheme,
  muted,
  records,
  onChangeMode,
  onChangeDifficulty,
  onChangeDeck,
  onToggleMute,
  onStartGame,
}: TitleMenuProps) {
  const showcase = getShowcaseCards();
  const currentRecord = records[difficulty];
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-10">
      {/* Quiet top-right audio toggle */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? '効果音をオンにする' : '効果音をオフにする'}
        className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-[#D7E0DC] transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none sm:top-7 sm:right-7"
      >
        {muted ? (
          <VolumeX className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      <main className="flex w-full max-w-4xl flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
        {/* Left: Fanned Illustrated Card Showcase (Dominant visual anchor) */}
        <div
          className="relative flex h-[230px] w-[280px] shrink-0 items-center justify-center sm:h-[290px] sm:w-[340px] lg:h-[340px] lg:w-[390px]"
          aria-hidden="true"
        >
          {/* Soft tabletop shadow beneath fan */}
          <div className="absolute bottom-4 h-10 w-[82%] rounded-full bg-black/35 blur-xl" />

          {showcase.map((card, i) => {
            const transforms = [
              '-translate-x-[34%] translate-y-2 -rotate-[11deg] scale-[0.93]',
              'z-10 -translate-y-2 rotate-0 scale-100',
              'translate-x-[34%] translate-y-2 rotate-[11deg] scale-[0.93]',
            ];
            return (
              <div
                key={card.id}
                className={`washi-card-face absolute flex aspect-[4/5] w-[136px] flex-col rounded-[12px] border border-[#DFD9CB] p-2 shadow-[0_18px_36px_rgba(0,0,0,0.42)] transition-transform duration-300 sm:w-[164px] sm:p-2.5 lg:w-[184px] ${transforms[i]}`}
              >
                <div className="min-h-0 flex-1 overflow-hidden rounded-[6px] border border-[#E6E1D5]">
                  <CardFrontArt definition={card} />
                </div>
                <div className="pt-1.5 text-center sm:pt-2">
                  <span
                    className="text-xs font-bold tracking-[0.1em] text-[#232826] sm:text-sm"
                    style={{fontFamily: 'var(--font-display)'}}
                  >
                    {card.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Clean Title, Selectors, Primary Start Action */}
        <div className="flex w-full max-w-[400px] flex-col items-center text-center lg:items-start lg:text-left">
          <h1
            className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.08] font-bold tracking-[0.14em] text-[#FAF8F2]"
            style={{
              fontFamily: 'var(--font-display)',
              textWrap: 'balance',
            }}
          >
            絵合わせ
          </h1>
          <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-[#C9D4CF]">
            伏せた絵札を二枚ずつめくり、同じ絵柄のペアを揃える神経衰弱ゲームです。
          </p>

          {/* Hairline divider */}
          <div className="my-6 h-px w-full bg-[#D4A853]/25" />

          {/* Mode Selector */}
          <div className="flex w-full flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-[0.06em] text-[#AFC0B9]">
                遊び方
              </span>
              <div
                role="group"
                aria-label="遊び方"
                className="grid grid-cols-2 gap-1.5 rounded-[10px] bg-black/25 p-1"
              >
                {(
                  [
                    {id: 'solo', label: 'ひとりで遊ぶ'},
                    {id: 'versus', label: 'ふたりで対戦'},
                  ] as const
                ).map((item) => {
                  const active = gameMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeMode(item.id)}
                      aria-pressed={active}
                      className={`min-h-[42px] cursor-pointer rounded-[7px] px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none ${
                        active
                          ? 'bg-[#FAF9F5] text-[#182822] shadow-sm'
                          : 'text-[#C8D4CE] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Difficulty Selector */}
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium tracking-[0.06em] text-[#AFC0B9]">
                  難易度
                </span>
                <span className="font-mono text-xs text-[#AFC0B9] tabular-nums">
                  {DIFFICULTY_CONFIGS[difficulty].gridLabel}
                </span>
              </div>
              <div
                role="group"
                aria-label="難易度"
                className="grid grid-cols-3 gap-1.5 rounded-[10px] bg-black/25 p-1"
              >
                {difficulties.map((id) => {
                  const cfg = DIFFICULTY_CONFIGS[id];
                  const active = difficulty === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeDifficulty(id)}
                      aria-pressed={active}
                      className={`min-h-[42px] cursor-pointer rounded-[7px] px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none ${
                        active
                          ? 'bg-[#FAF9F5] text-[#182822] shadow-sm'
                          : 'text-[#C8D4CE] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Deck Theme Selector */}
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium tracking-[0.06em] text-[#AFC0B9]">
                  絵柄
                </span>
                <span className="text-xs text-[#AFC0B9]">
                  {DECK_THEMES.find((t) => t.id === deckTheme)?.description}
                </span>
              </div>
              <div
                role="group"
                aria-label="絵柄"
                className="grid grid-cols-3 gap-1.5 rounded-[10px] bg-black/25 p-1"
              >
                {DECK_THEMES.map((theme) => {
                  const active = deckTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onChangeDeck(theme.id)}
                      aria-pressed={active}
                      className={`min-h-[42px] cursor-pointer rounded-[7px] px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:outline-none ${
                        active
                          ? 'bg-[#FAF9F5] text-[#182822] shadow-sm'
                          : 'text-[#C8D4CE] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {theme.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary Start Button */}
          <button
            type="button"
            onClick={onStartGame}
            className="mt-7 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-[#C84232] px-6 py-3 text-base font-bold tracking-[0.04em] text-[#FAF9F5] shadow-[0_8px_22px_rgba(0,0,0,0.34)] transition-all duration-150 hover:bg-[#B23728] active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:ring-offset-2 focus-visible:ring-offset-[#122B24] focus-visible:outline-none whitespace-nowrap"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            ゲームを始める
          </button>

          {/* Quiet best record (unboxed typographic metadata) */}
          {gameMode === 'solo' && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#AFC0B9] lg:justify-start">
              <span>自己最高（{DIFFICULTY_CONFIGS[difficulty].label}）</span>
              <span aria-hidden="true">·</span>
              {currentRecord ? (
                <span className="font-mono text-[#E7D3A3] tabular-nums">
                  {currentRecord.moves}手 · {formatTime(currentRecord.timeSeconds)} ·{' '}
                  {currentRecord.score.toLocaleString()}点
                </span>
              ) : (
                <span>未記録</span>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
