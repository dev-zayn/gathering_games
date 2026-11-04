import { m, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { TOKENS, type TokenId } from '@shared/data/tokens'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { cn } from '@/lib/utils'

interface Props {
  id: TokenId
  /** Who holds it; null: free. */
  taker: { name: string; you: boolean } | null
  disabled: boolean
  index: number
  onPick: () => void
}

/** A niche in the gate's glazed wall: the token standing in its arch, its name and line; a taken one says whose it is. */
export function TokenNiche({ id, taker, disabled, index, onPick }: Props) {
  const still = useReducedMotion()
  const token = TOKENS[id]
  const mine = taker?.you === true
  return (
    <m.button
      type="button"
      disabled={disabled || (!!taker && !mine)}
      aria-pressed={mine}
      onClick={onPick}
      initial={still ? false : { y: 24, opacity: 0, scale: 0.85 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 20, delay: index * 0.04 }}
      whileTap={{ scale: 0.94 }}
      className={cn(
        'relative flex min-h-0 min-w-0 flex-col items-center overflow-hidden rounded-t-full rounded-b-control border-2 px-0.5 pb-1 shadow-key outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        mine ? 'border-gold-lit gold-face text-gold-ink' : 'border-gold-deep bg-velvet-raised text-ink',
        taker && !mine && 'border-hairline-strong bg-velvet-deep text-ink-faint',
      )}
    >
      <span key={taker ? 'taken' : 'free'} className={cn('relative mt-2 grid w-full place-items-center', taker && !still && 'animate-lay-down')}>
        <span aria-hidden className="absolute bottom-0.5 h-3 w-3/5 rounded-full opacity-70" style={{ backgroundColor: token.color }} />
        <TokenArt id={id} className={cn('relative size-14 drop-shadow-md', taker && !mine && 'opacity-50 grayscale')} />
      </span>
      <span className="font-decree text-14 leading-tight">{token.name}</span>
      {taker && !mine ? (
        <span className="line-clamp-2 min-h-6 text-center text-10 leading-tight font-bold text-gold-lit">{taker.name}</span>
      ) : (
        <span className={cn('line-clamp-2 min-h-6 text-center text-10 leading-tight', mine ? 'font-semibold' : 'text-ink-soft')}>{token.line}</span>
      )}
      {mine && (
        <span className="absolute top-1 grid size-5 place-items-center rounded-full bg-gold-ink text-gold-lit">
          <Check className="size-3.5" />
        </span>
      )}
    </m.button>
  )
}
