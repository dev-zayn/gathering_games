import { cn } from '@/lib/utils'
import { veil } from '../lib/frames'
import { Act } from './Act'

interface Props {
  ms: number
  peak?: number
  delay?: number
  className?: string
}

/** The room darkens round a big moment. */
export function Veil({ ms, peak = 0.72, delay, className }: Props) {
  return <Act kf={veil(peak)} ms={ms} delay={delay} className={cn('absolute inset-0 bg-palace', className)} />
}
