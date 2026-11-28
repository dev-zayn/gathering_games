import { Hash, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EntryLine } from '@/features/room/components/EntryLine'
import { tournamentWords } from '@/features/room/data/tournament-words'
import { useEntry } from '@/features/room/hooks/use-entry'
import { realtime } from '@/lib/realtime/connection'
import { GameSheet } from './GameSheet'
import { Emoji } from './Emoji'

const WORDS = { done: (code: string) => `البطولة ${code} جاهزة.`, refused: tournamentWords }

/**
 * A tournament of this game with friends: لگطها seats two, so a knockout of
 * duels works as well as a league round one table. «سوّي بطولة» opens گعدة's own
 * sheet (the format picked there), «انضم لبطولة بكود» its sheet for a code; once
 * in, the tournament's page takes this page's place.
 */
export function TournamentSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  return (
    <GameSheet title="بطولة الربع" description="سوّي بطولة أو انضم لبطولة" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-2">
        <Emoji glyph="👑" className="text-64" />
        <p className="text-center text-15 leading-relaxed text-ink-soft">
          خروج المغلوب بمواجهات ثنائية، أو دوري على طاولة وحدة. اللي يفوز ياخذ اللقب.
        </p>
        <Button size="xl" disabled={busy} className="w-full" onClick={() => void run(() => realtime.enterTournament('create'), WORDS)}>
          <Trophy />
          سوّي بطولة
        </Button>
        <Button size="lg" variant="outline" disabled={busy} className="w-full" onClick={() => void run(() => realtime.enterTournament('join'), WORDS)}>
          <Hash />
          انضم لبطولة بكود
        </Button>
        <EntryLine line={line} />
      </div>
    </GameSheet>
  )
}
