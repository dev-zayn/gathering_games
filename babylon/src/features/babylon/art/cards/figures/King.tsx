import { P } from '../../palette'
import { LINE, fine } from './figure'

// «شايب»: a king of the Hammurabi stele in profile, facing left, in a 40 × 100 box:
// a tall cylindrical crown, a squared beard in rows of curls, a fringed robe, a staff.
const STAFF = 'M5.2 30.5H7.2V97.5H5.2Z'
const KNOB = 'M6.2 25.6A3 3 0 1 1 6.19 25.6Z'
const ROBE = 'M23 35.4Q30.4 35.6 31.2 41.4Q32.2 66 33.6 95.6H7.6Q8.4 70 10.6 45.4Q11.6 38.4 16 36Z'
const SHAWL = 'M31.4 47.6L9.6 70.4L9.2 76.8L32 53.2Z'
const FRINGE = 'M9.6 76.8L32 53.2'
const HEM = 'M7.8 91.4H33.4'
const FEET = 'M7.4 95.4Q6 98.6 8.4 99.2H17.2V95.4ZM21 95.4V99.2H30.6Q32.6 98.4 31.2 95.4Z'
const ARM = 'M27.4 38.6Q31.6 47 28.4 55.2Q25 58.2 20.4 56L10.4 53Q7.6 52.2 8 49.4Q8.6 46.8 11.2 47.4L20.8 49Q21.6 44 22.6 39.4Z'
const HAND = 'M10.6 46.2Q7.4 45.4 5.6 47.4Q4.6 49.6 6 51.6Q7.6 53.4 10.8 52.6Z'
const FACE = 'M14.2 19.6L13.4 21.6Q12.6 22.6 11.6 24L9.4 27.2Q9 28.2 10.6 28.4L12.4 28.6L13.2 30L21 33.4L24.6 31L25.8 19.6Z'
const HAIR = 'M23.2 19.2Q30.8 18.8 31.4 26Q32 31.6 30.4 36.6Q27 38.4 23.4 36.8Q24.6 30 23.2 19.2Z'
const BEARD = 'M11.6 29.6Q13 28.4 14.8 29.2Q17.4 30.6 21.8 30.2L22.8 32Q23.6 39 22.6 45.4Q17.6 47.8 12.4 45.8Q10.6 37.8 11.6 29.6Z'
const CURLS = 'M12.4 34H22.8M12.2 38H23M12.6 42H22.8M25.6 30.4H30.8M24.8 34.2H30.4'
const EAR = 'M22.6 22.6Q25 22.6 24.8 25.4Q24.6 28.2 22.4 28Q21.4 25.4 22.6 22.6Z'
const EYE = 'M13.8 23.4Q15.6 22.2 17.4 23.2Q15.6 24.4 13.8 23.4Z'
const BROW = 'M13.6 21.6Q15.8 20.6 18.2 21.4'
const CROWN = 'M14.2 20L12.6 5.6Q20.6 2.6 28.6 5.6L27.2 20Q20.6 21.8 14.2 20Z'
const CROWN_BANDS = 'M13.2 10.8Q20.6 8.6 28 10.8M13.7 15.6Q20.6 13.6 27.6 15.6'
const SPIKE = 'M18.8 4.4L20.6 0.4L22.4 4.4Z'

/** The king, his robe and the shade of it in his suit's ink. */
export function King({ ink }: { ink: string }) {
  return (
    <g>
      <path d={STAFF} fill={P.gold} {...LINE} />
      <path d={KNOB} fill={P.gold} {...LINE} />
      <path d={FEET} fill={P.clayLit} {...LINE} />
      <path d={ROBE} fill={ink} {...LINE} />
      <path d={SHAWL} fill={P.gold} {...LINE} />
      <path d={FRINGE} {...fine(P.ivory, 1.1)} strokeDasharray="0.1 1.6" />
      <path d={HEM} {...fine(P.gold, 1.6)} />
      <path d="M12 93.4V95.4M16 93.4V95.4M20 93.4V95.4M24 93.4V95.4M28 93.4V95.4" {...fine(P.ivory, 0.8)} />
      <path d={ARM} fill={ink} {...LINE} />
      <path d="M22.4 49.6L26.6 50.4" {...fine(P.ivory, 0.8)} />
      <path d={HAND} fill={P.clayLit} {...LINE} />
      <path d={HAIR} fill={P.clayDark} {...LINE} />
      <path d={FACE} fill={P.clayLit} {...LINE} />
      <path d={EAR} fill={P.clayLit} {...LINE} strokeWidth={1} />
      <path d={BEARD} fill={P.clayDark} {...LINE} />
      <path d={CURLS} {...fine(P.clay, 0.8)} />
      <path d={EYE} fill={P.ink} />
      <path d={BROW} {...fine(P.ink, 0.9)} />
      <path d={CROWN} fill={P.gold} {...LINE} />
      <path d={CROWN_BANDS} {...fine(P.goldDeep, 1)} />
      <path d={SPIKE} fill={P.gold} {...LINE} />
    </g>
  )
}
