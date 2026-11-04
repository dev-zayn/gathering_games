import { cn } from '@/lib/utils'
import { ink, fine, type ArtProps } from './ink'

export function Karrada({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <rect x="2" y="18" width="36" height="58" fill="#e4b47a" />
        <rect x="66" y="24" width="32" height="52" fill="#c8704a" />
        <rect x="36" y="4" width="32" height="72" fill="#efd8a8" />
        <rect x="60" y="5" width="8" height="70" fill="#d0b27c" stroke="none" />
        <rect x="36" y="4" width="32" height="72" fill="none" />

        <rect x="7" y="23" width="9" height="11" rx="1" fill="#59a0c8" strokeWidth="1.6" />
        <rect x="23" y="23" width="9" height="11" rx="1" fill="#ffe27a" strokeWidth="1.6" />
        <rect x="41" y="9" width="9" height="11" rx="1" fill="#ffe27a" strokeWidth="1.6" />
        <rect x="55" y="9" width="9" height="11" rx="1" fill="#59a0c8" strokeWidth="1.6" />
        <rect x="72" y="29" width="8" height="10" rx="1" fill="#59a0c8" strokeWidth="1.6" />
        <rect x="85" y="29" width="8" height="10" rx="1" fill="#ffe27a" strokeWidth="1.6" />

        <rect x="4" y="38" width="32" height="14" rx="2" fill="#e0559a" />
        <path d="M9 45 q3 -5 6 0 t6 0 t6 0 t4 0" fill="none" stroke="#fff4f8" strokeWidth="2.2" />
        <rect x="38" y="24" width="28" height="15" rx="2" fill="#2fc4b2" />
        <path d="M43 32 L47 28 L51 32 L55 28 L59 32" fill="none" stroke="#f4fffc" strokeWidth="2.2" />
        <g className="lm-karrada-sign">
          <rect x="68" y="42" width="28" height="12" rx="2" fill="#f4c92f" />
          <circle cx="74" cy="48" r="2" fill="#d8342c" strokeWidth="1" />
          <circle cx="82" cy="48" r="2" fill="#d8342c" strokeWidth="1" />
          <circle cx="90" cy="48" r="2" fill="#d8342c" strokeWidth="1" />
        </g>
        <rect x="42" y="42" width="20" height="9" rx="1.6" fill="#d8342c" />
        <path d="M46 46.5 H58" stroke="#fff4d8" strokeWidth="2" />

        <path d="M2 56 H38 V62 L34 60 L28 62 L22 60 L16 62 L10 60 L2 62Z" fill="#f08a24" strokeWidth="1.6" />
        <path d="M68 58 H98 V63 L92 61 L86 63 L80 61 L74 63 L68 61Z" fill="#2450c4" strokeWidth="1.6" />
        <rect x="5" y="62" width="30" height="13" fill="#33231a" stroke="none" />
        <rect x="40" y="55" width="24" height="20" fill="#33231a" stroke="none" />
        <rect x="70" y="63" width="26" height="12" fill="#33231a" stroke="none" />
        <path d="M12 72 V66 M20 72 V66 M28 72 V66 M46 72 V60 M58 72 V60 M78 72 V66 M88 72 V66" stroke="#ffe27a" strokeWidth="3.4" />

        <path d="M0 75 H100 V100 H0Z" fill="#6e6258" />
        <path d="M0 75 H100" strokeWidth="2.6" />
        <path d="M6 94 H18 M32 94 H44 M58 94 H70 M84 94 H96" stroke="#f3e6c6" strokeWidth="2.8" />

        <g className="lm-karrada-taxi">
          <path d="M18 82 Q18 76 26 76 L33 66 Q35 63 39 63 H60 Q64 63 66 66 L74 76 Q84 76 84 82 V88 H18Z" fill="#fff8e6" />
          <path d="M18 80 Q20 76 26 76 L33 76 V88 H18Z" fill="#f08a24" stroke="none" />
          <path d="M68 76 H74 Q84 76 84 82 V88 H68Z" fill="#f08a24" stroke="none" />
          <path d="M18 82 Q18 76 26 76 L33 66 Q35 63 39 63 H60 Q64 63 66 66 L74 76 Q84 76 84 82 V88 H18Z" fill="none" />
          <path d="M31 75 L36 67.5 Q37 66.5 39 66.5 H47 V75Z" fill="#8fd3e8" strokeWidth="1.6" />
          <path d="M52 66.5 H60 Q62 66.5 63 67.5 L69 75 H52Z" fill="#8fd3e8" strokeWidth="1.6" />
          <rect x="43" y="58" width="12" height="5.4" rx="1.4" fill="#f4c92f" strokeWidth="1.6" />
          <circle cx="18.6" cy="82" r="1.8" fill="#ffe27a" strokeWidth="1.2" />
          <circle cx="31" cy="88" r="6.6" fill="#33231a" />
          <circle cx="31" cy="88" r="2.6" fill="#d6cfb8" strokeWidth="1.2" />
          <circle cx="71" cy="88" r="6.6" fill="#33231a" />
          <circle cx="71" cy="88" r="2.6" fill="#d6cfb8" strokeWidth="1.2" />
        </g>
        <path d="M2 18 H38 M66 24 H98" {...fine} />
      </g>
    </svg>
  )
}
