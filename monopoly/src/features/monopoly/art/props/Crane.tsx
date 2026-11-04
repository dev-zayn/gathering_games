import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** A small building crane; its hook swings while a hotel rises. */
export function Crane({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the swinging cable and hook */}
        <g className="pr-crane-hook">
          <path d="M72 28V60" fill="none" strokeWidth={2.5} />
          <path d="M66 60H78V67H66Z" fill="#f3c64a" />
          <path d="M72 67V71C78 71 79 78 74 80C69 81 66 78 67 75" fill="none" strokeWidth={6.5} />
          <path d="M72 67V71C78 71 79 78 74 80C69 81 66 78 67 75" fill="none" stroke="#c2ccd6" strokeWidth={2.5} />
        </g>
        {/* the ties from the peak */}
        <path d="M36 6L12 22M36 6L88 22" fill="none" strokeWidth={2.5} />
        {/* the mast */}
        <path d="M28 28H44V88H28Z" fill="#f3c64a" />
        <path d="M28 28L44 43L28 58L44 73L28 88M44 28L28 43L44 58L28 73L44 88" fill="none" strokeWidth={2.2} />
        <path d="M32 6H40L44 22H28Z" fill="#f3c64a" />
        {/* the counterweight */}
        <path d="M8 28H24V40H8Z" fill="#8d9aa8" />
        <path d="M8 33.5H24" fill="none" strokeWidth={2} />
        {/* the jib */}
        <path d="M6 20H92V28H6Z" fill="#f3c64a" />
        <path d="M50 20L55 28L60 20L65 28L70 20L75 28L80 20L85 28" fill="none" strokeWidth={2} />
        <path d="M12 20L17 28" fill="none" strokeWidth={2} />
        {/* the trolley and the cab */}
        <path d="M66 26H78V31H66Z" fill="#c2281d" strokeWidth={2.2} />
        <path d="M44 28H58V42H44Z" fill="#c2281d" />
        <path d="M48 31H56V38H48Z" fill="#bfe8f0" strokeWidth={2} />
        {/* the block it stands on */}
        <path d="M18 88H54V95H18Z" fill="#8d9aa8" />
      </g>
    </svg>
  )
}
