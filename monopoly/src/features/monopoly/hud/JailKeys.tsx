import { BAIL } from '@shared/data/board'
import type { MonopolyView, PlayerView } from '@shared/protocol'
import { Coin, Keychain } from '@/features/monopoly/art/props'
import { realtime } from '@/lib/realtime/connection'
import { DiceFace } from './DiceFace'
import { JailKey } from './JailKey'
import { Seconds } from './Seconds'

/** Three tries in all: `jail` is how many were made. */
const TRIES = 3

/** Behind bars on your turn: pay, use the favour, or try your luck, side by side. */
export function JailKeys({ view, player, now }: { view: MonopolyView; player: PlayerView; now: number }) {
  const { can } = view
  const left = Math.max(0, TRIES - (player.jail ?? 0))
  const locked = can.rollHeldUntil > now
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex items-stretch gap-1.5">
        <JailKey
          index={0}
          tone="paper"
          art={<Coin className="size-8" />}
          title={`ادفع ${String(BAIL)}`}
          note="وتطلع هسه"
          disabled={!can.bailPay}
          onClick={() => {
            realtime.act({ type: 'bail', how: 'pay' })
          }}
        />
        {player.jailCards > 0 && (
          <JailKey
            index={1}
            tone="jade"
            art={<Keychain className="size-8" />}
            title="استخدم الواسطة"
            note={`عندك ${String(player.jailCards)}`}
            disabled={!can.bailCard}
            onClick={() => {
              realtime.act({ type: 'bail', how: 'card' })
            }}
          />
        )}
        <JailKey
          index={2}
          tone="gold"
          art={
            <span dir="ltr" className="flex gap-0.5">
              <DiceFace value={6} className="size-6.5 p-0.5" />
              <DiceFace value={6} className="size-6.5 p-0.5" />
            </span>
          }
          title="جرّب حظك"
          note={locked ? 'صاحب الملك يطلب الإيجار…' : `دبل وتطلع. باقي ${String(left)}`}
          disabled={!can.roll || locked}
          onClick={() => {
            realtime.act({ type: 'roll' })
          }}
        />
      </div>
      <p className="flex items-center justify-center gap-1.5 self-center rounded-full bg-paper-ink/85 px-3 py-0.5 text-12 font-semibold text-paper-lit">
        الوقت
        <Seconds until={view.until} now={now} className="text-14 leading-none" />
      </p>
    </div>
  )
}
