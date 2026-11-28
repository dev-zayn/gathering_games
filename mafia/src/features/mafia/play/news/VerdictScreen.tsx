import { useEffect } from 'react'
import { Moon } from 'lucide-react'
import type { MafiaView, RoomView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import { FlipCard } from '../../cards/FlipCard'
import { Mugshot } from '../../cards/Mugshot'
import { lookByName } from '../../lib/seats'
import { HostNext } from '../HostNext'
import { Tally } from './Tally'

interface Props {
  view: MafiaView
  room: RoomView
  isHost: boolean
  onNext: () => void
}

/**
 * The town's verdict on the case file: the one voted out, their card turned
 * over, the stamp: «مافيا!» or «بريء». Or nobody went. The votes under it,
 * then the host lets the night fall.
 */
export function VerdictScreen({ view, room, isHost, onNext }: Props) {
  const verdict = view.verdict
  const out = verdict?.name && verdict.role ? { name: verdict.name, role: verdict.role } : null
  const outName = out?.name ?? null
  useEffect(() => {
    haptic(outName ? 'long' : 'short')
  }, [outName])
  if (!verdict) return null
  const guilty = out?.role === 'mafia'

  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-3">
      <div className="flex flex-1 flex-col justify-center">
        <article className="mx-auto flex w-full max-w-sm animate-slap flex-col gap-3 rounded-card border-2 border-ink bg-manila p-3 text-ink shadow-paper">
          {out ? (
            <>
              <div className="flex items-center justify-center gap-4" dir="ltr">
                <Mugshot look={lookByName(room, out.name)} name={out.name} out className="w-28 -rotate-3 short:w-24" />
                <FlipCard role={out.role} faceUp size="sm" className="w-24 rotate-3 short:w-20" />
              </div>
              <p className="text-center font-display text-24 leading-tight">{`${out.name} طلع من اللعبة… وكان`}</p>
              <span
                className={cn(
                  'mx-auto -rotate-6 animate-stamp rounded-control border-4 px-4 pt-0.5 font-display text-40 leading-snug animation-delay-400',
                  guilty ? 'border-blood text-blood' : 'border-citizen-deep text-citizen-deep',
                )}
              >
                {guilty ? 'مافيا!' : 'بريء!'}
              </span>
            </>
          ) : (
            <p className="py-4 text-center font-display text-32 leading-tight">محد طلع اليوم</p>
          )}
          <div className="rounded-control bg-paper-lit/70 p-2.5">
            <Tally tally={verdict.tally} />
          </div>
        </article>
      </div>
      <HostNext isHost={isHost} onNext={onNext}>
        <Moon />
        الليل نزل
      </HostNext>
    </section>
  )
}
