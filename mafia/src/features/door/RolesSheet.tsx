import { mafiaCount } from '@shared/data/mafia-roles'
import { RolePicker } from '@/features/mafia/lobby/RolePicker'
import { GameSheet } from './GameSheet'

const TABLES = [5, 8, 12] as const

/** The roles this phone deals when it hosts, picked ahead at the door, and how many mafiosi a table gets. */
export function RolesSheet({ onClose }: { onClose: () => void }) {
  return (
    <GameSheet title="الأدوار" description="الأدوار الخاصة اللي توزّعها إذا سوّيت غرفة" onClose={onClose}>
      <div className="flex flex-col gap-4 pb-2">
        <p className="text-14 leading-relaxed text-ink-soft">إذا سوّيت غرفة، هذني الأدوار تنوزّع ويّا المافيا والمواطنين. تگدر تغيّرها بالغرفة هم.</p>
        <RolePicker />
        <div className="flex flex-col gap-2 rounded-control border-2 border-dashed border-hairline p-3">
          <p className="font-display text-20 leading-tight text-ink">كم مافيا؟</p>
          <ul className="grid grid-cols-3 gap-2 text-center">
            {TABLES.map((from, i) => (
              <li key={from} className="flex flex-col rounded-control bg-paper-lit py-1.5">
                <span className="text-12 text-ink-soft">{`${String(from)} لـ ${String((TABLES[i + 1] ?? 17) - 1)} لاعب`}</span>
                <span className="font-display text-22 leading-tight text-blood">{`${String(mafiaCount(from))} مافيا`}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </GameSheet>
  )
}
