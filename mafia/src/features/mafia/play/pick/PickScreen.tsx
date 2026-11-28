import { useState } from 'react'
import { Check, Hand } from 'lucide-react'
import type { MafiaView, RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { Dock } from '../Dock'
import { SuspectGrid } from './SuspectGrid'

interface Props {
  view: MafiaView
  room: RoomView
  /** The night's pick, or the day's vote (`null`: nobody goes today). */
  onPick: (target: string | null) => void
}

const NIGHT_ASK = {
  mafia: 'منو تقتلون الليلة؟',
  doctor: 'منو تحمي الليلة؟',
  detective: 'منو تحقق بيه؟',
  citizen: 'منو تشك بيه؟',
} as const

/**
 * The night's move or the day's vote: a question, the photographs to pick
 * from, and a key that only says «تأكيد» whatever the role, so a red screen
 * or a «اقتل» across the table never outs anyone. A tap chooses, the key
 * sends: a slip of the thumb costs nothing.
 */
export function PickScreen({ view, room, onPick }: Props) {
  const night = view.phase === 'night'
  const [chosen, setChosen] = useState<string | null>(null)
  const name = view.targets.find((t) => t.id === chosen)?.name
  return (
    <section className="relative z-10 flex flex-1 flex-col gap-3 px-4">
      <div className="flex flex-col items-center gap-1 pt-1 text-center">
        <h2 className="font-display text-32 leading-tight text-chalk night-lift short:text-28">{night ? NIGHT_ASK[view.role] : 'منو يطلع اليوم؟'}</h2>
        <p className="text-14 text-chalk-soft">
          {night
            ? view.partners.length > 0
              ? `جماعتك: ${view.partners.join('، ')}`
              : 'الكل يختار بالليل، حتى محد يعرف منو مشغول'
            : 'تناقشوا بصوت عالي، وصوّتوا بالسر'}
        </p>
      </div>
      <SuspectGrid
        room={room}
        targets={view.targets}
        chosen={chosen}
        onChoose={(id) => {
          haptic('select')
          setChosen((c) => (c === id ? null : id))
        }}
      />
      <Dock>
        <Button
          size="xl"
          disabled={chosen === null}
          onClick={() => {
            if (chosen !== null) onPick(chosen)
          }}
        >
          <Check />
          {name ? `تأكيد: ${name}` : 'اختار واحد'}
        </Button>
        {!night && (
          <Button
            variant="night"
            size="lg"
            onClick={() => {
              onPick(null)
            }}
          >
            <Hand />
            محد يطلع اليوم
          </Button>
        )}
      </Dock>
    </section>
  )
}
