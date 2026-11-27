import type { SalfaView } from '@shared/protocol'
import { realtime } from '@/lib/realtime/connection'
import { PeekCard } from './PeekCard'
import { DockFrame } from './DockFrame'

interface Props {
  view: SalfaView
}

/** The deal: this phone's card, face down, to hold and read; the questions wait on everyone's look. */
export function DealPanel({ view }: Props) {
  const waiting = view.players.filter((p) => p.dealt && p.connected && !p.seen && !p.you).map((p) => p.name)
  if (!view.card) {
    return (
      <DockFrame>
        <p className="py-4 text-center font-display text-17 text-ink-soft">دخلت بنص الدور: تتفرج هسه، وتلعب بالدور الجاي</p>
      </DockFrame>
    )
  }
  return (
    <DockFrame className="flex-row items-center gap-4">
      <PeekCard
        card={view.card}
        category={view.category}
        className="w-32 shrink-0"
        onSeen={() => {
          if (view.can.see) realtime.act({ type: 'seen' })
        }}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="font-display text-20 leading-tight text-ink">{view.can.see ? 'شوف ورقتك بالسر' : 'شفت ورقتك'}</p>
        <p className="text-13 leading-snug text-ink-soft">
          {view.can.see ? 'اضغط عليها مطوّل، وخلّي الموبايل بعيد عن عيون الربع.' : 'تگدر ترجع تشوفها من فوگ بأي وقت.'}
        </p>
        {waiting.length > 0 && <p className="text-12 text-ink-faint">{`ننتظر: ${waiting.join('، ')}`}</p>}
      </div>
    </DockFrame>
  )
}
