import { RULES } from '../data/rules'
import { SlabSheet } from './SlabSheet'

/** How the battle is fought, on a field manual's page. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <SlabSheet title="القواعد" onClose={onClose}>
      <div className="flex flex-col gap-4 p-4">
        {RULES.map((s) => (
          <section key={s.title}>
            <h3 className="font-decree text-20">{s.title}</h3>
            {s.lines.map((l) => (
              <p key={l} className="mt-1 text-14 leading-relaxed">
                {l}
              </p>
            ))}
          </section>
        ))}
      </div>
    </SlabSheet>
  )
}
