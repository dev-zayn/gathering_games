import { ChevronsLeft } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { nameFor } from '../lib/players'
import { DockFrame } from './DockFrame'

interface Props {
  view: SalfaView
  me: string
}

/** The hand told: the word, who was outside the talk, how it went, this phone's points, and on. */
export function ResultPanel({ view, me }: Props) {
  const voided = view.gains === null
  const gone = view.log.findLast((l) => l.e.k === 'void')?.e
  const outsider = nameFor(view, view.outsider ?? (gone?.k === 'void' ? gone.who : null), me)
  const mineGain = view.gains?.[me] ?? 0
  const last = view.hand >= view.hands
  const mine = view.outsider === me
  const fate = mine ? (view.caught ? 'انكشفت' : 'فلتت منهم') : view.caught ? `انكشف ${outsider}` : `فلت ${outsider}`
  const guess = view.guess?.right
    ? mine
      ? '، وحزرت السالفة!'
      : '، وحزر السالفة!'
    : view.guess?.pick
      ? mine
        ? `، وگلت «${view.guess.pick}»`
        : `، وگال «${view.guess.pick}»`
      : mine
        ? '، وما حزرت'
        : '، وما حزر'
  const line = voided ? 'اللي برا السالفة طلع، فالدور ما ينحسب' : `${fate}${guess}`
  return (
    <DockFrame>
      {view.word && (
        <div className="flex flex-col items-center gap-0.5 text-center">
          <span className="text-12 text-ink-faint">{`السالفة كانت (${view.category})`}</span>
          <span dir="auto" className="animate-slap font-display text-32 leading-tight text-mint-deep">
            {view.word}
          </span>
          {view.meaning && <span className="text-13 font-semibold text-mint-deep">{`= ${view.meaning}`}</span>}
        </div>
      )}
      <p className="text-center text-15 font-semibold text-ink">{line}</p>
      {!voided && (
        <p className={cn('text-center font-display text-17', mineGain > 0 ? 'text-saffron-deep' : 'text-ink-faint')}>
          {mineGain > 0 ? `+${String(mineGain)} إلك` : 'ما طلعتلك نقاط هالدور'}
        </p>
      )}
      {view.can.next ? (
        <Button size="lg" onClick={() => { realtime.act({ type: 'next' }) }}>
          {last ? 'النتيجة' : 'الدور الجاي'}
          <ChevronsLeft />
        </Button>
      ) : (
        <p className="text-center text-13 text-ink-faint">{last ? 'النتيجة النهائية بعد شوية…' : 'الدور الجاي بعد شوية…'}</p>
      )}
    </DockFrame>
  )
}
