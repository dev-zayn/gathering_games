import type { WearProps } from './types'

const TEMPLES =
  'M29.6 45C29 39 29.4 34.6 31.4 31.4L34.6 33.4C33 36.4 32.6 40.6 32.6 45ZM70.4 45C71 39 70.6 34.6 68.6 31.4L65.4 33.4C67 36.4 67.4 40.6 67.4 45Z'
const CAP = 'M32 31.4C31.4 24 34 17.4 39 13.6L50 18.4L61 13.6C66 17.4 68.6 24 68 31.4C62 29.4 56 28.8 50 28.8C44 28.8 38 29.4 32 31.4Z'

/** الأفندي's black sidara, the Faisal cap, worn a little to one side. */
export function Sidara({ look, layer }: WearProps) {
  if (layer === 'back') return null
  const { wrap } = look
  return (
    <>
      <path d={TEMPLES} fill={look.hair} />
      <g transform="rotate(-6 50 24)">
        <path d={CAP} fill={wrap.base} />
        <path d="M38.8 14.6C35.8 18.4 34.6 23 34.6 28.4" fill="none" stroke={wrap.lit} strokeWidth={2} />
        <path d="M33.4 26.8C44 23.8 56 23.8 66.6 26.8" fill="none" stroke={wrap.lit} strokeWidth={1.6} />
      </g>
    </>
  )
}
