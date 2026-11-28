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

/**
 * A round tray seen from above: a card. Brass (copper on the triplet's grid),
 * an engraved ring and a few punched dots on the rim, on its hard shadow; a
 * band of turmeric cloth under yours, of sumac under another player's, stitched.
 */
export function Tray({ tone = 'pile', className, style }: { tone?: TrayTone; className?: string; style?: CSSProperties }) {
  const cloth = CLOTH[tone]
  const metal = tone === 'grid' ? { rim: P.copper, lit: P.copperPale, deep: P.copperDeep } : { rim: P.brass, lit: P.brassPale, deep: P.brassDeep }
  const r = cloth ? 45 : 47
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      {cloth && (
        <g>
          <circle cx={50} cy={50} r={49} fill={cloth.face} stroke={P.ink} strokeWidth={2} />
          <circle cx={50} cy={50} r={47.2} fill="none" stroke={cloth.deep} strokeWidth={1.1} strokeDasharray="2.2 1.8" />
        </g>
      )}
      <g {...INK}>
        {/* On the jute the tray stands on its shadow; on a cloth, the cloth is its ground. */}
        {!cloth && <circle cx={50} cy={52.5} r={r} fill={P.ink} />}
        <circle cx={50} cy={50} r={r} fill={metal.rim} />
        <circle cx={50} cy={50} r={r - 5.5} fill={metal.lit} strokeWidth={2} />
      </g>
      <circle cx={50} cy={50} r={r - 2.8} fill="none" stroke={metal.deep} strokeWidth={0.9} strokeDasharray="1.2 2.4" />
      <path d={`M${String(50 - r + 9)} 38A${String(r - 9)} ${String(r - 9)} 0 0 1 38 ${String(50 - r + 9)}`} fill="none" stroke={P.white} strokeOpacity={0.55} strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  )
}
