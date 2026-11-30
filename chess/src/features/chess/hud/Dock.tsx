import { ArrowDownUp, Flag, Handshake, Lightbulb, Menu, Undo2 } from 'lucide-react'
import { bestMove, parseFen } from '@shared/chess'
import type { ChessView } from '@shared/protocol'
import { ask } from '@/lib/miniapp'
import { realtime } from '@/lib/realtime/connection'
import { playStore } from '../board/play-store'
import { patchPrefs, usePrefs } from '../board/prefs-store'
import { sheets } from '../sheets/sheets-store'
import { DockKey } from './DockKey'

interface Props {
  view: ChessView
  /** The screen is still playing what happened. */
  busy: boolean
}

async function resign(view: ChessView) {
  const local = view.you === 'both'
  const sure = await ask({
    title: local ? 'اللي دوره ينسحب؟' : 'تنسحب؟',
    body: local ? 'اللي عليه الدور يخسر هاللعبة.' : 'تخسر هاللعبة.',
    confirmText: 'انسحب',
    cancelText: 'أكمل',
  })
  if (sure) realtime.act({ type: 'resign' })
}

async function offer(view: ChessView) {
  const local = view.you === 'both'
  const sure = await ask({
    title: local ? 'تتفقون على تعادل؟' : 'تعرض تعادل؟',
    body: local ? 'اللعبة تخلص تعادل.' : 'إذا قبل الخصم، تخلص اللعبة تعادل.',
    confirmText: local ? 'تعادل' : 'اعرض',
    cancelText: 'لا',
  })
  if (sure) realtime.act({ type: 'offer' })
}

/** The computer's best move here, drawn as an arrow on the board. */
function hint(view: ChessView) {
  const best = bestMove(parseFen(view.fen), { timeMs: 500, maxDepth: 6 })
  if (best) playStore.patch({ hint: { from: best.move.from, to: best.move.to }, selected: null })
}

/** What this phone can do besides moving: along the bottom, under the thumb. */
export function Dock({ view, busy }: Props) {
  const { turned } = usePrefs()
  const bot = view.players.some((p) => p.bot)
  const local = view.you === 'both'
  const live = view.phase === 'play'
  return (
    <nav aria-label="المفاتيح" className="flex items-start gap-1">
      <DockKey icon={Menu} label="أكثر" onClick={() => { sheets.open({ kind: 'more' }) }} />
      <DockKey icon={ArrowDownUp} label="اقلب" onClick={() => { patchPrefs({ turned: !turned }) }} />
      {(bot || local) && <DockKey icon={Undo2} label="رجّع" disabled={busy || !view.can.undo} onClick={() => { realtime.act({ type: 'undo' }) }} />}
      {bot && <DockKey icon={Lightbulb} label="تلميح" tone="glaze" disabled={busy || !view.can.move} onClick={() => { hint(view) }} />}
      {live && <DockKey icon={Handshake} label="تعادل" disabled={busy || !view.can.offer} onClick={() => void offer(view)} />}
      {live && <DockKey icon={Flag} label="انسحب" tone="danger" disabled={!view.can.resign} onClick={() => void resign(view)} />}
    </nav>
  )
}
