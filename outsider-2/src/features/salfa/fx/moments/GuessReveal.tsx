import { cn } from '@/lib/utils'
import { Confetti } from './Confetti'

interface Props {
  name: string
  pick: string | null
  right: boolean
  word: string
  meaning: string
}

/** The guess turned over: the pick, then «صح!» under paper bits, or the pick crumpled and the word shown. */
export function GuessReveal({ name, pick, right, word, meaning }: Props) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/55 px-6">
      {right && <Confetti seed={word.length} />}
      <span className="animate-rise-in rounded-full border-2 border-ink bg-paper px-3 py-1 text-14 font-bold text-ink">{`${name} گال:`}</span>
      <div className="animate-slap" style={{ rotate: right ? '-3deg' : '4deg' }}>
        <div
          className={cn('flex min-w-48 flex-col items-center rounded-card border-[3px] border-ink px-6 py-4 text-center shadow-sticker-lg', right ? 'bg-mint text-paper' : 'animate-shake bg-paper text-ink')}
          style={right ? undefined : { animationDelay: '900ms' }}
        >
          <span dir="auto" className={cn('font-display text-40 leading-tight', !right && 'line-through decoration-pome decoration-4')}>
            {pick ?? '…ولا شي'}
          </span>
          <span className="font-display text-24 leading-tight">{right ? 'صح!' : 'غلط!'}</span>
        </div>
      </div>
      {!right && (
        <div className="flex animate-slap flex-col items-center rounded-card border-[3px] border-ink bg-saffron px-5 py-2.5 text-center shadow-sticker-lg" style={{ rotate: '-2deg', animationDelay: '1200ms' }}>
          <span className="text-13 font-bold text-ink-soft">السالفة كانت</span>
          <span dir="auto" className="font-display text-32 leading-tight text-ink">
            {word}
          </span>
          {meaning && <span className="text-14 font-semibold text-ink-soft">{`= ${meaning}`}</span>}
        </div>
      )}
    </div>
  )
}
