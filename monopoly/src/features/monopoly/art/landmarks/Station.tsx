import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

// The two big drivers. The coupling rod rides a circle of the crank's radius (landmarks.css), so it stays on them.
const DRIVERS = [
  { cx: 48, r: 13 },
  { cx: 75, r: 13 },
] as const

export function Station({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <circle className="lm-station-puff1" cx="26" cy="14" r="8" fill="#d6cfc0" />
        <circle className="lm-station-puff2" cx="40" cy="10" r="6" fill="#d6cfc0" />
        <circle className="lm-station-puff3" cx="52" cy="10" r="4.4" fill="#d6cfc0" />
        <path d="M2 90 H98 M2 95 H98" strokeWidth="2.6" />
        <path d="M10 90 v5 M26 90 v5 M42 90 v5 M58 90 v5 M74 90 v5 M90 90 v5" strokeWidth="2.6" />
        <path d="M14 22 H34 L30 42 H18Z" fill="#1f7a45" />
        <path d="M12 16 H36 L34 25 H14Z" fill="#d8342c" />
        <path d="M12 42 H68 V66 H12 Q6 66 6 54 Q6 42 12 42Z" fill="#1f9d55" />
        <path d="M12 46 H68 V50 H9 Q10 47 12 46Z" fill="#6fcf8f" stroke="none" />
        <path d="M8 60 H68 V66 H12 Q9 66 8 60Z" fill="#14703c" stroke="none" />
        <path d="M12 42 H68 V66 H12 Q6 66 6 54 Q6 42 12 42Z" fill="none" />
        <path d="M20 42 V66 M38 42 V66 M56 42 V66" stroke="#f4c92f" strokeWidth="3.4" />
        <path d="M42 42 Q42 31 48 31 Q54 31 54 42Z" fill="#f4c92f" />
        <circle cx="9" cy="48" r="3.6" fill="#ffe27a" />
        <rect x="66" y="26" width="28" height="42" fill="#d8342c" />
        <rect x="66" y="56" width="28" height="12" fill="#a8201c" stroke="none" />
        <rect x="66" y="26" width="28" height="42" fill="none" />
        <rect x="72" y="33" width="16" height="16" rx="2" fill="#ffe89a" />
        <path d="M61 26 Q61 19 68 19 H92 Q99 19 99 26Z" fill="#33231a" />
        <rect x="8" y="66" width="86" height="7" fill="#a8201c" />
        <path d="M14 73 L3 88 H22 V73Z" fill="#d8342c" />
        <path d="M9 80 L20 80" stroke="#2a1c10" strokeWidth="1.6" />
        <g className="lm-station-wheel">
          <circle cx="22" cy="80" r="8" fill="#d8342c" />
          <path d="M22 72 V88 M14 80 H30" strokeWidth="1.8" />
          <circle cx="22" cy="80" r="2.2" fill="#f4c92f" strokeWidth="1.4" />
        </g>
        {DRIVERS.map((w) => (
          <g key={w.cx}>
            <g className="lm-station-wheel">
              <circle cx={w.cx} cy="76" r={w.r} fill="#d8342c" />
              <circle cx={w.cx} cy="76" r={w.r - 3.4} fill="#a8201c" strokeWidth="1.2" />
              <path d={`M${String(w.cx)} ${String(76 - w.r + 2)} V${String(76 + w.r - 2)} M${String(w.cx - w.r + 2)} 76 H${String(w.cx + w.r - 2)}`} stroke="#f4c92f" strokeWidth="1.8" />
              <path d={`M${String(w.cx - 8)} 68 L${String(w.cx + 8)} 84 M${String(w.cx - 8)} 84 L${String(w.cx + 8)} 68`} stroke="#f4c92f" strokeWidth="1.8" />
            </g>
            <circle cx={w.cx} cy="76" r="3" fill="#33231a" strokeWidth="1.2" />
          </g>
        ))}
        <g className="lm-station-rodx">
          <g className="lm-station-rody">
            <rect x="46" y="74" width="31" height="4" rx="2" fill="#f4c92f" strokeWidth="1.6" />
            <circle cx="48" cy="76" r="1.6" fill="#2a1c10" stroke="none" />
            <circle cx="75" cy="76" r="1.6" fill="#2a1c10" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}
