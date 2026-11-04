import { cn } from '@/lib/utils'

const FRONDS = 'M0 0C-14-10-26-8-34 2C-24-3-12-2 0 0C-8-14-20-20-30-16C-18-14-8-8 0 0C-2-14 2-26 12-30C6-20 4-10 0 0C10-12 22-14 34-8C22-8 10-4 0 0C12-6 26-2 32 10C22 2 10 0 0 0'

function Palm({ x, y, k, lean }: { x: number; y: number; k: number; lean: number }) {
  return (
    <g transform={`translate(${String(x)} ${String(y)}) scale(${String(k)})`}>
      <path d={`M-3 0C-2-18 ${String(lean - 3)}-40 ${String(lean - 2)}-62L${String(lean + 3)}-62C${String(lean + 3)}-40 4-18 4 0Z`} fill="#8a5a34" stroke="#2a1c10" strokeWidth="2.4" strokeLinejoin="round" />
      <g transform={`translate(${String(lean)} -62)`}>
        <path d={FRONDS} fill="#1f9d55" stroke="#2a1c10" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="-3" cy="4" r="3.4" fill="#d98a2b" stroke="#2a1c10" strokeWidth="1.6" />
        <circle cx="4" cy="5" r="3.4" fill="#d98a2b" stroke="#2a1c10" strokeWidth="1.6" />
      </g>
    </g>
  )
}

/** A clump of date palms, feet on the bottom edge. */
export function PalmClump({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={cn('art', className)} aria-hidden>
      <Palm x={34} y={98} k={0.86} lean={-8} />
      <Palm x={88} y={100} k={0.8} lean={8} />
      <Palm x={60} y={106} k={1.14} lean={3} />
    </svg>
  )
}
