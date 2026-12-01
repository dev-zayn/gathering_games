import { cn } from '@/lib/utils'

export type WordTone = 'gold' | 'money' | 'rule' | 'emerald'

const TONES: Record<WordTone, string> = {
  gold: 'text-gold-lit',
  money: 'text-silver',
  rule: 'text-crimson-lit',
  emerald: 'text-turquoise-lit',
}

/** A word rising over the table and fading: a gift, an trick read, a wind. */
export function Word({ text, tone = 'gold' }: { text: string; tone?: WordTone }) {
  return (
    <div className="absolute inset-x-0 top-[38%] flex justify-center px-6">
      <p
        className={cn(
          'animate-float-up text-center font-decree text-32 leading-tight [-webkit-text-stroke:0.12em_#0b0b0d] [paint-order:stroke_fill] [animation-duration:1100ms]',
          TONES[tone],
        )}
      >
        {text}
      </p>
    </div>
  )
}
