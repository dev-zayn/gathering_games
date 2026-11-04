import { DeedCard } from '@/features/monopoly/docs/DeedCard'
import { GROUPS, GROUP_TILES, type GroupId } from '@shared/data/board'
import type { TokenId } from '@shared/data/tokens'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'
import { Fireworks, type Burst } from './Fireworks'
import { TokenSticker } from './TokenSticker'
import { Veil } from './Veil'

interface Props {
  group: GroupId
  word: string
  token: TokenId | null
  ms: number
}

/** A whole colour in one hand: fireworks, the banner in the group's colour, the deeds fanned out. */
export function MonopolyCrowned({ group, word, token, ms }: Props) {
  const { w, h } = screenSize()
  const g = GROUPS[group]
  const tiles = GROUP_TILES[group]
  const cx = w / 2
  const fanY = h * 0.56
  const bursts: Burst[] = [
    { x: w * 0.2, y: h * 0.2, color: g.color, delay: 80, size: 170 },
    { x: w * 0.82, y: h * 0.16, color: 'var(--color-gold-lit)', delay: ms * 0.17, size: 150 },
    { x: w * 0.5, y: h * 0.1, color: g.color, delay: ms * 0.32, size: 190 },
    { x: w * 0.14, y: h * 0.78, color: 'var(--color-gold-lit)', delay: ms * 0.42, size: 140 },
    { x: w * 0.86, y: h * 0.74, color: g.color, delay: ms * 0.52, size: 160 },
  ]
  return (
    <>
      <Veil ms={ms} peak={0.8} />
      <Fireworks bursts={bursts} />
      {tiles.map((tile, i) => {
        const r = (i - (tiles.length - 1) / 2) * 17
        const dx = (i - (tiles.length - 1) / 2) * Math.min(68, w * 0.18)
        const dy = Math.abs(i - (tiles.length - 1) / 2) * 14
        return (
          <Act
            key={tile}
            kf={[
              { offset: 0, opacity: 0, transform: place(cx, fanY + 60, 0, 0.5) },
              { offset: 0.14, opacity: 0, transform: place(cx, fanY + 60, 0, 0.5) },
              { offset: 0.3, opacity: 1, transform: place(cx + dx, fanY + dy, r, 1.05) },
              { offset: 0.38, opacity: 1, transform: place(cx + dx, fanY + dy, r, 1) },
              { offset: 0.9, opacity: 1, transform: place(cx + dx, fanY + dy, r, 1) },
              { offset: 1, opacity: 0, transform: place(cx + dx, fanY + dy + 24, r, 0.96) },
            ]}
            ms={ms}
            rest={3}
            className="absolute start-0 top-0 w-36"
          >
            <DeedCard tile={tile} className="w-full" />
          </Act>
        )
      })}
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(cx, h * 0.26, -4, 0.4) },
          { offset: 0.08, opacity: 1, transform: place(cx, h * 0.26, -2, 1.12) },
          { offset: 0.14, opacity: 1, transform: place(cx, h * 0.26, -2, 1) },
          { offset: 0.9, opacity: 1, transform: place(cx, h * 0.26, -2, 1.02) },
          { offset: 1, opacity: 0, transform: place(cx, h * 0.26, -2, 1.05) },
        ]}
        ms={ms}
        rest={2}
        className="absolute start-0 top-0"
      >
        <div dir="rtl" className="relative flex flex-col items-center">
          <TokenSticker token={token} className="-mb-2 size-16" />
          <div className="relative rounded-control border-2 border-paper-ink px-5 pt-1 pb-2 shadow-court" style={{ background: g.color, color: g.ink }}>
            <span className="whitespace-nowrap font-decree text-28 leading-none">{word}</span>
          </div>
        </div>
      </Act>
    </>
  )
}
