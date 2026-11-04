import type { PlayerView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { TokenRing } from '../hud/TokenRing'

interface Props {
  players: readonly PlayerView[]
  value: string
  onChange: (id: string) => void
  /** The label of the key for this phone's own player. */
  selfLabel?: string
}

/** Whose papers: a key per player, token and name, the pick in gold. */
export function PlayerSegments({ players, value, onChange, selfLabel = 'إنت' }: Props) {
  return (
    <div role="tablist" aria-label="اللاعبين" className="flex gap-1.5 overflow-x-auto py-0.5">
      {players.map((p) => {
        const on = p.id === value
        return (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => {
              onChange(p.id)
            }}
            className={cn(
              'flex h-11 shrink-0 items-center gap-1.5 rounded-full border-2 ps-1 pe-3 text-12 font-semibold shadow-key transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed',
              on ? 'border-gold-deep gold-face text-gold-ink' : 'border-hairline-strong bg-velvet-raised text-ink-soft',
              p.out && 'opacity-60',
            )}
          >
            <TokenRing token={p.token} className="size-8 border-2 shadow-none" dim={p.out} />
            <span className="max-w-20 truncate">{p.you ? selfLabel : p.name}</span>
          </button>
        )
      })}
    </div>
  )
}
