import { describe, expect, test } from 'bun:test'
import { salfa } from '@engine/games/salfa'
import { circle } from '@engine/games/salfa/deal'
import { AWAY_MS, GUESS_MS, RESULT_MS, SEE_MS, TALK_MS, VOID_MS, VOTE_MS } from '@engine/games/salfa/rules'
import { isRefusal } from '@engine/engine'
import { CATEGORY_NAMES } from '@shared/data/categories'
import { saysTheWord } from '@shared/words'
import { setRandomSource } from '@shared/random'
import { act, askAll, ctxOf, kinds, later, promptFor, refusal, reseat, roomOf, seeAll, start, tick, viewOf, voteAll, T0 } from './helpers'

const FOUR = ['a', 'b', 'c', 'd']

/** The outsider and an insider of a fresh hand. */
const cast = (s: { outsider: string; ids: string[] }) => ({ out: s.outsider, ins: s.ids.filter((id) => id !== s.outsider) })

describe('the deal', () => {
  test('one is outside the talk, and only the insiders hold the word', () => {
    const s = start(FOUR)
    expect(s.phase).toBe('deal')
    expect(s.ids.toSorted()).toEqual(FOUR)
    expect(FOUR).toContain(s.outsider)
    expect(CATEGORY_NAMES).toContain(s.category)
    expect(s.choices).toContain(s.secret.word)
    expect(s.choices).toHaveLength(8)
    const { out, ins } = cast(s)
    expect(viewOf(s, out).card).toEqual({ outside: true })
    for (const id of ins) expect(viewOf(s, id).card).toEqual({ outside: false, word: s.secret.word, meaning: s.secret.meaning })
    // Nothing in the outsider's view carries the word.
    expect(JSON.stringify(viewOf(s, out))).not.toContain(`"${s.secret.word}"`)
    expect(promptFor(s, out)).toBe('شوف ورقتك بالسر')
  })

  test('a circle: everyone asks once and is asked once, the next seat on, then two on', () => {
    expect(circle(['a', 'b', 'c'], 1)).toEqual([
      ['a', 'b'],
      ['b', 'c'],
      ['c', 'a'],
    ])
    const two = circle(FOUR, 2)
    expect(two).toHaveLength(8)
    expect(two.slice(4)).toEqual([
      ['a', 'c'],
      ['b', 'd'],
      ['c', 'a'],
      ['d', 'b'],
    ])
  })

  test('the questions start once everyone here has looked', () => {
    let s = start(FOUR)
    s = act(s, 'a', { type: 'seen' })
    s = act(s, 'a', { type: 'seen' })
    expect(s.seen).toEqual(['a'])
    const before = s
    s = seeAll(s)
    expect(kinds(before, s)).toEqual(['seen', 'seen', 'seen', 'turn'])
    expect(s.phase).toBe('ask')
  })

  test('a phone gone does not hold up the look, and the clock starts the questions anyway', () => {
    let s = start(FOUR)
    const room = { ids: FOUR, connected: ['a', 'b', 'c'] }
    s = reseat(s, room)
    s = seeAll(s, room)
    expect(s.phase).toBe('ask')
    let t = start(FOUR)
    t = tick(t, roomOf(FOUR), t.until)
    expect(t.phase).toBe('ask')
    expect(t.until - t.busyUntil).toBeLessThanOrEqual(TALK_MS)
    expect(SEE_MS).toBeGreaterThan(10_000)
  })
})

describe('asking', () => {
  test('out loud: the asker or the host moves it on, nobody else', () => {
    let s = seeAll(start(FOUR))
    const turn = s.turns[0]
    if (!turn) throw new Error('no turn')
    const other = FOUR.find((id) => id !== turn[0] && id !== 'a') ?? 'b'
    expect(refusal(s, other, { type: 'asked' })).toBe('مو دورك')
    expect(promptFor(s, turn[0])).toContain('دورك: اسأل')
    s = act(s, turn[0], { type: 'asked' })
    expect(s.t).toBe(1)
    s = act(s, 'a', { type: 'asked' })
    expect(s.t).toBe(2)
  })

  test('typed: a question, then its answer; an insider may not type the word, the outsider is never told', () => {
    let s = seeAll(start(FOUR, { mode: 'type' }))
    const [asker, target] = s.turns[0] ?? ['', '']
    expect(refusal(s, asker, { type: 'answer', text: 'إي' })).toBe('مو وقت الجواب')
    expect(refusal(s, target, { type: 'question', text: 'شنو؟' })).toBe('مو دورك تسأل')
    if (asker !== s.outsider) expect(refusal(s, asker, { type: 'question', text: `هو ${s.secret.word}؟` })).toContain('لا تكتب الكلمة')
    s = act(s, asker, { type: 'question', text: '  تاكله   بالصبح؟\n' })
    expect(s.thread).toEqual([{ asker, target, q: 'تاكله بالصبح؟', a: null }])
    expect(s.step).toBe('a')
    expect(promptFor(s, target)).toContain('سألك')
    s = act(s, target, { type: 'answer', text: 'أحياناً'.repeat(20) })
    expect([...new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment(s.thread[0]?.a ?? '')]).toHaveLength(40)
    expect(s.t).toBe(1)
    // The one outside the talk types whatever they like.
    let o = seeAll(start(FOUR, { mode: 'type' }))
    while (o.turns[o.t]?.[0] !== o.outsider) {
      const [q, r] = o.turns[o.t] ?? ['', '']
      o = act(o, q, { type: 'question', text: 'سؤال' })
      o = act(o, r, { type: 'answer', text: 'جواب' })
    }
    o = act(o, o.outsider, { type: 'question', text: `${o.secret.word}؟` })
    expect(o.step).toBe('a')
  })

  test('a turn whose clock runs out goes by; so does one whose phone has gone', () => {
    let s = seeAll(start(FOUR))
    const [asker] = s.turns[0] ?? ['']
    const before = s
    s = tick(s, roomOf(FOUR), s.until)
    expect(kinds(before, s)).toEqual(['skip', 'turn'])
    const [next] = s.turns[1] ?? ['']
    expect(next).not.toBe(asker)
    const room = { ids: FOUR, connected: FOUR.filter((id) => id !== next) }
    s = reseat(s, room)
    expect(s.t).toBe(1)
    s = tick(s, room, later(s) + AWAY_MS)
    expect(s.t).toBe(2)
  })

  test('the host calls the vote early only after everyone has asked once', () => {
    let s = seeAll(start(FOUR, { rings: 2 }))
    expect(refusal(s, 'a', { type: 'callVote' })).toBe('خلّوا كل واحد يسأل مرة أول')
    for (let i = 0; i < 4; i++) s = act(s, s.turns[s.t]?.[0] ?? '', { type: 'asked' })
    expect(viewOf(s, 'a').can.callVote).toBe(true)
    expect(refusal(s, 'b', { type: 'callVote' })).toBe('بس صاحب الغرفة يبدأ التصويت')
    s = act(s, 'a', { type: 'callVote' })
    expect(s.phase).toBe('vote')
  })
})

describe('the vote and the guess', () => {
  test('caught, and the word guessed: the sharp insiders a point each, the outsider one', () => {
    let s = askAll(seeAll(start(FOUR)))
    expect(s.phase).toBe('vote')
    const { out, ins } = cast(s)
    expect(refusal(s, out, { type: 'vote', target: out })).toBe('ما تگدر تصوّت على هذا')
    const dumb = ins[0] ?? ''
    // Two on the outsider, one each on two insiders.
    s = voteAll(s, (voter) => (voter === dumb ? (ins[2] ?? '') : voter === out ? (ins[1] ?? '') : out))
    expect(s.phase).toBe('guess')
    expect(s.caught).toBe(true)
    expect(viewOf(s, ins[0] ?? '').outsider).toBe(out)
    expect(promptFor(s, out)).toBe('انكشفت! آخر فرصة: احزر السالفة')
    s = act(s, out, { type: 'guess', word: s.secret.word })
    expect(s.phase).toBe('result')
    for (const id of ins) expect(s.scores[id]).toBe(id === dumb ? 0 : 1)
    expect(s.scores[out]).toBe(1)
    expect(viewOf(s, out).word).toBe(s.secret.word)
  })

  test('not caught: two for getting away, one more for the word', () => {
    let s = askAll(seeAll(start(FOUR)))
    const { out, ins } = cast(s)
    const patsy = ins[0] ?? ''
    s = voteAll(s, (voter, can) => (voter === patsy ? (can.find((c) => c !== out) ?? '') : patsy))
    expect(s.accused).toBe(patsy)
    expect(s.caught).toBe(false)
    const wrong = s.choices.find((w) => w !== s.secret.word) ?? ''
    s = act(s, out, { type: 'guess', word: wrong })
    expect(s.scores[out]).toBe(2)
    expect(s.stats[patsy]?.framed).toBeGreaterThan(0)
  })

  test('a tie goes to a runoff between the tied; a second tie lets the outsider go', () => {
    setRandomSource(() => 0)
    try {
      let s = askAll(seeAll(start(FOUR)))
      const { out, ins } = cast(s)
      const [x = '', y = ''] = ins
      // Two each on x and y.
      const firsts: Record<string, string> = {}
      for (const id of s.ids) firsts[id] = id === x || id === out ? y : x
      s = voteAll(s, (voter) => firsts[voter] ?? '')
      expect(s.phase).toBe('vote')
      expect(s.runoff).toBe(true)
      expect(s.among.toSorted()).toEqual([x, y].toSorted())
      expect(refusal(s, x, { type: 'vote', target: out })).toBe('ما تگدر تصوّت على هذا')
      expect(promptFor(s, out)).toBe('تعادل! صوّت مرة ثانية')
      s = voteAll(s, (voter) => firsts[voter] ?? '')
      expect(s.phase).toBe('guess')
      expect(s.accused).toBe(null)
      expect(s.caught).toBe(false)
    } finally {
      setRandomSource(null)
    }
  })

  test('the clocks: the vote closes, the guess passes, the next hand is dealt', () => {
    let s = askAll(seeAll(start(FOUR)))
    expect(s.until - Math.max(s.now, s.busyUntil)).toBeLessThanOrEqual(VOTE_MS)
    s = tick(s, roomOf(FOUR), s.until)
    expect(s.phase).toBe('guess')
    expect(s.accused).toBe(null)
    expect(s.until - s.busyUntil).toBeLessThanOrEqual(GUESS_MS)
    s = tick(s, roomOf(FOUR), s.until)
    expect(s.phase).toBe('result')
    expect(s.guess).toEqual({ pick: null, right: false })
    expect(s.until - s.busyUntil).toBeLessThanOrEqual(RESULT_MS)
    const out = s.outsider
    s = tick(s, roomOf(FOUR), s.until)
    expect(s.phase).toBe('deal')
    expect(s.hand).toBe(2)
    // Everyone goes outside the talk before anyone goes twice.
    expect(s.outsider).not.toBe(out)
  })
})

describe('the game', () => {
  test('«one each»: every player outside the talk once, then the end', () => {
    let s = start(FOUR, { hands: 0 })
    expect(s.hands).toBe(4)
    const outs: string[] = []
    for (let h = 0; h < 4; h++) {
      outs.push(s.outsider)
      s = askAll(seeAll(s))
      s = tick(s, roomOf(FOUR), s.until)
      s = act(s, s.outsider, { type: 'guess', word: s.choices[0] ?? '' })
      s = act(s, 'a', { type: 'next' })
    }
    expect(outs.toSorted()).toEqual(FOUR)
    expect(s.phase).toBe('over')
    expect(viewOf(s, 'b').stats).not.toBe(null)
    expect(salfa.scores(s).map((r) => r.player).toSorted()).toEqual(FOUR)
  })

  test('a player who comes in is dealt into the next hand; a host gone can’t be replaced mid-hand', () => {
    let s = start(['a', 'b', 'c'], { hands: 3 })
    const room = roomOf(['a', 'b', 'c', 'e'])
    expect(viewOf(s, 'e', room).card).toBe(null)
    expect(refusal(s, 'e', { type: 'vote', target: 'a' }, room)).toBe('التصويت مو مفتوح')
    s = askAll(seeAll(s))
    s = tick(s, room, s.until)
    s = tick(s, room, s.until)
    s = act(s, 'a', { type: 'next' }, room)
    expect(s.ids.toSorted()).toEqual(['a', 'b', 'c', 'e'])
    expect(s.looks.e).toBe(3)
    expect(viewOf(s, 'e', room).card).not.toBe(null)
  })

  test('the outsider gone too long ends the hand without points', () => {
    let s = seeAll(start(FOUR))
    const out = s.outsider
    const room = { ids: FOUR, connected: FOUR.filter((id) => id !== out) }
    s = reseat(s, room)
    const before = s
    s = tick(s, room, later(s) + VOID_MS)
    expect(kinds(before, s)).toContain('void')
    expect(s.phase).toBe('result')
    expect(Object.values(s.scores).every((n) => n === 0)).toBe(true)
  })

  test('fewer than three left: the game is over at the next deal', () => {
    let s = askAll(seeAll(start(['a', 'b', 'c'])))
    s = tick(s, roomOf(['a', 'b', 'c']), s.until)
    s = tick(s, roomOf(['a', 'b', 'c']), s.until)
    s = act(s, 'a', { type: 'next' }, { ids: ['a', 'b', 'c'], connected: ['a', 'b'] })
    expect(s.phase).toBe('over')
  })

  test('the options: a category needs words, nothing switched on is refused, the group’s own travel', () => {
    expect(isRefusal(salfa.options({ enabled: ['مو موجودة'] }))).toBe(true)
    const custom = { 'مصطلحات الشلة': ['اريل = قاسم', 'حبار = سجاد', 'لفيشة = رياض', 'كرايب'], قليلة: ['وحدة'] }
    const o = salfa.options({ enabled: ['مصطلحات الشلة', 'قليلة'], custom, mode: 'type', hands: 5, rings: 2 })
    expect(o).toEqual({ enabled: ['مصطلحات الشلة'], custom: { 'مصطلحات الشلة': custom['مصطلحات الشلة'], قليلة: ['وحدة'] }, mode: 'type', hands: 5, rings: 2 })
    expect(isRefusal(salfa.options({ hands: 4 }))).toBe(true)
    const s = start(FOUR, { enabled: ['مصطلحات الشلة'], custom })
    const ins = s.ids.find((id) => id !== s.outsider) ?? ''
    const card = viewOf(s, ins).card
    expect(card && !card.outside && ['اريل', 'حبار', 'لفيشة', 'كرايب'].includes(card.word)).toBe(true)
  })

  test('the word, said loosely, is still the word', () => {
    expect(saysTheWord('هي الدولمه صح؟', { word: 'دولمة', meaning: '' })).toBe(true)
    expect(saysTheWord('اكو كبه؟', { word: 'كبة', meaning: '' })).toBe(true)
    expect(saysTheWord('تحب گيتار', { word: 'كيتار', meaning: '' })).toBe(true)
    expect(saysTheWord('قاسم يعرفه', { word: 'اريل', meaning: 'قاسم' })).toBe(true)
    expect(saysTheWord('مدولم؟', { word: 'دولمة', meaning: '' })).toBe(false)
    expect(saysTheWord('العراق حلو', { word: 'العراق', meaning: '' })).toBe(true)
    expect(saysTheWord('عراق', { word: 'العراق', meaning: '' })).toBe(true)
  })

  test('twelve phones, typed, twice round, every line full: the view stays well under the relay’s frame', () => {
    const ids = 'abcdefghijkl'.split('')
    let s = seeAll(start(ids, { mode: 'type', rings: 2 }))
    const long = 'ب'.repeat(200)
    while (s.phase === 'ask') {
      const [q, r] = s.turns[s.t] ?? ['', '']
      s = act(s, q, { type: 'question', text: long })
      s = act(s, r, { type: 'answer', text: long })
    }
    s = voteAll(s, (_, can) => can[0] ?? '')
    const size = new TextEncoder().encode(JSON.stringify({ k: 'view', room: { view: viewOf(s, 'a') } })).length
    expect(size).toBeLessThan(13_000)
    expect(ctxOf(ids, T0).ids).toHaveLength(12)
  })
})
