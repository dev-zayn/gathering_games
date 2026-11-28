import type { UnoCard, UnoColor, UnoKind } from '@shared/protocol'

// The four colours as token classes (literal, so Tailwind sees them), and a
// hand sorted the way a player holds it.

export const SUIT_BG: Record<UnoColor, string> = {
  red: 'bg-suit-red',
  yellow: 'bg-suit-yellow',
  green: 'bg-suit-green',
  blue: 'bg-suit-blue',
}

/** A mark's tone on a card: the card's colour, or white card stock (the corners, the wilds). */
export type Tone = UnoColor | 'paper'

export const TONE_FILL: Record<Tone, string> = {
  red: 'fill-suit-red',
  yellow: 'fill-suit-yellow',
  green: 'fill-suit-green',
  blue: 'fill-suit-blue',
  paper: 'fill-paper',
}

export const TONE_STROKE: Record<Tone, string> = {
  red: 'stroke-suit-red',
  yellow: 'stroke-suit-yellow',
  green: 'stroke-suit-green',
  blue: 'stroke-suit-blue',
  paper: 'stroke-paper',
}

export const SUIT_FILL: Record<UnoColor, string> = TONE_FILL

/** A wild's called colour flaring out of the pile, and the glow under the pile. */
export const FLARE: Record<UnoColor, string> = {
  red: 'border-suit-red',
  yellow: 'border-suit-yellow',
  green: 'border-suit-green',
  blue: 'border-suit-blue',
}

export const GLOW: Record<UnoColor, string> = {
  red: 'from-suit-red/70',
  yellow: 'from-suit-yellow/70',
  green: 'from-suit-green/70',
  blue: 'from-suit-blue/70',
}

export const SUIT_TEXT: Record<UnoColor, string> = {
  red: 'text-suit-red',
  yellow: 'text-suit-yellow',
  green: 'text-suit-green',
  blue: 'text-suit-blue',
}

const COLOR_ORDER: Record<UnoColor, number> = { red: 0, yellow: 1, green: 2, blue: 3 }
const KIND_ORDER: Record<UnoKind, number> = { number: 0, skip: 1, reverse: 2, draw2: 3, wild: 4, custom: 5, wild4: 6 }

/** By colour, then numbers before symbols; the wilds at the end. */
export function sortHand(cards: readonly UnoCard[]): UnoCard[] {
  const colorOf = (c: UnoCard) => (c.color ? COLOR_ORDER[c.color] : 4)
  return [...cards].sort(
    (a, b) => colorOf(a) - colorOf(b) || KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || (a.value ?? 0) - (b.value ?? 0) || a.id - b.id,
  )
}

/** A card's own tilt on the pile, the same on every phone. */
export const tiltOf = (id: number): number => ((id * 37) % 23) - 11
