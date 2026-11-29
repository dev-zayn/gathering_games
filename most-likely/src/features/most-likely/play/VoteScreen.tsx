import { useState } from 'react'
import type { MostLikelyView, RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { Crown } from '../art/Crown'
import { QuestionCard } from '../cards/QuestionCard'
import { ContestantGrid } from './ContestantGrid'
import { Dock } from './Dock'

interface Props {
  view: MostLikelyView
  room: RoomView
  onVote: (target: string) => void
}

/** The question on its card and everyone else at their podiums: a tap tries the crown on one, the key gives it to them. */
export function VoteScreen({ view, room, onVote }: Props) {
  const [chosen, setChosen] = useState<string | null>(null)
  const name = view.candidates.find((c) => c.id === chosen)?.name
  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-4">
      <QuestionCard prompt={view.prompt} card={view.card} limit={view.limit} />
      <p className="-mt-1 text-center text-14 text-chalk-soft">صوّت بالسر، محد راح يعرف لمنو</p>
      <ContestantGrid
        room={room}
        candidates={view.candidates}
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
            if (chosen !== null) onVote(chosen)
          }}
        >
          <Crown className="size-7" />
          {name ? `التاج لـ ${name}` : 'اختار واحد'}
        </Button>
      </Dock>
    </section>
  )
}
