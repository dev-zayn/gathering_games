import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

// One bay after another, shrinking to the street's far end.
const BAYS = [
  { arch: 'M29 89 V56 Q29 46 37.5 46 Q46 46 46 56 V85Z', box: 'M28 12 L47 17 V37 L28 36Z', bars: 'M34 14 V36 M41 16 V37 M28 24 L47 27' },
  { arch: 'M52 84 V57 Q52 48 58.5 48 Q65 48 65 57 V81Z', box: 'M52 19 L66 22 V39 L52 38Z', bars: 'M59 21 V38 M52 28 L66 30' },
  { arch: 'M70 80 V57 Q70 49 75 49 Q80 49 80 57 V78Z', box: 'M70 24 L80 26 V41 L70 40Z', bars: 'M75 25 V41 M70 32 L80 33' },
  { arch: 'M84 77 V57 Q84 50 87.5 50 Q91 50 91 57 V76Z', box: 'M84 27 L91 28.6 V42 L84 41.4Z', bars: 'M87.5 28 V41.6' },
] as const

export function Rasheed({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <circle className="lm-rasheed-glow" cx="12" cy="17" r="15" fill="#ffe27a" opacity=".65" />
      <g {...ink}>
        <path d="M0 96 L24 90 L99 74 V82 L34 100 H0Z" fill="#b5a68a" />
        <path d="M24 5 L99 28 V74 L24 90Z" fill="#c67f49" />
        <path d="M86 24 L99 28 V74 L86 77Z" fill="#a0602f" stroke="none" />
        <path d="M24 42 L99 47.5 L99 43 L24 36Z" fill="#edd0a0" strokeWidth="1.8" />
        <path d="M24 11 L99 32" {...fine} stroke="#6e4322" />
        <path d="M24 5 L99 28 V74 L24 90Z" fill="none" />
        {BAYS.map((b) => (
          <g key={b.arch}>
            <path d={b.box} fill="#8a5a34" />
            <path d={b.bars} {...fine} stroke="#2a1c10" strokeWidth="1.2" />
            <path d={b.arch} fill="#33231a" />
          </g>
        ))}
        <path d="M25 90 V47 M48 85 V49 M67 81 V50 M82 78 V50" stroke="#2a1c10" strokeWidth="6.6" />
        <path d="M25 90 V47 M48 85 V49 M67 81 V50 M82 78 V50" stroke="#f0c88a" strokeWidth="3" />
        <path d="M12 94 V26" stroke="#2a1c10" strokeWidth="6" />
        <path d="M12 94 V26" stroke="#1f6a4a" strokeWidth="2.8" />
        <path d="M6 96 C6 90 10 88 12 84 C14 88 18 90 18 96Z" fill="#1f6a4a" />
        <path d="M8 62 H16 M9 38 H15" strokeWidth="2.6" />
        <rect x="8.5" y="24" width="7" height="4" rx="1" fill="#1f6a4a" />
        <circle cx="12" cy="16" r="8.4" fill="#fff4b0" />
        <path d="M7.6 14 A5 5 0 0 1 11 10.8" fill="none" stroke="#fffdf0" strokeWidth="2" />
        <path d="M12 7.6 V3" strokeWidth="2.6" />
      </g>
    </svg>
  )
}
