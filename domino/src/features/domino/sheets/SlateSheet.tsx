import { TARGET_NAMES, TEAM_NAMES } from '@shared/domino'
import type { DominoView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Chip } from '../art'
import { toneOf } from '../lib/seats'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/**
 * The slate the scores are chalked on: a column a seat (a team's partners share one),
 * a row a round, the running totals at the bottom.
 */
export function SlateSheet({ view }: { view: DominoView }) {
  const teams = view.seats.some((s) => s.team !== null)
  // A column per side: a team, or a seat.
  const sides = teams
    ? [0, 1].map((t) => ({ key: `t${String(t)}`, name: TEAM_NAMES[t] ?? '', seats: view.seats.flatMap((s, i) => (s.team === t ? [i] : [])) }))
    : view.seats.map((s, i) => ({ key: s.id, name: s.name, seats: [i] }))
  const sideOf = (seat: number | null) => (seat === null ? -1 : sides.findIndex((s) => s.seats.includes(seat)))
  const target = view.options.rules.target
  const rows = view.history.map((h, r) => ({ ...h, n: r + 1 }))
  return (
    <SlabSheet title="اللوح" onClose={sheets.close} bare>
      <div className="rounded-card border-2 border-lapis slate-face p-3 shadow-court">
        <p className="mb-2 text-center font-deed text-14 text-chalk/80">{target === 0 ? 'جولة واحدة' : `أول من يبلغ ${TARGET_NAMES[target]} يفوز`}</p>
        <table className="w-full table-fixed border-collapse text-center">
          <thead>
            <tr className="border-b-2 border-chalk/40">
              <th className="w-10 pb-1.5 text-11 font-normal text-chalk/60">الجولة</th>
              {sides.map((side) => (
                <th key={side.key} className="pb-1.5 align-bottom">
                  <span className="flex flex-col items-center gap-1">
                    <span className="flex -space-x-1.5" dir="ltr">
                      {side.seats.map((i) => (
                        <Chip key={i} tone={toneOf(view, i)} pips={i + 1} className="size-5" />
                      ))}
                    </span>
                    <span className="block w-full truncate font-deed text-12 font-normal text-chalk">{side.name}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {view.history.length === 0 && (
              <tr>
                <td colSpan={sides.length + 1} className="py-4 text-13 text-chalk/60">
                  لم تنتهِ أي جولة بعد
                </td>
              </tr>
            )}
            {rows.map((h) => (
              <tr key={h.n} className="border-b border-chalk/10">
                <td className="py-1.5 font-num text-12 text-chalk/60 tabular-nums">{h.n}</td>
                {sides.map((side, k) => (
                  <td key={side.key} className={cn('py-1.5 font-deed text-15 tabular-nums', sideOf(h.winner) === k ? 'text-ochre-lit' : 'text-chalk/30')}>
                    {sideOf(h.winner) === k ? <span dir="ltr">{`+${String(h.points)}`}</span> : '–'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-chalk/40">
              <td className="pt-2 text-11 text-chalk/60">المجموع</td>
              {sides.map((side) => (
                <td key={side.key} className="pt-2 font-num text-22 font-bold text-chalk tabular-nums">
                  {view.scores[side.seats[0] ?? 0] ?? 0}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </SlabSheet>
  )
}
