import { afterEach, describe, expect, test } from 'bun:test'
import { ENGINES } from '@engine/games'
import type { RoomView } from '@shared/protocol'
import type { Member } from '@/lib/gathering/bridge'
import type { Post } from '@/lib/gathering/mailer'
import { Table } from '@/lib/gathering/table'

// The engine in the host's table: the start waits for three pages, each phone
// is sent its own view (and only the insiders the word), a move, the scores.

const member = (id: string, nickname: string, seat: number): Member => ({ id, nickname, role: seat === 0 ? 'host' : 'player', seat, connected: true })
const MEMBERS: Member[] = [member('a', 'علي', 0), member('b', 'بشير', 1), member('c', 'جاسم', 2)]

let open: Table | null = null

afterEach(() => {
  open?.dispose()
  open = null
})

function host(members = MEMBERS) {
  let view: RoomView | null = null
  const refused: string[] = []
  const posts: Post[] = []
  const table = new Table({
    game: 'salfa',
    code: 'ABCD',
    hostId: 'a',
    members,
    deliver: (p) => posts.push(p),
    local: (v) => {
      view = v
    },
    refused: (m) => refused.push(m),
  })
  open = table
  table.open()
  return { table, last: () => view, refused, posts }
}

describe('in the table', () => {
  test('the start waits for three open pages', () => {
    const { table, refused } = host()
    table.receive('a', { k: 'start', options: {} })
    expect(refused).toEqual(['ننتظر 2 لاعبين بعد يفتحون اللعبة'])
    table.receive('b', { k: 'sync' })
    table.receive('a', { k: 'start', options: {} })
    expect(refused[1]).toBe('ننتظر لاعب واحد بعد يفتح اللعبة')
    expect(table.playing).toBe(false)
  })

  test('three pages: dealt, a move, and the scores', async () => {
    const { table, last, refused } = host()
    table.receive('b', { k: 'sync' })
    table.receive('c', { k: 'sync' })
    table.receive('a', { k: 'start', options: { mode: 'type' } })
    expect(refused).toEqual([])
    const v = last()?.view
    expect(v?.phase).toBe('deal')
    expect(v?.players.map((p) => p.id).toSorted()).toEqual(['a', 'b', 'c'])
    table.receive('a', { k: 'act', action: { type: 'seen' } })
    expect(last()?.view?.players.find((p) => p.you)?.seen).toBe(true)
    table.receive('a', { k: 'act', action: { type: 'vote', target: 'b' } })
    expect(refused).toEqual(['التصويت مو مفتوح'])
    expect(table.scores()?.map((r) => r.player).toSorted()).toEqual(['a', 'b', 'c'])
    expect(ENGINES.salfa.id).toBe('salfa')
    // The mailer paces the guests' views: give it a moment, then each guest has its own.
    await new Promise((r) => setTimeout(r, 300))
  })

  test('each guest is sent its own card, and the outsider never the word', async () => {
    const { table, posts } = host()
    table.receive('b', { k: 'sync' })
    table.receive('c', { k: 'sync' })
    table.receive('a', { k: 'start', options: {} })
    await new Promise((r) => setTimeout(r, 400))
    const views = posts.filter((p) => p.to && (p.data as { k?: string }).k === 'view').map((p) => (p.data as { room: RoomView }).room)
    const cards = new Map(views.map((r) => [r.you, r.view?.card]))
    const outside = [...cards.values()].filter((c) => c?.outside).length
    const truth = table as unknown as { state: { outsider: string; secret: { word: string } } }
    const insiders = [...cards.entries()].filter(([, c]) => c && !c.outside)
    expect(outside + insiders.length).toBe(2)
    for (const r of views) {
      if (r.you === truth.state.outsider) expect(JSON.stringify(r)).not.toContain(`"${truth.state.secret.word}"`)
    }
    // Nothing for the whole room carries a card.
    for (const p of posts.filter((x) => !x.to)) expect(JSON.stringify(p.data)).not.toContain('card')
  })
})
