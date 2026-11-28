import { useEffect } from 'react'
import { Trophy } from 'lucide-react'
import { ROLES } from '@shared/data/mafia-roles'
import type { MafiaView, RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import { Dock } from '../Dock'
import { LastNews } from './LastNews'
import { Lineup } from './Lineup'

interface Props {
  view: MafiaView
  room: RoomView
  isHost: boolean
  onFinish: () => void
}

/** The end: the last edition's headline, whether your side won, what decided it, and every card turned face up under its photograph. */
export function OverScreen({ view, room, isHost, onFinish }: Props) {
  const over = view.over
  const won = over ? (ROLES[view.role].side === 'mafia') === (over.winner === 'mafia') : false
  useEffect(() => {
    haptic('long')
  }, [])
  if (!over) return null
  const mafia = over.winner === 'mafia'

  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-2">
      <div className="flex flex-col items-center gap-1 text-center">
        <h2 className={cn('animate-celebrate font-display text-48 leading-tight short:text-40', mafia ? 'neon-blood' : 'neon-lamp')}>
          {mafia ? 'المافيا سيطرت!' : 'المدينة نظفت!'}
        </h2>
        <p className="font-display text-22 leading-snug text-chalk">{won ? 'فزت ويّا جماعتك 🎉' : 'خسرت هالمرة'}</p>
        <LastNews last={over.last} seats={over.seats} />
      </div>
      <Lineup room={room} seats={over.seats} />
      {isHost && (
        <Dock>
          <Button size="xl" onClick={onFinish}>
            <Trophy />
            النتائج
          </Button>
        </Dock>
      )}
    </section>
  )
}
