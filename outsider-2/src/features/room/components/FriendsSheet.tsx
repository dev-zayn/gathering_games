import { useState } from 'react'
import { LogIn, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { FaceTrio } from '@/features/salfa/door/FaceTrio'
import { PaperSheet } from '@/features/salfa/sheets/PaperSheet'
import { realtime } from '@/lib/realtime/connection'
import { roomWords } from '../data/room-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

/**
 * A room with friends, each on their own phone: «سوّي غرفة» makes one with this phone as host
 * (friends-only if ticked), «انضم لغرفة بكود» opens گعدة's Join sheet.
 */
export function FriendsSheet({ onClose }: { onClose: () => void }) {
  const [friendsOnly, setFriendsOnly] = useState(false)
  const { busy, line, run } = useEntry()
  return (
    <PaperSheet title="ويّا ربعك" description="سوّي غرفة أو انضم لغرفة" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-2">
        <FaceTrio />
        <p className="text-center text-14 leading-relaxed text-ink-soft">سوّي غرفة وانطي ربعك الكود، أو ادخل غرفة واحد منهم. من 3 لـ 12، كل واحد بموبايله.</p>
        <Button
          size="xl"
          disabled={busy}
          className="w-full"
          onClick={() =>
            void run(() => realtime.enter('create', friendsOnly ? 'friends' : 'private'), {
              pending: 'دا نسوّي الغرفة…',
              done: (code) => `الغرفة ${code} جاهزة.`,
              refused: roomWords,
            })
          }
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
          <Label htmlFor="friends-only" className="text-14 font-normal text-ink-soft">
            الغرفة لأصدقائي بس
          </Label>
        </div>
        <p aria-hidden className="flex w-full items-center gap-3 text-12 text-ink-faint before:h-px before:flex-1 before:bg-hairline-strong after:h-px after:flex-1 after:bg-hairline-strong">
          أو
        </p>
        <Button
          size="lg"
          variant="paper"
          disabled={busy}
          className="w-full"
          onClick={() =>
            void run(() => realtime.enter('join'), {
              done: (code) => `الغرفة ${code} جاهزة.`,
              refused: roomWords,
            })
          }
        >
          <LogIn />
          انضم لغرفة بكود
        </Button>
        <EntryLine line={line} />
      </div>
    </PaperSheet>
  )
}
