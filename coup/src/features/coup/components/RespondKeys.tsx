import { Check, ShieldAlert } from 'lucide-react'
import { ACTION_NAMES, ROLE_NAMES } from '@shared/data/names'
import type { CoupRole, CoupView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ROLE_STYLE } from '../lib/roles'
import { Emblem } from './Emblem'

interface Props {
  view: CoupView
  me: string
  onChallenge: () => void
  onBlock: (role: CoupRole) => void
  onPass: () => void
}

/**
 * This phone's say on the move in the air: «ما أصدّگ!» (a challenge), a
 * block with each character that could stop it, or let it go. Silence
 * lets it go when the fuse runs out.
 */
export function RespondKeys({ view, me, onChallenge, onBlock, onPass }: Props) {
  const c = view.claim
  if (!c) return null
  const name = (id: string) => view.seats.find((s) => s.id === id)?.name ?? '؟'
  const blocked = view.phase === 'blocked' ? c.block : null
  const doubted = blocked ? { who: name(blocked.by), role: blocked.role } : c.role ? { who: name(c.actor), role: c.role } : null
  const question = blocked
    ? c.actor === me
      ? `${name(blocked.by)} صدّك. تصدّگه؟`
      : `${name(blocked.by)} يدّعي ${ROLE_NAMES[blocked.role]}. تصدّگه؟`
    : c.target === me
      ? `${name(c.actor)}: ${ACTION_NAMES[c.action]} عليك!`
      : c.role
        ? `${name(c.actor)} يدّعي ${ROLE_NAMES[c.role]}. تصدّگه؟`
        : `${name(c.actor)} يطلب ${ACTION_NAMES[c.action]}`
  return (
    <div className="flex animate-lay-down flex-col gap-2.5">
      <p className={cn('text-center text-17 font-bold', c.target === me && !blocked ? 'text-crimson-lit' : 'text-ink')}>{question}</p>
      {view.canChallenge && doubted && (
        <Button variant="crimson" size="xl" className="flex-col gap-0 py-1" onClick={onChallenge}>
          <span className="flex items-center gap-2 font-decree text-20">
            <ShieldAlert />
            ما أصدّگ!
          </span>
          <span className="text-11 font-medium opacity-85">{`أتحدّى ${doubted.who}: ما عنده ${ROLE_NAMES[doubted.role]}`}</span>
        </Button>
      )}
      {view.canBlock.length > 0 && (
        <div className={cn('grid gap-2', view.canBlock.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
          {view.canBlock.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                onBlock(role)
              }}
              className={cn(
                'flex min-h-13 items-center justify-center gap-2 rounded-button border px-3 font-decree text-16 font-bold shadow-key transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed',
                ROLE_STYLE[role].chip,
              )}
            >
              <Emblem role={role} className="w-6" />
              {`أصدّه بـ${ROLE_NAMES[role]}`}
            </button>
          ))}
        </div>
      )}
      {view.canPass && (
        <Button variant="outline" size="lg" onClick={onPass}>
          <Check />
          {blocked && c.actor === me ? 'تمام، انصدّيت' : 'خلّيه يمرّ'}
        </Button>
      )}
    </div>
  )
}
