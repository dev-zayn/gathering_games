import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

export function Water({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <path d="M6 96 Q50 90 94 96Z" fill="#b9a27a" />
        <path d="M26 46 L20 94 M74 46 L80 94" stroke="#2a1c10" strokeWidth="7.4" />
        <path d="M26 46 L20 94 M74 46 L80 94" stroke="#9aa4a8" strokeWidth="3.4" />
        <path d="M24 60 L76 80 M76 60 L24 80" strokeWidth="3" />
        <rect x="16" y="44" width="68" height="6" rx="1.6" fill="#6e7a7e" />
        <path d="M18 14 C18 5 82 5 82 14 V38 C82 48 18 48 18 38Z" fill="#59c3e8" />
        <path d="M24 16 C22 26 22 36 24 42 L34 44 C31 36 31 24 32 13Z" fill="#a8e4f6" stroke="none" />
        <path d="M70 12 C72 24 72 36 70 44 L78 42 C81 36 81 22 80 13Z" fill="#2f96c4" stroke="none" />
        <path d="M18 14 C18 5 82 5 82 14 V38 C82 48 18 48 18 38Z" fill="none" />
        <path d="M18 14 C24 22 76 22 82 14" {...fine} />
        <path d="M18 28 C24 35 76 35 82 28" {...fine} />
        <rect x="42" y="3" width="16" height="6" rx="2" fill="#2f96c4" />
        <path d="M50 50 V60" stroke="#2a1c10" strokeWidth="7" />
        <path d="M50 50 V60" stroke="#c9d2d4" strokeWidth="3.4" />
        <rect x="42" y="60" width="16" height="7" rx="2" fill="#f4c92f" />
        <path d="M42 63.5 L38 63.5 Q35 63.5 35 66.5 L35 71 L41 71 L41 67.5" fill="#f4c92f" />
        <rect x="47" y="53" width="6" height="7" fill="#f4c92f" />
        <path d="M44 53 H56" stroke="#d8342c" strokeWidth="4" />
        <path className="lm-water-drop" d="M38 72 C41 76 42 78 42 80 A4 4 0 0 1 34 80 C34 78 35 76 38 72Z" fill="#59c3e8" strokeWidth="1.6" />
        <ellipse cx="38" cy="92" rx="14" ry="3.4" fill="#8fdcf2" strokeWidth="1.6" />
      </g>
    </svg>
  )
}
