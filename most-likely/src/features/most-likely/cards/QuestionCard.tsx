import { cn } from '@/lib/utils'

interface Props {
  prompt: string
  /** «البطاقة 3 من 10», or «البطاقة 3» in a round with no end. */
  card: number
  limit: number
  /** `sm` once the vote is in: the question stays in sight, smaller. */
  size?: 'lg' | 'sm'
  className?: string
}

/** The host's question card: cream stock, «منو أكثر واحد…» over the question, the card's number in its corner. */
export function QuestionCard({ prompt, card, limit, size = 'lg', className }: Props) {
  const number = limit > 0 ? `${String(card)} من ${String(limit)}` : String(card)
  return (
    <article key={prompt} className={cn('relative mx-auto flex w-full max-w-sm animate-pop flex-col items-center gap-1 rounded-card border-2 border-ink bg-cream text-center text-ink shadow-card', size === 'lg' ? 'px-5 pt-7 pb-5' : 'px-4 pt-5 pb-3', className)}>
      <span className="absolute -top-3.5 rounded-full border-2 border-ink bg-gold px-3 pt-0.5 font-display text-15 leading-snug">{`البطاقة ${number}`}</span>
      <span className={cn('font-display leading-tight text-ink-soft', size === 'lg' ? 'text-20' : 'text-15')}>منو أكثر واحد…</span>
      <p className={cn('font-display leading-snug', size === 'lg' ? 'text-32 short:text-28' : 'text-20')}>{prompt}</p>
    </article>
  )
}
