import type { SalfaView } from '@shared/protocol'
import { nameFor } from '../../lib/players'

/** The line under the top bar: what the table is doing, from this phone's seat. */
export function statusLine(view: SalfaView, me: string): string {
  const turn = view.turn
  switch (view.phase) {
    case 'deal': {
      const left = view.players.filter((p) => p.dealt && p.connected && !p.seen).length
      return left === 0 ? 'كلكم شفتوا أوراقكم' : `ننتظر ${String(left)} يشوفون أوراقهم`
    }
    case 'ask':
      if (!turn) return ''
      if (turn.step === 'a') {
        if (turn.target === me) return `إنت تجاوب ${nameFor(view, turn.asker, me)}`
        if (turn.asker === me) return `${nameFor(view, turn.target, me)} يجاوبك`
        return `${nameFor(view, turn.target, me)} يجاوب ${nameFor(view, turn.asker, me)}`
      }
      if (turn.asker === me) return `إنت تسأل ${nameFor(view, turn.target, me)}`
      if (turn.target === me) return `${nameFor(view, turn.asker, me)} يسألك`
      return `${nameFor(view, turn.asker, me)} يسأل ${nameFor(view, turn.target, me)}`
    case 'vote':
      return view.runoff ? 'تعادل! تصويت ثاني بين المتعادلين' : 'التصويت: منو برا السالفة؟'
    case 'guess':
      return view.outsider === me ? 'إنت تحزر السالفة' : `${nameFor(view, view.outsider, me)} يحزر السالفة…`
    case 'result':
      return view.hand >= view.hands ? 'آخر دور خلص' : 'الدور الجاي بعد شوية'
    case 'over':
      return 'خلصت اللعبة'
  }
}
