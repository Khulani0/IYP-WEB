// The games. Each has a daily or practice puzzle that lives on the reader's own device (no accounts, no tracking).
// The name, the hook and the three-line rules are written once here and used by the hub, the home page strip,
// each game page and the sitemap, so they never disagree.
export interface Game {
  slug: string;
  name: string;
  /** One line, shown on the tile and in the page description. */
  hook: string;
  /** Three short lines, always visible on the game page. */
  rules: [string, string, string];
  /** Meta description for the game page (110 to 155 characters). */
  description: string;
  /** True when the whole country gets the same puzzle each day, switching at midnight South African time. */
  daily: boolean;
  /** localStorage suffix: the key is iyp-games-v1:<store>. */
  store: string;
  /** One bright accent for the icon. The rest of the tile uses the site palette. */
  accent: string;
  /** Short label for the kind of game, shown on the tile. */
  kind: string;
}

export const GAMES: Game[] = [
  {
    slug: 'fivefold',
    name: 'Fivefold',
    hook: 'Find the five-letter word in six tries.',
    rules: [
      'Guess the hidden five-letter word. You have six tries.',
      'After each try, every letter shows blue (right place), orange (in the word, wrong place) or grey (not in the word). Each also has its own shape.',
      'Everyone gets the same word each day. A new one starts at midnight, South African time.',
    ],
    description: 'Fivefold is a free daily word puzzle. Find the hidden five-letter word in six tries, keep a streak on your own phone and share your result.',
    daily: true, store: 'fivefold', accent: '#ffb400', kind: 'Daily word puzzle',
  },
  {
    slug: 'morabaraba',
    name: 'Morabaraba',
    hook: 'The traditional strategy board game. Make mills, shoot cows.',
    rules: [
      'Each player has 12 cows. Take turns placing them, then moving them along the lines.',
      'Three cows in a row on a line make a mill. A mill lets you shoot one of your opponent’s cows.',
      'Win by leaving your opponent with two cows, or with no move. At three cows, yours can fly.',
    ],
    description: 'Play Morabaraba, the traditional Southern African board game, against the computer or a friend on one phone. Free, with no sign-up.',
    daily: false, store: 'morabaraba', accent: '#22c7e0', kind: 'Board game',
  },
  {
    slug: 'fact-or-fib',
    name: 'Fact or Fib',
    hook: 'Ten statements about South Africa. Which are true?',
    rules: [
      'Read each statement about South Africa and tap True or False.',
      'You see a one-line explanation and its source straight away.',
      'Everyone gets the same ten each day. Practise as often as you like.',
    ],
    description: 'Fact or Fib is a free daily quiz of ten statements about South Africa. Tap True or False, learn the source and share your score.',
    daily: true, store: 'fib', accent: '#ff7a59', kind: 'Daily quiz',
  },
];

export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug)!;
