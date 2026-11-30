import { m } from 'framer-motion'
import type { Side } from '@shared/chess/types'
import { PieceArt } from '../../art/pieces'

interface Props {
  white: string
  black: string
}

function Plate({ side, name, from }: { side: Side; name: string; from: number }) {
  return (
    <m.div
      initial={{ x: from, opacity: 0 }}
      animate={{ x: [from, 0, 0, -from * 0.3], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.4, times: [0, 0.22, 0.8, 1], ease: 'easeOut' }}
      className="flex w-36 flex-col items-center gap-1"
    >
      <PieceArt type="k" color={side} className="size-24 drop-shadow-lg" />
      <span className="max-w-full truncate rounded-full border-2 border-gold-deep wood-face px-3 pb-0.5 font-decree text-18 text-ink shadow-key">{name}</span>
    </m.div>
  )
}

/** The pieces set out: the two kings face each other, a name under each, «ضد» between them. */
export function VersusCard({ white, black }: Props) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-palace/40">
      <div className="flex items-center gap-2">
        <Plate side="w" name={white} from={-160} />
        <m.span
          dir="rtl"
          initial={{ scale: 2.4, opacity: 0, rotate: -12 }}
          animate={{ scale: [2.4, 1, 1, 0.8], opacity: [0, 1, 1, 0], rotate: [-12, -4, -4, -4] }}
          transition={{ duration: 1.4, times: [0, 0.25, 0.8, 1] }}
          className="font-decree text-40 text-gold-lit drop-shadow-lg"
        >
          ضد
        </m.span>
        <Plate side="b" name={black} from={160} />
      </div>
    </div>
  )
}
