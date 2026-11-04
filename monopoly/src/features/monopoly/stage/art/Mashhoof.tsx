import { cn } from '@/lib/utils'

/** A mashhoof: the marshes' long black reed boat, one patched sail up. */
export function Mashhoof({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} aria-hidden>
      <g stroke="#2a1c10" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M51 16v58" fill="none" />
        <path d="M53 18C72 28 82 46 82 62H53z" fill="#fbf4df" />
        <path d="M53 40C62 42 73 46 80 53L82 62H53z" fill="#e0cfa2" />
        <path d="M49 28C38 36 30 48 28 62H49z" fill="#c8553d" />
        <path d="M4 66C20 76 80 76 96 62C92 82 74 88 50 88S10 82 4 66z" fill="#3c2a1a" />
        <path d="M14 72C30 79 70 79 88 70" fill="none" stroke="#8a5a34" />
      </g>
    </svg>
  )
}
