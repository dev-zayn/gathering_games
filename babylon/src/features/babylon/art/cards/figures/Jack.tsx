import { P } from '../../palette'
import { LINE, fine } from './figure'

// «ولد»: a young guard of the gate in profile, facing left, in a 40 × 100 box:
// a rounded helmet, a short belted tunic, a round shield on his back, a tall spear.
const SPEAR = 'M5.4 9.6H7V99H5.4Z'
const TIP = 'M6.2 0.4Q9.4 4.6 8.6 8.6L7.2 10.6H5.2L3.8 8.6Q3 4.6 6.2 0.4Z'
const SHIELD = 'M29.4 39.8A9.6 9.6 0 1 1 29.39 39.8Z'
const LEGS = 'M12.6 68L10.8 93H15.8L17.8 68ZM21 68L22.6 93H27.6L26.4 68Z'
const SANDALS = 'M10.4 92.4Q7.4 96.6 8.6 98.8H16.4V92.4ZM22.2 92.4V98.8H30.2Q30.6 96 27.8 92.4Z'
const TUNIC = 'M16.4 31.6Q25.4 30.6 28.6 34.4Q30.8 40 29.6 52L31.2 70.8Q20 73.6 9.4 70.8L12.2 50Q12 38.4 16.4 31.6Z'
const BELT = 'M12 49.6L29.6 50L29.8 54.2L11.6 53.8Z'
const ARM = 'M27 35Q30 43 27.6 50Q24.8 52.4 21 50.6L9.6 47Q7 46 7.6 43.4Q8.4 41.2 11 42L21.4 45Q22 40 22.8 35.6Z'
const SLEEVE = 'M27 35Q29.8 40 28.8 44.6L22.2 43.6Q22.2 38.6 22.8 35.6Z'
const HAND = 'M10.2 40.4Q6.6 39.6 5 42Q4.2 44.8 6.8 46.8Q9.8 47.6 11 45.2Z'
const FACE = 'M15 18.6Q13.8 21 12.4 22.6L10.8 25Q10.4 26.2 11.8 26.4L12.6 26.8L12.4 28.4Q13.2 28.8 12.8 29.8Q12.6 31.4 14.6 32.2L18 32.6L21 34.4L25.2 33L25.6 18.6Z'
const HAIR = 'M22.6 18Q29.6 18.6 29.4 26Q29 30.4 25.6 31.8L22.6 30Z'
const EAR = 'M21.6 22.4Q24 22.4 23.8 25.2Q23.6 28 21.4 27.8Q20.4 25.2 21.6 22.4Z'
const EYE = 'M14.2 23.2Q16 22 17.6 23Q16 24.2 14.2 23.2Z'
const HELMET = 'M13.4 21Q12.2 8.4 21.4 7.2Q30.6 7.2 30.4 19.4L29.2 25.8L25.4 24.6L25.6 20.6Q19.6 19.4 13.4 21Z'

/** The guard, his tunic in his suit's ink. */
export function Jack({ ink }: { ink: string }) {
  return (
    <g>
      <path d={SHIELD} fill={P.gold} {...LINE} />
      <circle cx={29.4} cy={49.4} r={6.2} fill="none" stroke={P.goldDeep} strokeWidth={1.2} />
      <path d={SPEAR} fill={P.goldDeep} {...LINE} />
      <path d={LEGS} fill={P.clayLit} {...LINE} />
      <path d={SANDALS} fill={P.clayDark} {...LINE} />
      <path d={TUNIC} fill={ink} {...LINE} />
      <path d="M12 66.6V70.2M15.6 67.4V71M19.2 67.6V71.6M22.8 67.6V71.4M26.4 67.2V70.8" {...fine(P.ivory, 0.8)} />
      <path d={BELT} fill={P.gold} {...LINE} />
      <path d={ARM} fill={P.clayLit} {...LINE} />
      <path d={SLEEVE} fill={ink} {...LINE} />
      <path d={HAND} fill={P.clayLit} {...LINE} />
      <path d={HAIR} fill={P.clayDark} {...LINE} />
      <path d={FACE} fill={P.clayLit} {...LINE} />
      <path d={EAR} fill={P.clayLit} {...LINE} strokeWidth={1} />
      <path d={EYE} fill={P.ink} />
      <path d={HELMET} fill={P.gold} {...LINE} />
      <path d="M13.8 17.2Q21.6 15.2 29.8 17" {...fine(P.goldDeep, 1.1)} />
      <path d={TIP} fill={P.gold} {...LINE} />
    </g>
  )
}
