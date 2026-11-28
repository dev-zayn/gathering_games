import { Eye, Moon, Newspaper, Sun, Trophy, type LucideIcon } from 'lucide-react'
import { ROLES } from '@shared/data/mafia-roles'
import { cn } from '@/lib/utils'
import { RolePortrait } from '../art/RolePortrait'
import { ROLE_LOOK, ROLE_ORDER } from '../data/role-looks'

const STEPS: readonly [LucideIcon, string][] = [
  [Eye, 'كل واحد يشوف دوره بالسر على موبايله. المافيا يعرفون بعض.'],
  [Moon, 'بالليل الكل يختار من موبايله: المافيا ضحية، الطبيب يحمي، المحقق يحقق، والباقين يختارون منو يشكون بيه. هيچ محد يعرف منو مشغول.'],
  [Newspaper, 'الصبح تطلع الجريدة بخبر الليلة: منو انقتل، أو إذا الطبيب أنقذه.'],
  [Sun, 'بالنهار تتناقشون بصوت عالي، وكل واحد يصوّت بالسر منو يطلع. اللي يطلع ينكشف دوره.'],
  [Trophy, 'المدينة تفوز إذا طلعت كل المافيا. المافيا تفوز إذا صار عددهم يساوي الباقين.'],
]

/** How المافيا is played, and what each card does: in the rules' sheet, on the door and in the room. */
export function MafiaRules({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-4 text-ink', className)}>
      <ol className="flex flex-col gap-2.5">
        {STEPS.map(([Icon, text], i) => (
          <li key={text} className="flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper-lit font-display text-17 leading-none">{String(i + 1)}</span>
            <Icon aria-hidden className="mt-1.5 size-4 shrink-0 text-ink-soft" />
            <p className="text-14 leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>
      <ul className="grid grid-cols-2 gap-2">
        {ROLE_ORDER.map((role) => (
          <li key={role} className="flex items-center gap-2 rounded-control border-2 border-ink bg-paper-lit p-1.5">
            <span className={cn('size-11 shrink-0 overflow-hidden rounded-full border-2 border-ink', ROLE_LOOK[role].panel)}>
              <RolePortrait role={role} className="size-full" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-17 leading-tight">{ROLES[role].name}</span>
              <span className="text-11 leading-snug text-ink-soft">{ROLES[role].short}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
