import { ring } from '../geometry'
import type { WearProps } from './types'

const DRAPE =
  'M50 11.5C69 11.5 80 25 80.5 44C81 60 80 71 85 81C77 89 64 91.5 50 91.5C36 91.5 23 89 15 81C20 71 19 60 19.5 44C20 25 31 11.5 50 11.5Z'
const DRAPE_SHADE =
  'M70 18C77 25 80.2 34 80.5 44C81 60 80 71 85 81C80 85 74 88 66 89.6C72 75 74 50 70 18Z'
const RIM =
  'M50 16C66.5 16 75.5 28 75.5 45.5C75.5 62 65 74 50 74C35 74 24.5 62 24.5 45.5C24.5 28 33.5 16 50 16Z' +
  'M50 27.6C61.2 27.6 68.8 35 68.8 46.4C68.8 58.6 60.4 68.2 50 68.2C39.6 68.2 31.2 58.6 31.2 46.4C31.2 35 38.8 27.6 50 27.6Z'

/** A hijab that frames the face and wraps under the chin, pinned at the side. */
export function Hijab({ look, layer }: WearProps) {
  const { wrap } = look
  if (layer === 'back') {
    return (
      <>
        <path d={DRAPE} fill={wrap.base} />
        <path d={DRAPE_SHADE} fill={wrap.shade} stroke="none" />
      </>
    )
  }
  return (
    <>
      <path d={RIM} fill={wrap.base} fillRule="evenodd" />
      <path d="M28 52C27 36 36.6 22.2 50 22.2C63.4 22.2 73 36 72 52" fill="none" stroke={wrap.lit} strokeWidth={2} />
      <path d={ring(64, 69.4, 2.1)} fill="#f6b23a" strokeWidth={1.8} />
    </>
  )
}
