import { m, useReducedMotion } from 'framer-motion'
import type { PlayerView } from '@shared/protocol'
import { CrownMark } from '@/features/monopoly/art/props'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { cn } from '@/lib/utils'
import { Amount } from '../hud/Amount'

const HEIGHTS = ['h-24', 'h-18', 'h-14'] as const
const SPOT_ORDER = [1, 0, 2] as const

/** Winner in the middle, crowned; second and third at their sides; each on a block with their final worth. */
export function Podium({ ranked }: { ranked: readonly PlayerView[] }) {
  const still = useReducedMotion()
  return (
    <ol dir="ltr" className="flex items-end justify-center gap-1.5 px-1">
      {SPOT_ORDER.map((place) => {
        const p = ranked[place]
        if (!p) return null
        return (
          <m.li
            key={p.id}
            initial={still ? false : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.3 + (2 - place) * 0.18 }}
            className="flex min-w-0 flex-1 flex-col items-center"
          >
            <span className="live relative">
              {place === 0 && <CrownMark className="absolute -top-8 left-1/2 size-14 -translate-x-1/2 animate-crown animation-delay-1000" />}
              {p.token && <TokenArt id={p.token} className={cn('drop-shadow-xl', place === 0 ? 'size-24' : 'size-16')} />}
            </span>
            <div dir="rtl" className={cn('relative flex w-full flex-col items-center gap-0.5 overflow-hidden rounded-t-control border-x-2 border-t-2 border-gold-deep px-1 pt-1 shadow-court', HEIGHTS[place], place === 0 ? 'gold-face text-gold-ink' : 'paper-face')}>
              <span className="absolute -bottom-1.5 font-decree text-40 leading-none opacity-20">{place + 1}</span>
              <span className="relative max-w-full shrink-0 truncate text-12 leading-tight font-bold">{p.you ? 'إنت' : p.name}</span>
              <Amount value={p.worth} className="relative shrink-0 text-16" />
            </div>
          </m.li>
        )
      })}
    </ol>
  )
}
