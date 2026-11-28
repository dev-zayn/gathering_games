import { useState } from 'react'
import { LogIn, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { EntryLine } from '@/features/room/components/EntryLine'
import { roomWords } from '@/features/room/data/room-words'
import { useEntry } from '@/features/room/hooks/use-entry'
import { realtime } from '@/lib/realtime/connection'
import { CardFan } from './CardFan'
import { GameSheet } from './GameSheet'

/**
 * A room with friends: «سوّي غرفة» makes one with this phone as host, «انضم لغرفة
 * بكود» opens گعدة's Join sheet for this game. Once in, the room's lobby takes
 * this page's place.
 */
export function FriendsSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  const [friendsOnly, setFriendsOnly] = useState(false)
  const enter = (kind: 'create' | 'join') =>
    void run(() => realtime.enter(kind, friendsOnly ? 'friends' : 'private'), {
      pending: kind === 'create' ? 'دا نسوّي الغرفة…' : undefined,
      done: (code) => `الغرفة ${code} جاهزة.`,
      refused: roomWords,
    })

  return (
    <GameSheet title="ويّا ربعك" description="سوّي غرفة أو انضم لغرفة بكود" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-2">
        <CardFan cards={['back', 'doctor', 'mafia', 'back']} className="w-36" />
        <p className="text-center text-15 leading-relaxed text-ink-soft">من 5 لـ 16، كل واحد بموبايله ودوره ما يشوفه غيره. صاحب الغرفة يختار الأدوار ويوزّع.</p>
        <Button
          size="xl"
          disabled={busy}
          className="w-full"
          onClick={() => {
            enter('create')
          }}
        >
          <Users />
          سوّي غرفة
        </Button>
        <div className="flex min-h-11 items-center gap-3 self-start">
          <Checkbox
            id="friends-only"
            checked={friendsOnly}
            disabled={busy}
            onCheckedChange={(v) => {
              setFriendsOnly(v === true)
            }}
          />
          <Label htmlFor="friends-only" className="text-14 text-ink-soft">
            الغرفة لأصدقائي بس
          </Label>
        </div>
        <Button
          size="lg"
          variant="paper"
          disabled={busy}
          className="w-full"
          onClick={() => {
            enter('join')
          }}
        >
          <LogIn />
          انضم لغرفة بكود
        </Button>
        <EntryLine line={line} />
      </div>
    </GameSheet>
  )
}
