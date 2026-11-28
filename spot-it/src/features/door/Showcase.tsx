import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Pointer } from 'lucide-react'
import { SymbolBadge } from '@/components/game/SymbolBadge'
import { SpotDisc } from '@/features/spot-it/components/SpotDisc'
import { haptic } from '@/lib/miniapp'
import { symbolName } from '@/lib/symbols'
import { RISE } from './door-motion'
import { showPair } from './showcase-pairs'

const NEXT_MS = 3600
/** Where the pointer's fingertip is, drawn at 40% of a card: lucide's finger tip sits at (8, 2) of 24. */
const POINTER_TIP = { x: (8 / 24) * 40, y: (2 / 24) * 40 }

/** A ring flashing round the shared symbol on one card. */
function Flare({ at }: { at: { x: number; y: number } }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute size-[30%] -translate-1/2 animate-flare rounded-full border-4 border-success"
      style={{ left: `${String(at.x)}%`, top: `${String(at.y)}%`, animationDelay: '700ms' }}
    />
  )
}

/**
 * The game in one picture: two cards from the real deck, the pointer landing on
 * the one symbol they share, the line naming it; every few seconds (or on a tap)
 * the next two. It deals only once the title has lifted (`open`).
 */
export function Showcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [n, setN] = useState(0)
  const pair = showPair(n)

  useEffect(() => {
    if (!open || still) return
    const t = window.setTimeout(() => {
      setN((v) => v + 1)
    }, NEXT_MS)
    return () => {
      window.clearTimeout(t)
    }
  }, [n, open, still])

  return (
    <m.div variants={RISE} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 py-2">
      <button
        type="button"
        data-own-feedback
        dir="ltr"
        aria-label={`الورقتين بيناتهن ${symbolName(pair.shared)}. دوس للي بعدها`}
        onClick={() => {
          haptic('select')
          setN((v) => v + 1)
        }}
        className="grid w-full max-w-84 grid-cols-2 gap-3 short:max-w-72"
      >
        {[pair.a, pair.b].map((c, i) => (
          <span key={`${String(n)}-${String(c.id)}`} className="relative animate-deal" style={{ animationDelay: `${String(i * 90)}ms` }}>
            <SpotDisc card={c} seed={pair.seed} faceUp tone={i === 0 ? 'pile' : 'mine'} label="" />
            <Flare at={i === 0 ? pair.onA : pair.onB} />
            {i === 1 && (
              <Pointer
                aria-hidden
                className="pointer-events-none absolute size-[40%] animate-pop fill-coin/25 text-coin"
                style={{ left: `${String(pair.onB.x - POINTER_TIP.x)}%`, top: `${String(pair.onB.y - POINTER_TIP.y)}%`, animationDelay: '520ms' }}
              />
            )}
          </span>
        ))}
      </button>
      <p key={n} className="mt-5 flex animate-rise-in items-center gap-2 font-display text-15 font-bold text-ink-soft short:mt-4" style={{ animationDelay: '600ms' }}>
        الرمز المشترك
        <SymbolBadge symbol={pair.shared} className="size-8" />
        <span className="text-success">{symbolName(pair.shared)}</span>
      </p>
    </m.div>
  )
}
