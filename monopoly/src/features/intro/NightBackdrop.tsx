import { m, useReducedMotion } from 'framer-motion'
import { Skyline } from '@/features/monopoly/art/props'

const STARS: readonly (readonly [number, number, number])[] = [
  [8, 8, 0.1],
  [22, 16, 1.4],
  [36, 6, 0.7],
  [55, 13, 2],
  [71, 7, 0.4],
  [88, 15, 1.1],
  [14, 26, 1.8],
  [92, 28, 0.2],
  [64, 24, 1.5],
]

/** Baghdad at night, two rows of roofs drifting at their own speeds under the stars. */
export function NightBackdrop({ gone }: { gone: boolean }) {
  const reduced = useReducedMotion()
  const drift = (distance: string, duration: number) =>
    reduced ? {} : { animate: { x: [`-${distance}`, distance, `-${distance}`] }, transition: { duration, ease: 'easeInOut' as const, repeat: Infinity } }
  return (
    <m.div aria-hidden className="absolute inset-0 palace-ground" initial={false} animate={{ opacity: gone ? 0 : 1 }} transition={{ duration: 0.45, delay: gone ? 0.25 : 0 }}>
      {STARS.map(([x, y, delay]) => (
        <span
          key={`${String(x)}-${String(y)}`}
          className="absolute size-1 animate-lamp rounded-full bg-gold-lit"
          style={{ left: `${String(x)}%`, top: `${String(y)}%`, animationDelay: `${String(delay)}s` }}
        />
      ))}
      <svg viewBox="0 0 40 40" className="absolute end-7 top-12 size-14">
        <path d="M27 3a18 18 0 1 0 10 25A15 15 0 0 1 27 3Z" fill="#fbf4df" opacity="0.92" />
      </svg>
      <m.div className="absolute inset-x-[-20%] bottom-20 opacity-45" {...drift('3%', 26)}>
        <Skyline className="block h-auto w-full" />
      </m.div>
      <m.div className="absolute inset-x-[-25%] bottom-0" {...drift('5%', 18)}>
        <Skyline className="block h-auto w-full" />
      </m.div>
    </m.div>
  )
}
