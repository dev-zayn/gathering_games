import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

const BUTTRESSES = 'M16 62 L13 90 M24 62 L22 90 M32 62 L31 90 M68 62 L69 90 M76 62 L78 90 M84 62 L87 90 M30 42 L28 60 M37 42 L36 60 M63 42 L64 60 M70 42 L72 60'
const RUNGS = 'M43 86 H57 M43.4 81 H56.6 M43.8 76 H56.2 M44.2 71 H55.8 M44.6 66 H55.4 M45 61 H55 M45.4 56 H54.6 M45.8 51 H54.2 M46.2 46 H53.8 M46.6 41 H53.4 M47 36 H53 M47.4 31 H52.6'

export function Ur({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M2 94 Q50 88 98 94 L98 98 H2Z" fill="#e8c98a" />
        <path d="M3 93 L11 60 H89 L97 93Z" fill="#b97a45" />
        <path d="M78 60 H89 L97 93 H82Z" fill="#8f5a2e" stroke="none" />
        <path d="M11 60 H89 L90.4 66 H9.6Z" fill="#d9a066" stroke="none" />
        <path d={BUTTRESSES} {...fine} stroke="#6e4322" />
        <path d="M3 93 L11 60 H89 L97 93Z" fill="none" />

        <path d="M23 60 L28 38 H72 L77 60Z" fill="#c98c52" />
        <path d="M63 38 H72 L77 60 H66Z" fill="#a06a36" stroke="none" />
        <path d="M28 38 H72 L73 43 H27Z" fill="#e4b47a" stroke="none" />
        <path d="M23 60 L28 38 H72 L77 60Z" fill="none" />

        <path d="M35 38 L39 22 H61 L65 38Z" fill="#d9a066" />
        <path d="M54 22 H61 L65 38 H57Z" fill="#b57c44" stroke="none" />
        <path d="M35 38 L39 22 H61 L65 38Z" fill="none" />
        <rect x="42" y="12" width="16" height="10" rx="1" fill="#c98c52" />
        <path d="M47 22 V17 Q50 13.5 53 17 V22Z" fill="#33231a" stroke="none" />

        <path d="M12 93 L39 62 H45 L24 93Z" fill="#edd0a0" />
        <path d="M88 93 L61 62 H55 L76 93Z" fill="#edd0a0" />
        <path d="M18 85.5 L28.4 85.5 M24 78.6 L33 78.6 M30 71.7 L38 71.7 M82 85.5 L71.6 85.5 M76 78.6 L67 78.6 M70 71.7 L62 71.7" {...fine} stroke="#8a5a34" />
        <path d="M41 93 L46.5 24 H53.5 L59 93Z" fill="#f4dcae" />
        <path d={RUNGS} {...fine} stroke="#8a5a34" />
      </g>
      <g className="lm-ur-bird">
        <path d="M70 7 C73 3 76 3 79 7 C82 3 85 3 88 7 C85 6 82 7 79 10 C76 7 73 6 70 7Z" fill="#2a1c10" stroke="#2a1c10" strokeWidth="1.4" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
