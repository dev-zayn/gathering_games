import { m } from 'framer-motion'

const DROPS: readonly (readonly [number, number, number])[] = [
  [18, 22, 2.5],
  [10, 40, 1.2],
  [7, 62, 1.8],
  [17, 80, 1.0],
  [34, 92, 1.6],
  [64, 95, 1.2],
  [84, 82, 2.3],
  [93, 58, 1.1],
  [90, 34, 1.9],
  [76, 14, 1.4],
  [52, 6, 1.0],
  [30, 9, 0.9],
]

/** The ink the stamp throws off when it lands. */
export function InkSplat({ reduced, className }: { reduced: boolean; className?: string }) {
  return (
    <m.svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
      className={className}
      initial={reduced ? false : { scale: 0.55, opacity: 0.2 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <g fill="#c2281d">
        {DROPS.map(([x, y, r]) => (
          <ellipse key={`${String(x)}-${String(y)}`} cx={x} cy={y} rx={r} ry={r * 0.8} />
        ))}
      </g>
    </m.svg>
  )
}
