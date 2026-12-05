import { cn } from '@/lib/utils'

export type WordTone = 0 | 1 | 2 | 3 | 'brass' | 'white'

const TONES: Record<WordTone, string> = {
  0: 'border-coral bg-coral-deep/90 text-paper-lit',
  1: 'border-sky bg-sky-deep/90 text-paper-lit',
  2: 'border-ochre bg-ochre-deep/90 text-paper-lit',
  3: 'border-mint bg-mint-deep/90 text-paper-lit',
  brass: 'border-gold-deep bg-velvet-deep/90 text-gold-lit',
  white: 'border-hairline-strong bg-velvet-deep/90 text-paper-lit',
}

/** A call-out over the table, rising and fading: a knock, a round dealt, whose turn it is. */
export function Word({ text, tone = 'brass' }: { text: string; tone?: WordTone }) {
  return (
    <div className="absolute inset-x-0 top-[40%] flex justify-center px-6">
      <p className={cn('animate-float-up rounded-full border-2 px-5 py-1 text-center font-decree text-24 leading-tight shadow-court [animation-duration:1300ms]', TONES[tone])}>{text}</p>
    </div>
  )
}
