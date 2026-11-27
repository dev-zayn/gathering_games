import { cn } from '@/lib/utils'
import type { Point } from './Flyer'

interface Props {
  at: Point
  text: string
  tone?: 'paper' | 'saffron' | 'sky'
}

/** A speech bubble over a seat: the question or the answer, as it was typed. */
export function Bubble({ at, text, tone = 'paper' }: Props) {
  // Kept on screen: a seat near an edge pushes its bubble inward.
  const w = Math.min(220, window.innerWidth - 24)
  const left = Math.max(12, Math.min(window.innerWidth - w - 12, at.x - w / 2))
  return (
    <div className="fixed flex justify-center" style={{ left, top: at.y - 34, width: w, transform: 'translateY(-100%)' }}>
      <p
        dir="auto"
        className={cn(
          'animate-pop rounded-card border-[2.5px] border-ink px-3 py-1.5 text-center text-14 leading-snug font-bold shadow-sticker',
          tone === 'saffron' ? 'bg-saffron-soft' : tone === 'sky' ? 'bg-sky text-paper' : 'bg-paper',
        )}
      >
        {text}
      </p>
    </div>
  )
}
