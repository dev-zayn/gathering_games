import { PLAYER_LIMITS } from '../../../shared/games'
import { pick, shuffle } from '../../../shared/random'
import { allCategories, secretsOf } from '../../../shared/words'
import { blankStats, CHOICES, say, type State } from './rules'

// A hand: who is dealt in, who is outside the talk, the category and its word,
// the eight words of the last guess, and the circle of questions.

const LOOKS = 12

/** A face for every seat, kept for the whole game: the first free one. */
function seat(s: State, id: string): void {
  if (s.seats.includes(id)) return
  s.seats.push(id)
  const taken = new Set(Object.values(s.looks))
  let look = s.seats.length - 1
  for (let i = 0; i < LOOKS; i++) {
    if (!taken.has(i)) {
      look = i
      break
    }
  }
  s.looks[id] = look % LOOKS
  s.scores[id] ??= 0
  s.stats[id] ??= blankStats()
}

/** Who goes outside the talk: the queue's next who is here, the queue refilled when it runs dry. */
function nextOutsider(s: State, ids: readonly string[]): string {
  for (;;) {
    const at = s.queue.findIndex((id) => ids.includes(id))
    if (at >= 0) {
      const [id] = s.queue.splice(at, 1)
      if (id !== undefined) return id
    }
    s.queue = shuffle(ids)
  }
}

/** A category for the hand: never the last one twice running when there's another. */
function nextCategory(s: State): string {
  const enabled = s.options.enabled
  const fresh = enabled.filter((c) => c !== s.category)
  return pick(fresh.length > 0 ? fresh : enabled)
}

/** Each asks the one `ring` seats on: the next first, then the one after. */
export function circle(ids: readonly string[], rings: number): [string, string][] {
  const out: [string, string][] = []
  for (let r = 1; r <= rings; r++) {
    for (let i = 0; i < ids.length; i++) {
      const asker = ids[i]
      const target = ids[(i + r) % ids.length]
      if (asker !== undefined && target !== undefined && asker !== target) out.push([asker, target])
    }
  }
  return out
}

/** Deals the next hand to `here` (everyone at the table with their page up), or ends the game. */
export function deal(s: State, here: readonly string[]): void {
  const { max } = PLAYER_LIMITS.salfa
  const ids = shuffle(here).slice(0, max)
  if (ids.length < PLAYER_LIMITS.salfa.min || (s.hand >= s.hands && s.hand > 0)) {
    s.phase = 'over'
    say(s, { k: 'over' })
    return
  }
  // Faces go out in the room's order (the lobby showed them so), not the shuffled order of play.
  for (const id of here) if (ids.includes(id)) seat(s, id)
  const lines = allCategories(s.options.custom)
  const category = nextCategory(s)
  const secrets = secretsOf(lines[category])
  const used = s.used[category] ?? []
  const fresh = secrets.filter((x) => !used.includes(x.word))
  const secret = pick(fresh.length > 0 ? fresh : secrets)
  s.used[category] = fresh.length > 0 ? [...used, secret.word] : [secret.word]
  const decoys = shuffle(secrets.map((x) => x.word).filter((w) => w !== secret.word)).slice(0, CHOICES - 1)

  s.hand += 1
  s.ids = ids
  s.phase = 'deal'
  s.category = category
  s.secret = secret
  s.outsider = nextOutsider(s, ids)
  s.choices = shuffle([secret.word, ...decoys])
  s.seen = []
  s.turns = circle(ids, s.options.rings)
  s.t = 0
  s.step = s.options.mode === 'type' ? 'q' : 'talk'
  s.thread = []
  s.votes = {}
  s.among = []
  s.runoff = false
  s.tally = null
  s.accused = null
  s.caught = null
  s.unmasked = false
  s.guess = null
  s.gains = null
  s.away = {}
  say(s, { k: 'hand', hand: s.hand, of: s.hands, category, ids: [...ids] })
}

