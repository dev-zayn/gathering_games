// بقت وحدة! against the computer, on this phone alone: no room, no relay.
// The engine runs here as it runs on a host's phone; the player's seat is
// drawn from its view, exactly as a room's would be, and the computer seats
// make their moves from their own views (engine/games/giant-uno/bot.ts)
// after a person's pause. The engine's own clock still runs: the player's
// turn passes on its own after its time, and the next hand is dealt.

import { isRefusal, type Ctx } from '@engine/engine'
import { giantUno } from '@engine/games/giant-uno'
import { botStep, type BotStep } from '@engine/games/giant-uno/bot'
import type { State } from '@engine/games/giant-uno/rules'
import type { RoomView, UnoHouseRule, UnoOptions, UnoView } from '@shared/protocol'
import { seeded, shuffle } from '@shared/random'
import { BOT_NAMES } from '@/data/bot-names'

/** What the player picks before the deal. */
export interface SoloSetup {
  /** Computer players at the table. */
  bots: number
  /** 0: one hand; 200: hands until a total reaches it. */
  target: 0 | 200
  house: UnoHouseRule
}

export const SOLO_BOTS = { min: 1, max: 5 } as const
export const SOLO_TARGETS = [0, 200] as const

export interface Clock {
  now: () => number
  after: (fn: () => void, ms: number) => unknown
  cancel: (handle: unknown) => void
}

const REAL_CLOCK: Clock = {
  now: () => Date.now(),
  after: (fn, ms) => setTimeout(fn, ms),
  cancel: (handle) => {
    clearTimeout(handle as ReturnType<typeof setTimeout>)
  },
}

export interface SoloTableOptions {
  setup: SoloSetup
  /** The player: their seat's id and the name the table knows them by. */
  me: { id: string; name: string }
  /** The player's view, after every change. */
  show: (room: RoomView) => void
  /** The player's own move was refused, in Arabic. */
  refused: (message: string) => void
  /** A hand has just ended (the next one waits, or the game is over): the player's view of it, once a hand. */
  handOver?: (view: UnoView) => void
  clock?: Clock
  /** Who sits down, in order (tests); by default the names shuffled. */
  names?: readonly string[]
}

export class SoloTable {
  private state: State
  private readonly ids: string[]
  private readonly bots: string[]
  private readonly names: Record<string, string>
  private readonly everyone: ReadonlySet<string>
  private readonly clock: Clock
  /** Mixed into every seed: two games never roll alike. */
  private readonly salt = Math.random().toString(36).slice(2)
  private botTimer: unknown = null
  private wakeTimer: unknown = null
  private pausedAt: number | null = null
  private reported = 0
  private disposed = false
  /** A computer's move the engine refused (never expected): passed over until the game moves on, the clock covers it. */
  private readonly stuck = new Set<string>()
  private readonly o: SoloTableOptions

  constructor(o: SoloTableOptions) {
    this.o = o
    this.clock = o.clock ?? REAL_CLOCK
    const count = Math.min(SOLO_BOTS.max, Math.max(SOLO_BOTS.min, Math.round(o.setup.bots)))
    this.bots = Array.from({ length: count }, (_, i) => `cpu${String(i + 1)}`)
    this.ids = [o.me.id, ...this.bots]
    this.everyone = new Set(this.ids)
    // Nobody at the table shares the player's name: the winners are named.
    const pool = (o.names ?? shuffle(BOT_NAMES)).filter((n) => n !== o.me.name)
    this.names = { [o.me.id]: o.me.name }
    this.bots.forEach((id, i) => {
      this.names[id] = pool[i] ?? `كمبيوتر ${String(i + 1)}`
    })
    const options: UnoOptions = { target: o.setup.target, scoring: 'winner', house: o.setup.house }
    this.state = giantUno.start(this.ctx(), options)
  }

  /** The game as it stands (tests read it). */
  get current(): State {
    return this.state
  }

  /** Draws the first view and sets the computer going. */
  open(): void {
    this.update()
  }

  /** The player's move. */
  act(action: unknown): void {
    if (this.disposed) return
    const next = giantUno.act(this.state, this.ctx(), this.o.me.id, action)
    if (isRefusal(next)) {
      this.o.refused(next.error)
      return
    }
    this.state = next
    this.update()
  }

  /** The phone is put away: nobody moves, and the clock stands still. */
  pause(): void {
    if (this.disposed || this.pausedAt !== null) return
    this.pausedAt = this.clock.now()
    this.cancel()
  }

  resume(): void {
    if (this.disposed || this.pausedAt === null) return
    const away = this.clock.now() - this.pausedAt
    this.pausedAt = null
    if (this.state.phase !== 'over' && this.state.until > 0) this.state = { ...this.state, until: this.state.until + away }
    this.update()
  }

  dispose(): void {
    this.disposed = true
    this.cancel()
  }

  private ctx(): Ctx {
    return { ids: this.ids, names: this.names, connected: this.everyone, hostId: this.o.me.id, now: this.clock.now() }
  }

  private update(): void {
    if (this.disposed) return
    const ctx = this.ctx()
    this.state = giantUno.settle(this.state, ctx)
    const { view, yourTurn } = giantUno.view(this.state, ctx, this.o.me.id)
    const s = this.state
    if (s.result && (s.phase === 'between' || s.phase === 'over') && s.handNo !== this.reported) {
      this.reported = s.handNo
      this.o.handOver?.(view)
    }
    this.o.show({
      code: 'SOLO',
      game: 'giant-uno',
      you: this.o.me.id,
      hostId: this.o.me.id,
      players: this.ids.map((id) => ({ id, name: this.names[id] ?? '؟', connected: true })),
      stage: 'playing',
      view,
      yourTurn,
      now: ctx.now,
    })
    this.schedule()
  }

  private cancel(): void {
    if (this.botTimer !== null) this.clock.cancel(this.botTimer)
    if (this.wakeTimer !== null) this.clock.cancel(this.wakeTimer)
    this.botTimer = null
    this.wakeTimer = null
  }

  /** The engine's clock, and the computer move that comes soonest. */
  private schedule(): void {
    this.cancel()
    if (this.disposed || this.pausedAt !== null || this.state.phase === 'over') return
    const ctx = this.ctx()
    const at = giantUno.wakeAt?.(this.state) ?? null
    if (at !== null) {
      this.wakeTimer = this.clock.after(
        () => {
          this.wakeTimer = null
          this.tick()
        },
        Math.max(0, at - ctx.now),
      )
    }
    const next = this.nextStep(ctx)
    if (next) {
      this.botTimer = this.clock.after(() => {
        this.botTimer = null
        this.botMove(next.bot, next.step)
      }, next.step.wait)
    }
  }

  private tick(): void {
    if (!giantUno.wake) return
    this.state = giantUno.wake(this.state, this.ctx())
    this.update()
  }

  private seed(bot: string): string {
    return `${this.salt}:${bot}:${String(this.state.n)}`
  }

  private nextStep(ctx: Ctx): { bot: string; step: BotStep } | null {
    let best: { bot: string; step: BotStep } | null = null
    for (const bot of this.bots) {
      if (this.stuck.has(this.seed(bot))) continue
      const step = botStep(giantUno.view(this.state, ctx, bot).view, seeded(this.seed(bot)))
      if (step && (!best || step.wait < best.step.wait)) best = { bot, step }
    }
    return best
  }

  private botMove(bot: string, step: BotStep): void {
    if (this.disposed) return
    const next = giantUno.act(this.state, this.ctx(), bot, step.action)
    if (isRefusal(next)) {
      this.stuck.add(this.seed(bot))
      this.schedule()
      return
    }
    this.state = next
    this.update()
  }
}
