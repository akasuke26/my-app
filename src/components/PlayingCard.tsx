import {Check} from 'lucide-react';
import type {CardInstance} from '../game/types';
import {CardBackArt, CardFrontArt} from './CardArtwork';

interface PlayingCardProps {
  card: CardInstance;
  index: number;
  disabled: boolean;
  onSelect: (uid: string) => void;
  compact?: boolean;
}

export function PlayingCard({
  card,
  index,
  disabled,
  onSelect,
  compact = false,
}: PlayingCardProps) {
  const showFront = card.isFlipped || card.isMatched;

  const ariaLabel = card.isMatched
    ? `${card.definition.name}（揃いました）`
    : card.isFlipped
      ? `${card.definition.name}（めくられています）`
      : `カード ${index + 1}（裏向き）`;

  const innerClasses = [
    'card-inner',
    showFront ? 'is-flipped' : '',
    card.isMismatched ? 'is-mismatched' : '',
    card.justMatched ? 'is-matched-pop' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      onClick={() => onSelect(card.uid)}
      disabled={disabled || card.isMatched}
      aria-label={ariaLabel}
      aria-pressed={showFront}
      style={{animationDelay: `${Math.min(index * 24, 340)}ms`}}
      className={`group card-perspective animate-card-enter relative aspect-[4/5] w-full cursor-pointer rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:ring-offset-2 focus-visible:ring-offset-[#122B24] disabled:cursor-default ${
        card.isHinted && !showFront ? 'is-hinted rounded-[10px]' : ''
      }`}
    >
      <div className={innerClasses}>
        {/* Back Face */}
        <div
          className={`card-face overflow-hidden rounded-[10px] border border-[#D4A853]/35 shadow-[0_6px_16px_rgba(0,0,0,0.34)] transition-transform duration-150 ${
            !disabled && !showFront
              ? 'group-hover:-translate-y-0.5 group-hover:border-[#D4A853]/75 group-hover:shadow-[0_10px_22px_rgba(0,0,0,0.42)] group-active:scale-[0.98]'
              : ''
          }`}
        >
          <CardBackArt />
        </div>

        {/* Front Face */}
        <div
          className={`card-face card-face-front washi-card-face flex flex-col overflow-hidden rounded-[10px] border shadow-[0_6px_16px_rgba(0,0,0,0.3)] transition-all duration-200 ${
            card.isMatched
              ? card.matchedBy === 2
                ? 'border-[#D4A853] ring-1 ring-[#D4A853]/60'
                : 'border-[#4FA37C] ring-1 ring-[#4FA37C]/55'
              : card.isMismatched
                ? 'border-[#C84232] ring-1 ring-[#C84232]/70'
                : 'border-[#DCD6C8]'
          }`}
        >
          {/* Thin inner decorative frame */}
          <div
            className={`relative flex h-full w-full flex-col ${
              compact ? 'p-1.5 sm:p-2' : 'p-2 sm:p-2.5'
            }`}
          >
            {/* Illustration area */}
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[6px] border border-[#E5E0D4]">
              <CardFrontArt definition={card.definition} />

              {/* Explicit non-hue-only matched indicator */}
              {card.isMatched && (
                <div
                  className={`absolute top-1 right-1 flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-tight text-white shadow-sm ${
                    card.matchedBy === 2 ? 'bg-[#B08328]' : 'bg-[#2D7557]'
                  }`}
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                  {card.matchedBy ? <span>P{card.matchedBy}</span> : null}
                </div>
              )}
            </div>

            {/* Quiet card title label */}
            <div
              className={`flex shrink-0 items-center justify-center ${
                compact ? 'pt-1 text-[11px] sm:text-xs' : 'pt-1.5 text-xs sm:text-[13px]'
              }`}
            >
              <span
                className="truncate font-bold tracking-[0.06em] text-[#232826]"
                style={{fontFamily: 'var(--font-display)'}}
              >
                {card.definition.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
