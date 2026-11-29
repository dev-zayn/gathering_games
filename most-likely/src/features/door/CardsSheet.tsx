import { PROMPTS } from '@shared/data/most-likely-prompts'
import { CardsPicker } from '@/features/most-likely/lobby/CardsPicker'
import { GameSheet } from './GameSheet'

/** A few of the deck's cards, to give the flavour. */
const SAMPLES = [PROMPTS[3], PROMPTS[13], PROMPTS[33], PROMPTS[46]].filter((p): p is string => !!p)

/** How many cards this phone's round plays when it hosts, picked ahead at the door, and a taste of the deck. */
export function CardsSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="كم بطاقة؟" description="كم بطاقة تلعب الجولة إذا سوّيت غرفة" onClose={onClose}>
      <div className="flex flex-col gap-4 pb-2">
        <p className="text-14 leading-relaxed text-ink-soft">{`إذا سوّيت غرفة، الجولة تلعب هالعدد من البطاقات، وبعدها نتوّج البطل. بالسلة ${String(PROMPTS.length)} بطاقة.`}</p>
        <CardsPicker />
        <ul className="grid grid-cols-2 gap-2">
          {SAMPLES.map((p) => (
            <li key={p} className="rounded-control border-2 border-ink bg-paper px-2.5 py-2 text-center text-ink">
              <span className="block text-11 text-ink-soft">منو أكثر واحد…</span>
              <span className="font-display text-15 leading-snug">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </GameSheet>
  )
}
