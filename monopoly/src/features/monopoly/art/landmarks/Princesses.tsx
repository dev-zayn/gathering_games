import { cn } from '@/lib/utils'
import { Palm } from './Palm'
import { ink, fine, type ArtProps } from './ink'

const WINDOWS = [30, 44, 58] as const

export function Princesses({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <Palm transform="translate(11 32) scale(.82)" height={50} weight={2.68} />
        <Palm transform="translate(89 32) scale(.82)" height={50} weight={2.68} />
        <path d="M18 26 L50 7 L82 26Z" fill="#c8553a" />
        <path d="M54 9.4 L82 26 H66Z" fill="#a0432c" stroke="none" />
        <path d="M18 26 L50 7 L82 26Z" fill="none" />
        <rect x="22" y="25" width="56" height="42" fill="#fff4e0" />
        <rect x="68" y="26" width="10" height="40" fill="#e4d4b0" stroke="none" />
        <rect x="22" y="25" width="56" height="42" fill="none" />
        <rect x="19" y="43" width="62" height="4" rx="1" fill="#f0d59a" strokeWidth="1.8" />
        {WINDOWS.map((x) => (
          <path key={x} d={`M${String(x)} 41 V33 C${String(x)} 27 ${String(x + 12)} 27 ${String(x + 12)} 33 V41Z`} fill="#3f9fc8" strokeWidth="1.8" />
        ))}
        <path d="M36 28 V41 M50 28 V41 M64 28 V41" {...fine} strokeWidth="1.1" />
        <rect x="29" y="51" width="10" height="12" rx="1" fill="#3f9fc8" strokeWidth="1.8" />
        <rect x="61" y="51" width="10" height="12" rx="1" fill="#3f9fc8" strokeWidth="1.8" />
        <path d="M44 67 V55 C44 49 56 49 56 55 V67Z" fill="#8a5a34" strokeWidth="1.8" />
        <path d="M2 74 C2 64 12 62 18 66 C24 60 36 62 40 66 C46 62 54 62 60 66 C64 62 76 60 82 66 C88 62 98 64 98 74Z" fill="#3f9440" />
        <path d="M0 72 H100 V98 H0Z" fill="#7fbf54" />
        <path d="M0 72 H100" />

        <ellipse cx="50" cy="86" rx="38" ry="11" fill="#d6cfb8" />
        <ellipse cx="50" cy="84" rx="31" ry="7.4" fill="#59c3e8" />
        <path d="M24 86 C34 91 66 91 76 86 C70 91 30 91 24 86Z" fill="#2f96c4" stroke="none" />
        <rect x="46" y="66" width="8" height="19" fill="#d6cfb8" />
        <path d="M34 62 H66 C64 70 36 70 34 62Z" fill="#e8e0ca" />
        <g className="lm-princesses-jets" fill="none">
          <path d="M50 62 C50 40 34 44 30 70 M50 62 C50 40 66 44 70 70 M50 62 V38" stroke="#2a1c10" strokeWidth="6.4" />
          <path d="M50 62 C50 40 34 44 30 70 M50 62 C50 40 66 44 70 70 M50 62 V38" stroke="#8fdcf2" strokeWidth="3" />
        </g>
        <ellipse cx="50" cy="62" rx="16" ry="3.4" fill="#59c3e8" />
        <circle className="lm-princesses-drop1" cx="30" cy="77" r="2.2" fill="#e8fbff" strokeWidth="1.2" />
        <circle className="lm-princesses-drop2" cx="70" cy="77" r="2.2" fill="#e8fbff" strokeWidth="1.2" />
      </g>
    </svg>
  )
}
