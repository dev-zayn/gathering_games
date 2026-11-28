import { useEffect, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { TOKEN_IDS, TOKENS } from '@shared/data/tokens'
import { hop } from '@/lib/sound'
import { cn } from '@/lib/utils'
import { Hotel, House, Pedestal, Skyline } from '../art/props'
import { TokenArt } from '../art/tokens'
import { RISE } from './door-motion'
import { NightSky } from './NightSky'

const NEXT_MS = 2800

/**
 * The eight tokens taking turns on a pedestal, Baghdad's roofs behind them: one hops off,
 * the next drops on. The token up is the door's one `live` picture. A tap brings the next.
 */
export function TokenShowcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [at, setAt] = useState(0)

  useEffect(() => {
    if (still || !open) return
    const t = window.setTimeout(() => {
      setAt((n) => (n + 1) % TOKEN_IDS.length)
    }, NEXT_MS)
    return () => {
      window.clearTimeout(t)
    }
  }, [still, open, at])

  const id = TOKEN_IDS[at] ?? 'tuktuk'
  const token = TOKENS[id]

  return (
    <m.div variants={RISE} className="relative flex min-h-0 flex-1 flex-col items-center justify-center pt-2 short:pt-0">
      <NightSky />
      <div className="relative flex w-full justify-center">
        <div aria-hidden className="pointer-events-none absolute -inset-x-8 bottom-1 opacity-30">
          <Skyline className="block h-auto w-full" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-1 flex items-end justify-between px-1">
          <House lit className="size-18 short:size-12" />
          <Hotel lit color="#1f9d55" className="size-24 short:size-16" />
        </div>
        <button
          type="button"
          data-own-feedback
          aria-label={`${token.name}، دوس للي بعده`}
          onClick={() => {
            setAt((n) => (n + 1) % TOKEN_IDS.length)
            hop(1.2)
          }}
          className="relative flex flex-col items-center rounded-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="relative z-10 block size-40 short:size-24">
            <AnimatePresence initial={false} mode="popLayout">
              <m.span
                key={id}
                className="absolute inset-0"
                initial={still ? { opacity: 0 } : { y: -90, scale: 0.5, rotate: -12, opacity: 0 }}
                animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
                exit={still ? { opacity: 0 } : { y: -30, scale: 0.6, opacity: 0, transition: { duration: 0.14 } }}
                transition={{ type: 'spring', stiffness: 460, damping: 16 }}
              >
                <TokenArt id={id} className="live size-full" />
              </m.span>
            </AnimatePresence>
          </span>
          <Pedestal color={token.color} className="-mt-9 w-48 short:-mt-5 short:w-32" />
        </button>
      </div>
      <AnimatePresence initial={false} mode="wait">
        <m.div
          key={id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4, transition: { duration: 0.1 } }}
          className="mt-1.5 flex flex-col items-center gap-0.5"
        >
          <span className="rounded-control paper-face px-3 pt-0.5 font-decree text-18 leading-snug shadow-court">{token.name}</span>
          <span className="text-12 text-ink-soft">{token.line}</span>
        </m.div>
      </AnimatePresence>
      <div aria-hidden className="mt-2 flex gap-1.5">
        {TOKEN_IDS.map((t, i) => (
          <span
            key={t}
            className={cn('h-1.5 rounded-full transition-all duration-300', i === at ? 'w-5' : 'w-1.5 bg-hairline-strong')}
            style={i === at ? { backgroundColor: TOKENS[t].color } : undefined}
          />
        ))}
      </div>
    </m.div>
  )
}
