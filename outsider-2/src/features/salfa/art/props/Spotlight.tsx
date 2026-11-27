import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { P } from '../ink'

/** A soft cone of warm light, its apex at the top centre. viewBox 0 0 100 200. */
export function Spotlight({ className, style }: { className?: string; style?: CSSProperties }) {
  const id = useId()
  return (
    <svg viewBox="0 0 100 200" className={cn('art', className)} style={style} aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={P.saffronLit} stopOpacity={0.9} />
          <stop offset={0.55} stopColor={P.saffronLit} stopOpacity={0.45} />
          <stop offset={1} stopColor={P.saffronLit} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d="M44 0H56L100 200H0Z" fill={`url(#${id})`} opacity={0.45} />
      <path d="M46.6 0H53.4L82 200H18Z" fill={`url(#${id})`} opacity={0.6} />
      <path d="M48.6 0H51.4L64 200H36Z" fill={`url(#${id})`} opacity={0.55} />
    </svg>
  )
}
