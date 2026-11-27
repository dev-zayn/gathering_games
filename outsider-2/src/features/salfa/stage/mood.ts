import type { Shown } from '@shared/shown'
import type { Mood } from '../art/faces/moods'

/** A seat's face, from what the table shows: who talks, who's thinking, who's caught. */
export function moodOf(s: Shown, id: string, right: boolean | null): Mood {
  if (s.outsider === id) {
    if (s.word !== null) return right ? 'happy' : 'sad'
    return s.accused === id ? 'sweat' : 'smug'
  }
  if (s.accused === id) return 'shock'
  if (s.phase === 'ask' && s.turn) {
    if (s.turn.asker === id) return s.turn.step === 'a' ? 'think' : 'talk'
    if (s.turn.target === id) return s.turn.step === 'a' ? 'talk' : 'think'
  }
  if (s.phase === 'vote') return s.voted[id] ? 'smug' : 'think'
  // The word is out: the insiders glad they caught them, or not.
  if (s.word !== null && s.outsider !== null) return s.accused === s.outsider ? 'happy' : 'sad'
  return 'calm'
}
