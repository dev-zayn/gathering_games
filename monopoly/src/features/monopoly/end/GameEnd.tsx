import { DoorOpen, RotateCcw, Trophy } from 'lucide-react'
import type { MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Firework, Skyline } from '@/features/monopoly/art/props'
import { playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { useBusy } from '@/features/monopoly/fx/busy-store'
import { TOKENS } from '@shared/data/tokens'
import { Amount } from '../hud/Amount'
import { TokenRing } from '../hud/TokenRing'
import { playerOf, standings } from '../lib/players'
import { Podium } from './Podium'
import { Superlatives } from './Superlatives'
import { WorthChart } from './WorthChart'

interface Props {
  view: MonopolyView
  me: string
  now: number
  isHost: boolean
}

/** The game decided: the skyline lit behind a podium, the story of the money, the funny titles, and the way on. */
export function GameEnd({ view, me, isHost }: Props) {
  const { solo } = useRealtime()
  const busy = useBusy(view)
  if (view.phase !== 'over' || busy) return null
  const winner = playerOf(view, view.winner)
  const ranked = standings(view)
  const color = winner?.token ? TOKENS[winner.token].color : '#ffd978'
  const rest = ranked.slice(3)
  return (
    <section aria-label="النتيجة" className="fixed inset-0 z-60 flex animate-rise-in flex-col palace-ground">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-safe-3 pb-4">
        <header className="relative flex flex-col items-center gap-1 pb-2 text-center">
          <Firework color={color} className="live absolute -start-2 top-0 size-24" />
          <Firework color="#ffd978" className="live absolute -end-2 top-6 size-20" />
          <h1 className="relative animate-celebrate font-decree text-40 leading-none text-gold-lit">{view.winner === me ? 'ربحتها!' : `${winner?.name ?? ''} ربحها`}</h1>
          <p className="relative text-14 text-ink-soft">{view.winner === me ? 'كل بغداد باسمك هسه' : 'وباقي الربع يدوّرون على شغل'}</p>
        </header>
        <div className="relative mb-3 pt-9">
          <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-80" />
          <div className="relative">
            <Podium ranked={ranked} />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {rest.length > 0 && (
            <ol aria-label="الباقين" className="flex flex-col divide-y divide-hairline rounded-control border border-hairline bg-velvet px-2">
              {rest.map((p, i) => (
                <li key={p.id} className="flex min-h-10 items-center gap-2">
                  <span dir="ltr" className="w-4 text-center font-decree text-14 text-ink-faint">
                    {i + 4}
                  </span>
                  <TokenRing token={p.token} className="size-7 border-2" />
                  <span className="min-w-0 flex-1 truncate text-13 font-semibold text-ink">{p.you ? 'إنت' : p.name}</span>
                  <Amount value={p.worth} className="text-15 text-gold-lit" />
                </li>
              ))}
            </ol>
          )}
          <WorthChart view={view} />
          <Superlatives view={view} />
        </div>
      </div>
      <footer className="flex shrink-0 gap-2 border-t-2 border-gold-deep bg-velvet-deep px-3 pt-2 pb-safe-3">
        {solo ? (
          <>
            <Button size="lg" variant="outline" className="px-3" onClick={() => void realtime.finish()}>
              <DoorOpen />
              رجوع
            </Button>
            <Button
              size="lg"
              className="flex-1 font-decree text-18"
              onClick={() => {
                playSolo(view.options)
              }}
            >
              <RotateCcw />
              لعبة ثانية
            </Button>
          </>
        ) : isHost ? (
          <Button size="xl" className="flex-1 font-decree text-20" onClick={() => void realtime.finish()}>
            <Trophy />
            النتائج
          </Button>
        ) : (
          <p className="flex-1 py-3 text-center font-deed text-16 font-bold text-ink-soft">ننتظر صاحب الغرفة…</p>
        )}
      </footer>
    </section>
  )
}
