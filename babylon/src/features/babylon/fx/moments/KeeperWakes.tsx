import type { KeeperId, Suit } from '@shared/run/types'
import { KEEPERS, keeperText } from '@shared/run'
import { KeeperArt } from '../../art/keepers'

/** The gate's keeper rises out of the dark before its trial: its face, its name, its curse. */
export function KeeperWakes({ id, suit }: { id: KeeperId; suit: Suit | null }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
      <div className="absolute inset-0 animate-[flash_1700ms_ease-out_both] bg-lapis-deep/80" />
      <div className="relative animate-crown">
        <KeeperArt id={id} className="size-40 drop-shadow-[0_12px_24px_rgb(0_0_0/0.6)]" />
      </div>
      <p className="relative animate-celebrate font-decree text-40 leading-tight text-gold-lit [-webkit-text-stroke:0.08em_#0a1533] [paint-order:stroke_fill]">
        {KEEPERS[id].name}
      </p>
      <p className="relative animate-rise-in rounded-full border border-crimson/60 bg-crimson-soft/80 px-4 py-1 text-center text-16 font-semibold text-crimson-lit [animation-delay:250ms]">
        {keeperText(id, suit)}
      </p>
    </div>
  )
}
