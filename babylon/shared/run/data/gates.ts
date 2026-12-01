// The road: Babylon's eight gates, what each trial asks, and the gates past
// Ishtar's for a run that goes on. RULES.md, "The road: gates and trials".

import type { KeeperId, TrialIndex } from '../types'

const GATES: readonly { name: string; base: number }[] = [
  { name: 'بوابة سين', base: 250 },
  { name: 'بوابة أدد', base: 700 },
  { name: 'بوابة شمش', base: 1800 },
  { name: 'بوابة أوراش', base: 4500 },
  { name: 'بوابة إنليل', base: 10000 },
  { name: 'بوابة زبابا', base: 19000 },
  { name: 'بوابة مردوخ', base: 33000 },
  { name: 'بوابة عشتار', base: 52000 },
]

/** A solo run's length (and a room's longest). */
export const LAST_GATE = GATES.length

/** The two guards' names; the third trial is named for its keeper. */
export const TRIAL_NAMES: readonly [string, string] = ['حرس الباب', 'حرس السور']

/** Gate n's name; past the eighth «البوابة n». */
export const gateName = (gate: number): string => GATES[gate - 1]?.name ?? `البوابة ${String(gate)}`

/** Gate n's base target; past the eighth 52,000 × 1.7^(n − 8). */
export function gateBase(gate: number): number {
  const known = GATES[gate - 1]
  if (known) return known.base
  return 52000 * Math.pow(1.7, gate - LAST_GATE)
}

/** A tidy number: to 10 under 1,000, to 50 under 10,000, to 500 under 100,000, then to 5,000. */
export function tidy(n: number): number {
  const step = n < 1000 ? 10 : n < 10000 ? 50 : n < 100000 ? 500 : 5000
  return Math.round(n / step) * step
}

/** What a trial asks: the gate's base × 1, 1.5, or 2 for the keeper (Anzu × 3), tidied. */
export function targetOf(gate: number, trial: TrialIndex, keeper: KeeperId | null): number {
  const times = trial === 0 ? 1 : trial === 1 ? 1.5 : keeper === 'anzu' ? 3 : 2
  return tidy(gateBase(gate) * times)
}

/** What a beaten trial pays on its own: 3, 4, the keeper 5. */
export const TRIAL_REWARDS: readonly [number, number, number] = [3, 4, 5]
