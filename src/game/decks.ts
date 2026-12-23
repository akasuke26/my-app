import type {CardDefinition, CardInstance, DeckTheme, Difficulty} from './types';
import {DIFFICULTY_CONFIGS} from './types';

// Exact paths returned by generate_image (Phase 1)
const ILLUSTRATED_CORE: CardDefinition[] = [
  {
    id: 'tsuru',
    name: '鶴',
    reading: 'つる',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_tsuru_1797914029793.jpg',
    imageScale: 1.08,
    svgKey: 'tsuru',
    accentColor: '#C84232',
  },
  {
    id: 'koi',
    name: '錦鯉',
    reading: 'にしきごい',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_koi_1797914028985.jpg',
    // Zoom past the subtle deckle paper border inside the generated print
    imageScale: 1.42,
    svgKey: 'koi',
    accentColor: '#C84232',
  },
  {
    id: 'sakura',
    name: '桜',
    reading: 'さくら',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_sakura_1797914029521.jpg',
    imageScale: 1.08,
    svgKey: 'sakura',
    accentColor: '#D97866',
  },
  {
    id: 'fuji',
    name: '富士',
    reading: 'ふじ',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_fuji_1797914028310.jpg',
    imageScale: 1.12,
    svgKey: 'fuji',
    accentColor: '#243D59',
  },
  {
    id: 'tsuki',
    name: '月見',
    reading: 'つきみ',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_tsuki_1797914028505.jpg',
    imageScale: 1.1,
    svgKey: 'tsuki',
    accentColor: '#C89B3C',
  },
  {
    id: 'neko',
    name: '招き猫',
    reading: 'まねきねこ',
    deck: 'illustrated',
    imageUrl: '/src/assets/images/card_neko_1797914030986.jpg',
    imageScale: 1.1,
    svgKey: 'neko',
    accentColor: '#C84232',
  },
];

// Cohesive custom woodblock-palette vector prints used for Botanical deck and Illustrated 8/12-pair expansion
const BOTANICAL_CARDS: CardDefinition[] = [
  {
    id: 'ume',
    name: '梅',
    reading: 'うめ',
    deck: 'botanical',
    svgKey: 'ume',
    accentColor: '#C84232',
  },
  {
    id: 'momiji',
    name: '紅葉',
    reading: 'もみじ',
    deck: 'botanical',
    svgKey: 'momiji',
    accentColor: '#C84232',
  },
  {
    id: 'tsubaki',
    name: '椿',
    reading: 'つばき',
    deck: 'botanical',
    svgKey: 'tsubaki',
    accentColor: '#B83630',
  },
  {
    id: 'chidori',
    name: '千鳥',
    reading: 'ちどり',
    deck: 'botanical',
    svgKey: 'chidori',
    accentColor: '#243D59',
  },
  {
    id: 'sensu',
    name: '扇',
    reading: 'おうぎ',
    deck: 'botanical',
    svgKey: 'sensu',
    accentColor: '#C89B3C',
  },
  {
    id: 'chochin',
    name: '提灯',
    reading: 'ちょうちん',
    deck: 'botanical',
    svgKey: 'chochin',
    accentColor: '#C84232',
  },
  {
    id: 'take',
    name: '竹',
    reading: 'たけ',
    deck: 'botanical',
    svgKey: 'take',
    accentColor: '#2A5745',
  },
  {
    id: 'kiku',
    name: '菊',
    reading: 'きく',
    deck: 'botanical',
    svgKey: 'kiku',
    accentColor: '#C89B3C',
  },
  {
    id: 'hasu',
    name: '蓮',
    reading: 'はす',
    deck: 'botanical',
    svgKey: 'hasu',
    accentColor: '#D97866',
  },
  {
    id: 'cho',
    name: '蝶',
    reading: 'ちょう',
    deck: 'botanical',
    svgKey: 'cho',
    accentColor: '#243D59',
  },
  {
    id: 'hyotan',
    name: '瓢箪',
    reading: 'ひょうたん',
    deck: 'botanical',
    svgKey: 'hyotan',
    accentColor: '#6A8A76',
  },
  {
    id: 'suzu',
    name: '鈴',
    reading: 'すず',
    deck: 'botanical',
    svgKey: 'suzu',
    accentColor: '#C89B3C',
  },
];

// Traditional Japanese geometric crest / pattern cards
const GEOMETRIC_CARDS: CardDefinition[] = [
  {
    id: 'asanoha',
    name: '麻の葉',
    reading: 'あさのは',
    deck: 'geometric',
    svgKey: 'asanoha',
    accentColor: '#2A5745',
  },
  {
    id: 'seigaiha',
    name: '青海波',
    reading: 'せいがいは',
    deck: 'geometric',
    svgKey: 'seigaiha',
    accentColor: '#243D59',
  },
  {
    id: 'shippo',
    name: '七宝',
    reading: 'しっぽう',
    deck: 'geometric',
    svgKey: 'shippo',
    accentColor: '#C84232',
  },
  {
    id: 'kikko',
    name: '亀甲',
    reading: 'きっこう',
    deck: 'geometric',
    svgKey: 'kikko',
    accentColor: '#C89B3C',
  },
  {
    id: 'yagasuri',
    name: '矢絣',
    reading: 'やがすり',
    deck: 'geometric',
    svgKey: 'yagasuri',
    accentColor: '#783B52',
  },
  {
    id: 'ichimatsu',
    name: '市松',
    reading: 'いちまつ',
    deck: 'geometric',
    svgKey: 'ichimatsu',
    accentColor: '#2A5745',
  },
  {
    id: 'sayagata',
    name: '菱紋',
    reading: 'ひしもん',
    deck: 'geometric',
    svgKey: 'hishi',
    accentColor: '#243D59',
  },
  {
    id: 'tomoe',
    name: '巴',
    reading: 'ともえ',
    deck: 'geometric',
    svgKey: 'tomoe',
    accentColor: '#C84232',
  },
  {
    id: 'wachigai',
    name: '輪違',
    reading: 'わちがい',
    deck: 'geometric',
    svgKey: 'wachigai',
    accentColor: '#4B647D',
  },
  {
    id: 'kikubishi',
    name: '花菱',
    reading: 'はなびし',
    deck: 'geometric',
    svgKey: 'hanabishi',
    accentColor: '#C89B3C',
  },
  {
    id: 'igeta',
    name: '井桁',
    reading: 'いげた',
    deck: 'geometric',
    svgKey: 'igeta',
    accentColor: '#252A28',
  },
  {
    id: 'uroko',
    name: '鱗紋',
    reading: 'うろこもん',
    deck: 'geometric',
    svgKey: 'uroko',
    accentColor: '#D97866',
  },
];

export function getShowcaseCards(): CardDefinition[] {
  return [ILLUSTRATED_CORE[3], ILLUSTRATED_CORE[0], ILLUSTRATED_CORE[2]];
}

export function getDeckPool(theme: DeckTheme): CardDefinition[] {
  if (theme === 'illustrated') {
    // Always prioritize the 6 generated woodblock illustrations first so Easy (6 pairs) is 100% generated art
    return [...ILLUSTRATED_CORE, ...BOTANICAL_CARDS.slice(0, 6)];
  }
  if (theme === 'botanical') {
    return BOTANICAL_CARDS;
  }
  return GEOMETRIC_CARDS;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createDeckBoard(
  theme: DeckTheme,
  difficulty: Difficulty
): CardInstance[] {
  const {pairs} = DIFFICULTY_CONFIGS[difficulty];
  const pool = getDeckPool(theme);

  // For illustrated Easy mode, keep all 6 generated cards; for botanical/geometric, shuffle pool for variety
  const selected =
    theme === 'illustrated'
      ? pool.slice(0, pairs)
      : shuffle(pool).slice(0, pairs);

  const paired: CardInstance[] = [];
  for (const def of selected) {
    paired.push({
      uid: `${def.id}-a`,
      pairId: def.id,
      definition: def,
      isFlipped: false,
      isMatched: false,
      matchedBy: null,
      isMismatched: false,
      justMatched: false,
      isHinted: false,
    });
    paired.push({
      uid: `${def.id}-b`,
      pairId: def.id,
      definition: def,
      isFlipped: false,
      isMatched: false,
      matchedBy: null,
      isMismatched: false,
      justMatched: false,
      isHinted: false,
    });
  }

  return shuffle(paired);
}
