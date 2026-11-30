import { SanText } from '../hud/SanText'
import { sheets } from './sheets-store'
import { SlabSheet } from './SlabSheet'

/** Every move of the game on an ivory leaf, a numbered row a move: white's, then black's. */
export function MovesSheet({ sans }: { sans: readonly string[] }) {
  const rows = Array.from({ length: Math.ceil(sans.length / 2) }, (_, i) => ({ n: i + 1, w: sans[i * 2], b: sans[i * 2 + 1] }))
  return (
    <SlabSheet title="النقلات" onClose={sheets.close}>
      {rows.length === 0 ? (
        <p className="px-4 py-6 text-center text-14 text-paper-soft">بعد ماكو نقلات.</p>
      ) : (
        <ol dir="ltr" className="grid grid-cols-[2.5rem_1fr_1fr] px-3 py-2 text-16 font-semibold text-paper-ink">
          {rows.map((r) => (
            <li key={r.n} className="contents">
              <span className="border-b border-paper-soft/20 py-1.5 text-paper-soft">{`${String(r.n)}.`}</span>
              <span className="border-b border-paper-soft/20 py-1.5">{r.w && <SanText san={r.w} side="w" />}</span>
              <span className="border-b border-paper-soft/20 py-1.5">{r.b && <SanText san={r.b} side="b" />}</span>
            </li>
          ))}
        </ol>
      )}
    </SlabSheet>
  )
}
