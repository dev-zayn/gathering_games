import { P, SUIT_INK } from '../palette'
import { SUIT_PATH } from '../cards/suits'
import { CHUNK, CRACKS, CRUMBS, DROP, DROP_SHINE, LUMP, MINI_CARD, MINI_FACE, MINI_MARK, NUGGET, NUGGET_LIT, NUGGET_SHADE, RINGS, RISE, SIGN, ringPath } from './omens'
import type { OmenId } from '@shared/run/types'

const LINE = { stroke: P.clayDark, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

function MiniCard({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${String(x)} ${String(y)}) rotate(${String(turn)})`}>
      <path d={MINI_CARD} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.4} />
      <path d={MINI_FACE} fill={P.ivory} />
      <path d={MINI_MARK} fill={SUIT_INK.star} />
    </g>
  )
}

/** The glyph on an omen's amulet: a suit's mark, or what the omen does to a card. */
export function OmenGlyph({ id }: { id: OmenId }) {
  switch (id) {
    case 'omen:sun':
    case 'omen:moon':
    case 'omen:star':
    case 'omen:spade': {
      const suit = id === 'omen:sun' ? 'sun' : id === 'omen:moon' ? 'moon' : id === 'omen:star' ? 'star' : 'spade'
      return <path d={SUIT_PATH[suit]} fill={SUIT_INK[suit]} transform="translate(31.5 37.5) scale(1.54)" />
    }
    case 'omen:rise':
      return <path d={RISE} fill={P.turquoise} stroke={P.turquoiseDeep} strokeWidth={1.6} strokeLinejoin="round" />
    case 'omen:clay':
      return (
        <g>
          <path d={LUMP} fill={P.clay} {...LINE} />
          <path d={CHUNK} fill={P.clay} {...LINE} transform="rotate(14 60 56) translate(1.6 2.4)" />
          <path d={CRACKS} fill="none" stroke={P.clayDark} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35.6 52Q37 46 44 42.6" fill="none" stroke={P.clayLit} strokeWidth={1.8} strokeLinecap="round" />
          <path d={CRUMBS} fill={P.clayDeep} />
        </g>
      )
    case 'omen:twin':
      return (
        <g>
          <MiniCard x={44} y={55} turn={-14} />
          <MiniCard x={57} y={58} turn={10} />
        </g>
      )
    case 'omen:lapis':
      return (
        <g>
          <path d={DROP} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={1.6} strokeLinejoin="round" />
          <path d={DROP} fill={P.lapisLit} transform="translate(50 56) scale(0.7) translate(-50 -54)" />
          <path d={DROP_SHINE} fill="none" stroke={P.glaze} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={43.6} cy={63} r={1.6} fill={P.white} />
        </g>
      )
    case 'omen:cuneiform':
      return <path d={SIGN} fill={P.clayDark} />
    case 'omen:gold':
      return (
        <g>
          <path d={NUGGET} fill={P.gold} stroke={P.goldDeep} strokeWidth={1.6} strokeLinejoin="round" />
          <path d={NUGGET_LIT} fill={P.goldLit} />
          <path d={NUGGET_SHADE} fill={P.goldDeep} />
          <path d={NUGGET} fill="none" stroke={P.clayDark} strokeWidth={1.4} strokeLinejoin="round" />
        </g>
      )
    case 'omen:treasure':
      return (
        <g fill="none">
          {RINGS.map((r) => (
            <g key={`${String(r[0])}-${String(r[1])}`}>
              <path d={ringPath(r)} stroke={P.silverDeep} strokeWidth={5.6} />
              <path d={ringPath(r)} stroke={P.silver} strokeWidth={3} />
              <path d={ringPath(r)} stroke={P.white} strokeWidth={1} strokeDasharray="5 40" />
            </g>
          ))}
        </g>
      )
  }
}
