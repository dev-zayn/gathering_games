import type { UnoOptions } from '@shared/protocol'

// The setup's choices, as tiles: the host's in a room (OptionsPicker), the
// player's against the computer (SoloSetup).

export interface Choice<V> {
  value: V
  title: string
  note?: string
}

export const TARGETS: readonly Choice<UnoOptions['target']>[] = [
  { value: 0, title: 'يد وحدة', note: 'جولة سريعة' },
  { value: 200, title: 'لين 200', note: 'كم يد' },
  { value: 500, title: 'لين 500', note: 'مثل العلبة' },
]

export const SCORINGS: readonly Choice<UnoOptions['scoring']>[] = [
  { value: 'winner', title: 'اللي يخلّص ياخذ', note: 'نقاط ورق الباقين' },
  { value: 'low', title: 'كل واحد يحسب ورقه', note: 'الأقل يفوز' },
]

/** Against the computer: one hand, or to 200 (a game to 500 is a room's evening). */
export const SOLO_TARGETS = TARGETS.filter((t) => t.value !== 500)

export const BOT_COUNTS: readonly Choice<number>[] = [1, 2, 3, 4, 5].map((n) => ({ value: n, title: String(n) }))

/** «إنت و3 لاعبين كمبيوتر»: who sits at the table. */
export function tableLine(bots: number): string {
  if (bots === 1) return 'إنت ولاعب كمبيوتر واحد'
  if (bots === 2) return 'إنت ولاعبين كمبيوتر ثنين'
  return `إنت و${String(bots)} لاعبين كمبيوتر`
}
