import { RULES } from '../data/rules'
import { SlabSheet } from './SlabSheet'

/** The rules on an ivory leaf: a few lines a section. */
export function RulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <SlabSheet title="قواعد الشطرنج" onClose={onClose} tall>
      <div className="flex flex-col gap-4 px-4 py-4">
        {RULES.map((s) => (
          <section key={s.title} className="flex flex-col gap-1.5">
            <h3 className="font-deed text-20 leading-tight text-paper-ink">{s.title}</h3>
            <ul className="flex flex-col gap-1.5">
              {s.lines.map((line) => (
                <li key={line} className="flex gap-2 text-14 leading-relaxed text-paper-ink">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-paper-soft" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SlabSheet>
  )
}
