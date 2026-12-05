import { cn } from '@/lib/utils'
import { BRASS, ENAMEL, INK, IVORY } from './palette'
import { PIPS } from './pips'

interface Props {
  /** The top (stood) or left (lying) number, then the other; ignored face down. */
  a: number
  b: number
  /** Stood up (1 × 2), or lying (2 × 1). */
  vertical?: boolean
  /** Face down: the tile's back. */
  back?: boolean
  className?: string
}

/** One half's pips, on the face's own box (x0, y0, w, h); lying, the half's pattern turns a quarter. */
function Half({ n, x0, y0, w, h, turn }: { n: number; x0: number; y0: number; w: number; h: number; turn: boolean }) {
  const r = Math.min(w, h) * 0.092
  return (
    <>
      {(PIPS[n] ?? []).map(([u, v]) => {
        const [px, py] = turn ? [v, u] : [u, v]
        const cx = x0 + (w * px) / 100
        const cy = y0 + (h * py) / 100
        return (
          <g key={`${String(u)}-${String(v)}`}>
            <circle cx={cx} cy={cy} r={r} fill={INK} />
            <circle cx={cx - r * 0.3} cy={cy - r * 0.35} r={r * 0.32} fill="#fff" opacity="0.22" />
          </g>
        )
      })}
    </>
  )
}

/**
 * A domino: ivory with black pips, a line across its middle and a brass pin, a darker edge
 * underneath for its thickness. Face down, green enamel with a brass ring. Drawn stood or
 * lying (a lying tile's pips turn with it), never rotated by CSS.
 */
export function Tile({ a, b, vertical = false, back = false, className }: Props) {
  const W = vertical ? 100 : 200
  const H = vertical ? 200 : 100
  // The face sits on the tile's edge, lifted by its thickness.
  const fx = 2
  const fy = 2
  const fw = W - 4
  const fh = H - 9
  return (
    <svg viewBox={`0 0 ${String(W)} ${String(H)}`} aria-hidden className={cn('art block overflow-visible', className)}>
      <rect x="1" y="3" width={W - 2} height={H - 3} rx="13" fill={back ? ENAMEL.deep : IVORY.deep} />
      <rect x="1" y="1" width={W - 2} height={H - 5} rx="13" fill={back ? ENAMEL.base : IVORY.edge} />
      <rect x={fx} y={fy} width={fw} height={fh} rx="12" fill={back ? ENAMEL.base : IVORY.base} />
      {back ? (
        <>
          <rect x={fx + 8} y={fy + 8} width={fw - 16} height={fh - 16} rx="7" fill="none" stroke={BRASS.base} strokeWidth="3" opacity="0.75" />
          <circle cx={W / 2} cy={fy + fh / 2} r={Math.min(fw, fh) * 0.16} fill="none" stroke={BRASS.lit} strokeWidth="3.5" opacity="0.85" />
          <circle cx={W / 2} cy={fy + fh / 2} r={Math.min(fw, fh) * 0.05} fill={BRASS.lit} opacity="0.9" />
          <path d={vertical ? `M${String(fx + 14)} ${String(fy + 16)}h${String(fw - 28)}` : `M${String(fx + 16)} ${String(fy + 14)}h${String(fw - 32)}`} stroke={ENAMEL.lit} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        </>
      ) : (
        <>
          <path
            d={vertical ? `M${String(fx + 10)} ${String(fy + 30)}C${String(fx + 10)} ${String(fy + 14)} ${String(fx + 18)} ${String(fy + 8)} ${String(fx + 34)} ${String(fy + 8)}` : `M${String(fx + 10)} ${String(fy + 30)}C${String(fx + 10)} ${String(fy + 14)} ${String(fx + 18)} ${String(fy + 8)} ${String(fx + 40)} ${String(fy + 8)}`}
            stroke={IVORY.lit}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {vertical ? (
            <>
              <Half n={a} x0={fx} y0={fy} w={fw} h={fh / 2} turn={false} />
              <Half n={b} x0={fx} y0={fy + fh / 2} w={fw} h={fh / 2} turn={false} />
              <path d={`M${String(fx + 12)} ${String(fy + fh / 2)}H${String(fx + fw - 12)}`} stroke={INK} strokeWidth="3.4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : (
            <>
              <Half n={a} x0={fx} y0={fy} w={fw / 2} h={fh} turn />
              <Half n={b} x0={fx + fw / 2} y0={fy} w={fw / 2} h={fh} turn />
              <path d={`M${String(fx + fw / 2)} ${String(fy + 11)}V${String(fy + fh - 11)}`} stroke={INK} strokeWidth="3.4" strokeLinecap="round" opacity="0.85" />
            </>
          )}
          <circle cx={fx + fw / 2} cy={fy + fh / 2} r="5.2" fill={BRASS.base} stroke={BRASS.deep} strokeWidth="1.6" />
          <circle cx={fx + fw / 2 - 1.4} cy={fy + fh / 2 - 1.6} r="1.6" fill={BRASS.lit} />
        </>
      )}
    </svg>
  )
}
