// The computer's three players, as the table names them. As-Suli was the
// master of Abbasid Baghdad's chess, the strongest player of his age.

import type { BotLevel } from '../protocol'

export const BOTS: Readonly<Record<BotLevel, { name: string; line: string }>> = {
  easy: { name: 'أبو جاسم', line: 'يلعب للونسة، ويفلت قطعه' },
  medium: { name: 'الأستاذ', line: 'مدرّس رياضة، يحسبها زين' },
  hard: { name: 'الصولي', line: 'شيخ الشطرنج ببغداد العباسية' },
}

/** The two sides on one phone. */
export const SIDE_NAMES = { w: 'الأبيض', b: 'الأسود' } as const
