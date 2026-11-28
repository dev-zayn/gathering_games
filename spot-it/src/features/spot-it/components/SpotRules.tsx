import { Panel } from '@/components/game/Panel'
import { MODES } from '../data/modes'
import { ModeIcon } from './ModeIcon'

/** How لگطها is played, with the five mini-games the host picks from: a panel, or `bare` in a sheet. */
export function SpotRules({ bare = false }: { bare?: boolean }) {
  const body = (
    <>
      <p className="text-14 leading-relaxed text-ink-soft">
        بكل ورقة ثمن رموز، وأي ورقتين بيناتهن رمز واحد بس مشترك. أول واحد يلگطه ويدوس عليه ياخذ الحركة.
        الدوسة الغلط تجمّدك ثانيتين.
      </p>
      <ul className="flex flex-col gap-2">
        {MODES.map((m) => (
          <li key={m.id} className="flex flex-col gap-0.5 border-t border-divider pt-2">
            <span className="flex items-center gap-1.5 font-display text-14 font-bold text-coin">
              <ModeIcon mode={m.id} className="size-4" />
              {m.title} <span className="text-12 font-semibold text-ink-faint">· {m.goal}</span>
            </span>
            <span className="text-13 leading-relaxed text-ink-soft">{m.how}</span>
          </li>
        ))}
      </ul>
    </>
  )
  if (bare) return <div className="flex flex-col gap-3">{body}</div>
  return (
    <Panel className="flex flex-col gap-3">
      <h2 className="font-display text-16 font-bold">شلون نلعب؟</h2>
      {body}
    </Panel>
  )
}
