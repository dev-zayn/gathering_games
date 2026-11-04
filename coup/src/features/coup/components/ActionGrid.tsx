import { Coins, Eye, Flame, Landmark, Repeat, type LucideIcon } from 'lucide-react'
import { ACTIONS, MUST_COUP, actionsIn } from '@shared/data/court'
import { ACTION_NAMES, ROLE_NAMES, coinsWords } from '@shared/data/names'
import type { CoupAction, CoupView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { ACTION_WORDS } from '../data/actions'
import { ROLE_STYLE } from '../lib/roles'
import { Emblem } from './Emblem'

const ICONS: Partial<Record<CoupAction, LucideIcon>> = { income: Coins, aid: Landmark, coup: Flame, exchange: Repeat, examine: Eye }

interface Props {
  view: CoupView
  onPick: (action: CoupAction) => void
}

/** Why a key is shut, in a word, or null when it is open. */
function shut(action: CoupAction, view: CoupView, coins: number): string | null {
  if (view.mustCoup && action !== 'coup') return 'لازم انقلاب'
  const cost = ACTIONS[action].cost
  if (coins < cost) return `تحتاج ${coinsWords(cost)}`
  if (action === 'steal' && !view.seats.some((s) => !s.you && !s.out && s.coins > 0)) return 'ماكو شي ينسرق'
  return null
}

/**
 * The turn's keys: the three anyone may take, then the court's, each in
 * its character's colours. Any character may be claimed, held or not: a
 * gold dot marks the ones this hand really holds.
 */
export function ActionGrid({ view, onPick }: Props) {
  const coins = view.seats.find((s) => s.you)?.coins ?? 0
  const held = new Set(view.hand.map((c) => c.role))
  const actions = actionsIn(view.options.fifth)
  return (
    <div className="grid grid-cols-2 gap-2">
      {view.mustCoup && <p className="col-span-2 animate-breathe text-center text-15 font-bold text-crimson-lit">{`عندك ${String(MUST_COUP)} عملات أو أكثر: لازم تسوّي انقلاب!`}</p>}
      {actions.map((action, i) => {
        const role = ACTIONS[action].role(view.options.fifth)
        const why = shut(action, view, coins)
        const Icon = ICONS[action]
        const words = ACTION_WORDS[action]
        return (
          <button
            key={action}
            type="button"
            disabled={why !== null}
            onClick={() => {
              onPick(action)
            }}
            style={{ animationDelay: `${String(i * 40)}ms` }}
            className={cn(
              'relative flex min-h-16 animate-rise-in items-center gap-2.5 rounded-button border px-2.5 py-2 text-start shadow-key transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed disabled:opacity-40 disabled:shadow-none',
              role ? ROLE_STYLE[role].chip : action === 'coup' ? 'border-crimson/60 bg-crimson-soft text-crimson-lit' : 'border-hairline-strong bg-velvet-raised text-ink',
              actions.length % 2 === 1 && i === actions.length - 1 && 'col-span-2',
            )}
          >
            <span className="grid size-9 shrink-0 place-items-center">
              {role ? <Emblem role={role} className="w-8" /> : Icon && <Icon aria-hidden className="size-6" />}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-decree text-15 leading-tight font-bold">{ACTION_NAMES[action]}</span>
              <span className="flex items-center gap-1.5 truncate text-11">
                {words.effect && !why && (
                  <span dir="ltr" className="font-bold tabular-nums">
                    {words.effect}
                  </span>
                )}
                <span className="truncate opacity-80">{why ?? (role ? ROLE_NAMES[role] : 'بلا شخصية')}</span>
              </span>
            </span>
            {role && held.has(role) && <span aria-label="عندك هالشخصية" className="absolute top-1.5 end-1.5 size-1.5 rounded-full bg-gold-lit" />}
          </button>
        )
      })}
    </div>
  )
}
