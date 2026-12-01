import type { RunView } from '@shared/protocol'
import type { Card, HandType } from '@shared/run/types'
import { evaluate, handBase } from '@shared/run'
import { dealerNow } from './run'

/** The hand the lifted cards make and its base at its level (Nergal: level 1), before a play. */
export function previewOf(run: RunView, picked: readonly Card[]): { hand: HandType; level: number; points: number; mult: number } | null {
  if (picked.length === 0) return null
  const { hand } = evaluate(picked)
  const level = dealerNow(run) === 'inspector' ? 1 : run.levels[hand]
  const base = handBase(hand, level)
  return { hand, level, points: base.points, mult: base.mult }
}
