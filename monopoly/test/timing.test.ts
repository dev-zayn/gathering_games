import { describe, expect, test } from 'bun:test'
import { BOT_TURN_SPEED, paceOf } from '@shared/timing'

// How fast each event plays: the engine waits for it and the director plays to it.

describe('the pace of a computer\'s turn', () => {
  test('its dice are thrown at their own speed, so the numbers can be read', () => {
    expect(paceOf({ k: 'roll', who: 'bot:1', dice: [3, 4], doubles: false, streak: 0 }, true)).toBe(1)
    expect(paceOf({ k: 'jailTry', who: 'bot:1', dice: [3, 4], ok: false, tries: 1 }, true)).toBe(1)
  })

  test('its walk is hurried, a human\'s is not', () => {
    const walk = { k: 'move', who: 'bot:1', from: 0, to: 7, steps: 7, why: 'dice' } as const
    expect(paceOf(walk, true)).toBe(BOT_TURN_SPEED)
    expect(paceOf(walk, false)).toBe(1)
  })
})
