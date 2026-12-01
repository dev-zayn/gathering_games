import { m } from 'framer-motion'
import { DoorOpen, RotateCcw, Trophy } from 'lucide-react'
import type { FleetView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { leaveSolo, playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Medal } from '../art/props'
import { otherSide } from '../lib/fleet'

/** The battle decided: a plate rises from the bottom with the result, the tally, and the way on. */
export function GameEnd({ view, isHost, busy }: { view: FleetView; isHost: boolean; busy: boolean }) {
  const { solo } = useRealtime()
  if (view.phase !== 'over' || busy || !view.result || view.you === null) return null
  const you = view.you
  const won = view.result.winner === you
  const mine = view.sides[you]
  const theirs = view.sides[otherSide(you)]
  const hits = view.theirs.cells.filter((c) => c === 'hit' || c === 'sunk').length
  const rows: [string, string][] = [
    ['ضرباتك', String(mine.attacks)],
    ['إصاباتك', String(hits)],
    ['أغرقت', `${String(theirs.sunk.length)} من 5`],
    ['خسرت', `${String(mine.sunk.length)} من 5`],
  ]
  return (
    <m.section
      aria-label="النتيجة"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-sheet border-t-3 border-gold wood-face px-4 pt-3 pb-safe-3 shadow-court"
    >
      <div className="flex items-center gap-3">
        {won && <Medal className="size-14 shrink-0" />}
        <h2 className={cn('font-decree text-32 leading-tight', won ? 'text-turquoise-lit' : 'text-crimson-lit')}>{won ? 'النصر!' : 'الهزيمة'}</h2>
      </div>
      <dl className="mt-2 grid grid-cols-4 gap-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-control border border-hairline bg-palace/60 px-1 py-1.5 text-center">
            <dt className="text-10 font-semibold text-ink-faint">{k}</dt>
            <dd className="font-num text-16 font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex gap-2">
        {solo ? (
          <>
            <Button variant="outline" size="lg" aria-label="رجوع" className="px-3" onClick={() => { leaveSolo(false) }}>
              <DoorOpen />
            </Button>
            <Button size="lg" className="flex-1 font-decree text-18" onClick={() => { playSolo(view.options) }}>
              <RotateCcw />
              معركة جديدة
            </Button>
          </>
        ) : isHost ? (
          <Button size="lg" className="flex-1 font-decree text-18" onClick={() => void realtime.finish()}>
            <Trophy />
            النتائج
          </Button>
        ) : (
          <p className="flex-1 self-center text-center text-14 font-semibold text-ink-soft">بانتظار صاحب الغرفة…</p>
        )}
      </div>
    </m.section>
  )
}
