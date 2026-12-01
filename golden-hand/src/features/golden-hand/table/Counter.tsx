import { useEffect } from 'react'
import { animate, m, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { num } from '../lib/format'

/** A number that runs up (or down) to its new value instead of jumping. */
export function Counter({ value, ms = 600, className }: { value: number; ms?: number; className?: string }) {
  const still = useReducedMotion()
  const mv = useMotionValue(value)
  const text = useTransform(mv, (v) => num(v))
  useEffect(() => {
    if (still) {
      mv.set(value)
      return
    }
    const c = animate(mv, value, { duration: ms / 1000, ease: [0.22, 1, 0.36, 1] })
    return () => {
      c.stop()
    }
  }, [mv, value, ms, still])
  return <m.span className={className}>{text}</m.span>
}
