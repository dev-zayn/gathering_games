import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK } from './ink'

/** The wooden-handled rubber stamp, from the side, for the slam. Rubber face down at y=90. */
export function RubberStamp({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <g {...INK}>
        {/* the rubber */}
        <path d="M18 76H82V87Q82 90 79 90H21Q18 90 18 87Z" fill="#c2281d" />
        <path d="M23 80H77" fill="none" stroke="#ff6a58" strokeWidth={2.5} />
        {/* the block and its brass band */}
        <path d="M13 62Q13 58 17 58H83Q87 58 87 62V76H13Z" fill="#a0683a" />
        <path d="M70 58H83Q87 58 87 62V76H70Z" fill="#7b4c26" stroke="none" />
        <path d="M19 62H66" fill="none" stroke="#d29a5a" strokeWidth={3} />
        <path d="M13 69H87V76H13Z" fill="#e3b23c" />
        <path d="M18 72H60" fill="none" stroke="#ffd978" strokeWidth={2} />
        <path d="M13 62Q13 58 17 58H83Q87 58 87 62V76H13Z" fill="none" />
        {/* the flare of the handle */}
        <path d="M30 58C30 50 40 47 50 47C60 47 70 50 70 58Z" fill="#b57a45" />
        <path d="M60 48.5C65 50 70 53 70 58H60C61 55 61 51 60 48.5Z" fill="#7b4c26" stroke="none" />
        {/* the neck */}
        <path d="M43 28C44 34 45 38 41 47H59C55 38 56 34 57 28Z" fill="#a0683a" />
        <path d="M52 28C52 34 52 40 54 47H59C55 38 56 34 57 28Z" fill="#7b4c26" stroke="none" />
        <path d="M43 28C44 34 45 38 41 47H59C55 38 56 34 57 28Z" fill="none" />
        <path d="M41 33H59" fill="none" strokeWidth={3.5} />
        {/* the knob the hand knows */}
        <path d="M31 19C31 10 40 5 50 5C60 5 69 10 69 19C69 26 60 30 50 30C40 30 31 26 31 19Z" fill="#b57a45" />
        <path d="M58 6.5C65 8 69 13 69 19C69 26 60 30 50 30C58 26 62 15 58 6.5Z" fill="#7b4c26" stroke="none" />
        <path d="M38 13C41 10 45 9 49 9" fill="none" stroke="#e8c090" strokeWidth={3} />
        <path d="M31 19C31 10 40 5 50 5C60 5 69 10 69 19C69 26 60 30 50 30C40 30 31 26 31 19Z" fill="none" />
      </g>
    </svg>
  )
}
