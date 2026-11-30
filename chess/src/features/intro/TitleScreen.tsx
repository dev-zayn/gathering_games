import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { PieceArt } from '@/features/chess/art/pieces'
import { Lantern } from '@/features/chess/art/props'
import { Squares } from '@/features/chess/board/Squares'
import { Logo } from '@/features/chess/door/Logo'
import { splashDown } from '@/lib/miniapp'
import { gong, place, roll, thud, whoosh } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'leaping' | 'falling' | 'titled' | 'lifting'

/** ms after the tap. */
const LAND = 480
const FALL = 560
const TITLE = 980
const LIFT = 2000
const DONE = 2650

/**
 * The attract screen, once the app's splash has loaded the game: under a brass lantern a
 * black king stands alone on the board's edge, the title only a ghost above it. A tap
 * sends a white knight leaping in; the king rocks and falls, «كش ملك» lands in brass,
 * and the whole scene lifts off the front door waiting behind it.
 */
export function TitleScreen({ onPeel, onDone }: { onPeel: () => void; onDone: () => void }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState<Step>('waiting')
  const timers = useRef<number[]>([])

  useEffect(() => {
    splashDown()
    const pending = timers.current
    return () => {
      for (const t of pending) window.clearTimeout(t)
    }
  }, [])

  const tap = () => {
    if (step !== 'waiting') return
    const after = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, reduced ? Math.min(ms, 300) : ms))
    setStep('leaping')
    whoosh()
    after(LAND, () => {
      place(true)
    })
    after(FALL, () => {
      setStep('falling')
      thud()
      roll()
    })
    after(TITLE, () => {
      setStep('titled')
      gong()
    })
    after(LIFT, () => {
      setStep('lifting')
      onPeel()
    })
    after(DONE, onDone)
  }

  const fallen = step === 'falling' || step === 'titled' || step === 'lifting'
  const titled = step === 'titled' || step === 'lifting'

  return (
    <m.button
      type="button"
      aria-label="دوس حتى تبدي"
      onClick={tap}
      initial={false}
      animate={{ y: step === 'lifting' ? '-105%' : '0%' }}
      transition={{ duration: reduced ? 0.2 : 0.62, ease: [0.55, 0.06, 0.68, 0.19] }}
      className={cn('fixed inset-0 z-70 block overflow-hidden palace-ground', step === 'lifting' && 'pointer-events-none')}
    >
      <div className="flex h-full flex-col items-center px-4 pt-safe-1 pb-safe-6">
        <Lantern className="live size-24 shrink-0 short:size-18" />
        <m.div
          className="mt-2 shrink-0"
          initial={false}
          animate={titled ? { scale: [1.9, 0.94, 1], opacity: 1, rotate: -3 } : { scale: 1, opacity: 0.2, rotate: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Logo className="text-64" />
        </m.div>

        {/* The lantern's light on a board laid out in depth, the king alone on it. */}
        <div dir="ltr" className="relative flex min-h-0 w-full max-w-88 flex-1 flex-col items-center justify-center">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-10 bottom-0"
            style={{ background: 'radial-gradient(45% 55% at 50% 62%, rgb(255 205 120 / 0.2), transparent 72%)' }}
          />
          <div className="relative w-full" style={{ perspective: '640px' }}>
            <div className="aspect-square w-full rounded-card border-2 border-walnut-deep inlay-face p-[3%] shadow-court" style={{ transform: 'rotateX(57deg)', transformOrigin: '50% 100%' }}>
              <div className="relative size-full ring-2 ring-gold-deep">
                <Squares flip={false} coords={false} />
              </div>
            </div>
            {/* Where the pieces stand: the board's far third, as the camera sees it. */}
            <div className="absolute inset-x-0 bottom-[34%] h-0">
              <m.div
                className="absolute bottom-0 left-[50%] size-40 -translate-x-[45%] short:size-32"
                style={{ transformOrigin: '80% 92%' }}
                initial={false}
                animate={fallen ? { rotate: [0, -9, 6, 84], x: [0, -4, 3, -10] } : { rotate: 0, x: 0 }}
                transition={{ duration: 0.5, times: [0, 0.25, 0.5, 1], ease: 'easeIn' }}
              >
                <PieceArt type="k" color="b" className="size-full drop-shadow-2xl" />
              </m.div>
              <m.div
                className="absolute bottom-0 left-[6%] size-32 short:size-26"
                initial={{ x: '-170%', y: 0, opacity: 0 }}
                animate={step === 'waiting' ? { x: '-170%', y: 0, opacity: 0 } : { x: ['-170%', '-80%', '0%'], y: [0, -170, 0], opacity: 1, rotate: [-24, -10, 0] }}
                transition={{ duration: LAND / 1000, ease: 'easeOut' }}
              >
                <PieceArt type="n" color="w" className="size-full drop-shadow-2xl" />
              </m.div>
            </div>
          </div>
        </div>

        <p className={cn('mt-4 shrink-0 font-decree text-22 text-gold-lit short:mt-5', step === 'waiting' ? 'animate-lamp' : 'invisible')}>دوس حتى تبدي</p>
      </div>
    </m.button>
  )
}
