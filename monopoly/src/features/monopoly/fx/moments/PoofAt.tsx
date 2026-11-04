import { Dust, Spark } from '@/features/monopoly/art/props'
import { cn } from '@/lib/utils'
import { place } from '../lib/css'
import { Act } from './Act'

interface Props {
  x: number
  y: number
  ms: number
  delay?: number
  kind: 'dust' | 'spark'
  /** A `size-*` token. */
  size?: string
}

/** A puff off the table, or a spark where something good landed. */
export function PoofAt({ x, y, ms, delay, kind, size = 'size-24' }: Props) {
  const Art = kind === 'dust' ? Dust : Spark
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(x, y, -12, 0.3) },
        { offset: 0.2, opacity: 1, transform: place(x, y, 0, 1) },
        { offset: 1, opacity: 0, transform: place(x, y - 8, 18, 1.35) },
      ]}
      ms={ms}
      delay={delay}
      rest={1}
      className="absolute start-0 top-0"
    >
      <Art className={cn('live', size)} />
    </Act>
  )
}
