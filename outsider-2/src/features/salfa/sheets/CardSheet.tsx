import type { SalfaView } from '@shared/protocol'
import { PeekCard } from '../hud/PeekCard'
import { PaperSheet } from './PaperSheet'

/** This phone's card again, any time in the hand: held to read, as at the deal. */
export function CardSheet({ view }: { view: SalfaView }) {
  if (!view.card) return null
  return (
    <PaperSheet title="ورقتك" description="ورقتك بهالدور، اضغط مطوّل حتى تشوفها">
      <div className="flex flex-col items-center gap-3 pb-2">
        <PeekCard card={view.card} category={view.category} className="w-44" />
        <p className="text-center text-13 text-ink-soft">اضغط عليها مطوّل. لا تخلّي أحد يباوع على شاشتك.</p>
      </div>
    </PaperSheet>
  )
}
