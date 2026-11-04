import type { TokenId } from '@shared/data/tokens'
import { WORDS } from '../data/words'
import type { Drop, Flight } from '../lib/flight-plan'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { InkSplat } from './InkSplat'
import { Flights } from './Flights'
import { PoofAt } from './PoofAt'
import { Rain } from './Rain'
import { Ring } from './Ring'
import { StampMark } from './StampMark'
import { TokenSticker } from './TokenSticker'
import { Veil } from './Veil'

interface Props {
  token: TokenId | null
  name: string
  drops: readonly Drop[]
  /** The coins it bursts into. */
  burst: readonly Flight[]
  /** It shatters, ms. */
  shatter: number
  /** The stamp, ms. */
  stampAt: number
  ms: number
}

/** The lights go down; the token trembles and breaks into coins that fall away; «مفلس» is stamped over the name. */
export function BankruptFall({ token, name, drops, burst, shatter, stampAt, ms }: Props) {
  const { w, h } = screenSize()
  const cx = w / 2
  const cy = h * 0.42
  const s = shatter / ms
  const tremble = (n: number, amp: number) => place(cx + (n % 2 ? amp : -amp), cy, n % 2 ? amp * 0.5 : -amp * 0.5, 1)
  return (
    <>
      <Veil ms={ms} peak={0.9} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, cy, 0, 0.8) },
          { offset: 0.1, opacity: 1, transform: place(cx, cy, 0, 1) },
          { offset: s * 0.5, opacity: 1, transform: tremble(1, 1) },
          { offset: s * 0.65, opacity: 1, transform: tremble(2, 2) },
          { offset: s * 0.8, opacity: 1, transform: tremble(3, 3.5) },
          { offset: s * 0.92, opacity: 1, transform: tremble(4, 5) },
          { offset: s, opacity: 1, transform: place(cx, cy, 0, 1.22) },
          { offset: s + 0.03, opacity: 0, transform: place(cx, cy, 0, 1.6) },
          { offset: 1, opacity: 0, transform: place(cx, cy, 0, 1.6) },
        ]}
        ms={ms}
        rest={1}
        className="absolute start-0 top-0"
      >
        <TokenSticker token={token} className="size-40" />
      </Act>
      <Ring x={cx} y={cy} size={120} color="var(--color-gold-lit)" ms={500} delay={shatter} to={2.6} />
      <PoofAt x={cx} y={cy} ms={560} delay={shatter} kind="dust" size="size-48" />
      <Flights items={burst} />
      <Rain drops={drops} top={cy} bottom={h + 40} />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, cy + 98, 0, 1) },
          { offset: 0.12, opacity: 1, transform: place(cx, cy + 98, 0, 1) },
          { offset: 0.92, opacity: 1, transform: place(cx, cy + 98, 0, 1) },
          { offset: 1, opacity: 0, transform: place(cx, cy + 98, 0, 1) },
        ]}
        ms={ms}
        rest={1}
        className="absolute start-0 top-0"
      >
        <div className="relative flex items-center justify-center">
          <span dir="rtl" className="max-w-72 truncate font-decree text-40 leading-none text-paper-lit text-outline">
            {name}
          </span>
          <div className="absolute">
            <StampMark text={WORDS.bankrupt} sub={name} delay={stampAt} ms={190} tilt={-11} size="text-48" plaque />
            <InkSplat delay={stampAt + 120} ms={800} className="absolute -inset-x-6 -inset-y-10" />
          </div>
        </div>
      </Act>
    </>
  )
}
