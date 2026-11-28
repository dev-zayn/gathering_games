import { Crown, Trophy } from 'lucide-react'
import type { SpotView } from '@shared/protocol'
import { Board } from '@/components/souq/Board'
import { TinSign } from '@/components/souq/TinSign'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { modeOf } from '../data/modes'

interface Props {
  view: SpotView
  isHost: boolean
}

/** The mini-game is decided: the winner on the market's sign, and the host's key to گعدة's results. */
export function SpotOver({ view, isHost }: Props) {
  const you = view.standings.find((s) => s.you)
  const won = !!you && view.winners.includes(you.name)
  return (
    <div className="flex flex-col items-center gap-4 pt-2">
      <Board className="flex w-full flex-col items-center gap-3 py-6 text-center">
        <span className="grid size-16 animate-pop place-items-center rounded-full border-[2.5px] border-ink bg-brass-lit shadow-sticker">
          <Crown aria-hidden className="size-9 text-brass-deep" />
        </span>
        <p className="font-sign text-24 text-ink-soft">{won ? 'إنت أسرع عين!' : 'خلصت'}</p>
        <TinSign className="max-w-full animate-celebrate text-32">
          <span className="truncate">{view.winners.length > 0 ? view.winners.join(' و ') : modeOf(view.mode).title}</span>
        </TinSign>
        <p className="text-14 text-ink-soft">{modeOf(view.mode).title}</p>
      </Board>
      {isHost ? (
        <Button size="xl" className="w-full" onClick={() => void realtime.finish()}>
          <Trophy />
          النتائج
        </Button>
      ) : (
        <p className="text-center text-15 text-ink-soft">ننتظر صاحب الغرفة يعرض النتائج…</p>
      )}
    </div>
  )
}
