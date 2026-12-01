import { cn } from '@/lib/utils'

export type WordTone = 'yellow' | 'green' | 'red' | 'white' | 'cyan'

const TONES: Record<WordTone, string> = {
  yellow: 'text-gold',
  green: 'text-turquoise-lit',
  red: 'text-crimson-lit',
  white: 'text-silver',
  cyan: 'text-cyan',
}

/** A call-out rising over the battle and fading: a fleet ready, the enemy's turn, a scan's answer. */
export function Word({ text, tone = 'yellow' }: { text: string; tone?: WordTone }) {
  return (
    <div className="absolute inset-x-0 top-[42%] flex justify-center px-6">
      <p
        className={cn(
          'animate-float-up rounded-control bg-palace/80 px-4 py-1 text-center font-decree text-28 leading-tight [animation-duration:1300ms]',
          TONES[tone],
        )}
      >
        {text}
      </p>
    </div>
  )
}
