import { Layers, SkipForward } from 'lucide-react'
import { signed } from '@shared/data/deck'
import type { UnoView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  view: UnoView
  /** It is your move. */
  yours: boolean
  secs: number
  act: (action: Record<string, unknown>) => void
}

/** Over your hand: whose move it is (yours, with its seconds), and the keys you have now: «وحدة!», draw, pass. */
export function Dock({ view, yours, secs, act }: Props) {
  const mover = view.seats.find((s) => s.id === view.turn)
  const hint = yours
    ? view.drawn !== null
      ? 'سحبت ورقة تركب: العبها لو عدّي'
      : view.playable.length > 0
        ? 'العب ورقة تركب، لو اسحب'
        : 'ما عندك شي يركب: اسحب'
    : view.phase === 'color'
      ? `${mover?.name ?? '؟'} يختار اللون…`
      : view.phase === 'challenge'
        ? `${mover?.name ?? '؟'} يقرّر على الـ${signed(4)}…`
        : `دور ${mover?.name ?? '؟'}…`

  return (
    <section aria-label="حركتك" className="flex flex-col gap-2">
      <div className="flex min-h-9 items-center justify-center gap-2">
        {yours && (
          <span className="flex animate-pop items-center gap-1.5 rounded-full border-2 border-ink bg-gold px-3 pt-0.5 font-display text-18 leading-snug text-ink shadow-hard">
            دورك!
            <span dir="ltr" className="text-15 text-ink-soft">{`${String(secs)}s`}</span>
          </span>
        )}
        <p className={cn('truncate font-display text-16 leading-snug', yours ? 'text-chalk' : 'text-chalk-soft')}>{hint}</p>
      </div>
      {(view.canCall || yours) && (
        <div className="flex gap-2">
          {view.canCall && (
            <Button
              variant="red"
              size="lg"
              className="flex-1 animate-breathe"
              onClick={() => {
                act({ type: 'call' })
              }}
            >
              وحدة!
            </Button>
          )}
          {yours && view.drawn === null && (
            <Button
              variant="cream"
              size="lg"
              className="flex-1"
              onClick={() => {
                act({ type: 'draw' })
              }}
            >
              <Layers />
              اسحب
            </Button>
          )}
          {yours && view.drawn !== null && (
            <Button
              variant="cream"
              size="lg"
              className="flex-1"
              onClick={() => {
                act({ type: 'pass' })
              }}
            >
              <SkipForward />
              عدّي
            </Button>
          )}
        </div>
      )}
    </section>
  )
}
