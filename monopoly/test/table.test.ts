import { afterEach, describe, expect, test } from 'bun:test'
import { ENGINES } from '@engine/games'
import type { RoomView } from '@shared/protocol'
import type { Member } from '@/lib/gathering/bridge'
import { Table } from '@/lib/gathering/table'

// The engine in the host's table: a start with a computer seat, a move, the
// host's view, the scores, and the host's clock armed from `wakeAt`.

const MEMBERS: Member[] = [{ id: 'a', nickname: 'علي', role: 'host', seat: 0, connected: true }]

let open: Table | null = null

afterEach(() => {
  open?.dispose()
  open = null
})

function host(): { table: Table; last: () => RoomView | null; refused: string[] } {
  let view: RoomView | null = null
  const refused: string[] = []
  const table = new Table({
    game: 'monopoly',
    code: 'ABCD',
    hostId: 'a',
    members: MEMBERS,
    deliver: () => undefined,
    local: (v) => {
      view = v
    },
    refused: (m) => refused.push(m),
  })
  open = table
  table.open()
  return { table, last: () => view, refused }
}

describe('in the table', () => {
  test('a human and a computer player start, and a key works', () => {
    expect(ENGINES.monopoly.id).toBe('monopoly')
    const { table, last, refused } = host()
    table.receive('a', { k: 'start', options: { bots: 1 } })
    expect(refused).toEqual([])
    const v = last()
    expect(v?.stage).toBe('playing')
    expect(v?.view?.players.map((p) => p.id)).toEqual(['a', 'bot:1'])
    table.receive('a', { k: 'act', action: { type: 'pick', token: 'camel' } })
    expect(last()?.view?.players.find((p) => p.you)?.token).toBe('camel')
    table.receive('a', { k: 'act', action: { type: 'pick', token: 'camel' } })
    expect(refused).toEqual(['اخترت قطعتك خلاص'])
    expect(table.scores()?.map((r) => r.player)).toEqual(['a'])
  })

  test('alone with no computer player it waits', () => {
    const { table, refused } = host()
    table.receive('a', { k: 'start', options: {} })
    expect(refused).toHaveLength(1)
    expect(table.playing).toBe(false)
  })
})
