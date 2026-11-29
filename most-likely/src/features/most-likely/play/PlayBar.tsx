import { useState, type ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ListOrdered } from 'lucide-react'
import type { MostLikelyView, RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { Crown } from '../art/Crown'
import { myName } from '../lib/seats'
import { BoardSheet } from './BoardSheet'

/** The round's top edge: this phone's crowns, the key to the whole board, and the room's keys. */
export function PlayBar({ view, room, aside }: { view: MostLikelyView; room: RoomView; aside?: ReactNode }) {
  const [board, setBoard] = useState(false)
  const mine = view.crowns.find((c) => c.name === myName(room))?.score ?? 0
  return (
    <header className="relative z-20 flex min-h-14 items-center gap-2 px-4 pt-safe-2">
      <span key={mine} className="flex animate-badge-pop items-center gap-1.5 rounded-full border-2 border-ink bg-cream py-0.5 ps-1.5 pe-3 font-display text-17 leading-snug text-ink shadow-card">
        <Crown className="w-6" />
        {`تيجانك ${String(mine)}`}
      </span>
      <span className="ms-auto flex shrink-0 items-center gap-2">
        <Button
          variant="stage"
          size="icon"
          aria-label="لوحة التيجان"
          onClick={() => {
            setBoard(true)
          }}
        >
          <ListOrdered />
        </Button>
        {aside}
      </span>
      <AnimatePresence>
        {board && (
          <BoardSheet
            key="board"
            view={view}
            room={room}
            onClose={() => {
              setBoard(false)
            }}
          />
        )}
      </AnimatePresence>
    </header>
  )
}
