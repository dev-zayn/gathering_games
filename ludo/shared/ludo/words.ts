// The game's words for its colours and the computer's levels (neutral Arabic).

import type { Level } from './ai'
import type { Colour } from './types'

export const COLOUR_NAMES: Readonly<Record<Colour, string>> = { 0: 'الأحمر', 1: 'الأخضر', 2: 'الأصفر', 3: 'الأزرق' }

export const LEVEL_NAMES: Readonly<Record<Level, string>> = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' }

/** Places in words, from the first. */
export const PLACE_NAMES: readonly string[] = ['الأول', 'الثاني', 'الثالث', 'الرابع']
