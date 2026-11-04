import type { CSSProperties } from 'react'

// Twenty-four leaves, laid out once: where each starts, how far it drifts and spins, when it falls.
const LEAVES = Array.from({ length: 24 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.3 + n * 13.1) + 1) / 2) % 1
  return {
    id: i,
    left: `${String(Math.round(r(1) * 100))}%`,
    x: `${String(Math.round((r(2) - 0.5) * 160))}px`,
    spin: `${String(Math.round(240 + r(3) * 480))}deg`,
    delay: Math.round(r(4) * 900),
    wide: r(5) > 0.5,
  }
})

/** Gold leaf falling over the winner, `after` ms from now. */
export function GoldLeaf({ after = 0 }: { after?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {LEAVES.map((l) => (
        <span
          key={l.id}
          className={l.wide ? 'absolute top-0 h-2 w-3.5 animate-leaf rounded-xs gold-face' : 'absolute top-0 h-3 w-2 animate-leaf rounded-xs bg-gold-lit'}
          style={{ left: l.left, animationDelay: `${String(after + l.delay)}ms`, '--x': l.x, '--r': l.spin } as CSSProperties}
        />
      ))}
    </div>
  )
}
