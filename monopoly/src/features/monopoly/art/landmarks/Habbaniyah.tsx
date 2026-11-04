import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

export function Habbaniyah({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <g fill="#f4c92f">
          <path d="M76 2 V8 M90 6 L86 11 M96 18 L90 19 M62 6 L66 11 M58 18 L63 19" fill="none" stroke="#e8a51e" strokeWidth="3" />
          <circle cx="76" cy="19" r="11" />
        </g>
        <path d="M2 36 C12 24 26 22 40 28 C54 34 70 28 98 32 L98 42 L2 42Z" fill="#cfa565" />
        <path d="M2 38 C22 32 76 32 98 37 L98 76 C78 86 40 90 2 86Z" fill="#59c3e8" />
        <path d="M2 40 C24 35 76 35 98 39 L98 47 C74 43 26 43 2 48Z" fill="#8fdcf2" stroke="none" />
        <path d="M60 86 C76 84 90 80 98 76 L98 70 C86 78 72 82 58 84Z" fill="#2f96c4" stroke="none" />
        <path d="M2 38 C22 32 76 32 98 37" fill="none" />
        <path d="M2 68 C14 66 28 70 38 80 C46 88 52 92 58 98 H2Z" fill="#f0d59a" />
        <path d="M2 84 C14 84 26 86 38 92 L46 98 H2Z" fill="#d9b070" stroke="none" />
        <path d="M2 68 C14 66 28 70 38 80 C46 88 52 92 58 98" fill="none" />
        <path d="M16 90 V58" strokeWidth="2.6" />
        <path d="M3 62 C4 49 28 49 29 62 Q22 58 16 62 Q10 58 3 62Z" fill="#d8342c" />
        <path d="M16 51 C12 53 10 57 10 60 Q13 59 16 62 Q19 59 22 60 C22 57 20 53 16 51Z" fill="#fff4e0" strokeWidth="1.4" />
      </g>
      <g fill="#fff8d8" stroke="#2a1c10" strokeWidth="1.1" strokeLinejoin="round">
        <path className="lm-habbaniyah-glint1" d="M38 52 L39.4 56.6 L44 58 L39.4 59.4 L38 64 L36.6 59.4 L32 58 L36.6 56.6Z" />
        <path className="lm-habbaniyah-glint2" d="M88 42 L89.2 46 L93 47 L89.2 48 L88 52 L86.8 48 L83 47 L86.8 46Z" />
        <path className="lm-habbaniyah-glint3" d="M85 74 L86.2 78 L90 79 L86.2 80 L85 84 L83.8 80 L80 79 L83.8 78Z" />
      </g>
      <g {...ink}>
        <g className="lm-habbaniyah-boat">
          <path d="M43 80 C50 84 80 84 88 78" {...fine} stroke="#e8fbff" strokeWidth="2.4" />
          <path d="M50 44 V62 M80 44 V62" strokeWidth="2.6" />
          <path d="M44 46 Q44 37 52 37 H78 Q86 37 86 46Z" fill="#f08a24" />
          <path d="M52 37 L50 46 M65 37 V46 M78 37 L80 46" {...fine} />
          <circle cx="58" cy="54" r="5" fill="#e8b98a" />
          <path d="M51 66 V62 Q58 56 65 62 V66Z" fill="#d8342c" />
          <circle cx="72" cy="55" r="4.4" fill="#c98c52" />
          <path d="M66 66 V62 Q72 57 78 62 V66Z" fill="#2450c4" />
          <path d="M40 64 Q40 62 44 62 L88 62 Q93 62 92 66 L88 74 Q86 77 80 77 L50 77 Q44 77 42 73Z" fill="#fff8e6" />
          <path d="M41 69 L91 69 L88 74 Q86 77 80 77 L50 77 Q44 77 42 73Z" fill="#d8342c" />
          <circle cx="65" cy="74" r="7.4" fill="#f4c92f" />
          <path d="M65 67 V81 M58 74 H72 M60 69 L70 79 M60 79 L70 69" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  )
}
