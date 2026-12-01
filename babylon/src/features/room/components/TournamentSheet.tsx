import { Hash, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Rosette } from '@/features/babylon/art/props'
import { SlabSheet } from '@/features/babylon/sheets/SlabSheet'
import { realtime } from '@/lib/realtime/connection'
import { tournamentWords } from '../data/tournament-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

const WORDS = { done: (code: string) => `البطولة ${code} جاهزة.`, refused: tournamentWords }

/**
 * A tournament with friends: each match is a race to Babylon, so a knockout or a league both work.
 * «سوّي بطولة» opens گعدة's own sheet to make one (the format picked there), «انضم لبطولة بكود»
 * its sheet for a code; once in, the tournament's page takes this page's place.
 */
export function TournamentSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  return (
    <SlabSheet title="بطولة بابل" bare onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-safe-2">
        <Rosette className="size-20" />
        <p className="text-center text-14 leading-relaxed text-ink-soft">خروج المغلوب أو دوري بين ربعك. كل مباراة سباق لبابل، واللي يوصل أبعد يتأهل.</p>
        <Button size="xl" disabled={busy} className="w-full font-decree text-22" onClick={() => void run(() => realtime.enterTournament('create'), WORDS)}>
          <Trophy />
          سوّي بطولة
        </Button>
        <Button
          size="lg"
          variant="outline"
          disabled={busy}
          className="w-full border-2 font-decree text-18"
          onClick={() => void run(() => realtime.enterTournament('join'), WORDS)}
        >
          <Hash />
          انضم لبطولة بكود
        </Button>
        <EntryLine line={line} />
      </div>
    </SlabSheet>
  )
}
