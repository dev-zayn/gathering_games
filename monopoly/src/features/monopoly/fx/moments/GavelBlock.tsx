import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  x: number
  y: number
  ms: number
}

/** The round block a gavel comes down on. */
export function GavelBlock({ x, y, ms }: Props) {
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y + 12, 0, 0.8) },
        { offset: 0.08, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 0.9, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, y + 8, 0, 0.96) },
      ]}
      ms={ms}
      rest={2}
      className="absolute start-0 top-0"
    >
      <div className="relative h-9 w-44">
        <div className="absolute inset-x-0 top-2 bottom-0 rounded-full border-2 border-paper-ink bg-gold-soft" />
        <div className="absolute inset-x-0 top-0 h-6 rounded-full border-2 border-paper-ink bg-gold-deep" />
      </div>
    </Act>
  )
}
