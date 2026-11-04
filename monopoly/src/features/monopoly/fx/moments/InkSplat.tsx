import { Act } from './Act'

// Fine drops at the paper's edges: ink, not a wound, and never over the rent table.
const DROPS: readonly (readonly [number, number, number])[] = [
  [10, 16, 1.9],
  [90, 14, 1.5],
  [5, 58, 1.2],
  [96, 66, 2],
  [24, 93, 1.1],
  [72, 95, 1.6],
  [48, 4, 1],
  [76, 5, 0.8],
  [20, 5, 0.8],
  [3, 36, 0.9],
  [98, 40, 1],
  [42, 98, 0.8],
]

interface Props {
  delay: number
  ms?: number
  className?: string
}

/** Ink thrown off a stamp the instant it hits: flies out, then dries away. */
export function InkSplat({ delay, ms = 620, className }: Props) {
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: 'scale(0.45)' },
        { offset: 0.05, opacity: 1, transform: 'scale(0.8)' },
        { offset: 0.3, opacity: 1, transform: 'scale(1.04)' },
        { offset: 0.7, opacity: 1, transform: 'scale(1.06)' },
        { offset: 1, opacity: 0, transform: 'scale(1.07)' },
      ]}
      ms={ms}
      delay={delay}
      className={className}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible fill-crimson" aria-hidden>
        {DROPS.map(([x, y, r], i) => (
          <ellipse key={`e${String(i)}`} cx={x} cy={y} rx={r} ry={r * 0.78} />
        ))}
      </svg>
    </Act>
  )
}
