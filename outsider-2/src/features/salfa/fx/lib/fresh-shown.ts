import { shownOf, type Shown } from '@shared/shown'
import type { SalfaView } from '@shared/protocol'

/** The table before a game's first line: nobody dealt, nothing said, no points. */
export function freshShown(view: SalfaView): Shown {
  const s = shownOf(view)
  const scores = Object.fromEntries(Object.keys(s.scores).map((id) => [id, 0]))
  return { ...s, phase: 'deal', hand: 0, category: '', ids: [], seen: {}, turn: null, questions: 0, answers: 0, voted: {}, pointed: {}, runoff: false, accused: null, outsider: null, word: null, scores }
}
