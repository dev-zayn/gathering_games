import { PixelTag } from '@/components/game/PixelTag'
import { LIGHTS, type SoloRun } from '@/lib/solo-run'
import { cn } from '@/lib/utils'

const SLOTS = Array.from({ length: LIGHTS }, (_, i) => i + 1)

interface Props {
  run: SoloRun
  /** The light now played, while the run is on. */
  current: number | null
  /** The run's fastest, once it is over. */
  best?: number
}

/** The five lights' times as they come, in milliseconds, and the false starts so far. */
export function SoloLights({ run, current, best }: Props) {
  return (
    <section className="flex shrink-0 flex-col gap-2 rounded-card border-2 border-hairline bg-card p-3 shadow-pixel">
      <div className="flex items-center justify-between gap-2">
        <PixelTag className="text-coin">TIMES (MS)</PixelTag>
        {run.fouls > 0 && <PixelTag className="text-plasma">{`FOULS ${String(run.fouls)}`}</PixelTag>}
      </div>
      <ol className="grid grid-cols-5 gap-1.5">
        {SLOTS.map((n) => {
          const ms = run.times[n - 1]
          return (
            <li
              key={n}
              aria-label={ms === undefined ? `الإشارة ${String(n)}` : `الإشارة ${String(n)}: ${String(ms)}ms`}
              className={cn(
                'flex flex-col items-center gap-1 rounded-control border-2 bg-screen py-2',
                n === current ? 'border-coin' : 'border-divider',
              )}
            >
              <PixelTag className="text-9 text-ink-faint">{String(n)}</PixelTag>
              {ms === undefined ? (
                <PixelTag className={cn('text-12 text-ink-faint', n === current && 'animate-blink text-coin')}>---</PixelTag>
              ) : (
                <PixelTag className={cn('animate-pixel-pop text-12', ms === best ? 'text-success' : 'text-ink')}>{String(ms)}</PixelTag>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
