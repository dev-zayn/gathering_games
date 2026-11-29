import { cn } from '@/lib/utils'
import { INK, P } from './palette'

/** One drape's folds: light and shadow down its length (viewBox 0 0 60 400, stretched to its box). */
function Drape({ flip }: { flip: boolean }) {
  return (
    <svg viewBox="0 0 60 400" preserveAspectRatio="none" className={cn('h-full w-full', flip && '-scale-x-100')} aria-hidden>
      <path d="M0 0 H60 Q44 200 52 400 H0 Z" fill={P.velvet} />
      <path d="M8 0 Q4 200 10 400 M22 0 Q16 200 24 400 M36 0 Q30 200 38 400" fill="none" stroke={P.velvetDeep} strokeWidth={5} />
      <path d="M14 0 Q11 200 16 400 M28 0 Q24 200 31 400" fill="none" stroke={P.velvetLit} strokeWidth={2.5} opacity={0.6} />
      <path d="M60 0 Q44 200 52 400" fill="none" stroke={INK} strokeWidth={2} />
    </svg>
  )
}

/** The stage's velvet: a drape down each side and a scalloped valance along the top. */
export function Curtains({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      <div className="absolute inset-y-0 start-0 w-10">
        <Drape flip />
      </div>
      <div className="absolute inset-y-0 end-0 w-10">
        <Drape flip={false} />
      </div>
      <svg viewBox="0 0 400 34" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-9 w-full" aria-hidden>
        <path d={`M0 0 H400 V18 ${Array.from({ length: 10 }, (_, i) => `Q${String(400 - i * 40 - 20)} 36 ${String(400 - (i + 1) * 40)} 18`).join(' ')} Z`} fill={P.velvet} stroke={INK} strokeWidth={2} />
        <path d="M0 8 H400" stroke={P.gold} strokeWidth={3} />
      </svg>
    </div>
  )
}
