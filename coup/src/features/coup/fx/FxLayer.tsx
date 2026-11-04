import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { CoupLine } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { fxStore, useLiveFx } from './fx-store'
import { Flight } from './Flight'
import { Glow } from './Glow'
import { planFor, type Box } from './plan'
import { SeatMark } from './SeatMark'
import { Stamp } from './Stamp'

interface Props {
  log: CoupLine[]
  me: string
}

/** The longest a batch of lines waits for the one before to finish. */
const MAX_WAIT = 900

const QUAKE: Keyframe[] = [
  { transform: 'translate(0, 0)' },
  { transform: 'translate(-9px, 4px) rotate(-0.6deg)' },
  { transform: 'translate(8px, -5px) rotate(0.5deg)' },
  { transform: 'translate(-6px, 3px)' },
  { transform: 'translate(4px, -2px)' },
  { transform: 'translate(0, 0)' },
]
const SHAKE: Keyframe[] = [
  { transform: 'translateX(0)' },
  { transform: 'translateX(-6px)' },
  { transform: 'translateX(5px)' },
  { transform: 'translateX(-2px)' },
  { transform: 'translateX(0)' },
]

function locate(key: string): Box | null {
  const el = document.querySelector(`[data-fx="${key}"]`)
  if (!el) return null
  const r = el.getBoundingClientRect()
  return { x: r.left, y: r.top, w: r.width, h: r.height }
}

/**
 * The table's theatre: every new line of its talk played as it lands, one
 * after another (coins flying, stamps, a blade), with its sounds and the
 * hall shaking for a coup. Lines already said when the page opens are not
 * replayed, but a deal just made is.
 */
export function FxLayer({ log, me }: Props) {
  const live = useLiveFx()
  const still = useReducedMotion()
  const seen = useRef<number | null>(null)
  const busyUntil = useRef(0)

  useEffect(() => {
    const newest = log[0]?.n ?? 0
    seen.current ??= log[0]?.e.k === 'deal' ? newest - 1 : newest
    const last = seen.current
    const fresh = log.filter((l) => l.n > last).sort((a, b) => a.n - b.n)
    if (fresh.length === 0) return
    seen.current = newest
    // Out of sight, nothing plays: back on screen, the table is as it is, not a backlog of theatre.
    if (document.hidden) return
    // A batch that lands while the last one still plays waits its turn, but never long: the table moves on.
    let t = Math.min(MAX_WAIT, Math.max(0, busyUntil.current - performance.now()))
    for (const line of fresh) {
      const plan = planFor(line, me, locate)
      const start = t
      fxStore.add(plan.fx.filter((fx) => !(still && fx.k === 'fly')).map((fx) => ({ ...fx, delay: fx.delay + start })))
      for (const [play, at] of plan.sounds) window.setTimeout(play, start + at)
      const quake = plan.quake
      if (quake && !still) {
        window.setTimeout(() => {
          document.querySelector('[data-fx="table"]')?.animate(quake.hard ? QUAKE : SHAKE, { duration: quake.hard ? 620 : 420, easing: 'ease-out' })
          if (quake.hard || line.tone === 'hit') haptic('long')
        }, start + quake.at)
      }
      t += plan.hold
    }
    busyUntil.current = performance.now() + t
  }, [log, me, still])

  useEffect(
    () => () => {
      fxStore.clear()
    },
    [],
  )

  return (
    <div aria-hidden dir="ltr" className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
      {live.map(({ id, fx }) => {
        const done = () => {
          fxStore.remove(id)
        }
        switch (fx.k) {
          case 'fly':
            return <Flight key={id} what={fx.what} from={fx.from} to={fx.to} delay={fx.delay} onDone={done} />
          case 'stamp':
            return <Stamp key={id} text={fx.text} sub={fx.sub} role={fx.role} tone={fx.tone} delay={fx.delay} onDone={done} />
          case 'slash':
          case 'hurt':
          case 'peek':
            return <SeatMark key={id} kind={fx.k} at={fx.at} delay={fx.delay} onDone={done} />
          case 'flash':
            return <Glow key={id} kind="flash" tone={fx.tone} delay={fx.delay} onDone={done} />
          case 'float':
            return <Glow key={id} kind="float" at={fx.at} text={fx.text} gain={fx.gain} delay={fx.delay} onDone={done} />
        }
      })}
    </div>
  )
}
