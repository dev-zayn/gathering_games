import { m } from 'framer-motion'
import { DoorOpen, RotateCcw, Trophy } from 'lucide-react'
import type { DominoView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { leaveSolo, playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Chip, Medal } from '../art'
import { toneOf } from '../lib/seats'
import { HandRow } from './HandRow'

/** Rounds won, in words. */
function roundsWon(n: number): string {
  if (n === 0) return 'بلا جولات'
  if (n === 1) return 'جولة'
  if (n === 2) return 'جولتان'
  return n <= 10 ? `${String(n)} جولات` : `${String(n)} جولة`
}

/** The match decided: a plate rises from the bottom with the standings, and the way on. */
export function GameEnd({ view, isHost, busy }: { view: DominoView; isHost: boolean; busy: boolean }) {
  const { solo } = useRealtime()
  if (view.phase !== 'over' || busy) return null
  // A match nobody won (a blocked round tied): no medals.
  const allTied = view.seats.every((s) => s.place === 1)
  return (
    <m.section
      aria-label="النتيجة"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-sheet border-t-3 border-gold wood-face px-4 pt-3 pb-safe-3 shadow-court"
    >
      <ol className="flex flex-col overflow-hidden rounded-card border-2 border-lapis slate-face shadow-court">
        {view.places.map((seat) => {
          const s = view.seats[seat]
          if (!s) return null
          return (
            <li key={seat} className={cn('flex min-h-12 items-center gap-2.5 border-b border-chalk/15 px-3 last:border-b-0', view.mine.includes(seat) && 'bg-chalk/8')}>
              <span className="w-5 text-center font-num text-17 font-bold text-chalk/70 tabular-nums">{s.place ?? ''}</span>
              <Chip tone={toneOf(view, seat)} pips={seat + 1} className="size-7 shrink-0" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 py-1.5">
                <span className="truncate font-decree text-16 leading-snug text-chalk">{s.name}</span>
                {view.result && <HandRow tiles={view.result.hands[seat] ?? []} />}
              </span>
              <span className="text-11 text-chalk/60">{roundsWon(s.wins)}</span>
              <span className="w-10 text-end font-num text-18 font-bold text-ochre-lit tabular-nums">{view.scores[seat] ?? 0}</span>
              {s.place === 1 && !allTied && <Medal className="size-8 shrink-0" />}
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
            <Button size="lg" className="flex-1 font-decree text-18" onClick={() => { playSolo(view.options) }}>
              <RotateCcw />
              مباراة جديدة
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
