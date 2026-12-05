import { cn } from '@/lib/utils'
import { BRASS, INK } from './palette'

const COUNT = 9

/**
 * A string of bulbs sagging across the top of the courtyard. Under `.live` they glow
 * and dim one after another (art.css); still, they simply shine.
 */
export function Bulbs({ className }: { className?: string }) {
  const sag = (x: number) => 14 + 22 * Math.sin((Math.PI * x) / 400)
  return (
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden className={cn('art overflow-visible', className)}>
      <path d={`M0 10${Array.from({ length: 41 }, (_, i) => `L${String(i * 10)} ${sag(i * 10).toFixed(1)}`).join('')}`} stroke="#5d6866" strokeWidth="2" fill="none" />
      {Array.from({ length: COUNT }, (_, i) => {
        const x = 22 + (i * (400 - 44)) / (COUNT - 1)
        const y = sag(x)
        return (
          <g key={x} className="bulb" style={{ animationDelay: `${(i * 0.37).toFixed(2)}s` }}>
            <circle cx={x} cy={y + 13} r="13" fill={BRASS.base} opacity="0.22" />
            <rect x={x - 3} y={y} width="6" height="6" rx="1.5" fill={INK} />
            <ellipse cx={x} cy={y + 12} rx="5.5" ry="7" fill="#fff3c4" stroke={BRASS.deep} strokeWidth="1.2" />
            <ellipse cx={x - 1.6} cy={y + 10} rx="1.6" ry="2.6" fill="#fff" opacity="0.8" />
          </g>
        )
      })}
    </svg>
  )
}
