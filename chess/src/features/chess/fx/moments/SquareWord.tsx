import { m } from 'framer-motion'

interface Props {
  text: string
  /** The square's box on screen (viewport px). */
  x: number
  y: number
  size: number
  tone: 'check' | 'brass'
}

/** A word that pops off a square and rises: «كش!» off a king, «وزير!» off a crowned pawn. */
export function SquareWord({ text, x, y, size, tone }: Props) {
  return (
    <m.div
      className="absolute flex justify-center"
      style={{ left: x - size, top: y - size * 0.55, width: size * 3 }}
      initial={{ opacity: 0, y: 10, scale: 0.6 }}
      animate={{ opacity: [0, 1, 1, 0], y: [10, -6, -14, -26], scale: [0.6, 1.15, 1, 1] }}
      transition={{ duration: 1.1, times: [0, 0.2, 0.7, 1], ease: 'easeOut' }}
    >
      <span
        dir="rtl"
        className={
          tone === 'check'
            ? 'rounded-full border-2 border-crimson-deep crimson-face px-3 pb-0.5 font-decree text-20 text-white shadow-key'
            : 'rounded-full border-2 border-gold-deep gold-face px-3 pb-0.5 font-decree text-18 text-gold-ink shadow-key'
        }
      >
        {text}
      </span>
    </m.div>
  )
}
