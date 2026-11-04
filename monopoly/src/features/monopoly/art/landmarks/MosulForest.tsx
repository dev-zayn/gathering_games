import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

const CX = 50
const CY = 38
const R = 32
const CARS = ['#d8342c', '#f4c92f', '#2450c4', '#d8342c', '#f4c92f', '#2450c4'].map((fill, i) => {
  const a = (i / 6) * Math.PI * 2 - Math.PI / 2
  return { i, fill, x: +(CX + R * Math.cos(a)).toFixed(2), y: +(CY + R * Math.sin(a)).toFixed(2) }
})
const SPOKES = CARS.map((c) => `M${String(CX)} ${String(CY)} L${String(c.x)} ${String(c.y)}`).join(' ')

export function MosulForest({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <circle cx="8" cy="56" r="14" fill="#2f7d32" />
        <circle cx="92" cy="54" r="15" fill="#2f7d32" />
        <path d="M50 38 L28 92 M50 38 L72 92" stroke="#2a1c10" strokeWidth="6.4" />
        <path d="M50 38 L28 92 M50 38 L72 92" stroke="#c9d2d4" strokeWidth="3" />
        <g className="lm-mosulForest-wheel">
          <path d={SPOKES} strokeWidth="1.8" />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#2a1c10" strokeWidth="5.4" />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#f4c92f" strokeWidth="2.4" />
          <circle cx={CX} cy={CY} r={R - 11} fill="none" strokeWidth="1.6" />
          {CARS.map((c) => (
            <g key={c.i} transform={`translate(${String(c.x)} ${String(c.y)})`}>
              <g className="lm-mosulForest-car">
                <path d="M0 0 V3" strokeWidth="1.6" />
                <path d="M-6 3 H6 L7 6 H-7Z" fill="#fff4d8" strokeWidth="1.6" />
                <path d="M-6 6 H6 V11 Q6 13 4 13 H-4 Q-6 13 -6 11Z" fill={c.fill} strokeWidth="1.8" />
              </g>
            </g>
          ))}
        </g>
        <circle cx={CX} cy={CY} r="4.4" fill="#d8342c" />
        <circle cx="20" cy="78" r="17" fill="#3f9440" />
        <circle cx="50" cy="84" r="17" fill="#52ab46" />
        <circle cx="80" cy="77" r="18" fill="#3f9440" />
        <circle cx="4" cy="88" r="12" fill="#6cc04a" />
        <circle cx="96" cy="90" r="11" fill="#6cc04a" />
        <circle cx="33" cy="93" r="10" fill="#6cc04a" />
        <circle cx="67" cy="94" r="10" fill="#6cc04a" />
        <path d="M12 72 A10 10 0 0 1 22 66 M72 70 A10 10 0 0 1 82 64 M42 78 A10 10 0 0 1 52 73" fill="none" stroke="#a4dc7a" strokeWidth="2.6" />
      </g>
    </svg>
  )
}
