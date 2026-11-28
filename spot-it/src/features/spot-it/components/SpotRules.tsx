import { Board } from '@/components/souq/Board'
import { MODES } from '../data/modes'
import { ModeIcon } from './ModeIcon'

/** How لگطها is played, with the five mini-games the host picks from. */
export function SpotRules({ bare = false }: { bare?: boolean }) {
  const body = (
    <>
      <p className="text-15 leading-relaxed text-ink-soft">
        كل صينية بيها ثمن أشياء من السوگ، وأي صينيتين بيناتهن شي واحد بس مشترك. أول واحد يلگطه ويدوس عليه ياخذ الحركة.
        الدوسة الغلط تجمّدك ثانيتين.
      </p>
      <ul className="flex flex-col gap-2.5">
        {MODES.map((m) => (
          <li key={m.id} className="flex flex-col gap-0.5 border-t-2 border-dashed border-hairline-strong pt-2.5">
            <span className="flex items-center gap-1.5 font-sign text-20 leading-none text-sumac">
              <ModeIcon mode={m.id} className="size-5" />
              {m.title}
              <span className="font-sans text-13 font-semibold text-ink-faint">· {m.goal}</span>
            </span>
            <span className="text-14 leading-relaxed text-ink-soft">{m.how}</span>
          </li>
        ))}
      </ul>
    </>
  )
  if (bare) return <div className="flex flex-col gap-3">{body}</div>
  return (
    <Board className="flex flex-col gap-3">
      <h2 className="font-sign text-24 leading-none">شلون نلعب؟</h2>
      {body}
    </Board>
  )
}
