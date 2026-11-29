import { describe, expect, test } from 'bun:test'
import type { RoomView } from '@shared/protocol'
import type { Member } from '@/lib/gathering/bridge'
import type { Post } from '@/lib/gathering/mailer'
import { Table } from '@/lib/gathering/table'
import type { Wire } from '@/lib/gathering/wire'

// Whole games, as گعدة plays them: the host's phone runs the table, the
// other phones talk to it through a relay that keeps `to` messages to
// their one phone, as the platform's does.

class Phone {
  room: RoomView | null = null
  errors: string[] = []
  /** Everything the relay handed this phone, to check no secret leaked. */
  heard: string[] = []
  turns: string[] = []
  readonly id: string
  private readonly host: () => Table
  constructor(id: string, host: () => Table) {
    this.id = id
    this.host = host
  }
  hear(wire: Wire) {
    this.heard.push(JSON.stringify(wire))
    if (wire.k === 'view') this.see(wire.room)
    if (wire.k === 'error') this.errors.push(wire.message)
  }
  see(room: RoomView) {
    if (room.yourTurn && room.yourTurn !== this.room?.yourTurn) this.turns.push(room.yourTurn)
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

function tableOf(game: RoomView['game'], n: number) {
  const members: Member[] = Array.from({ length: n }, (_, seat) => ({
    id: `ply_${String(seat)}`,
    nickname: `P${String(seat)}`,
    role: seat === 0 ? 'host' : 'player',
    seat,
    connected: true,
  }))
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
    game,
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
  // Every guest's page comes up and asks for its view.
  phones.slice(1).forEach((p) => {
    p.send({ k: 'sync' })
  })
  const [first] = phones
  if (!first) throw new Error('no phones')
  return { phones, host: first, table: host, posts, members }
}

describe('the table', () => {
  test('every phone gets its own view; a guest cannot start', async () => {
    const { phones, table } = tableOf('most-likely', 3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    expect(phones.map((p) => p.room?.you)).toEqual(['ply_0', 'ply_1', 'ply_2'])
    phones[1]?.send({ k: 'start', options: null })
    await phones[1]?.until((p) => p.errors.length > 0)
    expect(phones[0]?.room?.stage).toBe('lobby')
    table.dispose()
  })

  test('a phone whose page never opened is not dealt in', async () => {
    const { phones, host, table, members } = tableOf('most-likely', 4)
    // Seat 3's member is online, but its page never asked for a view.
    const late = new Table({
      game: 'most-likely',
      code: 'K7M2QX',
      hostId: 'ply_0',
      members,
      deliver: () => undefined,
      local: () => undefined,
      refused: () => undefined,
    })
    late.receive('ply_1', { k: 'sync' })
    late.receive('ply_0', { k: 'start', options: null })
    expect(late.scores()?.map((s) => s.player)).toEqual(['ply_0', 'ply_1'])
    late.dispose()
    await Promise.all(phones.map((p) => p.until((q) => q.room !== null)))
    host.send({ k: 'start', options: null })
    await host.until((p) => p.room?.stage === 'playing')
    expect(table.scores()).toHaveLength(4)
    table.dispose()
  })

  test('a host reload picks the round back up from its snapshot', () => {
    let saved: ConstructorParameters<typeof Table>[0]['restore'] = null
    const members: Member[] = [0, 1, 2].map((seat) => ({
      id: `ply_${String(seat)}`,
      nickname: `P${String(seat)}`,
      role: seat === 0 ? 'host' : 'player',
      seat,
      connected: true,
    }))
    const opts = {
      game: 'most-likely' as const,
      code: 'K7M2QX',
      hostId: 'ply_0',
      members,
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
    first.receive('ply_0', { k: 'start', options: null })
    first.receive('ply_1', { k: 'act', action: { type: 'vote', target: 'ply_2' } })
    first.dispose()
    const views: RoomView[] = []
    const again = new Table({ ...opts, restore: saved, local: (v) => views.push(v) })
    again.open()
    expect(again.playing).toBe(true)
    expect(views.at(-1)?.stage).toBe('playing')
    again.dispose()
  })

  test('the host keeps under the relay budget, the newest view winning', async () => {
    const { phones, host, table, posts } = tableOf('most-likely', 16)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 16)))
    host.send({ k: 'start', options: null })
    await Promise.all(phones.map((p) => p.until((q) => q.room?.view?.game === 'most-likely', 5000)))
    // Everyone votes at once: fifteen views per vote.
    for (const p of phones) p.act({ type: 'vote', target: p === host ? 'ply_1' : 'ply_0' })
    await Promise.all(phones.map((p) => p.until((q) => q.room?.view?.game === 'most-likely' && q.room.view.phase === 'reveal', 5000)))
    for (const { at } of posts) {
      const inSecond = posts.filter((p) => p.at > at - 1000 && p.at <= at).length
      // A burst of 20, then 20 a second.
      expect(inSecond).toBeLessThanOrEqual(40)
    }
    table.dispose()
  })
})

describe('منو أكثر واحد؟', () => {
  test('secret votes crown the most-pointed-at, and the crowns are the scores', async () => {
    const { phones, host, table } = tableOf('most-likely', 3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    host.send({ k: 'start', options: null })
    await Promise.all(phones.map((p) => p.until((q) => q.room?.view?.game === 'most-likely')))
    const [, b] = phones
    for (const p of phones) p.act({ type: 'vote', target: p === b ? host.room?.you : b?.room?.you })
    await host.until((p) => p.room?.view?.game === 'most-likely' && p.room.view.phase === 'reveal')
    const v = host.room?.view
    expect(v?.game === 'most-likely' && v.reveal?.crowned).toEqual(['P1'])
    expect(table.scores()).toEqual([
      { player: 'ply_0', score: 0 },
      { player: 'ply_1', score: 1 },
      { player: 'ply_2', score: 0 },
    ])
    table.dispose()
  })

  test('a round of five cards ends on the champion, and only the host turns a card', async () => {
    const { phones, host, table } = tableOf('most-likely', 3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    host.send({ k: 'start', options: { cards: 5 } })
    const view = (p: (typeof phones)[number]) => {
      const v = p.room?.view
      if (v?.game !== 'most-likely') throw new Error('no view')
      return v
    }
    await Promise.all(phones.map((p) => p.until((q) => q.room?.view?.game === 'most-likely')))
    expect(view(host).limit).toBe(5)
    const [, b] = phones
    for (let card = 1; card <= 5; card++) {
      await host.until((p) => view(p).card === card && view(p).phase === 'voting')
      for (const p of phones) p.act({ type: 'vote', target: p === b ? host.room?.you : b?.room?.you })
      await host.until((p) => view(p).phase === 'reveal')
      b?.act({ type: 'next' })
      await b?.until((p) => p.errors.length > 0)
      host.act({ type: 'next' })
    }
    await host.until((p) => view(p).phase === 'over')
    expect(view(host).card).toBe(5)
    expect(view(host).crowns[0]).toEqual({ name: 'P1', score: 5 })
    table.dispose()
  })

  test('the host\'s options are checked: an unknown count deals ten', async () => {
    const { phones, host, table } = tableOf('most-likely', 3)
    await Promise.all(phones.map((p) => p.until((q) => q.room?.players.length === 3)))
    host.send({ k: 'start', options: { cards: 7 } })
    await host.until((p) => p.room?.view?.game === 'most-likely')
    expect(host.room?.view?.limit).toBe(10)
    table.dispose()
  })
})
