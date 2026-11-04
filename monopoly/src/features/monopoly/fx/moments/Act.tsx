import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Props {
  /** Web Animations keyframes: transform and opacity. */
  kf: Keyframe[]
  ms: number
  delay?: number
  ease?: string
  /** Which frame's pose to hold when the player asked for less movement. Default: the last one visible. */
  rest?: number
  /** Round and round, until unmounted. */
  loop?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** The pose it is seen in, only its opacity changing: the meaning stays, the movement goes. */
function stillFrames(kf: Keyframe[], rest?: number): Keyframe[] {
  const lastSeen = kf.findLastIndex((f) => f.opacity !== 0)
  const pose = kf[rest ?? (lastSeen < 0 ? kf.length - 1 : lastSeen)]?.transform
  return kf.map((f) => ({ ...f, transform: pose ?? 'none' }))
}

/** Beats worked out in ms bunch up when a long queue speeds the clock: offsets stay in order, inside 0 to 1. */
function inOrder(kf: Keyframe[]): Keyframe[] {
  let top = 0
  return kf.map((f) => {
    if (typeof f.offset !== 'number') return f
    top = Math.min(1, Math.max(top, f.offset))
    return { ...f, offset: top }
  })
}

/**
 * One thing moving, on the compositor: a box playing Web Animations keyframes
 * once, holding its first frame until its delay is up and its last frame after.
 */
export function Act({ kf, ms, delay = 0, ease = 'linear', rest, loop = false, className, style, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion() ?? false
  const frames = JSON.stringify(kf)
  useLayoutEffect(() => {
    const parsed = inOrder(JSON.parse(frames) as Keyframe[])
    let anim: Animation | undefined
    try {
      anim = ref.current?.animate(still ? stillFrames(parsed, rest) : parsed, { duration: Math.max(1, ms), delay, easing: ease, fill: 'both', iterations: loop ? Infinity : 1 })
    } catch (err) {
      // Garnish must never take the table down with it: this one just stands still.
      if (import.meta.env.DEV) console.error('[theatre] bad keyframes', err)
    }
    return () => {
      anim?.cancel()
    }
  }, [frames, ms, delay, ease, still, rest, loop])
  return (
    <div ref={ref} className={cn('will-change-transform', className)} style={style}>
      {children}
    </div>
  )
}
