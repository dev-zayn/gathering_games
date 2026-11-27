import type { SalfaView } from '@shared/protocol'
import { Exchange } from '../hud/Exchange'
import { PaperSheet } from './PaperSheet'

/** Typed: every question and answer of the hand so far, oldest first: what the vote is made of. */
export function ThreadSheet({ view, me }: { view: SalfaView; me: string }) {
  const lines = view.thread
  const waiting = view.turn?.step === 'a' ? lines.length - 1 : -1
  return (
    <PaperSheet title="الأسئلة والأجوبة" description="كل سؤال وجوابه بهالدور">
      {lines.length === 0 ? (
        <p className="py-6 text-center text-14 text-ink-faint">بعد ما أحد سأل شي</p>
      ) : (
        <ol className="flex flex-col gap-4 pb-2">
          {lines.map((t, i) => (
            <li key={`${String(i)}:${t.asker}`}>
              <Exchange view={view} me={me} talk={t} typing={i === waiting} />
            </li>
          ))}
        </ol>
      )}
    </PaperSheet>
  )
}
