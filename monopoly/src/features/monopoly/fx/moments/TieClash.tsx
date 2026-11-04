import type { TokenId } from '@shared/data/tokens'
import { WORDS } from '../data/words'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Poster } from './Poster'
import { TokenSticker } from './TokenSticker'

interface Props {
  tokens: readonly (TokenId | null)[]
  ms: number
}

/** A tie for first: the tied tokens run into each other, and everyone rolls again. */
export function TieClash({ tokens, ms }: Props) {
  const { w, h } = screenSize()
  const cx = w / 2
  const y = h * 0.34
  const n = tokens.length
  return (
    <>
      {tokens.map((t, i) => {
        const side = i - (n - 1) / 2
        const home = cx + side * 96
        const hit = cx + side * 40
        return (
          <Act
            key={`t${String(i)}`}
            kf={[
              { offset: 0, opacity: 0, transform: place(home, y, 0, 0.8) },
              { offset: 0.16, opacity: 1, transform: place(home, y, 0, 1) },
              { offset: 0.32, opacity: 1, transform: place(hit, y, side * 14, 1.1) },
              { offset: 0.42, opacity: 1, transform: place(hit + side * 30, y - 6, -side * 10, 1) },
              { offset: 0.88, opacity: 1, transform: place(hit + side * 24, y, 0, 1) },
              { offset: 1, opacity: 0, transform: place(hit + side * 24, y, 0, 1) },
            ]}
            ms={ms}
            rest={3}
            className="absolute start-0 top-0"
          >
            <TokenSticker token={t} className="size-20" />
          </Act>
        )
      })}
      <Poster x={cx} y={h * 0.68} ms={ms * 0.8} delay={ms * 0.2} size="text-40" plate="gold" sub={WORDS.tieAgain}>
        {WORDS.tie}
      </Poster>
    </>
  )
}
