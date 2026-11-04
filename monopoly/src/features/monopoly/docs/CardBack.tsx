import { useId } from 'react'
import type { DeckId } from '@shared/data/cards'
import { cn } from '@/lib/utils'

const INK = '#2a1c10'
const SKIN: Readonly<Record<DeckId, { base: string; deep: string; lit: string }>> = {
  chance: { base: '#c04a30', deep: '#8f3320', lit: '#e0805f' },
  chest: { base: '#1f9c9a', deep: '#136b6a', lit: '#6fd8d3' },
}

/** A deck's back, the same picture at 30 px on the board and at 300 px in the hand: 5:7, gold double frame on a lattice. */
export function CardBack({ deck, className }: { deck: DeckId; className?: string }) {
  const id = useId()
  const lattice = `${id}-lattice`
  const skin = SKIN[deck]
  return (
    <svg viewBox="0 0 100 140" className={cn('art aspect-[5/7]', className)} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id={lattice} width="14" height="14" patternUnits="userSpaceOnUse" x="2" y="0">
          <path d="M7 0 14 7 7 14 0 7Z" stroke={skin.deep} strokeWidth="1.2" />
          <path d="M7 4 10 7 7 10 4 7Z" fill={skin.lit} opacity="0.5" />
        </pattern>
      </defs>
      <rect x="1.2" y="1.2" width="97.6" height="137.6" rx="7" fill={skin.base} stroke={INK} strokeWidth="2.4" />
      <rect x="6" y="6" width="88" height="128" rx="4" fill={`url(#${lattice})`} />
      {/* The gold double frame. */}
      <rect x="6" y="6" width="88" height="128" rx="4" stroke="#e3b23c" strokeWidth="2.4" />
      <rect x="10" y="10" width="80" height="120" rx="2.5" stroke="#ffd978" strokeWidth="0.9" />
      {[
        [10, 10],
        [90, 10],
        [10, 130],
        [90, 130],
      ].map(([x, y]) => (
        <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r="3" fill="#ffd978" stroke={INK} strokeWidth="1" />
      ))}
      {/* The medallion. */}
      <circle cx="50" cy="70" r="33" fill={skin.deep} stroke="#e3b23c" strokeWidth="2.4" />
      <circle cx="50" cy="70" r="28.5" stroke="#ffd978" strokeWidth="0.9" strokeDasharray="1.6 2.6" />
      {deck === 'chance' ? (
        <g>
          {/* A glazed gold bead with the reversed question mark in it. */}
          <circle cx="50" cy="69" r="24" fill="#e3b23c" stroke={INK} strokeWidth="2.4" />
          <path d="M36 62a19 19 0 0 1 18-12" stroke="#fff0bd" strokeWidth="3.4" />
          <path d="M61 62c0-9-21-11-22 1 0 8 11 7 11 16" stroke={INK} strokeWidth="9.6" />
          <path d="M61 62c0-9-21-11-22 1 0 8 11 7 11 16" stroke="#7c130c" strokeWidth="4.8" />
          <circle cx="50" cy="87" r="4.4" fill="#7c130c" stroke={INK} strokeWidth="2" />
        </g>
      ) : (
        <g stroke={INK} strokeWidth="2.2">
          {/* The neighbours' chest. */}
          <path d="M28 70h44v18a2 2 0 0 1-2 2H30a2 2 0 0 1-2-2Z" fill="#c98a4b" />
          <path d="M28 70c0-11 8-17 16-17h12c8 0 16 6 16 17Z" fill="#e0a35f" />
          <path d="M38 53.5V90M62 53.5V90" stroke="#e3b23c" strokeWidth="4" />
          <path d="M28 70h44" />
          <rect x="44.5" y="65" width="11" height="12" rx="2" fill="#ffd978" />
          <path d="M50 69.5v3.5" strokeWidth="2.4" />
          <circle cx="50" cy="48" r="4" fill="#ffd978" strokeWidth="1.6" />
          <circle cx="39" cy="46" r="2.8" fill="#e3b23c" strokeWidth="1.4" />
          <circle cx="61" cy="46" r="2.8" fill="#e3b23c" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  )
}
