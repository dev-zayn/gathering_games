import { Hash, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CrownMark } from '@/features/monopoly/art/props'
import { SlabSheet } from '@/features/monopoly/sheets/SlabSheet'
import { realtime } from '@/lib/realtime/connection'
import { tournamentWords } from '../data/tournament-words'
import { useEntry } from '../hooks/use-entry'
import { EntryLine } from './EntryLine'

const WORDS = { done: (code: string) => `البطولة ${code} جاهزة.`, refused: tournamentWords }

/**
 * A tournament with friends: طابو seats two, so a knockout of duels works as well as a league.
 * «سوّي بطولة» opens گعدة's own sheet to make one (the format picked there), «انضم لبطولة بكود»
 * its sheet for a code; once in, the tournament's page takes this page's place.
 */
export function TournamentSheet({ onClose }: { onClose: () => void }) {
  const { busy, line, run } = useEntry()
  return (
    <SlabSheet title="بطولة العقار" bare onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pb-safe-2">
        <CrownMark className="size-20" />
        <p className="text-center text-14 leading-relaxed text-ink-soft">خروج المغلوب بمواجهات ثنائية، أو دوري بين ربعك. اللي يفوز هو أكبر ملّاك.</p>
        <Button size="xl" disabled={busy} className="w-full font-decree text-22 font-normal" onClick={() => void run(() => realtime.enterTournament('create'), WORDS)}>
          <Trophy />
          سوّي بطولة
        </Button>
        <Button
          size="lg"
          variant="outline"
          disabled={busy}
          className="w-full border-2 font-decree text-18 font-normal"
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
