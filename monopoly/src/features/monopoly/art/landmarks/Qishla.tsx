import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const ARCADE = [8, 26, 66, 84] as const
const COURSES = 'M38 50 H62 M38 56 H62 M38 62 H62 M4 68 H36 M64 68 H96 M43 50 V56 M50 56 V62 M57 50 V56'

export function Qishla({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="3" y="62" width="94" height="35" fill="#e5c06e" />
        <rect x="80" y="63" width="17" height="33" fill="#c89a48" stroke="none" />
        <rect x="3" y="62" width="94" height="35" fill="none" />
        <rect x="1" y="59" width="98" height="5" rx="1.4" fill="#f4dc96" />
        {ARCADE.map((x) => (
          <path key={x} d={`M${String(x)} 97 V80 C${String(x)} 72 ${String(x + 5)} 70 ${String(x + 5)} 70 C${String(x + 5)} 70 ${String(x + 10)} 72 ${String(x + 10)} 80 V97Z`} fill="#6e4322" />
        ))}

        <path d="M43 15 C43 7 57 7 57 15Z" fill="#c8553a" />
        <path d="M50 8 V2" strokeWidth="2.6" />
        <circle cx="50" cy="3" r="1.6" fill="#f4c92f" strokeWidth="1.2" />
        <rect x="42" y="15" width="16" height="9" fill="#e5c06e" />
        <path d="M45.5 24 V19.5 Q47 17 48.5 19.5 V24Z M51.5 24 V19.5 Q53 17 54.5 19.5 V24Z" fill="#33231a" stroke="none" />
        <rect x="35" y="22" width="30" height="5" rx="1.4" fill="#f4dc96" />

        <rect x="37" y="26" width="26" height="71" fill="#ecca7c" />
        <rect x="55" y="27" width="8" height="69" fill="#c89a48" stroke="none" />
        <rect x="38" y="27" width="4" height="69" fill="#f8e4a8" stroke="none" />
        <path d={COURSES} {...fine} stroke="#a87c34" strokeWidth="1.2" />
        <rect x="37" y="26" width="26" height="71" fill="none" />
        <path d="M43 97 V80 C43 72 50 69 50 69 C50 69 57 72 57 80 V97Z" fill="#6e4322" />
        <rect x="35" y="48" width="30" height="3.6" fill="#f4dc96" strokeWidth="1.6" />

        <circle cx="50" cy="38" r="12" fill="#fff8e6" strokeWidth="2.6" />
        <path d="M50 28.5 V31 M50 45 V47.5 M40.5 38 H43 M57 38 H59.5 M43.3 31.3 L44.8 32.8 M56.7 31.3 L55.2 32.8 M43.3 44.7 L44.8 43.2 M56.7 44.7 L55.2 43.2" {...fine} strokeWidth="1.5" />
        <path d="M50 38 L44.5 41" strokeWidth="2.6" />
        <g className="lm-qishla-hand">
          <path d="M50 38 V29.6" strokeWidth="2" stroke="#d8342c" />
        </g>
        <circle cx="50" cy="38" r="1.8" fill="#2a1c10" stroke="none" />
      </g>
    </svg>
  )
}
