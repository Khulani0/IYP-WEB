// The games. Each has a daily or practice puzzle that lives on the reader's own device (no accounts, no tracking).
// The name, the hook and the short "How to play" lines are written once here and used by the hub, the home page strip,
// each game page and the sitemap, so they never disagree.
export interface Game {
  slug: string;
  name: string;
  /** One line, shown on the tile and in the page description. */
  hook: string;
  /** The "How to play" panel on the game page (closed until opened): three to five short lines, one sentence each. */
  how: string[];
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
    how: [
      'Guess the five-letter word in six tries.',
      'Each guess must be a real word.',
      'Tiles show if a letter is in the right place, in the word but elsewhere, or not in the word.',
      'A new word every day at midnight.',
    ],
    description: 'Fivefold is a free daily word puzzle. Find the hidden five-letter word in six tries, keep a streak on your own phone and share your result.',
    daily: true, store: 'fivefold', accent: '#ffb400', kind: 'Daily word puzzle',
  },
  {
    slug: 'morabaraba',
    name: 'Morabaraba',
    hook: 'The traditional strategy board game. Make mills, shoot cows.',
    how: [
      'Take turns placing your 12 cows on the points.',
      'Then move one cow along a line to the next empty point.',
      'Three in a row is a mill: remove one of your opponent’s cows.',
      'With three cows left, you may jump to any empty point.',
      'You win when your opponent has two cows or cannot move.',
    ],
    description: 'Play Morabaraba, the traditional Southern African board game, against the computer or a friend on one phone. Free, with no sign-up.',
    daily: false, store: 'morabaraba', accent: '#22c7e0', kind: 'Board game',
  },
  {
    slug: 'fact-or-fib',
    name: 'Fact or Fib',
    hook: 'Ten statements about South Africa and the world. Which are true?',
    how: [
      'Ten statements, many about South Africa. Tap True or False for each.',
      'After each answer you see a one-line explanation and a source.',
      'A new round every day at midnight.',
      'Practice rounds as often as you like.',
    ],
    description: 'Fact or Fib is a free daily quiz of ten statements about South Africa and the world. Tap True or False, learn the source and share your score.',
    daily: true, store: 'fib', accent: '#ff7a59', kind: 'Daily quiz',
  },
];

export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug)!;
