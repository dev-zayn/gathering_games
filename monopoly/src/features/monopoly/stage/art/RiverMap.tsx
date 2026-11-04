import { cn } from '@/lib/utils'

// The map of two rivers, north up: the Tigris and the Euphrates come down from the
// top-left, draw together across the plain and meet in the Shatt towards the Gulf
// in the bottom-right corner. Paths in the 720 × 720 of the board's middle; the
// shimmer and the boat follow the same lines.

export const TIGRIS = 'M214 -10C236 74 300 110 322 190C344 268 404 300 452 372C488 426 520 452 562 498'
export const EUPHRATES = 'M-10 214C70 232 110 284 168 330C226 376 266 442 340 478C412 514 500 470 562 498'
export const SHATT = 'M562 498C600 512 628 560 668 600C690 622 708 650 730 668'

const DUNES = [
  'M430 70c30-16 62-16 90 0',
  'M540 150c26-14 54-14 78 0',
  'M600 66c20-11 42-11 62 0',
  'M60 450c30-16 62-16 90 0',
  'M150 560c26-14 54-14 78 0',
  'M50 620c20-11 42-11 62 0',
  'M280 620c26-14 54-14 78 0',
  'M640 300c20-11 42-11 62 0',
  'M560 250c26-14 54-14 78 0',
  'M50 80c20-11 42-11 62 0',
  'M110 150c16-9 34-9 50 0',
]

/** The middle's ground: sand, reed banks, the rivers and the Gulf. Never repaints. */
export function RiverMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 720" className={cn('art', className)} aria-hidden>
      <rect width="720" height="720" fill="#e9cf96" />
      <path d="M0 0h720v720H0z" fill="none" />
      <path d="M0 420C120 380 260 520 330 720H0z" fill="#e2c084" />
      <path d="M430 0C470 110 600 170 720 170V0z" fill="#e2c084" />
      <path d="M430 0C470 110 600 170 720 170V0z" fill="none" stroke="#c9a262" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M0 420C120 380 260 520 330 720" fill="none" stroke="#c9a262" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
      <g fill="none" stroke="#c9a262" strokeWidth="3" strokeLinecap="round">
        {DUNES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {/* The green between the rivers, the fertile crescent's own colour. */}
      <path d="M214 -10C236 74 300 110 322 190C344 268 404 300 452 372C488 426 520 452 562 498C500 470 412 514 340 478C266 442 226 376 168 330C110 284 70 232 -10 214L-10 -10z" fill="#c8cf86" />
      {/* The Gulf. */}
      <path d="M720 590C680 610 640 660 600 720H720z" fill="#1c8e9a" stroke="#2a1c10" strokeWidth="3" />
      <path d="M720 620C690 636 662 672 640 720H720z" fill="#2bb3b1" />
      {/* Reed banks under the water. */}
      <g fill="none" stroke="#7d9a4a" strokeLinecap="round" strokeLinejoin="round">
        <path d={TIGRIS} strokeWidth="50" />
        <path d={EUPHRATES} strokeWidth="50" />
        <path d={SHATT} strokeWidth="60" />
      </g>
      <g fill="none" stroke="#2a1c10" strokeLinecap="round" strokeLinejoin="round">
        <path d={TIGRIS} strokeWidth="35" />
        <path d={EUPHRATES} strokeWidth="35" />
        <path d={SHATT} strokeWidth="47" />
      </g>
      <g fill="none" stroke="#1c8e9a" strokeLinecap="round" strokeLinejoin="round">
        <path d={TIGRIS} strokeWidth="30" />
        <path d={EUPHRATES} strokeWidth="30" />
        <path d={SHATT} strokeWidth="42" />
      </g>
      <g fill="none" stroke="#2bb3b1" strokeLinecap="round" strokeLinejoin="round">
        <path d={TIGRIS} strokeWidth="19" />
        <path d={EUPHRATES} strokeWidth="19" />
        <path d={SHATT} strokeWidth="28" />
      </g>
      <g fill="none" stroke="#6fd6cf" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" strokeDasharray="26 34">
        <path d={TIGRIS} />
        <path d={EUPHRATES} />
        <path d={SHATT} />
      </g>
      <g fontFamily="Aref Ruqaa, serif" fontWeight="700" fontSize="24" fill="#6b4a22" textAnchor="middle" direction="rtl">
        <text transform="translate(270 42) rotate(62)">دجلة</text>
        <text transform="translate(64 196) rotate(26)">الفرات</text>
        <text transform="translate(610 500) rotate(44)">شط العرب</text>
      </g>
    </svg>
  )
}
