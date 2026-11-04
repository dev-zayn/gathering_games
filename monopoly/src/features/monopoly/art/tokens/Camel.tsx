import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const ART = (
  <>
    {/* the far legs */}
    <path d="M42 66H52V88Q52 92 48 92H46Q42 92 42 88Z" fill="#8c5427" />
    <path d="M62 66H72V88Q72 92 68 92H66Q62 92 62 88Z" fill="#8c5427" />
    {/* the tail */}
    <g className="tk-camel-tail">
      <path d="M85 54C91 58 92 64 90 70" fill="none" strokeWidth={6} />
      <path d="M85 54C91 58 92 64 90 70" fill="none" stroke="#b5733c" strokeWidth={2.4} />
      <path d="M90 67C86 71 87 76 90 78C93 76 94 71 90 67Z" fill="#5a3517" strokeWidth={2} />
    </g>
    {/* the near legs */}
    <path d="M31 62H42V88Q42 92 38 92H35Q31 92 31 88Z" fill="#b5733c" />
    <path d="M73 62H84V88Q84 92 80 92H77Q73 92 73 88Z" fill="#b5733c" />
    <path d="M31 86H42V88Q42 92 38 92H35Q31 92 31 88ZM73 86H84V88Q84 92 80 92H77Q73 92 73 88Z" fill="#5a3517" strokeWidth={2} />
    {/* the neck */}
    <path d="M22 34L37 32C37 42 40 48 46 52L36 68C26 60 22 46 22 34Z" fill="#b5733c" />
    {/* the body and the hump */}
    <path d="M32 58C32 50 40 47 44 46C47 22 70 20 73 46C81 48 88 52 88 60C88 70 80 74 72 74H44C36 74 32 66 32 58Z" fill="#b5733c" />
    <path d="M34 64C38 70 44 74 44 74H72C80 74 88 70 88 60C84 66 76 68 68 68H48C42 68 38 67 34 64Z" fill="#8c5427" stroke="none" />
    <path d="M50 38C51 28 60 25 65 31C60 29 54 31 50 38Z" fill="#dda36a" stroke="none" />
    {/* the saddle cloth */}
    <path d="M44 50C52 46 66 46 74 50L76 62C66 65 52 65 42 62Z" fill="#e4322b" />
    <path d="M43 57C52 60 66 60 75 57" fill="none" stroke="#f3c64a" strokeWidth={3} />
    <path d="M46 64V68M55 65V69M64 65V69M72 64V68" fill="none" stroke="#f3c64a" strokeWidth={3} />
    {/* the jaw that chews */}
    <path className="tk-camel-jaw" d="M11 36C13 44 26 45 30 37L28 33H14Z" fill="#c98a55" />
    {/* the head */}
    <path d="M30 13C37 14 41 21 39 28C37 35 27 38 18 38C11 38 7 35 7 30C7 26 12 23 17 20C20 15 25 12 30 13Z" fill="#b5733c" />
    <path d="M7 30C7 26 12 23 17 23C19 28 16 36 13 37.5C9 37 7 34 7 30Z" fill="#dda36a" stroke="none" />
    <path d="M12 29.5H12.2" fill="none" strokeWidth={3.2} />
    <path d="M13 36C18 37 23 36 27 33" fill="none" strokeWidth={2.2} />
    {/* the ear and the tuft */}
    <path d="M36 16C38 11 43 10 44 12C44 17 41 20 38 21Z" fill="#8c5427" />
    <path d="M24 13C25 9 29 8 30 9C33 8 36 10 35 14" fill="#5a3517" strokeWidth={2} />
    {/* the eye and its lashes */}
    <g className="tk-blink">
      <circle cx={27} cy={24} r={5.6} fill="#fff" strokeWidth={2.2} />
      <circle cx={25.4} cy={24.8} r={3.1} fill="#2a1c10" stroke="none" />
      <circle cx={24.4} cy={23.6} r={1.1} fill="#fff" stroke="none" />
    </g>
    <path d="M23 17.5L21.5 15M27 16.5L27 13.5" fill="none" strokeWidth={2} />
  </>
)

/** The one-humped camel, chewing and in no hurry. */
export function Camel({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker>{ART}</Sticker>
    </svg>
  )
}
