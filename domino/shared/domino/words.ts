// The words the rules lend the screens (neutral Arabic).

import type { Kind, Level, Target } from './types'

export const LEVEL_NAMES: Readonly<Record<Level, string>> = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' }

export const KIND_NAMES: Readonly<Record<Kind, string>> = { draw: 'سحب', block: 'بلوك' }

export const TARGET_NAMES: Readonly<Record<Target, string>> = { 0: 'جولة واحدة', 50: '50 نقطة', 100: '100 نقطة', 150: '150 نقطة' }

/** The computer's players, a name each, in the order they take seats. */
export const BOT_NAMES = ['سامي', 'ليلى', 'نادر'] as const

export const TEAM_NAMES = ['الفريق الأول', 'الفريق الثاني'] as const

export const PLACE_NAMES = ['الأول', 'الثاني', 'الثالث', 'الرابع'] as const
