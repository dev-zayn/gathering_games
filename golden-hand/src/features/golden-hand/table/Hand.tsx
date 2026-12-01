import type { CSSProperties } from 'react'
import { m } from 'framer-motion'
import type { RunView } from '@shared/protocol'
import type { Card } from '@shared/run/types'
import { silenced } from '../lib/run'
import { PlayingCard } from './PlayingCard'
import { selection, usePicked } from './selection-store'

interface Props {
  run: RunView
  ids: readonly number[]
  cards: Readonly<Record<number, Card>>
  leaving: readonly number[]
  /** The hand takes taps (a trial, the screen caught up). */
  open: boolean
}

/**
 * The hand fanned across the bottom, the first card at the right as Arabic reads,
 * each the next one's resting place. A tap lifts a card for a play or a throw;
 * a card on its way to the table glides there (its `layoutId`).
 */
export function Hand({ run, ids, cards, leaving, open }: Props) {
  const picked = usePicked()
  const n = ids.length
  return (
    <div
      role="group"
      aria-label="يدك"
      className="relative mx-auto h-[calc(var(--cw)*1.4+1.5rem)] w-full max-w-md"
      style={
        {
          '--cw': 'min(66px, calc((100vw - 2rem) / 5.6))',
          '--step': n > 1 ? `min(calc((100% - var(--cw)) / ${String(n - 1)}), calc(var(--cw) * 1.08))` : '0px',
          '--off': `calc((100% - var(--cw) - var(--step) * ${String(Math.max(0, n - 1))}) / 2)`,
        } as CSSProperties
      }
    >
      {ids.map((id, i) => {
        const card = cards[id]
        if (!card) return null
        const up = picked.includes(id)
        const out = leaving.includes(id)
        // A tight fan, centred: each card at most a card and a bit from the last, never wider than the table.
        const at = `calc(var(--off) + var(--step) * ${String(i)})`
        return (
          <m.button
            key={id}
            layoutId={`card-${String(id)}`}
            type="button"
            data-own-feedback
            aria-pressed={up}
            aria-label={`ورقة ${String(i + 1)}`}
            disabled={!open}
            onClick={() => {
              selection.toggle(id)
            }}
            initial={{ y: 70, opacity: 0 }}
            animate={out ? { y: -110, opacity: 0, rotate: -8 } : { y: up ? -20 : 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
            className="absolute bottom-1 w-[var(--cw)] cursor-pointer outline-none disabled:cursor-default"
            style={{ insetInlineStart: at, zIndex: i }}
          >
            <PlayingCard card={card} silenced={silenced(run, card)} className={up ? 'rounded-court ring-3 ring-turquoise-lit' : undefined} />
          </m.button>
        )
      })}
    </div>
  )
}
