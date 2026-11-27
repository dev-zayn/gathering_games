import { LIMITS } from '../../../shared/data/prompts'
import { saysTheWord } from '../../../shared/words'
import { candidates } from './flow'
import { dealt, ringSize, say, turnNow, type State } from './rules'
import { nextHand, nextTurn, openVote, settleGuess, skipTurn } from './vote'

// One phone's move, checked and made on the clone: an Arabic reason when it is
// refused, null when it was made. `tidy` runs after.

type Action = { type: string } & Record<string, unknown>

/** A typed line cleaned for the table: one line, no control characters, cut to fit. */
function clean(raw: unknown, max: number): string {
  if (typeof raw !== 'string') return ''
  // eslint-disable-next-line no-control-regex
  const flat = raw.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim()
  const letters = Array.from(new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment(flat), (g) => g.segment)
  return letters.slice(0, max).join('').trim()
}

/** An insider giving the word away is stopped; the one outside the talk is never told they hit it. */
function givesItAway(s: State, me: string, text: string): boolean {
  return me !== s.outsider && saysTheWord(text, s.secret)
}

export function perform(s: State, me: string, a: Action, isHost: boolean, here: readonly string[]): string | null {
  switch (a.type) {
    case 'seen':
      if (s.phase !== 'deal' || !dealt(s, me)) return null
      if (s.seen.includes(me)) return null
      s.seen.push(me)
      say(s, { k: 'seen', who: me })
      return null

    case 'asked': {
      const turn = turnNow(s)
      if (!turn || s.step !== 'talk') return 'مو وقت الأسئلة'
      if (turn[0] !== me && !isHost) return 'مو دورك'
      say(s, { k: 'asked', asker: turn[0], target: turn[1] })
      nextTurn(s)
      return null
    }

    case 'question': {
      const turn = turnNow(s)
      if (!turn || s.step !== 'q') return 'مو وقت السؤال'
      if (turn[0] !== me) return 'مو دورك تسأل'
      const text = clean(a.text, LIMITS.question)
      if (text.length < 2) return 'اكتب سؤالك'
      if (givesItAway(s, me, text)) return 'لا تكتب الكلمة نفسها! لمّح بس'
      s.thread.push({ asker: turn[0], target: turn[1], q: text, a: null })
      s.step = 'a'
      say(s, { k: 'q', asker: turn[0], target: turn[1], line: s.thread.length - 1 })
      return null
    }

    case 'answer': {
      const turn = turnNow(s)
      const line = s.thread[s.thread.length - 1]
      if (!turn || s.step !== 'a' || !line) return 'مو وقت الجواب'
      if (turn[1] !== me) return 'السؤال مو إلك'
      const text = clean(a.text, LIMITS.answer)
      if (text.length < 1) return 'اكتب جوابك'
      if (givesItAway(s, me, text)) return 'لا تكتب الكلمة نفسها! لمّح بس'
      line.a = text
      say(s, { k: 'a', asker: turn[0], target: turn[1], line: s.thread.length - 1 })
      nextTurn(s)
      return null
    }

    case 'skip': {
      if (!isHost) return 'بس صاحب الغرفة يعبّر الدور'
      const turn = turnNow(s)
      if (!turn) return null
      skipTurn(s, s.step === 'a' ? turn[1] : turn[0], 'host')
      return null
    }

    case 'callVote':
      if (!isHost) return 'بس صاحب الغرفة يبدأ التصويت'
      if (s.phase !== 'ask') return null
      if (s.t < ringSize(s)) return 'خلّوا كل واحد يسأل مرة أول'
      openVote(s, [], false)
      return null

    case 'vote': {
      if (s.phase !== 'vote') return 'التصويت مو مفتوح'
      if (!dealt(s, me)) return 'إنت مو بهالدور'
      const target = a.target
      if (typeof target !== 'string' || !candidates(s, me).includes(target)) return 'ما تگدر تصوّت على هذا'
      const first = !(me in s.votes)
      s.votes[me] = target
      if (first) say(s, { k: 'voted', who: me })
      return null
    }

    case 'guess':
      if (s.phase !== 'guess') return 'مو وقت الحزورة'
      if (me !== s.outsider) return 'بس اللي برا السالفة يحزر'
      if (typeof a.word !== 'string' || !s.choices.includes(a.word)) return 'اختار من الكلمات'
      settleGuess(s, a.word)
      return null

    case 'next':
      if (!isHost) return 'بس صاحب الغرفة يبدأ الدور الجاي'
      if (s.phase !== 'result') return null
      nextHand(s, here)
      return null

    default:
      return 'حركة مو معروفة'
  }
}
