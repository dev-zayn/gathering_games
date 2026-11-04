import { cn } from '@/lib/utils'

/** A printer's corner flower on a document's frame. */
export function Rosette({ color = '#8d6418', className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('art', className)} aria-hidden>
      <g fill={color}>
        <circle cx="12" cy="12" r="3.2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} cx="12" cy="4.6" rx="2" ry="3.8" transform={`rotate(${String(a)} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="1.4" fill="#f3e7c9" />
    </svg>
  )
}
