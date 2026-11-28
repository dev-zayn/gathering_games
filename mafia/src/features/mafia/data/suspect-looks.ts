// How each seat at the table is drawn in its mugshot: a headwear, a coat, a
// skin, the wall behind. A seat's look comes from its place in the room
// (`lookOf`), so a player keeps one face the whole game on every phone.
// Raw values: an SVG's fills are values, not classes.

export type Headwear = 'fedora' | 'cap' | 'bob' | 'waves' | 'bald' | 'slick' | 'cloche' | 'beret'

export interface Look {
  wear: Headwear
  coat: string
  coatShade: string
  skin: string
  skinShade: string
  hair: string
  /** The mugshot's wall. */
  wall: string
}

const WEAR: readonly Headwear[] = ['fedora', 'bob', 'cap', 'waves', 'bald', 'cloche', 'slick', 'beret']

const COATS: readonly (readonly [string, string])[] = [
  ['#3b4a6b', '#28334c'],
  ['#7a2f3c', '#561f29'],
  ['#4f5d35', '#363f23'],
  ['#5d3f70', '#412b4f'],
  ['#2f6266', '#204446'],
  ['#80502c', '#5a381e'],
  ['#3a3b47', '#26262f'],
  ['#7a6a2c', '#55491d'],
]

const SKINS: readonly (readonly [string, string])[] = [
  ['#e2b48b', '#b9875f'],
  ['#c98f62', '#9a6740'],
  ['#f0c9a4', '#c99c74'],
  ['#a8714a', '#7c5033'],
]

const HAIR = ['#3a2a20', '#1e1a18', '#6b4a2e', '#8c6a46', '#4a2a22'] as const

const WALLS = ['#c9d3e0', '#e3cfa8', '#cfe0d2', '#e6c9c9', '#d7cfe6', '#e8dcb5', '#c8dcdc', '#e0d0c0'] as const

/** The look of the seat at `index` in the room (0 → 15 all different). */
export function lookOf(index: number): Look {
  const i = Math.max(0, index)
  const coat = COATS[(i * 3) % COATS.length] ?? COATS[0]
  const skin = SKINS[(i * 3 + Math.floor(i / 4)) % SKINS.length] ?? SKINS[0]
  return {
    wear: WEAR[i % WEAR.length] ?? 'fedora',
    coat: coat?.[0] ?? '#3b4a6b',
    coatShade: coat?.[1] ?? '#28334c',
    skin: skin?.[0] ?? '#e2b48b',
    skinShade: skin?.[1] ?? '#b9875f',
    hair: HAIR[(i * 2 + Math.floor(i / 8)) % HAIR.length] ?? '#3a2a20',
    wall: WALLS[(i * 5 + 1 + Math.floor(i / 8)) % WALLS.length] ?? '#c9d3e0',
  }
}
