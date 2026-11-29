import { cn } from '@/lib/utils'

/** Each piece: where it starts across the burst (%), how far it drifts (px), when it goes (ms), its colour. */
const PIECES = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 100,
  drift: ((i * 53) % 120) - 60,
  delay: (i * 47) % 380,
  colour: ['bg-gold', 'bg-light-rose', 'bg-light-sky', 'bg-light-mint', 'bg-light-sun', 'bg-paper'][i % 6] ?? 'bg-gold',
  round: i % 3 === 0,
}))

/** A burst of paper confetti falling over the stage once, when a crown lands. */
export function Confetti({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden', className)}>
      {PIECES.map((p) => (
        <span
          key={p.x}
          className={cn('absolute top-0 h-3 w-2 animate-confetti', p.colour, p.round ? 'rounded-full' : 'rounded-xs')}
          style={{ left: `${String(p.x)}%`, animationDelay: `${String(p.delay)}ms`, ['--drift' as string]: `${String(p.drift)}px` }}
        />
      ))}
    </div>
  )
}
