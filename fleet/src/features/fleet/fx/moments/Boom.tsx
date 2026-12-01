import { Explosion, RadarSweep, Splash } from '../../art/fx'

interface Props {
  x: number
  y: number
  /** One cell's width on screen. */
  size: number
  kind: 'hit' | 'miss' | 'scan'
}

/** What lands on a cell: a blast of fire, a column of water, or a scan's ring over its 3 × 3. */
export function Boom({ x, y, size, kind }: Props) {
  const s = kind === 'scan' ? size * 3.4 : size * 2.4
  return (
    <div className="absolute" style={{ left: x - s / 2, top: y - s / 2, width: s, height: s }}>
      <div className={kind === 'scan' ? 'size-full animate-[ping-ring_1100ms_ease-out_both]' : 'size-full animate-[boom_700ms_ease-out_both]'}>
        {kind === 'hit' ? <Explosion className="size-full" /> : kind === 'miss' ? <Splash className="size-full" /> : <RadarSweep className="live size-full" />}
      </div>
    </div>
  )
}
