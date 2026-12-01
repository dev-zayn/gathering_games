import { around, circle, petal } from '../geom'
import { P, SUIT_INK } from '../palette'
import { MID } from './layout'
import { SUIT_DETAIL, SUIT_PATH } from './suits'
import type { Suit } from '@shared/run/types'

const CY = 72
const PETALS = around(16, (deg) => petal(MID, CY, deg, 17.5, 27, 3.4))
const BUDS = around(16, (deg) => petal(MID, CY, deg + 11.25, 17.5, 22.5, 1.6))
const GLYPH = 30

/** The ace: its mark large, in the gate's rosette of gold petals. */
export function AceRosette({ suit }: { suit: Suit }) {
  const k = GLYPH / 24
  const at = `translate(${String(MID - GLYPH / 2)} ${String(CY - GLYPH / 2)}) scale(${String(k)})`
  return (
    <g>
      <path d={BUDS} fill={P.goldDeep} />
      <path d={PETALS} fill={P.gold} stroke={P.goldDeep} strokeWidth={1} strokeLinejoin="round" />
      <path d={circle(MID, CY, 18.6)} fill={P.lapis} />
      <path d={circle(MID, CY, 16.8)} fill={P.ivory} stroke={P.gold} strokeWidth={1.4} />
      <path d={SUIT_PATH[suit]} fill={SUIT_INK[suit]} transform={at} />
      <path
        d={SUIT_DETAIL[suit]}
        fill="none"
        stroke={P.ivory}
        strokeWidth={0.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={at}
      />
    </g>
  )
}
