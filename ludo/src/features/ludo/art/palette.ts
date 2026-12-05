import type { Colour } from '@shared/ludo'

// The art's colours (SVG fills; the screens use the Tailwind tokens in index.css, the
// same values). The four are a printed board's: a warm red, a field green, a sunflower
// yellow, a sky blue, each with its light, its shade and a pale tint.

export interface Tone {
  base: string
  lit: string
  deep: string
  tint: string
}

export const TONES: Readonly<Record<Colour, Tone>> = {
  0: { base: '#e0393e', lit: '#ff7b72', deep: '#8e1b22', tint: '#f9d5d2' },
  1: { base: '#2c9f4b', lit: '#73d98a', deep: '#14592a', tint: '#d3efd9' },
  2: { base: '#f4bd1a', lit: '#ffe07a', deep: '#a3730a', tint: '#fcefc4' },
  3: { base: '#2878dc', lit: '#78b4ff', deep: '#14478c', tint: '#d3e5fb' },
}

/** The printing ink, the card, its shade, and the die's white. */
export const INK = '#2a1d14'
export const CARD = '#fbf6ea'
export const CARD_DEEP = '#e9dfca'
export const WHITE = '#ffffff'
/** Brass and its shades (the medal). */
export const BRASS = { base: '#f0a83a', lit: '#ffd58a', deep: '#9a5a12' } as const

/** A star's outline: `points` points about (cx, cy). */
export function starPath(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const d: string[] = []
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = -Math.PI / 2 + (i * Math.PI) / points
    d.push(`${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`)
  }
  return `${d.join('')}Z`
}
