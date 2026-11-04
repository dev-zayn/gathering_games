import type { TokenId } from '@shared/data/tokens'
import { place } from '../lib/css'
import { Act } from './Act'
import { TokenSticker } from './TokenSticker'

interface Props {
  token: TokenId | null
  x: number
  y: number
  ms: number
  delay?: number
  /** `shout`: straight up, stamping its foot. `cheeky`: a sideways skip with a wiggle. */
  kind: 'shout' | 'cheeky'
}

/** The player's token on the board rises to say something. */
export function TokenHop({ token, x, y, ms, delay, kind }: Props) {
  const side = kind === 'cheeky' ? 14 : 0
  const twist = kind === 'cheeky' ? 16 : 4
  const hopped = (u: number, rot: number, s: number) => place(x + side * u, y - 4 * 34 * u * (1 - u), rot, s)
  const kf: Keyframe[] = [
    { offset: 0, opacity: 0, transform: place(x, y, 0, 0.9) },
    { offset: 0.08, opacity: 1, transform: place(x, y + 3, 0, 0.84) },
    { offset: 0.3, opacity: 1, transform: hopped(0.5, -twist, 1.18) },
    { offset: 0.5, opacity: 1, transform: hopped(1, twist * 0.5, 1) },
    { offset: 0.66, opacity: 1, transform: hopped(0.5, twist, 1.12) },
    { offset: 0.82, opacity: 1, transform: place(x, y + 2, -twist * 0.3, 0.94) },
    { offset: 1, opacity: 0, transform: place(x, y, 0, 1) },
  ]
  return (
    <Act kf={kf} ms={ms} delay={delay} rest={3} className="absolute start-0 top-0">
      <TokenSticker token={token} className="size-14" />
    </Act>
  )
}
