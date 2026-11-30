import type { PieceType } from '@shared/chess/types'
import type { BotLevel } from '@shared/protocol'
import { BOTS } from '@shared/data/bots'
import { cn } from '@/lib/utils'
import { PieceArt } from '../art/pieces'

const PIECE: Record<BotLevel, PieceType> = { easy: 'p', medium: 'n', hard: 'q' }
const WORD: Record<BotLevel, string> = { easy: 'سهل', medium: 'وسط', hard: 'صعب' }

/** One of the computer's three players: their piece, name and what they are like. The picked one is lit. */
export function LevelCard({ level, on, onPick }: { level: BotLevel; on: boolean; onPick: () => void }) {
  const bot = BOTS[level]
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      className={cn(
        'flex min-w-0 flex-col items-center gap-0.5 rounded-card border-2 px-1 pt-2 pb-2 text-center shadow-key transition active:translate-y-0.5 active:shadow-key-pressed',
        on ? 'border-gold-deep gold-face text-gold-ink' : 'border-hairline-strong bg-velvet-raised text-ink',
      )}
    >
      <span className={cn('grid size-14 place-items-center rounded-full border-2', on ? 'border-gold-ink/40 bg-square-light' : 'border-gold-deep bg-square-light')}>
        <PieceArt type={PIECE[level]} color="b" className="size-12" />
      </span>
      <span className="font-decree text-17 leading-tight">{bot.name}</span>
      <span className={cn('rounded-full px-2 text-11 font-bold', on ? 'bg-gold-ink/15' : 'bg-velvet-deep text-gold-lit')}>{WORD[level]}</span>
      <span className={cn('text-10 leading-snug', on ? 'text-gold-ink/80' : 'text-ink-faint')}>{bot.line}</span>
    </button>
  )
}
