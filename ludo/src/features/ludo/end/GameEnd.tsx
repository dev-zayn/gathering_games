import { m } from 'framer-motion'
import { DoorOpen, RotateCcw, Trophy } from 'lucide-react'
import { HOME } from '@shared/ludo'
import type { LudoView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { leaveSolo, playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Medal, Pawn } from '../art'
import { seatName } from '../lib/seats'

/** The game decided: a plate rises from the bottom with the places, and the way on. */
export function GameEnd({ view, isHost, busy }: { view: LudoView; isHost: boolean; busy: boolean }) {
  const { solo } = useRealtime()
  if (view.phase !== 'over' || busy) return null
  return (
    <m.section
      aria-label="النتيجة"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-sheet border-t-3 border-gold wood-face px-4 pt-3 pb-safe-3 shadow-court"
    >
      <ol className="flex flex-col overflow-hidden rounded-card paper-face shadow-court">
        {view.places.map((seat, i) => {
          const s = view.seats[seat]
          if (!s) return null
          const home = (view.pawns[seat] ?? []).filter((p) => p >= HOME).length
          return (
            <li key={seat} className={cn('flex min-h-12 items-center gap-2.5 border-b border-paper-deep px-3 last:border-b-0', view.mine.includes(seat) && 'bg-paper-lit')}>
              <span className="w-5 text-center font-num text-17 font-bold text-paper-soft tabular-nums">{i + 1}</span>
              <Pawn colour={s.colour} className="size-8 shrink-0" />
              <span className="min-w-0 flex-1 truncate font-decree text-17 text-paper-ink">{seatName(s)}</span>
              <span className="text-12 text-paper-soft">{s.out ? 'غادر' : `${String(home)} من 4`}</span>
              {i === 0 && <Medal className="size-8 shrink-0" />}
            </li>
          )
        })}
      </ol>
      <div className="mt-3 flex gap-2">
        {solo ? (
          <>
            <Button variant="outline" size="lg" aria-label="رجوع" className="px-3" onClick={() => { leaveSolo(false) }}>
              <DoorOpen />
            </Button>
            <Button size="lg" className="flex-1 font-decree text-20" onClick={() => { playSolo(view.options) }}>
              <RotateCcw />
              لعبة جديدة
            </Button>
          </>
        ) : isHost ? (
          <Button size="lg" className="flex-1 font-decree text-20" onClick={() => void realtime.finish()}>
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
