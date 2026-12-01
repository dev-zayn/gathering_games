// The climb: the club's eight floors, what each table asks, and the floors past
// the golden one for a run that goes on. RULES.md, "The climb: floors and tables".

import type { DealerId, TrialIndex } from '../types'

const FLOORS: readonly { name: string; base: number }[] = [
  { name: 'الردهة', base: 250 },
  { name: 'قاعة المرايا', base: 700 },
  { name: 'صالة الجاز', base: 1800 },
  { name: 'المكتبة', base: 4500 },
  { name: 'قاعة الكريستال', base: 10000 },
  { name: 'الشرفة', base: 19000 },
  { name: 'الجناح الملكي', base: 33000 },
  { name: 'الطابق الذهبي', base: 52000 },
]

/** A solo run's length (and a room's longest). */
export const LAST_FLOOR = FLOORS.length

/** The two ordinary tables' names; the third is named for its dealer. */
export const TRIAL_NAMES: readonly [string, string] = ['الطاولة الأولى', 'الطاولة الثانية']

/** Floor n's name; past the eighth «الطابق n». */
export const floorName = (floor: number): string => FLOORS[floor - 1]?.name ?? `الطابق ${String(floor)}`

/** Floor n's base target; past the eighth 52,000 × 1.7^(n − 8). */
export function floorBase(floor: number): number {
  const known = FLOORS[floor - 1]
  if (known) return known.base
  return 52000 * Math.pow(1.7, floor - LAST_FLOOR)
}

/** A tidy number: to 10 under 1,000, to 50 under 10,000, to 500 under 100,000, then to 5,000. */
export function tidy(n: number): number {
  const step = n < 1000 ? 10 : n < 10000 ? 50 : n < 100000 ? 500 : 5000
  return Math.round(n / step) * step
}

/** What a trial asks: the floor's base × 1, 1.5, or 2 for the dealer (the tycoon × 3), tidied. */
export function targetOf(floor: number, trial: TrialIndex, dealer: DealerId | null): number {
  const times = trial === 0 ? 1 : trial === 1 ? 1.5 : dealer === 'tycoon' ? 3 : 2
  return tidy(floorBase(floor) * times)
}

/** What a beaten trial pays on its own: 3, 4, the dealer 5. */
export const TRIAL_REWARDS: readonly [number, number, number] = [3, 4, 5]
