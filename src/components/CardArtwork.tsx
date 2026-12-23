import {useState} from 'react';
import type {CardDefinition} from '../game/types';

// Shared Japanese woodblock ink palette matching generated illustrations
const INK = {
  sumi: '#232826',
  vermilion: '#C84232',
  coral: '#D97866',
  indigo: '#243D59',
  slate: '#4B647D',
  pine: '#2A5745',
  sage: '#6A8A76',
  gold: '#C89B3C',
  plum: '#783B52',
  paper: '#FAF9F5',
};

/** Intricate deep-pine & brass Seigaiha lacquer card back */
export function CardBackArt() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] bg-[#18382F]">
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="seigaiha-back"
            width="24"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#D4A853" strokeWidth="0.7" opacity="0.28">
              <circle cx="12" cy="12" r="11" />
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="0" cy="6" r="11" />
              <circle cx="0" cy="6" r="8" />
              <circle cx="0" cy="6" r="5" />
              <circle cx="24" cy="6" r="11" />
              <circle cx="24" cy="6" r="8" />
              <circle cx="24" cy="6" r="5" />
            </g>
          </pattern>
        </defs>
        <rect width="120" height="120" fill="#18382F" />
        <rect width="120" height="120" fill="url(#seigaiha-back)" />
        {/* Inner brass hairline frame */}
        <rect
          x="7"
          y="7"
          width="106"
          height="106"
          rx="5"
          fill="none"
          stroke="#D4A853"
          strokeWidth="1"
          opacity="0.62"
        />
        <rect
          x="11"
          y="11"
          width="98"
          height="98"
          rx="3"
          fill="none"
          stroke="#D4A853"
          strokeWidth="0.5"
          opacity="0.35"
        />
        {/* Corner brass ticks */}
        <g fill="#D4A853" opacity="0.65">
          <circle cx="15" cy="15" r="1.4" />
          <circle cx="105" cy="15" r="1.4" />
          <circle cx="15" cy="105" r="1.4" />
          <circle cx="105" cy="105" r="1.4" />
        </g>
        {/* Center medallion emblem */}
        <g transform="translate(60, 60)">
          <circle
            r="16"
            fill="#142E27"
            stroke="#D4A853"
            strokeWidth="1.2"
            opacity="0.95"
          />
          <polygon
            points="0,-10 10,0 0,10 -10,0"
            fill="none"
            stroke="#D4A853"
            strokeWidth="1.1"
          />
          <circle r="3" fill="#C84232" />
        </g>
      </svg>
    </div>
  );
}

/** Custom SVG motifs in unified woodblock ink palette */
function VectorMotif({svgKey}: {svgKey: string}) {
  switch (svgKey) {
    case 'ume':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <path
            d="M16 98 Q46 72 78 44 Q92 32 104 20"
            stroke={INK.sumi}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 74 Q32 58 26 44"
            stroke={INK.sumi}
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Main 5-petal plum blossom */}
          <g transform="translate(62 56)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 14}
                cy={Math.sin((deg * Math.PI) / 180) * 14}
                r="10.5"
                fill={INK.vermilion}
              />
            ))}
            <circle r="5" fill={INK.gold} />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 8.5}
                cy={Math.sin((deg * Math.PI) / 180) * 8.5}
                r="1.3"
                fill={INK.paper}
              />
            ))}
          </g>
          {/* Secondary blossom */}
          <g transform="translate(30 42) scale(0.68)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 14}
                cy={Math.sin((deg * Math.PI) / 180) * 14}
                r="10.5"
                fill={INK.coral}
              />
            ))}
            <circle r="5" fill={INK.gold} />
          </g>
          {/* Small buds */}
          <circle cx="88" cy="30" r="6" fill={INK.vermilion} />
          <circle cx="96" cy="40" r="4.5" fill={INK.coral} />
        </svg>
      );

    case 'momiji':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <circle cx="60" cy="60" r="34" fill={INK.gold} opacity="0.22" />
          <g transform="translate(60 66)">
            {[
              {a: -105, l: 25},
              {a: -68, l: 35},
              {a: -32, l: 42},
              {a: 0, l: 48},
              {a: 32, l: 42},
              {a: 68, l: 35},
              {a: 105, l: 25},
            ].map(({a, l}) => (
              <g key={a} transform={`rotate(${a})`}>
                <path
                  d={`M0 0 C-7 ${-l * 0.35} -6 ${-l * 0.72} 0 ${-l} C6 ${-l * 0.72} 7 ${-l * 0.35} 0 0Z`}
                  fill={a === 0 ? INK.vermilion : Math.abs(a) < 50 ? '#BA392B' : INK.coral}
                />
                <line
                  x1="0"
                  y1="-2"
                  x2="0"
                  y2={-l * 0.78}
                  stroke={INK.gold}
                  strokeWidth="1"
                  opacity="0.7"
                />
              </g>
            ))}
            <path
              d="M0 0 Q2 18 8 34"
              stroke={INK.sumi}
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <path
            d="M28 28 L35 24 L31 32Z"
            fill={INK.vermilion}
            opacity="0.85"
          />
          <path d="M90 88 L98 84 L94 92Z" fill={INK.coral} opacity="0.9" />
        </svg>
      );

    case 'tsubaki':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          {/* Dark pine camellia leaves */}
          <path
            d="M60 66 Q26 62 18 88 Q44 96 60 66Z"
            fill={INK.pine}
          />
          <path
            d="M60 66 Q94 56 102 82 Q76 92 60 66Z"
            fill={INK.sage}
          />
          <path
            d="M58 58 Q48 22 76 16 Q88 40 58 58Z"
            fill={INK.pine}
          />
          {/* Rich red camellia petals */}
          <g transform="translate(60 60)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-17"
                rx="13"
                ry="16"
                transform={`rotate(${deg})`}
                fill={deg % 120 === 0 ? INK.vermilion : '#B53528'}
              />
            ))}
            <circle r="11" fill={INK.gold} />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 7}
                cy={Math.sin((deg * Math.PI) / 180) * 7}
                r="2"
                fill={INK.paper}
              />
            ))}
          </g>
        </svg>
      );

    case 'chidori':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          {/* Indigo wave arcs */}
          <path
            d="M12 86 Q34 68 56 86 Q78 68 108 86"
            stroke={INK.indigo}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M18 98 Q42 82 66 98 Q88 82 104 98"
            stroke={INK.slate}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Two flying plovers */}
          <g transform="translate(52 46)">
            <path
              d="M-24 6 Q-10 -6 4 0 Q14 4 22 -2 Q14 14 0 14 Q-16 14 -24 6Z"
              fill={INK.indigo}
            />
            <path d="M-2 -2 Q4 -22 18 -18 Q10 -4 6 2Z" fill={INK.slate} />
            <circle cx="14" cy="3" r="1.6" fill={INK.paper} />
            <polygon points="21,-1 28,0 21,3" fill={INK.gold} />
          </g>
          <g transform="translate(82 30) scale(0.62)">
            <path
              d="M-24 6 Q-10 -6 4 0 Q14 4 22 -2 Q14 14 0 14 Q-16 14 -24 6Z"
              fill={INK.vermilion}
            />
            <path d="M-2 -2 Q4 -22 18 -18 Q10 -4 6 2Z" fill={INK.coral} />
          </g>
        </svg>
      );

    case 'sensu':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 92)">
            {/* Fan body */}
            <path
              d="M0 0 L-46 -46 A65 65 0 0 1 46 -46 Z"
              fill={INK.paper}
              stroke={INK.sumi}
              strokeWidth="2.5"
            />
            <path
              d="M-46 -46 A65 65 0 0 1 46 -46 L31 -31 A44 44 0 0 0 -31 -31 Z"
              fill={INK.vermilion}
            />
            <path
              d="M-31 -31 A44 44 0 0 1 31 -31 L18 -18 A25 25 0 0 0 -18 -18 Z"
              fill={INK.gold}
            />
            {/* Red sun circle */}
            <circle cx="0" cy="-38" r="10" fill={INK.indigo} />
            {/* Ribs */}
            {[-35, -18, 0, 18, 35].map((ang) => {
              const rad = ((ang - 90) * Math.PI) / 180;
              return (
                <line
                  key={ang}
                  x1="0"
                  y1="0"
                  x2={Math.cos(rad) * 63}
                  y2={Math.sin(rad) * 63}
                  stroke={INK.sumi}
                  strokeWidth="1.5"
                />
              );
            })}
            {/* Pivot */}
            <circle cx="0" cy="0" r="5" fill={INK.sumi} />
            <circle cx="0" cy="0" r="2" fill={INK.gold} />
          </g>
        </svg>
      );

    case 'chochin':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <line
            x1="60"
            y1="10"
            x2="60"
            y2="24"
            stroke={INK.sumi}
            strokeWidth="2.5"
          />
          <rect x="44" y="23" width="32" height="7" rx="2" fill={INK.sumi} />
          <ellipse cx="60" cy="60" rx="29" ry="32" fill={INK.vermilion} />
          {/* Horizontal bamboo ribs */}
          {[42, 54, 66, 78].map((y) => (
            <path
              key={y}
              d={`M${60 - (y === 54 || y === 66 ? 28.5 : 24)} ${y} Q60 ${y + 6} ${60 + (y === 54 || y === 66 ? 28.5 : 24)} ${y}`}
              stroke={INK.sumi}
              strokeWidth="1.6"
              fill="none"
              opacity="0.55"
            />
          ))}
          {/* Warm glow band */}
          <ellipse
            cx="60"
            cy="60"
            rx="15"
            ry="20"
            fill={INK.gold}
            opacity="0.32"
          />
          <circle cx="60" cy="59" r="8" fill={INK.paper} opacity="0.92" />
          <circle cx="60" cy="59" r="3.5" fill={INK.vermilion} />
          <rect x="44" y="89" width="32" height="7" rx="2" fill={INK.sumi} />
          {/* Tassel */}
          <line
            x1="60"
            y1="96"
            x2="60"
            y2="108"
            stroke={INK.gold}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'take':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g fill={INK.pine}>
            <rect x="40" y="16" width="9" height="88" rx="2" />
            <rect x="64" y="28" width="7" height="76" rx="2" fill={INK.sage} />
          </g>
          {/* Bamboo joints */}
          {[36, 58, 80].map((y) => (
            <rect
              key={`l-${y}`}
              x="38"
              y={y}
              width="13"
              height="2.8"
              rx="1"
              fill={INK.sumi}
            />
          ))}
          {[50, 74].map((y) => (
            <rect
              key={`r-${y}`}
              x="62"
              y={y}
              width="11"
              height="2.4"
              rx="1"
              fill={INK.sumi}
            />
          ))}
          {/* Leaves */}
          <path d="M49 37 Q74 26 94 34 Q74 44 49 37Z" fill={INK.pine} />
          <path d="M49 38 Q72 44 86 58 Q64 52 49 38Z" fill={INK.sage} />
          <path d="M40 59 Q20 50 14 60 Q28 66 40 59Z" fill={INK.pine} />
          <path d="M71 51 Q88 46 100 54 Q84 60 71 51Z" fill={INK.pine} />
        </svg>
      );

    case 'kiku':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            {Array.from({length: 16}).map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-25"
                rx="6.2"
                ry="19"
                transform={`rotate(${i * 22.5})`}
                fill={i % 2 === 0 ? INK.gold : '#B8892D'}
              />
            ))}
            {Array.from({length: 16}).map((_, i) => (
              <ellipse
                key={`inner-${i}`}
                cx="0"
                cy="-14"
                rx="4.2"
                ry="10"
                transform={`rotate(${i * 22.5 + 11.25})`}
                fill={INK.paper}
              />
            ))}
            <circle r="8.5" fill={INK.vermilion} />
            <circle r="4" fill={INK.gold} />
          </g>
        </svg>
      );

    case 'hasu':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          {/* Lotus pad */}
          <ellipse cx="60" cy="84" rx="40" ry="14" fill={INK.pine} />
          <path d="M60 84 L98 84 L82 95Z" fill={INK.paper} />
          {/* Lotus flower petals */}
          <g transform="translate(60 76)">
            <path d="M0 0 Q-34 -8 -36 -28 Q-14 -26 0 0Z" fill={INK.coral} />
            <path d="M0 0 Q34 -8 36 -28 Q14 -26 0 0Z" fill={INK.coral} />
            <path d="M0 0 Q-24 -26 -16 -46 Q0 -34 0 0Z" fill="#DF8C7C" />
            <path d="M0 0 Q24 -26 16 -46 Q0 -34 0 0Z" fill="#DF8C7C" />
            <path
              d="M0 0 Q-14 -28 0 -52 Q14 -28 0 0Z"
              fill={INK.vermilion}
            />
            <ellipse cx="0" cy="-10" rx="8" ry="4" fill={INK.gold} />
          </g>
        </svg>
      );

    case 'cho':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            {/* Left wings */}
            <path
              d="M-3 -4 C-22 -36 -48 -24 -42 0 C-38 14 -16 14 -3 4Z"
              fill={INK.indigo}
            />
            <path
              d="M-3 4 C-22 10 -34 32 -18 38 C-6 42 -2 22 -3 4Z"
              fill={INK.slate}
            />
            {/* Right wings */}
            <path
              d="M3 -4 C22 -36 48 -24 42 0 C38 14 16 14 3 4Z"
              fill={INK.indigo}
            />
            <path
              d="M3 4 C22 10 34 32 18 38 C6 42 2 22 3 4Z"
              fill={INK.slate}
            />
            {/* Markings */}
            <circle cx="-24" cy="-8" r="6" fill={INK.gold} />
            <circle cx="24" cy="-8" r="6" fill={INK.gold} />
            <circle cx="-14" cy="22" r="4" fill={INK.coral} />
            <circle cx="14" cy="22" r="4" fill={INK.coral} />
            {/* Body & antennae */}
            <ellipse cx="0" cy="4" rx="3.8" ry="20" fill={INK.sumi} />
            <path
              d="M-2 -14 Q-10 -28 -16 -30"
              stroke={INK.sumi}
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M2 -14 Q10 -28 16 -30"
              stroke={INK.sumi}
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'hyotan':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 62)">
            {/* Stem */}
            <path
              d="M0 -42 Q4 -50 12 -46"
              stroke={INK.sumi}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* Upper bulb */}
            <circle cx="0" cy="-22" r="15" fill={INK.sage} />
            {/* Lower bulb */}
            <circle cx="0" cy="14" r="24" fill={INK.pine} />
            {/* Vermilion waist ribbon */}
            <rect
              x="-13"
              y="-10"
              width="26"
              height="6"
              rx="3"
              fill={INK.vermilion}
            />
            <path
              d="M0 -7 L-14 6 M0 -7 L14 6"
              stroke={INK.vermilion}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="-15" cy="7" r="3" fill={INK.gold} />
            <circle cx="15" cy="7" r="3" fill={INK.gold} />
            {/* Subtle pattern highlight */}
            <circle cx="-7" cy="18" r="5" fill={INK.gold} opacity="0.3" />
          </g>
        </svg>
      );

    case 'suzu':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          {/* Braided crimson cord */}
          <path
            d="M42 22 C42 8 78 8 78 22"
            stroke={INK.vermilion}
            strokeWidth="5"
            fill="none"
          />
          <circle cx="60" cy="24" r="8" fill={INK.vermilion} />
          <path
            d="M52 24 Q34 20 30 34"
            stroke={INK.vermilion}
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M68 24 Q86 20 90 34"
            stroke={INK.vermilion}
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Brass shrine bell */}
          <circle cx="60" cy="64" r="31" fill={INK.gold} />
          <path
            d="M30 62 Q60 72 90 62"
            stroke={INK.sumi}
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M32 69 Q60 78 88 69"
            stroke="#9C7323"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="60" cy="78" r="5" fill={INK.sumi} />
          <line
            x1="44"
            y1="78"
            x2="76"
            y2="78"
            stroke={INK.sumi}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Soft highlight */}
          <path
            d="M44 46 A20 20 0 0 1 56 39"
            stroke={INK.paper}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    // ---- Geometric Traditional Japanese Patterns (幾何文様) ----
    case 'asanoha':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g
            transform="translate(60 60)"
            stroke={INK.pine}
            strokeWidth="2.4"
            fill="none"
          >
            <polygon
              points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
              fill={INK.pine}
              fillOpacity="0.12"
            />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const radMid = ((deg - 60) * Math.PI) / 180;
              return (
                <g key={deg}>
                  <line
                    x1="0"
                    y1="0"
                    x2={Math.cos(rad) * 42}
                    y2={Math.sin(rad) * 42}
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2={Math.cos(radMid) * 18}
                    y2={Math.sin(radMid) * 18}
                    stroke={INK.vermilion}
                    strokeWidth="2"
                  />
                  <line
                    x1={Math.cos(rad) * 42}
                    y1={Math.sin(rad) * 42}
                    x2={Math.cos(radMid) * 18}
                    y2={Math.sin(radMid) * 18}
                  />
                  <line
                    x1={Math.cos(((deg - 30) * Math.PI) / 180) * 42}
                    y1={Math.sin(((deg - 30) * Math.PI) / 180) * 42}
                    x2={Math.cos(radMid) * 18}
                    y2={Math.sin(radMid) * 18}
                  />
                </g>
              );
            })}
            <circle r="4" fill={INK.gold} stroke="none" />
          </g>
        </svg>
      );

    case 'seigaiha':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <clipPath id="sei-clip">
            <rect x="14" y="18" width="92" height="84" rx="8" />
          </clipPath>
          <g clipPath="url(#sei-clip)">
            <rect x="14" y="18" width="92" height="84" fill="#EFF3F5" />
            {[
              [14, 52],
              [60, 52],
              [106, 52],
              [37, 76],
              [83, 76],
              [14, 102],
              [60, 102],
              [106, 102],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="28" fill={INK.indigo} />
                <circle cx={cx} cy={cy} r="22" fill={INK.paper} />
                <circle cx={cx} cy={cy} r="17" fill={INK.slate} />
                <circle cx={cx} cy={cy} r="11" fill={INK.paper} />
                <circle cx={cx} cy={cy} r="6" fill={INK.indigo} />
              </g>
            ))}
          </g>
          <rect
            x="14"
            y="18"
            width="92"
            height="84"
            rx="8"
            fill="none"
            stroke={INK.indigo}
            strokeWidth="2.5"
          />
        </svg>
      );

    case 'shippo':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <circle cx="0" cy="-18" r="22" fill={INK.vermilion} fillOpacity="0.22" stroke={INK.vermilion} strokeWidth="2.5" />
            <circle cx="0" cy="18" r="22" fill={INK.vermilion} fillOpacity="0.22" stroke={INK.vermilion} strokeWidth="2.5" />
            <circle cx="-18" cy="0" r="22" fill={INK.vermilion} fillOpacity="0.22" stroke={INK.vermilion} strokeWidth="2.5" />
            <circle cx="18" cy="0" r="22" fill={INK.vermilion} fillOpacity="0.22" stroke={INK.vermilion} strokeWidth="2.5" />
            <polygon points="0,-12 12,0 0,12 -12,0" fill={INK.gold} />
            <circle r="4" fill={INK.paper} />
          </g>
        </svg>
      );

    case 'kikko':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <polygon
              points="0,-40 34.6,-20 34.6,20 0,40 -34.6,20 -34.6,-20"
              fill={INK.gold}
              fillOpacity="0.18"
              stroke={INK.gold}
              strokeWidth="4"
            />
            <polygon
              points="0,-29 25,-14.5 25,14.5 0,29 -25,14.5 -25,-14.5"
              fill="none"
              stroke={INK.sumi}
              strokeWidth="2.2"
            />
            <polygon
              points="0,-16 13.8,-8 13.8,8 0,16 -13.8,8 -13.8,-8"
              fill={INK.gold}
            />
            <circle r="5" fill={INK.sumi} />
          </g>
        </svg>
      );

    case 'yagasuri':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <clipPath id="yaga-clip">
            <rect x="20" y="18" width="80" height="84" rx="8" />
          </clipPath>
          <g clipPath="url(#yaga-clip)">
            <rect x="20" y="18" width="80" height="84" fill={INK.paper} />
            {[16, 40, 64, 88].map((y) => (
              <g key={y}>
                <polygon points={`20,${y} 40,${y + 12} 40,${y + 24} 20,${y + 12}`} fill={INK.plum} />
                <polygon points={`60,${y} 40,${y + 12} 40,${y + 24} 60,${y + 12}`} fill={INK.coral} opacity="0.65" />
                <polygon points={`60,${y} 80,${y + 12} 80,${y + 24} 60,${y + 12}`} fill={INK.plum} />
                <polygon points={`100,${y} 80,${y + 12} 80,${y + 24} 100,${y + 12}`} fill={INK.coral} opacity="0.65" />
              </g>
            ))}
          </g>
          <rect
            x="20"
            y="18"
            width="80"
            height="84"
            rx="8"
            fill="none"
            stroke={INK.plum}
            strokeWidth="2.5"
          />
        </svg>
      );

    case 'ichimatsu':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <rect x="22" y="22" width="76" height="76" rx="4" fill={INK.paper} stroke={INK.sumi} strokeWidth="2.5" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) =>
              (r + c) % 2 === 0 ? (
                <rect
                  key={`${r}-${c}`}
                  x={22 + c * 19}
                  y={22 + r * 19}
                  width="19"
                  height="19"
                  fill={INK.pine}
                />
              ) : null
            )
          )}
        </svg>
      );

    case 'hishi':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <polygon points="0,-42 42,0 0,42 -42,0" fill="none" stroke={INK.indigo} strokeWidth="5" />
            <polygon points="0,-29 29,0 0,29 -29,0" fill="none" stroke={INK.slate} strokeWidth="3.5" />
            <polygon points="0,-16 16,0 0,16 -16,0" fill={INK.vermilion} />
            <circle r="4" fill={INK.paper} />
          </g>
        </svg>
      );

    case 'tomoe':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <circle r="38" fill="none" stroke={INK.sumi} strokeWidth="3.5" />
            {[0, 120, 240].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <circle cx="0" cy="-16" r="10.5" fill={INK.vermilion} />
                <path
                  d="M9.5 -20 C19 -14 23 2 10 14 C16 0 10 -10 2 -12Z"
                  fill={INK.vermilion}
                />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'wachigai':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g fill="none" strokeWidth="6.5">
            <circle cx="48" cy="52" r="24" stroke={INK.slate} />
            <circle cx="72" cy="52" r="24" stroke={INK.indigo} />
            <circle cx="60" cy="72" r="24" stroke={INK.gold} />
          </g>
        </svg>
      );

    case 'hanabishi':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <polygon
              points="0,-42 42,0 0,42 -42,0"
              fill={INK.gold}
              fillOpacity="0.16"
              stroke={INK.gold}
              strokeWidth="2.5"
            />
            {[0, 90, 180, 270].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-17"
                rx="9"
                ry="14"
                transform={`rotate(${deg})`}
                fill={INK.gold}
              />
            ))}
            <circle r="7" fill={INK.vermilion} />
          </g>
        </svg>
      );

    case 'igeta':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g stroke={INK.sumi} strokeWidth="9" strokeLinecap="square">
            <line x1="22" y1="44" x2="98" y2="44" />
            <line x1="22" y1="76" x2="98" y2="76" />
            <line x1="44" y1="22" x2="44" y2="98" />
            <line x1="76" y1="22" x2="76" y2="98" />
          </g>
          <rect x="48.5" y="48.5" width="23" height="23" fill={INK.vermilion} />
        </svg>
      );

    case 'uroko':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <g transform="translate(60 60)">
            <polygon points="0,-36 38,30 -38,30" fill={INK.coral} />
            <polygon points="0,-36 19,-3 -19,-3" fill={INK.vermilion} />
            <polygon points="-19,-3 0,30 -38,30" fill={INK.indigo} />
            <polygon points="19,-3 38,30 0,30" fill={INK.indigo} />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <circle cx="60" cy="60" r="28" fill={INK.vermilion} opacity="0.2" />
          <polygon points="60,26 84,60 60,94 36,60" fill={INK.indigo} />
          <circle cx="60" cy="60" r="9" fill={INK.gold} />
        </svg>
      );
  }
}

export function CardFrontArt({definition}: {definition: CardDefinition}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (definition.imageUrl && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-[#FAF9F5]">
        <img
          src={definition.imageUrl}
          alt={definition.name}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center mix-blend-multiply select-none"
          style={{
            transform: definition.imageScale
              ? `scale(${definition.imageScale})`
              : undefined,
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-[6px] bg-[#FAF9F5] p-1">
      <VectorMotif svgKey={definition.svgKey} />
    </div>
  );
}
