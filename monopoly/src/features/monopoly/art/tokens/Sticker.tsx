import type { ReactNode } from 'react'

/** The die-cut: the art itself drawn twice behind itself, forced flat by tokens.css
 *  (a soft edge, then the thick cream), so every moving part keeps its own border.
 *  `free` floats on top without a border: steam, puffs, bubbles. */
export function Sticker({ children, free }: { children: ReactNode; free?: ReactNode }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g className="tk-edge">{children}</g>
      <g className="tk-cream">{children}</g>
      <g stroke="#2a1c10" strokeWidth={2.5}>
        {children}
      </g>
      {free}
    </g>
  )
}
