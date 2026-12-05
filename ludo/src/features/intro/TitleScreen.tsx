import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { COLOURS } from '@shared/ludo'
import { Die, Pawn } from '@/features/ludo/art'
import { Logo } from '@/features/ludo/door/Logo'
import { splashDown } from '@/lib/miniapp'
import { pour, rattle, six } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'thrown' | 'landed' | 'titled' | 'lifting'

/** ms after the tap. */
const LAND = 720
const TITLE = 1000
const LIFT = 2050
const DONE = 2700
/** The faces the die shows in the air, then the six it lands on. */
const FACES = [2, 5, 3, 1, 4]

/** Where each colour's pawn pops up around the die, as a fraction of the stage. */
const SPOTS = ['left-[6%] top-[8%]', 'right-[6%] top-[8%]', 'right-[6%] bottom-[4%]', 'left-[6%] bottom-[4%]'] as const

/**
 * The attract screen, once the app's splash has loaded the game: the walnut table, the
 * title only a ghost above a die. A tap throws the die; it tumbles, lands on a six with
 * a ding, the title stamps down, a pawn of each colour pops up round it, and the whole
 * scene lifts off the front door waiting behind it.
 */
export function TitleScreen({ onPeel, onDone }: { onPeel: () => void; onDone: () => void }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState<Step>('waiting')
  const [face, setFace] = useState(6)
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
    setStep('thrown')
    rattle()
    FACES.forEach((f, i) => {
      after(i * 120, () => {
        setFace(f)
      })
    })
    after(LAND, () => {
      setFace(6)
      setStep('landed')
      six()
    })
    after(TITLE, () => {
      setStep('titled')
      pour()
    })
    after(LIFT, () => {
      setStep('lifting')
      onPeel()
    })
    after(DONE, onDone)
  }

  const thrown = step === 'thrown'
  const titled = step === 'titled' || step === 'lifting'

  return (
    <m.button
      type="button"
      aria-label="اضغط للبدء"
      onClick={tap}
      initial={false}
      animate={{ y: step === 'lifting' ? '-105%' : '0%' }}
      transition={{ duration: reduced ? 0.2 : 0.62, ease: [0.55, 0.06, 0.68, 0.19] }}
      className={cn('fixed inset-0 z-70 block overflow-hidden palace-ground', step === 'lifting' && 'pointer-events-none')}
    >
      <div className="flex h-full flex-col items-center px-4 pt-safe-10 pb-safe-6">
        <m.div
          className="shrink-0"
          initial={false}
          animate={titled ? { scale: [1.9, 0.94, 1], opacity: 1 } : { scale: 1, opacity: 0.16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Logo className="text-64" />
        </m.div>
        <div className="relative flex min-h-0 w-full max-w-sm flex-1 items-center justify-center">
          {COLOURS.map((c) => (
            <m.span
              key={c}
              className={cn('absolute w-[24%]', SPOTS[c])}
              initial={false}
              animate={titled ? { scale: 1, opacity: 1, y: 0 } : { scale: 0.3, opacity: 0, y: 30 }}
              transition={{ type: 'spring', stiffness: 520, damping: 16, delay: titled ? c * 0.06 : 0 }}
            >
              <Pawn colour={c} className="w-full" />
            </m.span>
          ))}
          <m.span
            className="block w-[42%]"
            initial={false}
            animate={thrown ? { y: ['0%', '-70%', '-20%', '-40%'], rotate: [0, 200, 420, 600], scale: [1, 1.15, 1.05, 1.1] } : { y: '0%', rotate: step === 'waiting' ? 0 : 720, scale: 1 }}
            transition={thrown ? { duration: LAND / 1000, ease: 'easeOut' } : { type: 'spring', stiffness: 420, damping: 14 }}
          >
            <Die value={face} className={cn('w-full', step === 'waiting' && 'die-rock live')} />
          </m.span>
        </div>
        <p className={cn('mt-6 shrink-0 font-decree text-24 text-gold-lit', step === 'waiting' ? 'animate-lamp' : 'invisible')}>اضغط للبدء</p>
      </div>
    </m.button>
  )
}
