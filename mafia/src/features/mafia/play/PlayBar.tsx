import type { ReactNode } from 'react'
import { Gavel, Moon, Newspaper, Skull, Sun, Users, type LucideIcon } from 'lucide-react'
import type { MafiaView } from '@shared/protocol'
import { RolePeek } from './RolePeek'

const HOUR: Record<MafiaView['phase'], [LucideIcon, (night: number) => string]> = {
  reveal: [Users, () => 'توزيع الأدوار'],
  night: [Moon, (n) => `الليلة ${String(n)}`],
  dawn: [Newspaper, () => 'الصبح'],
  day: [Sun, (n) => `النهار ${String(n)}`],
  verdict: [Gavel, () => 'الحكم'],
  over: [Skull, () => 'النهاية'],
}

/** The round's top edge: the hour (the night and the day it is), how many are left, the role's peek and the room's keys. */
export function PlayBar({ view, aside }: { view: MafiaView; aside?: ReactNode }) {
  const [Icon, label] = HOUR[view.phase]
  return (
    <header className="relative z-20 flex min-h-14 items-center gap-2 px-4 pt-safe-2">
      <span className="flex min-w-0 items-center gap-1.5 truncate rounded-full border-2 border-ink bg-paper py-0.5 ps-2 pe-3 font-display text-17 leading-snug text-ink shadow-paper">
        <Icon aria-hidden className="size-4" />
        {label(view.night)}
      </span>
      {view.phase !== 'reveal' && view.phase !== 'over' && (
        <span className="shrink-0 rounded-full border-2 border-chalk/25 bg-night-lit/85 px-2.5 pt-0.5 font-display text-15 leading-snug text-chalk">{`باقي ${String(view.living.length)}`}</span>
      )}
      <span className="ms-auto flex shrink-0 items-center gap-2">
        {view.phase !== 'reveal' && <RolePeek view={view} />}
        {aside}
      </span>
    </header>
  )
}
