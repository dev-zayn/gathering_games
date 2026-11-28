import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { randomFace } from '../fx/lib/chance'
import { DiceFace } from './DiceFace'
import { Seconds } from './Seconds'
import { useHoldRoll } from './use-hold-roll'

interface Props {
  onRoll: () => void
  /** Host epoch ms: the key is locked until then (0: not held). */
  heldUntil?: number
  now: number
  label?: string
  className?: string
}

/** The hero key: a chunky round gold key with two dice on it. Hold to shake, let go to throw; a tap works too. */
export function RollKey({ onRoll, heldUntil = 0, now, label = 'ارمي', className }: Props) {
  const still = useReducedMotion()
  const locked = heldUntil > now
  const { held, ...hand } = useHoldRoll(onRoll, !locked)
  // A fresh pair each time the key comes up, rattling through faces while held: never a fixed 5 and 3 to read as a result.
  const [faces, setFaces] = useState<readonly [number, number]>(() => [randomFace(), randomFace()])
  useEffect(() => {
    if (!held || still) return
    const t = window.setInterval(() => {
      setFaces([randomFace(), randomFace()])
    }, 110)
    return () => {
      window.clearInterval(t)
    }
  }, [held, still])
  return (
    <m.div
      initial={still ? false : { scale: 0.4, y: 26, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={cn('relative flex flex-col items-center', className)}
    >
      {!locked && !held && <span aria-hidden className="absolute top-0 size-24 animate-breathe rounded-full border-4 border-gold-lit/60" />}
      <button
        type="button"
        data-fx="roll"
        data-own-feedback
        disabled={locked}
        aria-label={locked ? 'الزار مقفول: صاحب الملك يطلب الإيجار' : 'ارمي الزار'}
        {...hand}
        className={cn(
          'relative grid size-24 touch-none place-items-center rounded-full border-4 transition outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50',
          locked ? 'border-hairline-strong bg-velvet-raised shadow-slab' : 'border-gold-deep gold-face shadow-key',
          held && 'translate-y-1 scale-95 shadow-key-pressed',
        )}
      >
        {locked ? (
          <Seconds until={heldUntil} now={now} className="text-40 leading-none text-gold-lit" />
        ) : (
          <span className="flex flex-col items-center gap-0.5">
            <m.span
              dir="ltr"
              className="flex items-center gap-1"
              animate={held && !still ? { rotate: [-9, 9, -6, 8, -9], x: [-2, 2, -1, 2, -2], y: [1, -2, 2, -1, 1] } : { rotate: 0, x: 0, y: 0 }}
              transition={held ? { repeat: Infinity, duration: 0.28, ease: 'linear' } : { duration: 0.15 }}
            >
              <DiceFace value={faces[0]} className="size-7 -rotate-8" />
              <DiceFace value={faces[1]} className="size-7 rotate-6" />
            </m.span>
            <span className="font-decree text-18 leading-none text-gold-ink">{held ? 'هز هز!' : label}</span>
          </span>
        )}
      </button>
    </m.div>
  )
}
