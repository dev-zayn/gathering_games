import type { MafiaView, RoomView } from '@shared/protocol'
import { Mugshot } from '../../cards/Mugshot'
import { lookById } from '../../lib/seats'
import { Dock } from '../Dock'
import { WaitLine } from '../WaitLine'

/** Out of the game: your own photograph struck through, floating, and the rule of the dead: watch, and say nothing. */
export function GhostScreen({ view, room }: { view: MafiaView; room: RoomView }) {
  const night = view.phase === 'night'
  return (
    <section className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="w-36 animate-float">
        <Mugshot look={lookById(room, room.you)} name="إنت" out asleep className="-rotate-3 opacity-90" />
      </div>
      <h2 className="font-display text-32 leading-tight text-chalk night-lift">إنت طلعت من اللعبة</h2>
      <p className="max-w-72 text-15 leading-relaxed text-chalk-soft">
        {night ? 'المدينة نايمة. تفرّج بصمت… ولا تفضح شي.' : 'المدينة تصوّت. لا تساعد أحد، حتى بنظرة.'}
      </p>
      <Dock className="w-full">
        <WaitLine count={view.waiting} />
      </Dock>
    </section>
  )
}
