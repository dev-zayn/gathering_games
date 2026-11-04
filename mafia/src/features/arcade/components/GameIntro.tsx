import { useEffect, useState } from 'react'
import { PixelSprite } from '@/components/PixelSprite'
import { PixelTag } from '@/components/game/PixelTag'
import { splashDown } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import type { GameInfo } from '../data/games'
import { usePosterReady } from '../hooks/use-poster-ready'

const TUBES = { coin: 'text-coin', neon: 'text-neon', plasma: 'text-plasma' } as const

interface Props {
  game: GameInfo
  onDone: () => void
}

/**
 * A game's attract screen, once the app's splash has loaded it: the tube
 * switches on into the poster and «PRESS START» blinks. A tap starts the game —
 * the tube collapses to a line and the game is already mounted underneath.
 */
export function GameIntro({ game, onDone }: Props) {
  const ready = usePosterReady(game.poster, 0)
  const [leaving, setLeaving] = useState(false)
  const tube = TUBES[game.tone]

  // The poster has decoded: the splash can hand over to a whole picture.
  useEffect(() => {
    if (ready) splashDown()
  }, [ready])

  const start = () => {
    if (leaving) return
    setLeaving(true)
    window.setTimeout(onDone, 340)
  }

  return (
    <button
      type="button"
      aria-label={`ابدأ ${game.title}`}
      onClick={start}
      className="fixed inset-0 z-70 flex justify-center bg-screen"
    >
      <div
        className={cn(
          'relative flex h-full w-full max-w-md flex-col overflow-hidden',
          leaving ? 'animate-crt-off' : ready ? 'animate-crt-on' : 'invisible',
        )}
      >
        {game.poster ? (
          <img
            src={game.poster}
            alt=""
            decoding="async"
            className="absolute inset-0 size-full animate-poster-drift object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center pixel-grid grid-cell-6">
            <PixelSprite name={game.sprite} className="size-40 animate-sprite-hop" />
          </div>
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 scanlines" />
        {/* Darken top and bottom so the HUD reads over any poster. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-screen/85 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-screen via-screen/80 to-transparent" />

        <div className={cn('relative flex items-center justify-between px-4 pt-safe-4', tube)}>
          <PixelTag className="glow-text">{game.code}</PixelTag>
          <PixelTag className="text-ink-soft">CREDIT 01</PixelTag>
        </div>

        <div className="relative mt-auto flex flex-col items-center gap-4 px-6 pb-safe-8">
          <p className={cn('font-display text-32 font-extrabold glow-text', tube)}>{game.title}</p>
          <PixelTag className="animate-blink text-12 text-coin glow-text">PRESS START</PixelTag>
        </div>
      </div>
    </button>
  )
}
