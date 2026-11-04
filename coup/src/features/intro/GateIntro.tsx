import { useEffect, useState } from 'react'
import { COUP_ROLES } from '@shared/protocol'
import { Crown } from '@/components/art/Crown'
import { Emblem } from '@/features/coup/components/Emblem'
import { GAME } from '@/features/coup/data/game'
import { splashDown } from '@/lib/miniapp'
import { stamp, swish } from '@/lib/sound'
import { cn } from '@/lib/utils'

interface Props {
  onDone: () => void
}

/**
 * The game's attract screen, once the app's splash has loaded it: the palace doors shut, sealed in wax with
 * the crown, the court's six emblems turning slowly round the seal. A
 * tap breaks the seal, the doors swing open, and the court (already set
 * up behind them) shows through.
 */
export function GateIntro({ onDone }: Props) {
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    splashDown()
  }, [])

  const open = () => {
    if (opening) return
    stamp()
    window.setTimeout(swish, 200)
    setOpening(true)
    window.setTimeout(onDone, 1250)
  }

  return (
    <button type="button" aria-label={`افتح ${GAME.title}`} onClick={open} className={cn('fixed inset-0 z-70 overflow-hidden', opening && 'pointer-events-none')}>
      {/* The two doors, a picture: they open outwards whatever the page's direction. */}
      <div dir="ltr" aria-hidden className="absolute inset-0 flex">
        <div className={cn('relative h-full w-1/2 origin-left border-e border-gold/40 palace-ground', opening && 'animate-gate-left')}>
          <span className="absolute inset-4 end-2 rounded-card border border-gold/15" />
        </div>
        <div className={cn('relative h-full w-1/2 origin-right border-s border-gold/40 palace-ground', opening && 'animate-gate-right')}>
          <span className="absolute inset-4 start-2 rounded-card border border-gold/15" />
        </div>
      </div>

      <div className={cn('absolute inset-0 flex flex-col items-center justify-center gap-8 px-8 transition-opacity duration-300', opening && 'opacity-0')}>
        <div className="flex flex-col items-center gap-1">
          <p className="font-crest text-20 font-black tracking-widest text-gold/80">{GAME.latin}</p>
          <p className="font-decree text-64 leading-none font-bold text-gold-lit drop-shadow-lg">{GAME.title}</p>
        </div>

        <div className="relative grid size-64 place-items-center">
          {/* The court round the seal. */}
          <div aria-hidden className="absolute inset-0 animate-orbit">
            {COUP_ROLES.map((role, i) => {
              const angle = (i / COUP_ROLES.length) * 360
              return (
                <span key={role} className="absolute inset-0 grid justify-center" style={{ transform: `rotate(${String(angle)}deg)` }}>
                  <span className="grid size-12 animate-counter-orbit place-items-center rounded-full border border-gold/25 bg-velvet-deep/90 shadow-court" style={{ rotate: `${String(-angle)}deg` }}>
                    <Emblem role={role} className="w-7" />
                  </span>
                </span>
              )
            })}
          </div>
          {/* The wax seal, in two halves that fall away. */}
          <div aria-hidden dir="ltr" className="relative flex size-28">
            <span className={cn('h-full w-1/2 overflow-hidden', opening && 'animate-seal-left')}>
              <span className="grid size-28 place-items-center rounded-full border-4 border-crimson-deep crimson-face shadow-court">
                <Crown className="w-14" />
              </span>
            </span>
            <span className={cn('flex h-full w-1/2 justify-end overflow-hidden', opening && 'animate-seal-right')}>
              <span className="grid size-28 shrink-0 place-items-center rounded-full border-4 border-crimson-deep crimson-face shadow-court">
                <Crown className="w-14" />
              </span>
            </span>
          </div>
        </div>

        <p className="animate-lamp text-14 text-ink-soft">دوس حتى تكسر الختم</p>
      </div>
    </button>
  )
}
