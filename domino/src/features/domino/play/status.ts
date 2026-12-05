import type { DominoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { passed } from '../lib/seats'

/** What happens now, in a line: this hand's move, or whose turn it is. */
export function statusOf(view: DominoView, shown: Shown, busy: boolean, seat: number, picked: boolean): { text: string; mine: boolean } {
  if (view.phase !== 'play') return { text: view.phase === 'over' ? 'انتهت المباراة' : 'انتهت الجولة', mine: false }
  const turn = busy ? shown.turn : view.turn
  const who = view.seats[turn]
  if (turn !== seat || busy || view.can.play.length === 0) {
    if (!who) return { text: '', mine: false }
    if (who.bot) return { text: `${who.name} يفكّر…`, mine: false }
    return { text: turn === seat && !passed(view) ? 'دورك' : `دور ${who.name}`, mine: false }
  }
  const named = passed(view) ? `${who?.name ?? ''}: ` : ''
  if (view.lead && !view.chain.first) return { text: `${named}افتح بالحجر ${String(view.lead[0])}|${String(view.lead[1])}`, mine: true }
  if (picked) return { text: `${named}اختر طرفًا على الطاولة`, mine: true }
  return { text: named ? `${named}العب حجرًا` : 'دورك: العب حجرًا', mine: true }
}
