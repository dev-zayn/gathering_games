import { CrownMark } from '@/features/monopoly/art/props'
import type { TokenId } from '@shared/data/tokens'
import type { Drop } from '../lib/flight-plan'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Fireworks, type Burst } from './Fireworks'
import { Rain } from './Rain'
import { TokenSticker } from './TokenSticker'
import { Veil } from './Veil'

interface Props {
  token: TokenId | null
  name: string
  drops: readonly Drop[]
  bursts: readonly Burst[]
  /** The token's part; the notes and bursts go on longer. */
  ms: number
  rainMs: number
}

/** The last one standing grows at the middle of the screen under a crown dropped from above, notes coming down. */
export function WinnerRise({ token, name, drops, bursts, ms, rainMs }: Props) {
  const { w, h } = screenSize()
  const cx = w / 2
  const cy = h * 0.42
  return (
    <>
      <Veil ms={rainMs} peak={0.72} />
      <Fireworks bursts={bursts} />
      <Rain drops={drops} top={-60} bottom={h + 60} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, cy + 50, 0, 0.3) },
          { offset: 0.3, opacity: 1, transform: place(cx, cy - 6, -2, 1.14) },
          { offset: 0.4, opacity: 1, transform: place(cx, cy, 2, 1) },
          { offset: 0.9, opacity: 1, transform: place(cx, cy - 4, 0, 1.03) },
          { offset: 1, opacity: 0, transform: place(cx, cy - 14, 0, 1.06) },
        ]}
        ms={ms}
        rest={2}
        className="absolute start-0 top-0"
      >
        <div dir="rtl" className="flex flex-col items-center">
          <TokenSticker token={token} className="size-48" />
          <span className="max-w-72 truncate font-decree text-40 leading-none text-gold-lit text-outline">{name}</span>
        </div>
      </Act>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, -80, -14, 1.4) },
          { offset: 0.26, opacity: 0, transform: place(cx, -80, -14, 1.4) },
          { offset: 0.4, opacity: 1, transform: place(cx, cy - 112, 8, 1) },
          { offset: 0.46, opacity: 1, transform: place(cx, cy - 98, -4, 1.06) },
          { offset: 0.53, opacity: 1, transform: place(cx, cy - 106, 0, 1) },
          { offset: 0.9, opacity: 1, transform: place(cx, cy - 110, 0, 1.03) },
          { offset: 1, opacity: 0, transform: place(cx, cy - 120, 0, 1.06) },
        ]}
        ms={ms}
        rest={5}
        className="absolute start-0 top-0"
      >
        <CrownMark className="size-24" />
      </Act>
    </>
  )
}
