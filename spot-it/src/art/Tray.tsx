import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from './ink'

/** Whose tray it is: the cloth under it says so. */
export type TrayTone = 'pile' | 'mine' | 'rival' | 'grid'

const CLOTH: Record<TrayTone, { face: string; deep: string } | null> = {
  pile: null,
  mine: { face: P.turmeric, deep: P.turmericDeep },
  rival: { face: P.sumac, deep: P.sumacDeep },
  grid: null,
}

// The cloth's scalloped edge peeking out round the tray: 24 bumps.
const SCALLOP = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  return { id: `s${String(i)}`, x: 50 + 46 * Math.cos(a), y: 50 + 46 * Math.sin(a) }
})

/**
 * A round tray seen from above: a card. Brass (copper on the triplet's grid),
 * an engraved ring and a few punched dots on the rim, on its hard shadow; a
 * turmeric cloth under yours, a sumac one under another player's.
 */
export function Tray({ tone = 'pile', className, style }: { tone?: TrayTone; className?: string; style?: CSSProperties }) {
  const cloth = CLOTH[tone]
  const metal = tone === 'grid' ? { rim: P.copper, lit: P.copperPale, deep: P.copperDeep } : { rim: P.brass, lit: P.brassPale, deep: P.brassDeep }
  const r = cloth ? 44 : 47
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      {cloth && (
        <g {...INK} strokeWidth={2}>
          {SCALLOP.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y + 1.5} r={4.6} fill={cloth.deep} />
          ))}
          <circle cx={50} cy={51.5} r={46} fill={cloth.face} stroke="none" />
        </g>
      )}
      <g {...INK}>
        <circle cx={50} cy={52.5} r={r} fill={P.ink} />
        <circle cx={50} cy={50} r={r} fill={metal.rim} />
        <circle cx={50} cy={50} r={r - 5.5} fill={metal.lit} strokeWidth={2} />
      </g>
      <circle cx={50} cy={50} r={r - 2.8} fill="none" stroke={metal.deep} strokeWidth={0.9} strokeDasharray="1.2 2.4" />
      <path d={`M${String(50 - r + 9)} 38A${String(r - 9)} ${String(r - 9)} 0 0 1 38 ${String(50 - r + 9)}`} fill="none" stroke={P.white} strokeOpacity={0.55} strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  )
}
