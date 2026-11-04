import { cn } from '@/lib/utils'
import { Palm } from './Palm'
import { ink, fine, type ArtProps } from './ink'

export function Sayyab({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <Palm transform="translate(15 28)" height={52} />
        <Palm transform="translate(85 32) scale(.9)" height={54} weight={2.44} />
        <path d="M0 80 H100 V88 H0Z" fill="#e8d2a0" />
        <path d="M0 87 H100 V100 H0Z" fill="#59c3e8" />
        <path d="M0 87 H100 V91 H0Z" fill="#2f96c4" stroke="none" />
        <path d="M0 80 H100 M0 87 H100" fill="none" />
      </g>
      <g fill="none" stroke="#e8fbff" strokeWidth="2" strokeLinecap="round">
        <path d="M12 96 q3 -2.2 6 0 q3 2.2 6 0" />
        <path d="M70 96 q3 -2.2 6 0 q3 2.2 6 0" />
      </g>
      <g {...ink}>
        <rect x="27" y="78" width="46" height="8" rx="1.4" fill="#b9ad96" />
        <rect x="33" y="58" width="34" height="21" fill="#e4d9c0" />
        <rect x="59" y="59" width="8" height="19" fill="#b9ad96" stroke="none" />
        <rect x="33" y="58" width="34" height="21" fill="none" />
        <rect x="29" y="53" width="42" height="6" rx="1.4" fill="#f3ead4" />
        <rect x="42" y="64" width="16" height="9" rx="1" fill="#9a7a3c" strokeWidth="1.6" />
        <path d="M45 67 H55 M45 70 H52" {...fine} stroke="#f4dcae" strokeWidth="1.2" />

        <path d="M43 53 L42 44 H58 L57 53Z" fill="#4a3a2a" />
        <path d="M50 44 V53" stroke="#2a1c10" strokeWidth="1.6" />
        <path d="M39 26 C42 21 46 20 50 20 C54 20 58 21 61 26 L63 46 H37Z" fill="#6b5236" />
        <path d="M52 22 C56 22 58 23 61 26 L63 46 H55Z" fill="#4a3a2a" stroke="none" />
        <path d="M39 26 C42 21 46 20 50 20 C54 20 58 21 61 26 L63 46 H37Z" fill="none" />
        <path d="M46 21 L50 32 L54 21" fill="#d6c090" strokeWidth="1.6" />
        <path d="M50 32 V46" stroke="#2a1c10" strokeWidth="1.4" />
        <path d="M39 27 C35 32 34 40 36 46 L40 46 C39 40 40 34 43 30Z" fill="#7d6444" />
        <path d="M61 27 C64 30 67 36 66 38 L55 41 L54 37 L60 34Z" fill="#7d6444" />
        <rect x="47" y="35" width="10" height="9" rx="1" fill="#f4c92f" transform="rotate(-10 52 40)" strokeWidth="1.6" />
        <path d="M44 15 C44 8 56 8 56 15 C56 21 53 23 50 23 C47 23 44 21 44 15Z" fill="#8a6c46" />
        <path d="M43.6 13 C45 6 55 6 56.4 13 C53 10 47 10 43.6 13Z" fill="#2a1c10" />

        <g className="lm-sayyab-gull1">
          <path d="M24 6 Q28 1 33 5 Q38 1 42 6" fill="none" strokeWidth="2.6" />
        </g>
        <g className="lm-sayyab-gull2">
          <path d="M62 10 Q65.5 5 70 9 Q74.5 5 78 10" fill="none" strokeWidth="2.6" />
        </g>
      </g>
    </svg>
  )
}
