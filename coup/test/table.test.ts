import { describe, expect, test } from 'bun:test'
import { ACTIONS, actionsIn } from '@shared/data/court'
import type { CoupView, RoomView } from '@shared/protocol'
import type { Member } from '@/lib/gathering/bridge'
import type { Post } from '@/lib/gathering/mailer'
import { Table } from '@/lib/gathering/table'
import type { Wire } from '@/lib/gathering/wire'

const ONE_GAME = { wins: 1, fifth: 'ambassador' }

// Whole games, as گعدة plays them: the host's phone runs the table, the
// other phones talk to it through a relay that keeps `to` messages to
// their one phone, as the platform's does.

class Phone {
  room: RoomView | null = null
  errors: string[] = []
  /** Everything the relay handed this phone. */
  heard: string[] = []
  readonly id: string
  private readonly host: () => Table
  constructor(id: string, host: () => Table) {
    this.id = id
    this.host = host
  }
  get view(): CoupView | null {
    return this.room?.view ?? null
  }
  hear(wire: Wire) {
    this.heard.push(JSON.stringify(wire))
    if (wire.k === 'view') this.see(wire.room)
    if (wire.k === 'error') this.errors.push(wire.message)
  }
  see(room: RoomView) {
    this.room = room
  }
  send(wire: Wire) {
    this.host().receive(this.id, wire)
  }
  act(action: unknown) {
    this.send({ k: 'act', action })
  }
  async until(check: (p: Phone) => boolean, ms = 3000) {
    const end = Date.now() + ms
    while (!check(this)) {
      if (Date.now() > end) throw new Error(`timeout on ${this.id}; view=${JSON.stringify(this.room?.view)}`)
      await new Promise((r) => setTimeout(r, 20))
    }
  }
}

function membersOf(n: number): Member[] {
  return Array.from({ length: n }, (_, seat) => ({
    id: `ply_${String(seat)}`,
    nickname: `P${String(seat)}`,
    role: seat === 0 ? 'host' : 'player',
    seat,
    connected: true,
  }))
}

function tableOf(n: number) {
  const members = membersOf(n)
  const phones: Phone[] = []
  const posts: { at: number; post: Post }[] = []
  const deliver = (post: Post) => {
    posts.push({ at: Date.now(), post })
    for (const p of phones) {
      if (p.id === members[0]?.id) continue
      if (post.to === null || post.to === p.id) p.hear(post.data as Wire)
    }
  }
  let host: Table | null = null
  const getHost = () => {
    if (!host) throw new Error('no host')
    return host
  }
  host = new Table({
    game: 'coup',
    code: 'K7M2QX',
    hostId: 'ply_0',
    members,
    deliver,
    local: (view) => {
      phones[0]?.see(view)
    },
    refused: (message) => {
      phones[0]?.errors.push(message)
    },
  })
  members.forEach((m) => phones.push(new Phone(m.id, getHost)))
  host.open()
  // The guests' pages come up and ask for their views.
  phones.slice(1).forEach((p) => {
    p.send({ k: 'sync' })
  })
  const [first, second] = phones
  if (!first || !second) throw new Error('no phones')
  return { phones, host: first, guest: second, table: host, posts }
}

/** One move by whichever phone the game waits on, picked from its own view. */
function playOne(phones: Phone[]): boolean {
  for (const p of phones) {
    const v = p.view
    if (!v) continue
    const me = v.seats.find((s) => s.you)
    if (v.phase === 'turn' && v.turn === p.id) {
      const rivals = v.seats.filter((s) => !s.out && !s.you)
      const action = v.mustCoup ? 'coup' : (me?.coins ?? 0) >= 7 ? 'coup' : actionsIn(v.options.fifth).includes('tax') && Math.random() < 0.5 ? 'tax' : 'aid'
      p.act({ type: 'declare', action, target: ACTIONS[action].targeted ? rivals[0]?.id : undefined })
      return true
    }
    if (v.canPass) {
      p.act(Math.random() < 0.2 && v.canChallenge ? { type: 'challenge' } : { type: 'pass' })
      return true
    }
    if (v.losing?.who === p.id) {
      p.act({ type: 'lose', card: v.hand[0]?.id })
      return true
    }
  }
  return false
}

describe('the table', () => {
  test('each phone gets its own seat; a guest cannot start', async () => {
    const { phones, guest, table } = tableOf(3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    expect(phones.map((p) => p.room?.you)).toEqual(['ply_0', 'ply_1', 'ply_2'])
    guest.send({ k: 'start', options: ONE_GAME })
    await guest.until((p) => p.errors.length > 0)
    expect(phones[0]?.room?.stage).toBe('lobby')
    table.dispose()
  })

  test('a whole game over the relay; no hand ever goes to another phone', async () => {
    const { phones, host, table, posts } = tableOf(4)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 4)))
    host.send({ k: 'start', options: ONE_GAME })
    await Promise.all(phones.map((p) => p.until((q) => q.view?.game === 'coup')))
    for (let i = 0; i < 3000 && host.view?.phase !== 'over'; i++) {
      if (!playOne(phones)) await new Promise((r) => setTimeout(r, 5))
      // Each phone holds its own cards: nobody else's ever reaches it.
      for (const p of phones) {
        const others = phones.filter((q) => q !== p).flatMap((q) => q.view?.hand.map((c) => c.id) ?? [])
        expect(p.view?.hand.some((c) => others.includes(c.id))).toBe(false)
      }
      // Every phone catches up with the host's table before the next move.
      const key = (v: CoupView | null) => JSON.stringify([v?.phase, v?.turn, v?.claim, v?.log[0]?.n, v?.losing])
      await Promise.all(phones.map((p) => p.until((q) => key(q.view) === key(host.view), 2000)))
    }
    expect(host.view?.phase).toBe('over')
    expect(phones.flatMap((p) => p.errors)).toEqual([])
    // Room-wide messages never carry a view.
    expect(posts.filter((p) => p.post.to === null).every((p) => (p.post.data as Wire).k !== 'view')).toBe(true)
    const scores = table.scores()
    expect(scores).toHaveLength(4)
    const best = [...(scores ?? [])].sort((a, b) => b.score - a.score)[0]
    expect(best?.player).toBe(host.view?.champion ?? '')
    table.dispose()
  }, 30_000)

  test('a host reload picks the game back up from its snapshot', () => {
    let saved: ConstructorParameters<typeof Table>[0]['restore'] = null
    const opts = {
      game: 'coup' as const,
      code: 'K7M2QX',
      hostId: 'ply_0',
      members: membersOf(3),
      deliver: () => undefined,
      local: () => undefined,
      refused: () => undefined,
      save: (s: NonNullable<typeof saved>) => {
        saved = s
      },
    }
    const first = new Table(opts)
    first.receive('ply_1', { k: 'sync' })
    first.receive('ply_2', { k: 'sync' })
    first.receive('ply_0', { k: 'start', options: ONE_GAME })
    first.dispose()
    const views: RoomView[] = []
    const again = new Table({ ...opts, restore: saved, local: (v) => views.push(v) })
    again.open()
    expect(again.playing).toBe(true)
    expect(views.at(-1)?.view?.hand).toHaveLength(2)
    expect(views.at(-1)?.view?.seats).toHaveLength(3)
    again.dispose()
  })

  test('the host keeps under the relay budget, the newest view winning', async () => {
    const { phones, host, guest, table, posts } = tableOf(3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    host.send({ k: 'start', options: ONE_GAME })
    await guest.until((q) => q.view?.game === 'coup')
    for (let i = 0; i < 60; i++) {
      guest.send({ k: 'sync' })
      guest.act({ type: 'keep', cards: [99] })
    }
    await guest.until((q) => q.errors.length > 0, 5000)
    for (const { at } of posts) {
      const inSecond = posts.filter((p) => p.at > at - 1000 && p.at <= at).length
      // A burst of 20, then 20 a second.
      expect(inSecond).toBeLessThanOrEqual(40)
    }
    table.dispose()
  })
})
