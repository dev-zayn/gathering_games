import { Hash, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Crown } from '@/features/salfa/art'
import { PaperSheet } from '@/features/salfa/sheets/PaperSheet'
import { realtime } from '@/lib/realtime/connection'
import { tournamentWords } from '../data/tournament-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

const WORDS = { done: (code: string) => `البطولة ${code} جاهزة.`, refused: tournamentWords }

/**
 * A league of this game with friends (it seats too many for a knockout's duels). «سوّي دوري»
 * opens گعدة's own sheet to make one, «انضم لبطولة بكود» its sheet for a code; once in, the
 * tournament's page takes this page's place.
 */
export function TournamentSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  return (
    <PaperSheet title="دوري الشلة" description="سوّي دوري أو انضم لبطولة" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-2">
        <Crown className="size-20" />
        <p className="text-center text-14 leading-relaxed text-ink-soft">كم جولة بنفس الربع، كل جولة بنقاطها، واللي يجمع أكثر ياخذ اللقب.</p>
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
    </PaperSheet>
  )
}
