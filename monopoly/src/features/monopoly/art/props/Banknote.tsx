import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { rosette, wave } from './guilloche'

const GREEN = '#2f6b4c'
const WAVES = [14, 20, 26, 32, 38, 44].map((y, i) => wave(8, 112, y, 2.2, 22, i * 0.9)).join('')
const ROSETTES = [
  rosette(27, 30, 15, 2.6, 9),
  rosette(27, 30, 15, 2.6, 9, Math.PI),
  rosette(27, 30, 10.5, 1.8, 7),
  rosette(27, 30, 10.5, 1.8, 7, Math.PI),
].join('')
const CORNERS = [
  rosette(106, 13, 4, 0.9, 6),
  rosette(106, 47, 4, 0.9, 6),
].join('')
const PALM = 'M27 29C25 24 21 24 18 27M27 29C29 24 33 24 36 27M27 29C24 27 20 29 20 33M27 29C30 27 34 29 34 33M27 29C26 25 27 22 29 20'

/** An old dinar note in cream and green guilloche, the amount in the painter's hand if given. */
export function Banknote({
  amount,
  className,
  style,
}: {
  amount?: number | string
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg viewBox="0 0 120 60" className={cn('art', className)} style={style} aria-hidden>
      <g strokeLinejoin="round" strokeLinecap="round">
        <rect x={2} y={2} width={116} height={56} rx={3} fill="#f3e7c9" stroke="#2a1c10" strokeWidth={2.5} />
        {/* the engraved ground */}
        <path d={WAVES} fill="none" stroke={GREEN} strokeWidth={0.6} opacity={0.55} />
        <rect x={6} y={6} width={108} height={48} fill="none" stroke={GREEN} strokeWidth={1.6} />
        <rect x={8} y={8} width={104} height={44} fill="none" stroke={GREEN} strokeWidth={0.6} />
        {/* the medallion */}
        <circle cx={27} cy={30} r={18.5} fill="#e4ecd2" stroke={GREEN} strokeWidth={1.2} />
        <path d={ROSETTES} fill="none" stroke={GREEN} strokeWidth={0.6} />
        <circle cx={27} cy={30} r={11} fill="#f3e7c9" stroke={GREEN} strokeWidth={1} />
        <path d="M26 29L25.2 39H28.8L28 29Z" fill={GREEN} />
        <path d={PALM} fill="none" stroke={GREEN} strokeWidth={2} />
        {/* the corners */}
        <path d={CORNERS} fill="#e4ecd2" stroke={GREEN} strokeWidth={0.8} />
        {/* the amount's plate */}
        <rect x={50} y={16} width={52} height={28} rx={3} fill="#f8f0d8" stroke={GREEN} strokeWidth={1.2} />
        {amount !== undefined && (
          <text
            x={76}
            y={36.5}
            textAnchor="middle"
            direction="ltr"
            className="font-decree"
            fontSize={19}
            fill="#1e4d36"
          >
            {amount}
          </text>
        )}
        {amount === undefined && <path d="M58 30H94" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="1 5" />}
      </g>
    </svg>
  )
}
