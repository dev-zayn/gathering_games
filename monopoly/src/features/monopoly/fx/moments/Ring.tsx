import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  x: number
  y: number
  size: number
  color: string
  ms: number
  delay?: number
  to?: number
}

/** A ring going out on the table: a turn starting, a stamp landing. */
export function Ring({ x, y, size, color, ms, delay, to = 2.1 }: Props) {
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y, 0, 0.5) },
        { offset: 0.16, opacity: 0.95, transform: place(x, y, 0, 0.72) },
        { offset: 1, opacity: 0, transform: place(x, y, 0, to) },
      ]}
      ms={ms}
      delay={delay}
      rest={1}
      className="absolute start-0 top-0"
    >
      <div className="rounded-full border-4" style={{ width: size, height: size, borderColor: color }} />
    </Act>
  )
}
