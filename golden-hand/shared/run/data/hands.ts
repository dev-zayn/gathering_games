// The ten hands: their names and what they are worth at each level.
// RULES.md, "Hands".

import type { HandType } from '../types'

export interface HandInfo {
  id: HandType
  name: string
  /** Base points and mult at level 1. */
  points: number
  mult: number
  /** What each level past the first adds. */
  perPoints: number
  perMult: number
}

const hand = (id: HandType, name: string, points: number, mult: number, perPoints: number, perMult: number): HandInfo => ({
  id,
  name,
  points,
  mult,
  perPoints,
  perMult,
})

export const HANDS: Readonly<Record<HandType, HandInfo>> = {
  five: hand('five', 'خماسية', 130, 11, 40, 3),
  straightFlush: hand('straightFlush', 'متتالية ملوّنة', 110, 8, 40, 4),
  four: hand('four', 'رباعية', 70, 6, 32, 3),
  fullHouse: hand('fullHouse', 'البيت الكامل', 48, 4, 26, 2),
  flush: hand('flush', 'لون واحد', 40, 4, 20, 2),
  straight: hand('straight', 'متتالية', 36, 4, 28, 2),
  three: hand('three', 'ثلاثية', 32, 3, 22, 2),
  twoPair: hand('twoPair', 'زوجان', 24, 2, 18, 1),
  pair: hand('pair', 'زوج', 12, 2, 12, 1),
  high: hand('high', 'أعلى ورقة', 6, 1, 8, 1),
}

/** A hand's base at level n: base + (n − 1) × per level. */
export function handBase(type: HandType, level: number): { points: number; mult: number } {
  const h = HANDS[type]
  const up = Math.max(0, level - 1)
  return { points: h.points + up * h.perPoints, mult: h.mult + up * h.perMult }
}
