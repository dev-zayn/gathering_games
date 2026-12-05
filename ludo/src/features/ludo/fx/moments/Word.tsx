import type { Colour } from '@shared/ludo'
import { cn } from '@/lib/utils'

export type WordTone = Colour | 'brass' | 'white'

const TONES: Record<WordTone, string> = {
  0: 'border-red bg-red-deep/90 text-paper-lit',
  1: 'border-green bg-green-deep/90 text-paper-lit',
  2: 'border-yellow bg-yellow-deep/90 text-paper-lit',
  3: 'border-blue bg-blue-deep/90 text-paper-lit',
  brass: 'border-gold-deep bg-velvet-deep/90 text-gold-lit',
  white: 'border-hairline-strong bg-velvet-deep/90 text-paper-lit',
}

/** A call-out over the board, rising and fading: a six, no move, whose turn it is. */
export function Word({ text, tone = 'brass' }: { text: string; tone?: WordTone }) {
  return (
    <div className="absolute inset-x-0 top-[44%] flex justify-center px-6">
      <p className={cn('animate-float-up rounded-full border-2 px-5 py-1 text-center font-decree text-28 leading-tight shadow-court [animation-duration:1300ms]', TONES[tone])}>{text}</p>
    </div>
  )
}
