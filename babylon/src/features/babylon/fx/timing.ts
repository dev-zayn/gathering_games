import type { RunEvent } from '@shared/run/types'

// How long each event's theatre takes, in ms at normal speed. The director cuts
// a script at three times its budget, so a budget is the most a script may want.

/** One beat of a play's count: quicker the more beats there are. */
export const stepMs = (beats: number): number => Math.max(130, Math.min(300, 360 - beats * 10))

/** A card dealt or drawn into the hand, one after another. */
export const CARD_MS = 70

export function eventMs(e: RunEvent): number {
  switch (e.k) {
    case 'deal':
      // A keeper wakes first.
      return 1900 + e.cards.length * CARD_MS
    case 'draw':
      return 200 + e.cards.length * CARD_MS
    case 'play':
      return 1200 + e.steps.length * stepMs(e.steps.length) + 1400
    case 'discard':
      return 380
    case 'blown':
      return 800
    case 'cleared':
      return 1600
    case 'lost':
      return 2400
    case 'won':
      return 3200
    case 'skip':
      return 900
    case 'use':
      return 700
    case 'buy':
    case 'sell':
      return 300
    case 'reroll':
      return 400
    case 'grow':
      return 400
  }
}
