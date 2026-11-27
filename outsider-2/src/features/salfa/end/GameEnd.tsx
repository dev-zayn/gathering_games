import { Trophy } from 'lucide-react'
import type { SalfaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { useBusy } from '../fx/busy-store'
import { Confetti } from '../fx/moments/Confetti'
import { nameFor, playerOf, standings } from '../lib/players'
import { superlatives } from '../lib/superlatives'
import { hands } from '../lib/count-words'
import { MiniFace } from '../hud/MiniFace'
import { Podium } from './Podium'

interface Props {
  view: SalfaView
  me: string
  isHost: boolean
}

/** The last hand played: the podium, the rest, the funny titles, and the host's key to the room's results. */
export function GameEnd({ view, me, isHost }: Props) {
  const busy = useBusy()
  if (view.phase !== 'over' || busy) return null
  const ranked = standings(view)
  const top = ranked[0]
  const rest = ranked.slice(3)
  const titles = superlatives(view)
  return (
    <section aria-label="النتيجة" className="fixed inset-0 z-60 mx-auto flex max-w-md animate-rise-in flex-col floor-ground sm:border-x-[2.5px] sm:border-ink">
      <Confetti seed={view.hand} />
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-safe-4 pb-4">
        <header className="flex flex-col items-center gap-1 pb-3 text-center">
          <h1 className="animate-celebrate font-display text-40 leading-tight text-carpet">{top?.id === me ? 'إنت الفائز!' : `${top?.name ?? ''} فاز`}</h1>
          <p className="text-14 text-ink-soft">{`${hands(view.hands)}، وهاي النتيجة`}</p>
        </header>
        <div className="pt-10">
          <Podium ranked={ranked} me={me} />
        </div>
        {rest.length > 0 && (
          <ol aria-label="الباقين" className="mt-4 flex flex-col divide-y-2 divide-ink/10 rounded-card border-[2.5px] border-ink bg-paper px-3 shadow-sticker">
            {rest.map((p, i) => (
              <li key={p.id} className="flex min-h-12 items-center gap-2.5">
                <span dir="ltr" className="w-5 text-center font-display text-15 text-ink-faint">
                  {i + 4}
                </span>
                <MiniFace look={p.look} />
                <span className="min-w-0 flex-1 truncate text-14 font-bold text-ink">{p.you ? 'إنت' : p.name}</span>
                <span className="font-display text-18 text-saffron-deep">{p.score}</span>
              </li>
            ))}
          </ol>
        )}
        {titles.length > 0 && (
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {titles.map((t) => (
              <li key={t.title} className="flex animate-rise-in flex-col items-center gap-1 rounded-card border-[2.5px] border-ink bg-paper p-2.5 text-center shadow-sticker-sm">
                <MiniFace look={playerOf(view, t.who)?.look ?? 0} mood="smug" className="size-11" />
                <span className="font-display text-17 leading-tight text-indigo">{t.title}</span>
                <span className="text-13 font-bold text-ink">{nameFor(view, t.who, me)}</span>
                <span className="text-11 leading-snug text-ink-faint">{t.line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <footer className="flex shrink-0 gap-2 border-t-[2.5px] border-ink paper-grain px-4 pt-3 pb-safe-4">
        {isHost ? (
          <Button size="xl" className="flex-1" onClick={() => void realtime.finish()}>
            <Trophy />
            النتائج
          </Button>
        ) : (
          <p className="flex-1 py-3 text-center font-display text-17 text-ink-soft">ننتظر صاحب الغرفة يعلن النتائج…</p>
        )}
      </footer>
    </section>
  )
}
