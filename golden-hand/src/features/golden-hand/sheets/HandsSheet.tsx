import type { RunView } from '@shared/protocol'
import { HAND_TYPES } from '@shared/run/types'
import { HANDS, handBase } from '@shared/run'
import { mult, num } from '../lib/format'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** Every hand, strongest first: its level, what it is worth now, and how often this run has played it. */
export function HandsSheet({ run }: { run: RunView }) {
  return (
    <SlabSheet title="الأيدي" onClose={sheets.close}>
      <table className="w-full text-start text-14">
        <thead>
          <tr className="border-b border-paper-soft/40 text-11 text-paper-soft">
            <th className="px-3 py-1.5 text-start font-semibold">اليد</th>
            <th className="py-1.5 font-semibold">مستوى</th>
            <th className="py-1.5 font-semibold" dir="ltr">نقاط × مضاعف</th>
            <th className="px-3 py-1.5 font-semibold">مرات اللعب</th>
          </tr>
        </thead>
        <tbody>
          {[...HAND_TYPES].reverse().map((h) => {
            const level = run.levels[h]
            const base = handBase(h, level)
            return (
              <tr key={h} className="border-b border-paper-soft/20 last:border-b-0">
                <td className="px-3 py-2 font-decree text-16">{HANDS[h].name}</td>
                <td className="text-center font-num text-15 font-bold">{level}</td>
                <td className="text-center font-num text-15 font-bold" dir="ltr">
                  <span className="text-clay-deep">{num(base.points)}</span>
                  {' × '}
                  <span className="text-turquoise-deep">{mult(base.mult)}</span>
                </td>
                <td className="px-3 text-center text-13">{run.stats.hands[h]}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </SlabSheet>
  )
}
