import { A_MS, GUESS_MS, Q_MS, RESULT_MS, RUNOFF_MS, SEE_MS, TALK_MS, VOTE_MS } from '@engine/games/salfa/rules'
import type { SalfaView } from '@shared/protocol'

/** How long the table's current wait is, for the clock's ring. */
export function waitOf(view: SalfaView): number {
  switch (view.phase) {
    case 'deal':
      return SEE_MS
    case 'ask':
      return view.turn?.step === 'q' ? Q_MS : view.turn?.step === 'a' ? A_MS : TALK_MS
    case 'vote':
      return view.runoff ? RUNOFF_MS : VOTE_MS
    case 'guess':
      return GUESS_MS
    case 'result':
      return RESULT_MS
    case 'over':
      return 0
  }
}
