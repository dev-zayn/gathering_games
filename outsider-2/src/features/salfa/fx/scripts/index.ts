import type { SalfaEvent } from '@shared/protocol'
import type { Run } from '../run'
import { aScript, askedScript, qScript, skipScript, turnScript } from './ask'
import { handScript, seenScript } from './deal'
import { guessedScript, guessOpenScript, overScript, pointsScript, unmaskScript, voidScript } from './reveal'
import { accusedScript, tallyScript, tieScript, voteOpenScript, votedScript } from './vote'

export type Script = (run: Run) => Promise<void>

/** The script playing an event. */
export function scriptFor(e: SalfaEvent): Script {
  switch (e.k) {
    case 'hand':
      return (r) => handScript(r, e)
    case 'seen':
      return (r) => seenScript(r)
    case 'turn':
      return (r) => turnScript(r, e)
    case 'asked':
      return (r) => askedScript(r, e)
    case 'q':
      return (r) => qScript(r, e)
    case 'a':
      return (r) => aScript(r, e)
    case 'skip':
      return (r) => skipScript(r, e)
    case 'voteOpen':
      return (r) => voteOpenScript(r, e)
    case 'voted':
      return (r) => votedScript(r)
    case 'tally':
      return (r) => tallyScript(r, e)
    case 'tie':
      return (r) => tieScript(r, e)
    case 'accused':
      return (r) => accusedScript(r, e)
    case 'unmask':
      return (r) => unmaskScript(r, e)
    case 'guessOpen':
      return (r) => guessOpenScript(r, e)
    case 'guessed':
      return (r) => guessedScript(r, e)
    case 'points':
      return (r) => pointsScript(r, e)
    case 'void':
      return (r) => voidScript(r, e)
    case 'over':
      return (r) => overScript(r)
  }
}
