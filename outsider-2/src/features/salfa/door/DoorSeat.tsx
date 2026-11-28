import { AnimatePresence, m } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Cushion, Mask } from '../art'
import { Face } from '../art/faces/Face'
import { FACE_LOOKS } from '../art/faces/looks'

interface Props {
  look: number
  /** The seat's place, for its card's moment in the deal. */
  index: number
  /** The hand on show: a new one turns the card over. */
  turn: number
  word: string
  outsider: boolean
}

/**
 * One cushion round the door's rug: the card dealt to it (the word, or «؟» for the one
 * outside the talk) and the face under it. The mask is one sticker flying from seat to
 * seat (`layoutId`), so it sits outside the face's round, never clipped by it.
 */
export function DoorSeat({ look, index, turn, word, outsider }: Props) {
  const l = FACE_LOOKS[look % FACE_LOOKS.length] ?? FACE_LOOKS[0]
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="flex h-9 items-end justify-center perspective-normal short:h-8">
        <AnimatePresence initial={false} mode="wait">
          <m.span
            key={turn}
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1, transition: { type: 'spring', stiffness: 420, damping: 22, delay: index * 0.06 } }}
            exit={{ rotateY: 90, opacity: 0, transition: { duration: 0.12, delay: index * 0.03 } }}
            className={cn(
              'grid h-full min-w-14 place-items-center rounded-control border-[2.5px] border-ink px-2 font-display text-16 leading-none shadow-sticker-sm short:text-15',
              outsider ? 'bg-pome text-28 text-paper short:text-24' : 'bg-paper text-mint-deep',
              index % 2 === 0 ? '-rotate-3' : 'rotate-3',
            )}
          >
            {outsider ? '؟' : word}
          </m.span>
        </AnimatePresence>
      </span>
      <span className="relative size-22 short:size-16">
        <Cushion color={l?.seat ?? '#f6b23a'} shade={l?.seatShade ?? '#c47f12'} className="absolute inset-0 size-full" />
        <span
          className={cn(
            'absolute top-1/2 left-1/2 size-[74%] -translate-1/2 overflow-hidden rounded-full border-[2.5px] border-ink bg-paper transition-colors duration-300',
            outsider && 'border-pome',
          )}
        >
          <Face look={look} mood={outsider ? 'sweat' : index % 2 === 0 ? 'smug' : 'happy'} className={cn('size-full', outsider && 'live')} />
        </span>
        {outsider && (
          <m.span layoutId="door-mask" className="absolute top-[36%] left-[29%] z-20 w-[42%]" transition={{ type: 'spring', stiffness: 190, damping: 20 }}>
            <Mask className="w-full" />
          </m.span>
        )}
      </span>
    </div>
  )
}
