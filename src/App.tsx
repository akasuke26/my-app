import {useCallback, useEffect, useRef, useState} from 'react';
import {HudBar} from './components/HudBar';
import {PauseModal, VictoryModal} from './components/OverlayModal';
import {PlayingCard} from './components/PlayingCard';
import {TitleMenu} from './components/TitleMenu';
import {createDeckBoard} from './game/decks';
import {sound} from './game/sound';
import {
  loadPreferences,
  loadRecords,
  saveBestRecord,
  savePreferences,
} from './game/storage';
import {
  DIFFICULTY_CONFIGS,
  type CardInstance,
  type DeckTheme,
  type Difficulty,
  type GameMode,
  type GameState,
  type RecordsMap,
} from './game/types';

function computeSoloScore(
  moves: number,
  elapsedSeconds: number,
  pairs: number,
  maxCombo: number,
  hintsUsed: number
): number {
  const base = pairs * 200;
  const moveBonus = Math.max(0, (pairs * 3 - moves) * 28);
  const timeBonus = Math.max(0, (pairs * 16 - elapsedSeconds) * 4);
  const comboBonus = Math.max(0, maxCombo - 1) * 90;
  const hintPenalty = hintsUsed * 120;
  return Math.max(100, base + moveBonus + timeBonus + comboBonus - hintPenalty);
}

export default function App() {
  const initialPrefs = useRef(loadPreferences());

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [gameMode, setGameMode] = useState<GameMode>(initialPrefs.current.gameMode);
  const [difficulty, setDifficulty] = useState<Difficulty>(
    initialPrefs.current.difficulty
  );
  const [deckTheme, setDeckTheme] = useState<DeckTheme>(
    initialPrefs.current.deckTheme
  );
  const [muted, setMuted] = useState<boolean>(initialPrefs.current.muted);
  const [records, setRecords] = useState<RecordsMap>(() => loadRecords());

  // Active game state
  const [cards, setCards] = useState<CardInstance[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [activePlayer, setActivePlayer] = useState<1 | 2>(1);
  const [playerScores, setPlayerScores] = useState<{1: number; 2: number}>({
    1: 0,
    2: 0,
  });
  const [hintsLeft, setHintsLeft] = useState(
    DIFFICULTY_CONFIGS[initialPrefs.current.difficulty].hints
  );
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [comboToast, setComboToast] = useState<{key: number; text: string} | null>(
    null
  );
  const [hasTimerStarted, setHasTimerStarted] = useState(false);
  const [boardVersion, setBoardVersion] = useState(0);

  // Refs for cleanup of pending timers
  const mismatchTimerRef = useRef<number | null>(null);
  const matchTimerRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const victoryTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const toastIdRef = useRef(0);

  const clearPendingTimers = useCallback(() => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (matchTimerRef.current !== null) {
      window.clearTimeout(matchTimerRef.current);
      matchTimerRef.current = null;
    }
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
    if (victoryTimerRef.current !== null) {
      window.clearTimeout(victoryTimerRef.current);
      victoryTimerRef.current = null;
    }
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  // Sync mute state with sound manager and persist preferences
  useEffect(() => {
    sound.setMuted(muted);
    savePreferences({difficulty, deckTheme, gameMode, muted});
  }, [difficulty, deckTheme, gameMode, muted]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  // Active game timer (starts on first card flip so reading the board isn't penalized)
  useEffect(() => {
    if (gameState !== 'PLAYING' || !hasTimerStarted) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameState, hasTimerStarted]);

  const showToast = useCallback((text: string) => {
    toastIdRef.current += 1;
    setComboToast({key: toastIdRef.current, text});
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setComboToast(null);
      toastTimerRef.current = null;
    }, 1150);
  }, []);

  const startNewGame = useCallback(
    (
      nextMode: GameMode = gameMode,
      nextDifficulty: Difficulty = difficulty,
      nextTheme: DeckTheme = deckTheme
    ) => {
      clearPendingTimers();
      setBoardVersion((v) => v + 1);
      setCards(createDeckBoard(nextTheme, nextDifficulty));
      setFlippedUids([]);
      setIsLocked(false);
      setMoves(0);
      setElapsedSeconds(0);
      setMatchedPairs(0);
      setCombo(0);
      setMaxCombo(0);
      setScore(0);
      setActivePlayer(1);
      setPlayerScores({1: 0, 2: 0});
      setHintsLeft(DIFFICULTY_CONFIGS[nextDifficulty].hints);
      setHintsUsed(0);
      setIsNewRecord(false);
      setComboToast(null);
      setHasTimerStarted(false);
      setGameState('PLAYING');
      sound.playClick();
    },
    [clearPendingTimers, gameMode, difficulty, deckTheme]
  );

  const handleGoTitle = useCallback(() => {
    clearPendingTimers();
    sound.playClick();
    setGameState('TITLE_MENU');
  }, [clearPendingTimers]);

  const handleTogglePause = useCallback(() => {
    sound.playClick();
    setGameState((prev) =>
      prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev
    );
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      sound.setMuted(next);
      if (!next) {
        sound.playClick();
      }
      return next;
    });
  }, []);

  const handleUseHint = useCallback(() => {
    if (gameState !== 'PLAYING' || isLocked || hintsLeft <= 0) return;

    // Pick an unmatched, currently face-down pair to gently highlight
    const hiddenByPair = new Map<string, string[]>();
    for (const c of cards) {
      if (!c.isMatched) {
        const list = hiddenByPair.get(c.pairId) ?? [];
        list.push(c.uid);
        hiddenByPair.set(c.pairId, list);
      }
    }

    // Prefer a pair containing the currently flipped card if any
    let targetUids: string[] | null = null;
    if (flippedUids.length === 1) {
      const firstCard = cards.find((c) => c.uid === flippedUids[0]);
      if (firstCard) {
        const mate = cards.find(
          (c) =>
            c.pairId === firstCard.pairId &&
            c.uid !== firstCard.uid &&
            !c.isMatched
        );
        if (mate) {
          targetUids = [mate.uid];
        }
      }
    }

    if (!targetUids) {
      for (const uids of hiddenByPair.values()) {
        if (uids.length === 2) {
          targetUids = uids;
          break;
        }
      }
    }

    if (!targetUids) return;

    sound.playHint();
    setHintsLeft((prev) => prev - 1);
    setHintsUsed((prev) => prev + 1);
    const uidSet = new Set(targetUids);
    setCards((prev) =>
      prev.map((c) => (uidSet.has(c.uid) ? {...c, isHinted: true} : c))
    );

    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = window.setTimeout(() => {
      setCards((prev) =>
        prev.map((c) => (c.isHinted ? {...c, isHinted: false} : c))
      );
      hintTimerRef.current = null;
    }, 2200);
  }, [cards, flippedUids, gameState, hintsLeft, isLocked]);

  const handleSelectCard = useCallback(
    (uid: string) => {
      if (gameState !== 'PLAYING' || isLocked) return;

      const clicked = cards.find((c) => c.uid === uid);
      if (!clicked || clicked.isMatched || clicked.isFlipped) return;

      if (!hasTimerStarted) {
        setHasTimerStarted(true);
      }

      sound.playFlip();

      const nextFlipped = [...flippedUids, uid];
      setCards((prev) =>
        prev.map((c) =>
          c.uid === uid ? {...c, isFlipped: true, isHinted: false} : c
        )
      );
      setFlippedUids(nextFlipped);

      if (nextFlipped.length < 2) {
        return;
      }

      const [firstUid, secondUid] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstUid);
      const secondCard = clicked;
      if (!firstCard) return;

      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setIsLocked(true);

      const isMatch = firstCard.pairId === secondCard.pairId;

      if (isMatch) {
        const nextCombo = combo + 1;
        const nextMaxCombo = Math.max(maxCombo, nextCombo);
        const nextMatchedPairs = matchedPairs + 1;
        const totalPairs = DIFFICULTY_CONFIGS[difficulty].pairs;

        sound.playMatch(nextCombo);
        setCombo(nextCombo);
        setMaxCombo(nextMaxCombo);
        setMatchedPairs(nextMatchedPairs);

        if (gameMode === 'solo') {
          const gained = 100 + (nextCombo - 1) * 50;
          setScore((prev) => prev + gained);
          if (nextCombo >= 2) {
            showToast(`${nextCombo}連続一致  +${gained}`);
          }
        } else {
          setPlayerScores((prev) => ({
            ...prev,
            [activePlayer]: prev[activePlayer] + 1,
          }));
          showToast(`プレイヤー${activePlayer}が獲得 · 続けて手番`);
        }

        // Clear any hint state and mark pair matched
        matchTimerRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === firstUid || c.uid === secondUid
                ? {
                    ...c,
                    isMatched: true,
                    matchedBy: gameMode === 'versus' ? activePlayer : null,
                    justMatched: true,
                    isHinted: false,
                  }
                : c
            )
          );
          setFlippedUids([]);
          setIsLocked(false);

          // Remove pop animation flag after settling
          window.setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.uid === firstUid || c.uid === secondUid
                  ? {...c, justMatched: false}
                  : c
              )
            );
          }, 360);

          if (nextMatchedPairs === totalPairs) {
            victoryTimerRef.current = window.setTimeout(() => {
              sound.playVictory();
              if (gameMode === 'solo') {
                const finalScore = computeSoloScore(
                  nextMoves,
                  elapsedSeconds,
                  totalPairs,
                  nextMaxCombo,
                  hintsUsed
                );
                setScore(finalScore);
                const saved = saveBestRecord(difficulty, {
                  moves: nextMoves,
                  timeSeconds: elapsedSeconds,
                  score: finalScore,
                });
                setIsNewRecord(saved.isNewRecord);
                setRecords(saved.records);
              }
              setGameState('GAME_OVER');
              victoryTimerRef.current = null;
            }, 340);
          }

          matchTimerRef.current = null;
        }, 200);
      } else {
        setCombo(0);
        // Brief mismatch shake then flip both cards back
        mismatchTimerRef.current = window.setTimeout(() => {
          sound.playMismatch();
          setCards((prev) =>
            prev.map((c) =>
              c.uid === firstUid || c.uid === secondUid
                ? {...c, isMismatched: true}
                : c
            )
          );

          mismatchTimerRef.current = window.setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.uid === firstUid || c.uid === secondUid
                  ? {...c, isFlipped: false, isMismatched: false}
                  : c
              )
            );
            setFlippedUids([]);
            if (gameMode === 'versus') {
              setActivePlayer((p) => (p === 1 ? 2 : 1));
            }
            setIsLocked(false);
            mismatchTimerRef.current = null;
          }, 420);
        }, 320);
      }
    },
    [
      activePlayer,
      cards,
      combo,
      difficulty,
      elapsedSeconds,
      flippedUids,
      gameMode,
      gameState,
      hasTimerStarted,
      hintsUsed,
      isLocked,
      matchedPairs,
      maxCombo,
      moves,
      showToast,
    ]
  );

  // Keyboard shortcuts during active/paused play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameState === 'TITLE_MENU') return;
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (gameState === 'PLAYING' || gameState === 'PAUSED') {
          e.preventDefault();
          handleTogglePause();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        if (gameState === 'PLAYING' || gameState === 'PAUSED') {
          e.preventDefault();
          startNewGame();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleTogglePause, startNewGame]);

  const currentCfg = DIFFICULTY_CONFIGS[difficulty];
  const isCompactCards = difficulty === 'hard';

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="tabletop-surface min-h-screen w-full">
        <TitleMenu
          gameMode={gameMode}
          difficulty={difficulty}
          deckTheme={deckTheme}
          muted={muted}
          records={records}
          onChangeMode={(m) => {
            sound.playClick();
            setGameMode(m);
          }}
          onChangeDifficulty={(d) => {
            sound.playClick();
            setDifficulty(d);
          }}
          onChangeDeck={(t) => {
            sound.playClick();
            setDeckTheme(t);
          }}
          onToggleMute={handleToggleMute}
          onStartGame={() => startNewGame(gameMode, difficulty, deckTheme)}
        />
      </div>
    );
  }

  return (
    <div className="tabletop-surface flex min-h-screen w-full flex-col">
      <HudBar
        gameMode={gameMode}
        difficulty={difficulty}
        moves={moves}
        elapsedSeconds={elapsedSeconds}
        matchedPairs={matchedPairs}
        combo={combo}
        score={score}
        activePlayer={activePlayer}
        playerScores={playerScores}
        hintsLeft={hintsLeft}
        hintDisabled={isLocked || matchedPairs >= currentCfg.pairs}
        muted={muted}
        onUseHint={handleUseHint}
        onToggleMute={handleToggleMute}
        onPause={handleTogglePause}
        onRestart={() => startNewGame()}
        onGoTitle={handleGoTitle}
      />

      {/* Play area — centered board scaled comfortably inside desktop & mobile viewports */}
      <main className="relative flex flex-1 flex-col items-center justify-center px-3 py-5 sm:px-6 sm:py-6">
        {/* Brief non-blocking combo / turn toast positioned above board */}
        <div
          className="pointer-events-none flex h-7 items-center justify-center pb-2"
          aria-live="polite"
        >
          {comboToast && (
            <span
              key={comboToast.key}
              className="animate-combo-toast text-xs font-bold tracking-[0.06em] text-[#E8CF92] sm:text-sm"
            >
              {comboToast.text}
            </span>
          )}
        </div>

        {/* Card grid */}
        <div
          key={boardVersion}
          className={`grid w-full ${currentCfg.maxWidthClass} ${currentCfg.gridClass} gap-2.5 sm:gap-3.5 lg:gap-4`}
        >
          {cards.map((card, index) => (
            <PlayingCard
              key={card.uid}
              card={card}
              index={index}
              disabled={isLocked || gameState !== 'PLAYING'}
              onSelect={handleSelectCard}
              compact={isCompactCards}
            />
          ))}
        </div>

        {/* Subtle keyboard hint on desktop only */}
        <p className="mt-5 hidden text-[11px] tracking-[0.04em] text-[#8DA39B] lg:block">
          P 一時停止 · R やり直す
        </p>
      </main>

      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={() => {
            sound.playClick();
            setGameState('PLAYING');
          }}
          onRestart={() => startNewGame()}
          onGoTitle={handleGoTitle}
        />
      )}

      {gameState === 'GAME_OVER' && (
        <VictoryModal
          gameMode={gameMode}
          difficulty={difficulty}
          moves={moves}
          elapsedSeconds={elapsedSeconds}
          score={score}
          maxCombo={maxCombo}
          hintsUsed={hintsUsed}
          isNewRecord={isNewRecord}
          bestRecord={records[difficulty]}
          playerScores={playerScores}
          onPlayAgain={() => startNewGame()}
          onGoTitle={handleGoTitle}
        />
      )}
    </div>
  );
}
