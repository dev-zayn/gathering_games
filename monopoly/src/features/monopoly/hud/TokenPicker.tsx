import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { TOKENS, TOKEN_IDS } from '@shared/data/tokens'
import type { MonopolyView } from '@shared/protocol'
import { Skyline } from '@/features/monopoly/art/props'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { realtime } from '@/lib/realtime/connection'
import { playerOf } from '../lib/players'
import { Fuse } from './Fuse'
import { TokenNiche } from './TokenNiche'

interface Props {
  view: MonopolyView
  me: string
  now: number
}

/** The character select, the whole screen: eight niches in the gate's glazed wall, your pick bouncing on a turning platform, the others' arriving as they choose. */
export function TokenPicker({ view, me, now }: Props) {
  const still = useReducedMotion()
  if (view.phase !== 'pick') return null
  const self = playerOf(view, me)
  const mine = self?.token ?? null
  const waiters = view.players.filter((p) => !p.token && p.id !== me)
  return (
    <section aria-label="اختار قطعتك" className="fixed inset-0 z-40 flex flex-col gap-2 palace-ground px-3 pt-safe-3 pb-safe-3">
      <header className="flex items-baseline justify-between gap-2">
        <h1 className="font-decree text-28 leading-tight text-gold-lit">شنو تلعب؟</h1>
        <p className="min-w-0 truncate text-12 text-ink-soft">{waiters.length > 0 ? `ننتظر ${waiters.map((p) => p.name).join('، ')}` : mine ? 'يلا، الكل جاهز!' : 'بس إنت باقي!'}</p>
      </header>

      <div className="relative flex min-h-36 flex-1 flex-col items-center justify-center gap-2">
        <Skyline className="absolute inset-x-0 bottom-0 w-full opacity-70" />
        <div className="relative grid place-items-center">
          <span aria-hidden className="absolute -bottom-5 grid h-14 w-40 place-items-center [@media(min-height:780px)]:h-18 [@media(min-height:780px)]:w-60">
            <span className="size-full rounded-[50%] border-6 border-dotted border-gold bg-velvet-raised shadow-court" />
          </span>
          <AnimatePresence mode="popLayout">
            {mine ? (
              <m.div
                key={mine}
                initial={still ? false : { y: -70, scale: 0.6, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: 20, scale: 0.7, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 460, damping: 12 }}
                className="live relative"
              >
                <TokenArt id={mine} className="size-28 drop-shadow-xl [@media(min-height:780px)]:size-44" />
              </m.div>
            ) : (
              <m.p key="none" exit={{ opacity: 0 }} className="relative flex size-28 animate-breathe items-center justify-center font-decree text-64 leading-none text-gold-lit [@media(min-height:780px)]:size-44">
                ؟
              </m.p>
            )}
          </AnimatePresence>
        </div>
        <div className="relative mt-5 text-center">
          <p className="font-decree text-20 leading-tight text-ink">{mine ? TOKENS[mine].name : 'اختار قطعتك'}</p>
          <p className="min-h-5 text-13 leading-tight text-ink-soft">{mine ? TOKENS[mine].line : 'كل لون يصير لون أملاكك'}</p>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-4 gap-1.5">
        {TOKEN_IDS.map((id, i) => {
          const owner = view.players.find((p) => p.token === id)
          return (
            <TokenNiche
              key={id}
              id={id}
              index={i}
              taker={owner ? { name: owner.name, you: owner.id === me } : null}
              disabled={!view.can.pick}
              onPick={() => {
                realtime.act({ type: 'pick', token: id })
              }}
            />
          )
        })}
      </div>
      <Fuse until={view.until} now={now} className="shrink-0" />
    </section>
  )
}
