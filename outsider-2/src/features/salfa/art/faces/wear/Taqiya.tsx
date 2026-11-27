import type { WearProps } from './types'

const DOME = 'M28.4 33.4C28.4 18.4 38 12.4 50 12.4C62 12.4 71.6 18.4 71.6 33.4C64.6 30.8 57 29.8 50 29.8C43 29.8 35.4 30.8 28.4 33.4Z'
const DOME_SHADE = 'M62 15C68 18.6 71.6 25 71.6 33.4C69 32.4 66.6 31.6 64 31C65 25.4 64.6 19.6 62 15Z'
const KNIT = 'M32.6 28.6C42 25.6 58 25.6 67.4 28.6M34.6 22.2C43 19.2 57 19.2 65.4 22.2M40.4 16.6C46 14.6 54 14.6 59.6 16.6'
const SIDEBURNS = 'M27.6 36C27 40 27.4 44 28 47.4L31.2 46.4C30.6 42.4 30.6 38.4 31.2 35ZM72.4 36C73 40 72.6 44 72 47.4L68.8 46.4C69.4 42.4 69.4 38.4 68.8 35Z'

/** أبو جاسم's white knitted طاقية. */
export function Taqiya({ look, layer }: WearProps) {
  if (layer === 'back') return null
  const { wrap } = look
  return (
    <>
      <path d={SIDEBURNS} fill={look.hair} />
      <path d={DOME} fill={wrap.base} />
      <path d={DOME_SHADE} fill={wrap.shade} stroke="none" />
      <path d={KNIT} fill="none" stroke={wrap.shade} strokeWidth={2} strokeDasharray="0.01 3.4" />
    </>
  )
}
