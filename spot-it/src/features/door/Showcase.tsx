import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Finger } from '@/art/Finger'
import { FINGER_TIP } from '@/art/finger-tip'
import { SymbolCoin } from '@/components/souq/SymbolCoin'
import { SpotDisc } from '@/features/spot-it/components/SpotDisc'
import { haptic } from '@/lib/miniapp'
import { symbolName } from '@/lib/symbols'
import { RISE } from './door-motion'
import { showPair } from './showcase-pairs'

const NEXT_MS = 3600

/** A ring flaring round the shared thing on one tray. */
function Flare({ at }: { at: { x: number; y: number } }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute size-[30%] -translate-1/2 animate-flare rounded-full border-4 border-pistachio"
      style={{ left: `${String(at.x)}%`, top: `${String(at.y)}%`, animationDelay: '700ms' }}
    />
  )
}

/**
 * The game in one picture: two trays from the real deck, the finger landing on
 * the one thing they share, the line naming it; every few seconds (or on a tap)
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
        aria-label={`الصينيتين بيناتهن ${symbolName(pair.shared)}. دوس للي بعدها`}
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
              <Finger
                className="pointer-events-none absolute size-[46%] animate-pop"
                style={{ left: `${String(pair.onB.x - FINGER_TIP.x)}%`, top: `${String(pair.onB.y - FINGER_TIP.y)}%`, animationDelay: '520ms' }}
              />
            )}
          </span>
        ))}
      </button>
      <p key={n} className="mt-5 flex animate-rise-in items-center gap-2 font-sign text-20 leading-none text-ink short:mt-4 short:text-17" style={{ animationDelay: '600ms' }}>
        الشي المشترك
        <SymbolCoin symbol={pair.shared} className="size-8" />
        <span className="text-pistachio-deep">{symbolName(pair.shared)}</span>
      </p>
    </m.div>
  )
}
