// How each seat is drawn as a contestant: a hairdo, its colour, a skin, a
// shirt, and the colour of the light behind them. A seat's look comes from its
// place in the room (`lookOf`), so a player keeps one face the whole game on
// every phone. Raw values: an SVG's fills are values, not classes.

/** Hairdos and hats that suit anyone: a seat's look never guesses at who sits in it. */
export type Hairdo = 'short' | 'cap' | 'curls' | 'beanie' | 'quiff' | 'headphones' | 'bun' | 'spiky'

export interface Look {
  hair: Hairdo
  hairColour: string
  skin: string
  skinShade: string
  shirt: string
  shirtShade: string
  /** The podium's light behind them. */
  light: string
  /** A cap's, a beanie's or the headphones' colour. */
  hat: string
}

const HAIRDOS: readonly Hairdo[] = ['short', 'cap', 'curls', 'beanie', 'quiff', 'headphones', 'bun', 'spiky']

const SKINS: readonly (readonly [string, string])[] = [
  ['#f1c9a2', '#d6a57a'],
  ['#d9a173', '#b77d50'],
  ['#b67b52', '#93603b'],
  ['#f6d7b8', '#dfb38c'],
]

const HAIR = ['#2b1a14', '#5a3420', '#1c1416', '#8a5a2e', '#3d2a4a'] as const

const SHIRTS: readonly (readonly [string, string])[] = [
  ['#ff6fae', '#d84a88'],
  ['#4fb6ff', '#2f8ad6'],
  ['#36d39a', '#1fa874'],
  ['#ff9a3c', '#d9741a'],
  ['#ffc83d', '#d9a118'],
  ['#9f7bff', '#7a55e0'],
  ['#ff5f5f', '#d63c3c'],
  ['#2fd0d0', '#1aa5a5'],
]

/** Hats' colours: their own, never the shirt's. */
const HATS = ['#7a55e0', '#d84a88', '#1fa874', '#2f8ad6', '#d9741a'] as const

const LIGHTS = ['#ffdb78', '#ff9fca', '#9fd6ff', '#93ecc6', '#ffc08a', '#c9b5ff'] as const

/** The look of the seat at `index` in the room (0 → 15 all different). */
export function lookOf(index: number): Look {
  const i = Math.max(0, index)
  const skin = SKINS[(i * 3 + Math.floor(i / 4)) % SKINS.length] ?? SKINS[0]
  const shirt = SHIRTS[(i * 5 + 1) % SHIRTS.length] ?? SHIRTS[0]
  return {
    hair: HAIRDOS[i % HAIRDOS.length] ?? 'short',
    hairColour: HAIR[(i * 2 + Math.floor(i / 8)) % HAIR.length] ?? '#2b1a14',
    skin: skin?.[0] ?? '#f1c9a2',
    skinShade: skin?.[1] ?? '#d6a57a',
    shirt: shirt?.[0] ?? '#ff6fae',
    shirtShade: shirt?.[1] ?? '#d84a88',
    light: LIGHTS[(i * 5 + Math.floor(i / 6)) % LIGHTS.length] ?? '#ffdb78',
    hat: HATS[(i * 3 + 1) % HATS.length] ?? '#7a55e0',
  }
}
