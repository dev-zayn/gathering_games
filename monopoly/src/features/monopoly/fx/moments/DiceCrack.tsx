import { Act } from './Act'

interface Props {
  delayMs: number
  seed: number
}

const LINES = [
  'M52 2 L44 26 L58 40 L38 62 L50 78 L42 98 M58 40 L84 46 L96 38 M38 62 L14 58 L4 66',
  'M6 22 L30 34 L26 52 L52 56 L60 78 L82 96 M52 56 L72 38 L94 30 M26 52 L8 74',
] as const

/** Third double in a row: a jagged split across the die, and it shudders. */
export function DiceCrack({ delayMs, seed }: Props) {
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: 'scale(1.2)' },
        { offset: 1, opacity: 1, transform: 'scale(1)' },
      ]}
      ms={90}
      delay={delayMs}
      className="absolute -inset-1"
    >
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
        <path d={LINES[seed % LINES.length]} className="fill-none stroke-paper-ink" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <path d={LINES[seed % LINES.length]} className="fill-none stroke-crimson-deep" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </Act>
  )
}
