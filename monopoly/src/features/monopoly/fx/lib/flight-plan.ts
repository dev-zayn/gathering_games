import { randomBetween, randomSign } from './chance'
import type { Point } from './places'

// Who flies where and when: worked out once by a script, so a moment re-rendering never re-rolls its coins.

export type FlightArt = 'coin' | 'note' | 'bag' | 'tax' | 'key' | 'paper' | 'deed'

export interface Flight {
  art: FlightArt
  from: Point
  to: Point
  delay: number
  ms: number
  lift: number
  spin: number
  s0: number
  s1: number
  /** Bends through this point rather than on a plain arc. */
  via?: Point
  /** On a note: its figure. On a deed: the space. */
  tile?: number
  amount?: number
}

/** More money, more metal: 1 to 10 pieces. */
export const piecesFor = (amount: number): number => Math.max(1, Math.min(10, Math.round(Math.sqrt(amount) / 2.2)))

const near = (p: Point, r: number): Point => ({ x: p.x + randomBetween(-r, r), y: p.y + randomBetween(-r * 0.6, r * 0.6) })

/** Coins, or notes for real money, thrown one after another inside `spreadMs`. */
export function moneyFlights(amount: number, from: Point, to: Point, flightMs: number, spreadMs: number): Flight[] {
  const n = piecesFor(amount)
  const notes = amount >= 100
  return Array.from({ length: n }, (_, i): Flight => {
    const note = notes && (i % 3 === 0 || amount >= 400)
    return {
      art: note ? 'note' : 'coin',
      from: near(from, 12),
      to: near(to, 6),
      delay: n > 1 ? (i / (n - 1)) * spreadMs : 0,
      ms: flightMs,
      lift: 46 + randomBetween(0, 56),
      spin: note ? randomBetween(-30, 30) : 360 * randomSign() * 2,
      s0: note ? 0.8 : 0.85,
      s1: note ? 0.45 : 0.6,
      amount: note ? (amount >= 500 ? 500 : 100) : undefined,
    }
  })
}

/** انطلق's pay: shot up in a fanned jet off the tile, every coin curling over to the purse. */
export function fountain(tile: Point, purse: Point, count: number, flightMs: number, spreadMs: number): Flight[] {
  return Array.from({ length: count }, (_, i): Flight => {
    const fan = ((i % 5) - 2) * 34 + randomBetween(-10, 10)
    return {
      art: 'coin',
      from: near(tile, 8),
      to: near(purse, 6),
      via: { x: tile.x + fan * 1.5, y: Math.max(60, tile.y - randomBetween(250, 340)) },
      delay: (i / Math.max(1, count - 1)) * spreadMs,
      ms: flightMs,
      lift: 0,
      spin: 720 * randomSign(),
      s0: 1,
      s1: 0.6,
    }
  })
}

/** Coins flung out from a point, each falling back: a small burst of money. */
export function spray(at: Point, count: number, flightMs: number): Flight[] {
  return Array.from({ length: count }, (_, i): Flight => {
    const dir = (i / Math.max(1, count - 1) - 0.5) * 2
    return {
      art: 'coin',
      from: at,
      to: { x: at.x + dir * randomBetween(50, 80), y: at.y + randomBetween(20, 50) },
      delay: randomBetween(0, 50),
      ms: flightMs,
      lift: randomBetween(70, 110),
      spin: 540 * randomSign(),
      s0: 0.75,
      s1: 0.7,
    }
  })
}

export interface Drop {
  art: 'coin' | 'note'
  x: number
  sway: number
  spin: number
  delay: number
  ms: number
  amount?: number
}

/** Things falling across the screen's width. */
export function rain(count: number, width: number, arts: readonly Drop['art'][], spreadMs: number, fallMs: number, center?: { x: number; r: number }): Drop[] {
  return Array.from({ length: count }, (_, i): Drop => {
    const art = arts[i % arts.length] ?? 'coin'
    return {
      art,
      x: center ? center.x + randomBetween(-center.r, center.r) : randomBetween(0.04, 0.96) * width,
      sway: randomBetween(8, 34) * randomSign(),
      spin: randomBetween(120, 540) * randomSign(),
      delay: randomBetween(0, spreadMs),
      ms: fallMs * randomBetween(0.8, 1.2),
      amount: art === 'note' ? 100 : undefined,
    }
  })
}
