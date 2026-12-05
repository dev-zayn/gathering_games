import { useState } from 'react'
import { LogIn, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Chip } from '@/features/domino/art'
import { RuleSwitch } from '@/features/domino/lobby/RuleSwitch'
import { SlabSheet } from '@/features/domino/sheets/SlabSheet'
import { realtime } from '@/lib/realtime/connection'
import { roomWords } from '../data/room-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

/**
 * A room with friends, each on their own phone: «أنشئ غرفة» makes one with this phone as host
 * (friends-only if switched), «انضم إلى غرفة برمز» opens گعدة's Join sheet.
 */
export function FriendsSheet({ onClose }: { onClose: () => void }) {
  const [friendsOnly, setFriendsOnly] = useState(false)
  const { busy, line, run } = useEntry()
  return (
    <SlabSheet title="مع أصدقائك" bare onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-safe-2">
        <span aria-hidden dir="ltr" className="flex items-end gap-1">
          {[0, 1, 2, 3].map((c) => (
            <Chip key={c} tone={c} pips={c + 1} className="size-12" />
          ))}
        </span>
        <p className="text-center text-14 leading-relaxed text-ink-soft">أنشئ غرفة وأعطِ أصدقاءك الرمز، أو ادخل غرفة أحدهم. من 2 إلى 4 لاعبين، كلٌّ على هاتفه، والكمبيوتر يملأ المقاعد الفارغة إن شئت.</p>
        <Button
          size="xl"
          disabled={busy}
          className="w-full font-decree text-22"
          onClick={() =>
            void run(() => realtime.enter('create', friendsOnly ? 'friends' : 'private'), {
              pending: 'جارٍ إنشاء الغرفة…',
              done: (code) => `الغرفة ${code} جاهزة.`,
              refused: roomWords,
            })
          }
        >
          <Users />
          أنشئ غرفة
        </Button>
        <RuleSwitch title="الغرفة لأصدقائي فقط" note="لا يدخلها إلا أصدقاؤك في گعدة" on={friendsOnly} onChange={setFriendsOnly} />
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
          انضم إلى غرفة برمز
        </Button>
        <EntryLine line={line} />
      </div>
    </SlabSheet>
  )
}
