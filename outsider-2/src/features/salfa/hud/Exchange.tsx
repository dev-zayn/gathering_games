import type { SalfaView, Talk } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { nameFor, playerOf } from '../lib/players'
import { MiniFace } from './MiniFace'

interface Props {
  view: SalfaView
  me: string
  talk: Talk
  /** The answer is still being typed. */
  typing?: boolean
  className?: string
}

/** One question and its answer as two speech bubbles: the asker's from the start side, the answer from the end. */
export function Exchange({ view, me, talk, typing = false, className }: Props) {
  const asker = playerOf(view, talk.asker)
  const target = playerOf(view, talk.target)
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-end gap-1.5">
        <MiniFace look={asker?.look ?? 0} className="size-8" />
        <p className="max-w-[80%] animate-pop rounded-card rounded-es-control border-2 border-ink bg-paper px-3 py-1.5 shadow-sticker-sm">
          <span className="block text-10 font-bold text-ink-faint">{`${nameFor(view, talk.asker, me)} ← ${nameFor(view, talk.target, me)}`}</span>
          <span dir="auto" className="text-15 leading-snug font-semibold text-ink">{talk.q}</span>
        </p>
      </div>
      <div className="flex flex-row-reverse items-end gap-1.5">
        <MiniFace look={target?.look ?? 0} className="size-8" />
        <p
          className={cn(
            'max-w-[80%] rounded-card rounded-ee-control border-2 border-ink px-3 py-1.5 shadow-sticker-sm',
            talk.a === null ? 'bg-paper-deep text-ink-faint' : 'animate-pop bg-saffron-soft text-ink',
          )}
        >
          <span dir="auto" className="text-15 leading-snug font-semibold">
            {talk.a ?? (typing ? 'يكتب…' : 'ما جاوب')}
          </span>
        </p>
      </div>
    </div>
  )
}
