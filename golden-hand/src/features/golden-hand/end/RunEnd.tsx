import { useState } from 'react'
import { m } from 'framer-motion'
import { DoorOpen, Infinity as Endless, RotateCcw, Trophy } from 'lucide-react'
import type { GoldenView, RunView } from '@shared/protocol'
import { HAND_TYPES } from '@shared/run/types'
import { HANDS, floorName, TRIAL_NAMES } from '@shared/run'
import { Button } from '@/components/ui/button'
import { leaveSolo, playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { Entrance } from '../art/props'
import { recordRun, useFriends } from '../lib/bests'
import { num } from '../lib/format'
import { FriendsBoard } from './FriendsBoard'
import { RaceBoard } from './RaceBoard'

/** The hand this run played most. */
const favourite = (run: RunView) => HAND_TYPES.reduce((top, h) => (run.stats.hands[h] > run.stats.hands[top] ? h : top), HAND_TYPES[0] ?? 'high')

/** A run over: the floor it reached, its best play, and the way on. In a room, the race as it stands. */
export function RunEnd({ view, run, isHost }: { view: GoldenView; run: RunView; isHost: boolean }) {
  const { solo } = useRealtime()
  const won = run.stage === 'won'
  const me = view.racers.find((r) => r.id === view.you)
  const key = `${run.stage}:${String(run.floor)}:${String(run.stats.points)}`
  const [beat] = useState(() => (solo && me ? recordRun(key, me.reach, run.stats.bestPlay) : null))
  const friends = useFriends(key)
  const fav = favourite(run)
  const rows: [string, string][] = [
    ['وصلت إلى', won ? 'القمة' : `${floorName(run.floor)} · ${run.trial === 2 ? 'الموزّع' : TRIAL_NAMES[run.trial]}`],
    ['أكبر لعبة', `${num(run.stats.bestPlay)}${beat?.play ? ' · رقم قياسي!' : ''}`],
    ['مجموع النقاط', num(run.stats.points)],
    ['أكثر يد لعبتها', run.stats.hands[fav] > 0 ? HANDS[fav].name : '—'],
  ]
  return (
    <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-0 flex-1 flex-col gap-3">
      {/* What the run came to scrolls on a short phone; the keys stay under the thumb. */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain">
        <div className="relative -mx-3 shrink-0">
          <Entrance className={won ? 'h-auto w-full max-w-md' : 'h-auto w-full max-w-md opacity-50 grayscale-[60%]'} />
          <h2 className={won ? 'absolute inset-x-0 bottom-3 text-center font-decree text-40 text-gold-lit' : 'absolute inset-x-0 bottom-3 text-center font-decree text-40 text-crimson-lit'}>
            {won ? 'وصلت إلى القمة!' : 'انتهت السهرة'}
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-2">
          {rows.map(([k, v], i) => (
            <div key={k} className={i === 0 ? 'col-span-2 rounded-card border border-hairline wood-face px-3 py-2 shadow-slab' : 'rounded-card border border-hairline wood-face px-3 py-2 shadow-slab'}>
              <dt className="text-11 font-semibold text-ink-faint">{k}</dt>
              <dd className="truncate font-num text-17 font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        {!solo && <RaceBoard racers={view.racers} you={view.you} />}
        {solo && friends && <FriendsBoard rows={friends} />}
      </div>
      {solo ? (
        <div className="flex flex-col gap-2">
          {won && (
            <Button size="lg" variant="outline" onClick={() => { realtime.act({ type: 'endless' }) }} className="h-12 rounded-sheet border-2 border-turquoise-deep turquoise-face font-decree text-18 text-paper-lit shadow-key">
              <Endless />
              تابع الصعود
            </Button>
          )}
          <div className="flex gap-2">
            <Button size="lg" variant="outline" aria-label="رجوع" className="h-14 px-4" onClick={() => { leaveSolo(false) }}>
              <DoorOpen />
            </Button>
            <Button size="xl" className="h-14 flex-1 rounded-sheet border-3 border-paper-ink font-decree text-22 shadow-key" onClick={() => { playSolo({ floors: 8, solo: true }) }}>
              <RotateCcw />
              سهرة جديدة
            </Button>
          </div>
        </div>
      ) : isHost ? (
        <Button size="xl" className="h-14 rounded-sheet border-3 border-paper-ink font-decree text-22 shadow-key" onClick={() => void (view.phase === 'over' ? realtime.finish() : realtime.askToFinish())}>
          <Trophy />
          {view.phase === 'over' ? 'النتائج' : 'أنهِ السباق الآن'}
        </Button>
      ) : (
        <p className="py-3 text-center text-14 font-semibold text-ink-soft">{view.phase === 'over' ? 'بانتظار صاحب الغرفة…' : 'بانتظار انتهاء الآخرين…'}</p>
      )}
    </m.div>
  )
}
