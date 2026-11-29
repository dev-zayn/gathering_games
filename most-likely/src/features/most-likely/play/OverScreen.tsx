import { useEffect } from 'react'
import { Trophy } from 'lucide-react'
import type { MostLikelyView, RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { Confetti } from '../art/Confetti'
import { myName } from '../lib/seats'
import { Dock } from './Dock'
import { Podium } from './Podium'
import { RestChips } from './RestChips'

interface Props {
  view: MostLikelyView
  room: RoomView
  isHost: boolean
  onFinish: () => void
}

/** The round's last card is done: the champion crowned on the podium, everyone else's crowns under it, the host's «النتائج». */
export function OverScreen({ view, room, isHost, onFinish }: Props) {
  useEffect(() => {
    haptic('long')
  }, [])
  const top = view.crowns[0]?.score ?? 0
  const champions = view.crowns.filter((c) => top > 0 && c.score === top).map((c) => c.name)
  // The podium's three counts; everyone else below it.
  const stepped = [...new Set(view.crowns.map((c) => c.score))].filter((n) => n > 0).slice(0, 3)
  const rest = view.crowns.filter((c) => !stepped.includes(c.score))
  const me = myName(room)
  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-2 short:gap-3">
      <Confetti />
      <div className="flex flex-col items-center text-center">
        <h2 className="animate-celebrate font-display text-40 leading-tight glow-gold">{champions.length > 1 ? 'أبطال الجولة' : 'بطل الجولة'}</h2>
        <p className="font-display text-20 leading-snug text-chalk">{champions.includes(me) ? 'هذا إنت! 🎉' : `${String(view.card)} بطاقات، وهذا الحصاد`}</p>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4">
        <Podium room={room} crowns={view.crowns} />
        <RestChips room={room} rest={rest} />
      </div>
      {isHost && (
        <Dock className="sticky bottom-0 -mx-4 bg-linear-to-t from-stage-lit from-55% to-transparent px-4 pt-8">
          <Button size="xl" onClick={onFinish}>
            <Trophy />
            النتائج
          </Button>
        </Dock>
      )}
    </section>
  )
}
