import { useState } from 'react'
import { LogIn, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CardFan } from '@/features/babylon/door/CardFan'
import { RuleSwitch } from '@/features/babylon/lobby/RuleSwitch'
import { SlabSheet } from '@/features/babylon/sheets/SlabSheet'
import { realtime } from '@/lib/realtime/connection'
import { roomWords } from '../data/room-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

/**
 * A room with friends, each on their own phone: «سوّي غرفة» makes one with this phone as host
 * (friends-only if switched), «انضم لغرفة بكود» opens گعدة's Join sheet.
 */
export function FriendsSheet({ onClose }: { onClose: () => void }) {
  const [friendsOnly, setFriendsOnly] = useState(false)
  const { busy, line, run } = useEntry()
  return (
    <SlabSheet title="ويّا ربعك" bare onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-safe-2">
        <CardFan className="h-24" />
        <p className="text-center text-14 leading-relaxed text-ink-soft">سوّي غرفة وانطي ربعك الكود، أو ادخل غرفتهم. كلكم تلعبون نفس الورق، كل واحد بموبايله، واللي يوصل أبعد يفوز.</p>
        <Button
          size="xl"
          disabled={busy}
          className="w-full font-decree text-22"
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
        <RuleSwitch title="الغرفة لأصدقائي بس" note="بس أصدقائك بگعدة يگدرون يدخلون" on={friendsOnly} onChange={setFriendsOnly} />
        <p aria-hidden className="flex items-center gap-3 text-12 text-ink-faint before:h-px before:flex-1 before:bg-hairline-strong after:h-px after:flex-1 after:bg-hairline-strong">
          أو
        </p>
        <Button
          size="lg"
          variant="outline"
          disabled={busy}
          className="w-full border-2 font-decree text-18"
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
    </SlabSheet>
  )
}
