import { useState, type ReactNode } from 'react'
import { LogIn, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Logo } from '@/features/salfa/art'
import { Face } from '@/features/salfa/art/faces/Face'
import { GAME } from '@/features/salfa/data/game'
import { realtime, useRealtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { roomWords } from '../data/room-words'
import { TournamentDoor } from './TournamentDoor'

const CAST = [0, 3, 4, 8, 9, 10] as const

/**
 * The game opened on its own, outside a room: the name in its bubble, a few
 * faces of the cast, the way into a room with friends («العب ويّا ربعك» makes
 * one with this phone as host, «انضم لغرفة» opens گعدة's Join sheet), a league
 * when the app has them, then the game's own part (`children`): the set-up and
 * the rules. Outside the app the rooms are shut.
 */
export function FrontDoor({ children }: { children?: ReactNode }) {
  const { me, inApp, tournaments } = useRealtime()
  const [busy, setBusy] = useState(false)
  const [friendsOnly, setFriendsOnly] = useState(false)
  const [line, setLine] = useState<{ text: string; refused: boolean } | null>(null)

  const enter = async (kind: 'create' | 'join') => {
    setBusy(true)
    setLine(kind === 'create' ? { text: 'دا نسوّي الغرفة…', refused: false } : null)
    try {
      const code = await realtime.enter(kind, friendsOnly ? 'friends' : 'private')
      setLine({ text: `الغرفة ${code} جاهزة.`, refused: false })
    } catch (e) {
      setBusy(false)
      const code = e instanceof Error ? e.message : ''
      setLine(code === 'cancelled' ? null : { text: roomWords(code), refused: true })
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="relative flex flex-col items-center gap-2 px-4 pt-3 pb-1 text-center">
        <Logo className="live w-60" />
        <div dir="ltr" className="flex justify-center -space-x-3">
          {CAST.map((look, i) => (
            <span key={look} className="size-12 animate-rise-in overflow-hidden rounded-full border-[2.5px] border-ink bg-paper shadow-sticker-sm" style={{ animationDelay: `${String(i * 70)}ms` }}>
              <Face look={look} mood={i === 2 ? 'sweat' : 'happy'} className="size-full" />
            </span>
          ))}
        </div>
        {me && <p className="font-display text-18 text-ink">{`هلا ${me.nickname}`}</p>}
        <p className="max-w-80 text-14 leading-relaxed text-ink-soft">{GAME.tagline}</p>
        <p className="text-12 text-ink-faint">{GAME.players}</p>
      </header>

      {inApp && (
        <section aria-labelledby="room-door" className="flex flex-col gap-3 rounded-card border-[2.5px] border-ink paper-grain p-4 shadow-sticker">
          <h2 id="room-door" className="font-display text-18 text-ink">
            ويّا ربعك
          </h2>
          <Button size="xl" disabled={busy} onClick={() => void enter('create')}>
            <Users />
            العب ويّا ربعك
          </Button>
          <Button size="lg" variant="paper" disabled={busy} onClick={() => void enter('join')}>
            <LogIn />
            انضم لغرفة
          </Button>
          <div className="flex min-h-11 items-center gap-3">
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
          {line && (
            <p role="status" aria-live="polite" className={cn('text-center text-14 font-semibold', line.refused ? 'text-pome' : 'text-mint-deep')}>
              {line.text}
            </p>
          )}
        </section>
      )}

      {inApp && tournaments && <TournamentDoor />}

      {children}

      {!inApp && <p className="text-center text-12 text-ink-faint">الغرف والبطولات تشتغل داخل تطبيق گعدة.</p>}
    </div>
  )
}
