import { useEffect, useState } from 'react'
import { m } from 'framer-motion'
import { ChevronsLeft } from 'lucide-react'
import { TEAM_NAMES } from '@shared/domino'
import type { DominoView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { Chip } from '../art'
import { toneOf } from '../lib/seats'
import { HandRow } from './HandRow'

/** Seconds until the next round deals itself, ticking. */
function useCountdown(at: number | null, clockOffset: number): number | null {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (at === null) return
    const t = window.setInterval(() => {
      setNow(Date.now())
    }, 500)
    return () => {
      window.clearInterval(t)
    }
  }, [at])
  return at === null ? null : Math.max(0, Math.ceil((at - clockOffset - now) / 1000))
}

/**
 * A round over: a slate rises with every hand turned up, the pips left in each, who took
 * the points, the scores. «الجولة التالية» says this phone is ready; in a room the next
 * round deals itself when everyone is, or after a few seconds.
 */
export function RoundPanel({ view, busy, clockOffset }: { view: DominoView; busy: boolean; clockOffset: number }) {
  const left = useCountdown(view.phase === 'round' ? view.nextAt : null, clockOffset)
  const res = view.result
  if (view.phase !== 'round' || busy || !res) return null
  const teams = view.seats.some((s) => s.team !== null)
  const w = res.winner
  const who = w === null ? null : teams ? (TEAM_NAMES[view.seats[w]?.team ?? 0] ?? '') : (view.seats[w]?.name ?? '')
  const won = (i: number) => w !== null && (teams ? view.seats[i]?.team === view.seats[w]?.team : i === w)
  const people = view.seats.filter((s) => !s.bot && !s.local).length
  return (
    <m.section
      aria-label="نهاية الجولة"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-sheet border-t-3 border-gold-deep wood-face px-3 pt-3 pb-safe-3 shadow-court"
    >
      <div className="rounded-card border-2 border-lapis slate-face px-3 pt-2 pb-1 shadow-court">
        <p className="flex items-baseline justify-between gap-2 border-b border-chalk/20 pb-1.5">
          <span className="font-decree text-18 text-chalk">{res.blocked ? 'مقفولة' : 'دومينو'}</span>
          <span className="font-deed text-15 text-ochre-lit">
            {who === null ? (
              'تعادل: لا نقاط'
            ) : (
              <>
                {`${who} `}
                <span dir="ltr" className="font-num font-bold">{`+${String(res.points)}`}</span>
              </>
            )}
          </span>
        </p>
        <ul className="flex flex-col">
          {view.seats.map((s, i) => (
            <li key={s.id} className={cn('flex min-h-11 items-center gap-2 border-b border-chalk/10 py-1 last:border-b-0', won(i) && 'text-turquoise-lit')}>
              <Chip tone={toneOf(view, i)} pips={i + 1} className="size-6 shrink-0" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-13 font-semibold">{s.name}</span>
                <HandRow tiles={res.hands[i] ?? []} />
              </span>
              <span className="w-10 text-center font-num text-12 text-chalk/70 tabular-nums" aria-label="الأحجار الباقية">
                {res.pips[i] ?? 0}
              </span>
              <span className="w-10 text-end font-num text-18 font-bold text-chalk tabular-nums">{view.scores[i] ?? 0}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        {view.can.next ? (
          <Button size="lg" className="flex-1 font-decree text-18" onClick={() => { realtime.act({ type: 'next' }) }}>
            <ChevronsLeft />
            الجولة التالية
          </Button>
        ) : (
          <p className="flex-1 py-3 text-center text-14 font-semibold text-ink-soft">بانتظار الآخرين…</p>
        )}
        {left !== null && people > 1 && (
          <span className="shrink-0 text-12 text-ink-faint">{`${String(view.ready.length)} من ${String(people)} جاهزون · ${String(left)} ث`}</span>
        )}
      </div>
    </m.section>
  )
}
