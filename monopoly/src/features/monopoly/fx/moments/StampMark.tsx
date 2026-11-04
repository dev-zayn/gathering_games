import { cn } from '@/lib/utils'
import { Act } from './Act'

interface Props {
  text: string
  /** Under the word, in the registrar's plain hand. */
  sub?: string
  /** When it hits. */
  delay: number
  /** How fast it comes down. */
  ms?: number
  tilt?: number
  /** A `text-*` token. */
  size?: string
  /** On a paper of its own, for over the dark board. */
  plaque?: boolean
  className?: string
}

/**
 * A stamp's mark: a word in red ink inside a double frame, the way an Iraqi
 * registrar's rubber leaves it, slammed down from big to flat.
 */
export function StampMark({ text, sub, delay, ms = 170, tilt = -8, size = 'text-40', plaque = false, className }: Props) {
  const turn = `rotate(${String(tilt)}deg)`
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: `${turn} scale(2.4)` },
        { offset: 0.72, opacity: 1, transform: `${turn} scale(0.93)` },
        { offset: 0.86, opacity: 1, transform: `${turn} scale(1.04)` },
        { offset: 1, opacity: 1, transform: `${turn} scale(1)` },
      ]}
      ms={ms}
      delay={delay}
      className={className}
    >
      <div dir="rtl" className={cn('rounded-control border-4 border-crimson p-0.5', plaque && 'paper-face shadow-court')}>
        <div className="rounded-sm border border-crimson px-3 pt-0.5 pb-1 text-center">
          <div className={cn('whitespace-nowrap font-deed leading-tight font-bold text-crimson', size)}>{text}</div>
          {sub && <div className="whitespace-nowrap font-deed text-18 leading-tight font-bold text-crimson-deep">{sub}</div>}
        </div>
      </div>
    </Act>
  )
}
