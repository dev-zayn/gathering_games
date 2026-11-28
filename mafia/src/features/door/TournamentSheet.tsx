import { Hash, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EntryLine } from '@/features/room/components/EntryLine'
import { tournamentWords } from '@/features/room/data/tournament-words'
import { useEntry } from '@/features/room/hooks/use-entry'
import { realtime } from '@/lib/realtime/connection'
import { Emoji } from './Emoji'
import { GameSheet } from './GameSheet'

const WORDS = { done: (code: string) => `البطولة ${code} جاهزة.`, refused: tournamentWords }

/**
 * A league of this game with friends (it seats five or more, too many for a
 * knockout's duels): «سوّي دوري» opens گعدة's own sheet, «انضم لبطولة بكود»
 * its sheet for a code; once in, the tournament's page takes this page's place.
 */
export function TournamentSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  return (
    <GameSheet title="دوري الربع" description="سوّي دوري أو انضم لبطولة" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-2">
        <Emoji glyph="🏆" className="text-64" />
        <p className="text-center text-15 leading-relaxed text-ink-soft">كم جولة بنفس الشلة. كل جولة يفوز بيها فريق، وكل واحد بفريقه الفائز ياخذ نقطة. اللي يجمع أكثر ياخذ اللقب.</p>
        <Button size="xl" disabled={busy} className="w-full" onClick={() => void run(() => realtime.enterTournament('create'), WORDS)}>
          <Trophy />
          سوّي دوري
        </Button>
        <Button size="lg" variant="paper" disabled={busy} className="w-full" onClick={() => void run(() => realtime.enterTournament('join'), WORDS)}>
          <Hash />
          انضم لبطولة بكود
        </Button>
        <EntryLine line={line} />
      </div>
    </GameSheet>
  )
}
