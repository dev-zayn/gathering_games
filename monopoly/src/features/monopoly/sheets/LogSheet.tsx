import type { MonopolyView } from '@shared/protocol'
import { TokenRing } from '../hud/TokenRing'
import { logGroups } from '../hud/lib/log-groups'
import { lineActor, lineWords } from '../hud/lib/words'
import { nameOf, playerOf } from '../lib/players'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** The table's ledger, a block per turn, newest first, worded for this phone. */
export function LogSheet({ view, me }: { view: MonopolyView; me: string }) {
  const groups = logGroups(view.log)
  return (
    <SlabSheet title="السجل" onClose={sheets.close} tall>
      <div className="flex flex-col divide-y divide-paper-soft/25 px-3 py-1">
        {groups.map((g) => (
          <section key={g.n} className="flex flex-col gap-1 py-2">
            {g.who && (
              <h3 className="flex items-center gap-1.5 font-decree text-15 leading-tight">
                <TokenRing token={playerOf(view, g.who)?.token ?? null} className="size-7 border-2 shadow-none" />
                {g.who === me ? 'دورك' : `دور ${nameOf(view, g.who)}`}
                <span className="ms-auto font-sans text-11 font-normal text-paper-soft">{`الجولة ${String(g.round)}`}</span>
              </h3>
            )}
            <ol className="flex flex-col gap-0.5">
              {g.lines.map((line) => {
                const actor = lineActor(line.e)
                return (
                  <li key={line.n} className="flex items-center gap-1.5 text-13 leading-snug">
                    {actor && actor !== g.who ? <TokenRing token={playerOf(view, actor)?.token ?? null} className="size-5 border shadow-none" /> : <span aria-hidden className="size-5 shrink-0" />}
                    <span className="min-w-0 flex-1">{lineWords(line.e, me, view)}</span>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
        {groups.length === 0 && <p className="py-10 text-center font-deed text-18 text-paper-soft">بعد ما صار شي.</p>}
      </div>
    </SlabSheet>
  )
}
