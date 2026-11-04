import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

export function GoToJail({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <path className="lm-goToJail-beam-red" d="M36 18 L2 3 L2 26Z M36 18 L22 0 L44 0Z" fill="#d8342c" opacity="0.55" />
      <path className="lm-goToJail-beam-blue" d="M46 18 L58 0 L80 0Z M46 18 L98 4 L98 22Z" fill="#2450c4" opacity="0.55" />
      <g {...ink}>
        <path d="M2 90 H98" strokeWidth="2.6" />
        <rect x="58" y="24" width="36" height="30" rx="2" fill="#4a3a2e" />
        <path d="M64 24 V54 M71 24 V54 M78 24 V54 M85 24 V54" stroke="#b9c2c4" strokeWidth="2.6" />
        <rect x="58" y="24" width="36" height="30" rx="2" fill="none" />
        <path d="M8 56 Q8 49 16 48 L24 32 Q26 27 31 27 L52 27 Q58 27 58 33 L58 52 L96 52 L96 78 L6 78 L6 62Z" fill="#fff8e6" />
        <path d="M6 64 H96 V78 H6Z" fill="#2450c4" stroke="none" />
        <path d="M6 72 H96 V78 H6Z" fill="#163285" stroke="none" />
        <path d="M8 56 Q8 49 16 48 L24 32 Q26 27 31 27 L52 27 Q58 27 58 33 L58 52 L96 52 L96 78 L6 78 L6 62Z" fill="none" />
        <path d="M21 49 L28 34 Q29 32 31 32 L39 32 L39 49Z" fill="#8fd3e8" />
        <path d="M44 32 H52 Q54 32 54 34 V49 H44Z" fill="#8fd3e8" />
        <path d="M41 52 V78 M58 52 V78" {...fine} />
        <path d="M50 55 L52 59 L56 59.5 L53 62 L54 66 L50 64 L46 66 L47 62 L44 59.5 L48 59Z" fill="#f4c92f" strokeWidth="1.2" />
        <circle cx="10" cy="58" r="3" fill="#ffe27a" />
        <rect x="3" y="72" width="11" height="7" rx="2" fill="#6b6b6b" />
        <rect x="90" y="72" width="8" height="7" rx="2" fill="#6b6b6b" />
        <circle cx="26" cy="79" r="11" fill="#33231a" />
        <circle cx="26" cy="79" r="4.6" fill="#d6cfb8" />
        <circle cx="76" cy="79" r="11" fill="#33231a" />
        <circle cx="76" cy="79" r="4.6" fill="#d6cfb8" />
        <rect x="30" y="21" width="6" height="7" fill="#33231a" stroke="none" />
        <rect x="46" y="21" width="6" height="7" fill="#33231a" stroke="none" />
        <path d="M28 21 Q28 12 35 12 L41 12 L41 23 L28 23Z" fill="#d8342c" />
        <path d="M41 12 H47 Q54 12 54 21 L54 23 H41Z" fill="#2f6ae0" />
        <path d="M31 19 Q31 15 35 15" stroke="#ffd0c8" strokeWidth="2" fill="none" />
        <path d="M44 15 H48" stroke="#cfe0ff" strokeWidth="2" />
      </g>
    </svg>
  )
}
