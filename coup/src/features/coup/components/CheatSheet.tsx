import { Coins, Flame, Landmark, ScrollText, type LucideIcon } from 'lucide-react'
import { rolesIn } from '@shared/data/court'
import { ACTION_NAMES, ROLE_NAMES } from '@shared/data/names'
import type { CoupAction, CoupFifth } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { ACTION_WORDS, ROLE_POWERS, exchangeLine } from '../data/actions'
import { ROLE_STYLE } from '../lib/roles'
import { Emblem } from './Emblem'

const GENERAL: { action: CoupAction; icon: LucideIcon }[] = [
  { action: 'income', icon: Coins },
  { action: 'aid', icon: Landmark },
  { action: 'coup', icon: Flame },
]

/** The summary card every player gets in the box: what anyone may do, and what each character does and stops. */
export function CheatSheet({ fifth }: { fifth: CoupFifth }) {
  const line = (a: CoupAction) => (a === 'exchange' ? exchangeLine(fifth) : ACTION_WORDS[a].line)
  const stops = (a: CoupAction) => ACTION_WORDS[a].stops?.(fifth) ?? null
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="text-ink-soft">
          <ScrollText />
          ورقة الملخّص
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>ورقة الملخّص</SheetTitle>
          <SheetDescription>تگدر تدّعي أي شخصية، عندك ياها لو لا. بس إذا أحد تحدّاك وما عندك، تخسر ورقة.</SheetDescription>
        </SheetHeader>
        <ul className="flex flex-col gap-2">
          {GENERAL.map(({ action, icon: Icon }) => (
            <li key={action} className="flex items-start gap-3 rounded-control border border-hairline bg-velvet-raised p-2.5">
              <Icon aria-hidden className={cn('mt-0.5 size-6 shrink-0', action === 'coup' ? 'text-crimson-lit' : 'text-gold')} />
              <div className="flex flex-col gap-0.5">
                <p className="font-decree text-15 font-bold text-ink">
                  {`${ACTION_NAMES[action]} · `}
                  <span dir="ltr">{ACTION_WORDS[action].effect}</span>
                </p>
                <p className="text-13 text-ink-soft">{line(action)}</p>
                {stops(action) && <p className="text-12 text-crimson-lit">{stops(action)}</p>}
              </div>
            </li>
          ))}
          {rolesIn(fifth).map((role) => {
            const power = ROLE_POWERS[role]
            return (
              <li key={role} className={cn('flex items-start gap-3 rounded-control border p-2.5', ROLE_STYLE[role].chip)}>
                <Emblem role={role} className="mt-0.5 w-7" />
                <div className="flex flex-col gap-0.5">
                  <p className="font-decree text-15 font-bold">
                    {ROLE_NAMES[role]}
                    {power.acts.length > 0 && <span className="text-ink">{` · ${power.acts.map((a) => ACTION_NAMES[a]).join(' أو ')}`}</span>}
                  </p>
                  {power.acts.map((a) => (
                    <p key={a} className="text-13 text-ink-soft">
                      {power.acts.length > 1 ? `${ACTION_NAMES[a]}: ${line(a)}` : line(a)}
                    </p>
                  ))}
                  {power.blocks && <p className="text-12 font-semibold">{power.blocks}</p>}
                </div>
              </li>
            )
          })}
        </ul>
        <p className="text-12 text-ink-faint">بـ10 عملات أو أكثر لازم تسوّي انقلاب. آخر واحد يبقى عنده ورقة يحكم البلد.</p>
      </SheetContent>
    </Sheet>
  )
}
