import { useId } from 'react'
import { cn } from '@/lib/utils'
import { P } from './palette'

/** A full moon in its haze, a wisp of cloud across it. */
export function Moon({ className }: { className?: string }) {
  const haze = `${useId()}-haze`
  return (
    <svg viewBox="0 0 100 100" className={cn('block overflow-visible', className)} aria-hidden>
      <defs>
        <radialGradient id={haze}>
          <stop offset="0.45" stopColor={P.moon} stopOpacity={0.35} />
          <stop offset="1" stopColor={P.moon} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={50} cy={50} r={50} fill={`url(#${haze})`} />
      <circle cx={50} cy={50} r={26} fill={P.moon} />
      <g fill="#ddd3b2">
        <circle cx={42} cy={42} r={5} />
        <circle cx={58} cy={56} r={7} />
        <circle cx={46} cy={62} r={3} />
        <circle cx={60} cy={38} r={2.5} />
      </g>
      <path d="M14 62 Q30 56 46 60 Q62 52 86 58" fill="none" stroke={P.nightLit} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    </svg>
  )
}
