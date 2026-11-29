import type { MostLikelyView } from '@shared/protocol'
import { QuestionCard } from '../cards/QuestionCard'
import { Dock } from './Dock'

/** Your vote is in the box: the question stays in sight, and who the card still waits on, by name. */
export function VotedScreen({ view }: { view: MostLikelyView }) {
  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-4">
      <QuestionCard prompt={view.prompt} card={view.card} limit={view.limit} size="sm" />
      <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
        <span aria-hidden className="animate-pop text-64 leading-none">🤫</span>
        <h2 className="font-display text-32 leading-tight text-chalk lift">صوتك وصل</h2>
        <p className="text-15 text-chalk-soft">محد يعرف لمنو صوّتت. ننتظر الباقين…</p>
      </div>
      <Dock>
        {view.waitingOn.length > 0 && (
          <ul aria-label="ننتظر" className="flex flex-wrap justify-center gap-1.5">
            {view.waitingOn.map((n) => (
              <li key={n} className="animate-pop rounded-full border-2 border-chalk/25 bg-stage-lit/85 px-3 pt-0.5 font-display text-15 leading-snug text-chalk">
                {n}
              </li>
            ))}
          </ul>
        )}
      </Dock>
    </section>
  )
}
