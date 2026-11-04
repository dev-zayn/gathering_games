import { cn } from '@/lib/utils'
import { ink, type ArtProps } from './ink'

// Hammer marks: small dents in a grid, a coppersmith's fingerprint.
const TRAY = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  return [+(27 + 16 * Math.cos(a)).toFixed(1), +(29 + 16 * Math.sin(a)).toFixed(1)] as const
})
const POT = [[50, 66], [60, 62], [71, 62], [80, 66], [46, 76], [56, 74], [66, 72], [76, 74], [84, 76], [54, 84], [66, 84], [78, 84]] as const

export function Safafeer({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...ink}>
        <circle cx="27" cy="29" r="25" fill="#e8945a" />
        <circle cx="27" cy="29" r="20" fill="none" stroke="#a8521f" strokeWidth="1.6" />
        <path d="M6 22 A22 22 0 0 1 28 7 A26 26 0 0 0 6 22Z" fill="#ffd2a4" stroke="none" />
        <circle cx="27" cy="29" r="9" fill="#f4b27a" strokeWidth="1.6" />
        {TRAY.map(([x, y]) => <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r="1.5" fill="#a8521f" stroke="none" />)}

        <path d="M4 92 Q50 88 98 92 L98 97 Q50 99 4 97Z" fill="#8a5a34" />

        <path d="M21 62 C14 60 6 53 3 46 C2 44 5 42 7 44 C11 49 16 52 22 53" fill="#d9793a" />
        <path d="M23 48 C17 58 13 72 16 82 C18 90 22 92 26 92 H36 C40 92 44 90 46 82 C49 72 45 58 39 48Z" fill="#d9793a" />
        <path d="M23 54 C20 62 18 74 21 86 L28 90 C24 78 25 64 29 50 Z" fill="#f4b27a" stroke="none" />
        <path d="M39 52 C43 62 45 74 42 86 L36 91 C40 78 39 64 36 50Z" fill="#a8521f" stroke="none" />
        <path d="M23 48 C17 58 13 72 16 82 C18 90 22 92 26 92 H36 C40 92 44 90 46 82 C49 72 45 58 39 48Z" fill="none" />
        <path d="M22 48 C28 42 34 42 40 48Z" fill="#f4b27a" />
        <path d="M31 44 V40" strokeWidth="3.6" />
        <circle cx="31" cy="39" r="2.4" fill="#f4c92f" strokeWidth="1.6" />

        <path d="M43 59 C36 57 36 49 42 49 M93 59 C100 57 100 49 94 49" fill="none" strokeWidth="3.4" />
        <path d="M42 55 C38 68 40 84 50 92 H86 C96 84 98 68 94 55Z" fill="#d9793a" />
        <path d="M44 60 C42 70 44 82 52 90 L60 90 C53 80 50 68 52 58Z" fill="#f4b27a" stroke="none" />
        <path d="M94 58 C96 70 94 84 86 91 L78 91 C85 80 87 68 86 58Z" fill="#a8521f" stroke="none" />
        <path d="M42 55 C38 68 40 84 50 92 H86 C96 84 98 68 94 55Z" fill="none" />
        {POT.map(([x, y]) => <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r="1.5" fill="#8a3f14" stroke="none" />)}
        <rect x="38" y="48" width="60" height="8" rx="3.5" fill="#f4b27a" />
        <path d="M43 51 H74" stroke="#ffe0bc" strokeWidth="2" />
      </g>
      <path className="lm-safafeer-spark" d="M64 46 L60 41 M74 45 V38 M84 46 L88 41" fill="none" stroke="#f08a24" strokeWidth="2.6" strokeLinecap="round" />
      <g {...ink}>
        <g className="lm-safafeer-hammer">
          <path d="M62 20 L96 8" stroke="#2a1c10" strokeWidth="7" />
          <path d="M62 20 L96 8" stroke="#c98c52" strokeWidth="3.4" />
          <path d="M48.1 11.5 L59.5 7.7 L67.9 32.5 L56.5 36.3Z" fill="#9aa4a8" />
          <path d="M50 13 L54 11.6 L62 34 L58 35.2Z" fill="#dfe6e6" stroke="none" />
        </g>
      </g>
    </svg>
  )
}
