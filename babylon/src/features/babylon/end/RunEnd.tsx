import { useState } from 'react'
import { m } from 'framer-motion'
import { DoorOpen, Infinity as Endless, RotateCcw, Trophy } from 'lucide-react'
import type { BabylonView, RunView } from '@shared/protocol'
import { HAND_TYPES } from '@shared/run/types'
import { HANDS, gateName, TRIAL_NAMES } from '@shared/run'
import { Button } from '@/components/ui/button'
import { leaveSolo, playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { GateArch } from '../art/props'
import { recordRun } from '../lib/bests'
import { num } from '../lib/format'
import { RaceBoard } from './RaceBoard'

/** The hand this run played most. */
const favourite = (run: RunView) => HAND_TYPES.reduce((top, h) => (run.stats.hands[h] > run.stats.hands[top] ? h : top), HAND_TYPES[0] ?? 'high')

/** A run over: the gate it reached, its best play, and the way on. In a room, the race as it stands. */
export function RunEnd({ view, run, isHost }: { view: BabylonView; run: RunView; isHost: boolean }) {
  const { solo } = useRealtime()
  const won = run.stage === 'won'
  const me = view.racers.find((r) => r.id === view.you)
  const [beat] = useState(() => (solo && me ? recordRun(`${run.stage}:${String(run.gate)}:${String(run.stats.points)}`, me.reach, run.stats.bestPlay) : null))
  const fav = favourite(run)
  const rows: [string, string][] = [
    ['وصلت', won ? 'بابل' : `${gateName(run.gate)} · ${run.trial === 2 ? 'الحارس' : TRIAL_NAMES[run.trial]}`],
    ['أكبر لعبة', `${num(run.stats.bestPlay)}${beat?.play ? ' · رقم جديد!' : ''}`],
    ['كل النقاط', num(run.stats.points)],
    ['أكثر يد لعبتها', run.stats.hands[fav] > 0 ? HANDS[fav].name : '—'],
  ]
  return (
    <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="relative -mx-3">
        <GateArch className={won ? 'h-auto w-full max-w-md' : 'h-auto w-full max-w-md opacity-50 grayscale-[60%]'} />
        <h2 className={won ? 'absolute inset-x-0 bottom-3 text-center font-decree text-40 text-gold-lit' : 'absolute inset-x-0 bottom-3 text-center font-decree text-40 text-crimson-lit'}>
          {won ? 'دخلت بابل!' : 'سكّروا البوابة'}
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
      <span className="flex-1" />
      {solo ? (
        <div className="flex flex-col gap-2">
          {won && (
            <Button size="lg" variant="outline" onClick={() => { realtime.act({ type: 'endless' }) }} className="h-12 rounded-sheet border-2 border-turquoise-deep turquoise-face font-decree text-18 text-paper-lit shadow-key">
              <Endless />
              كمّل ورا بابل
            </Button>
          )}
          <div className="flex gap-2">
            <Button size="lg" variant="outline" aria-label="رجوع" className="h-14 px-4" onClick={() => { leaveSolo(false) }}>
              <DoorOpen />
            </Button>
            <Button size="xl" className="h-14 flex-1 rounded-sheet border-3 border-paper-ink font-decree text-22 shadow-key" onClick={() => { playSolo({ gates: 8, solo: true }) }}>
              <RotateCcw />
              رحلة جديدة
            </Button>
          </div>
        </div>
      ) : isHost ? (
        <Button size="xl" className="h-14 rounded-sheet border-3 border-paper-ink font-decree text-22 shadow-key" onClick={() => void (view.phase === 'over' ? realtime.finish() : realtime.askToFinish())}>
          <Trophy />
          {view.phase === 'over' ? 'النتائج' : 'أنهِ السباق هسه'}
        </Button>
      ) : (
        <p className="py-3 text-center text-14 font-semibold text-ink-soft">{view.phase === 'over' ? 'ننتظر صاحب الغرفة…' : 'ننتظر الباقين يخلصون…'}</p>
      )}
    </m.div>
  )
}
