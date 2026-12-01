import { P } from '../../palette'
import { LINE, fine } from './figure'
import { scallops } from './scallops'

// «بنت»: a priestess of Ur in profile, facing left, in a 40 × 100 box: a gold
// headband, long hair down her back, a flounced robe in tiers, hands clasped in prayer.
const HAIR = 'M15.2 12.6Q18.6 7.4 25.2 8.4Q31.6 9.8 31.8 18.6Q32.4 28 31.4 38Q33.8 48 31.4 58.4Q28.2 59.8 25.4 56.6Q26.8 46 24.6 36L19 30Z'
const HAIR_WAVES = 'M27.6 22Q29.4 30 27.8 38M29.4 40Q30.8 48 28.6 55'
const FACE = 'M15.6 13.2Q14.2 15.4 13.6 17.6L11.2 21.8Q10.8 22.8 12.2 23L13 23.4L12.6 25Q13.4 25.6 13 26.4Q12.8 27.8 14.4 28.6Q16.6 29.6 19.4 29L20.6 33.8L25.6 33.4L24.8 14Z'
const EYE = 'M14.6 19.4Q16.4 18.2 18 19.2Q16.4 20.4 14.6 19.4Z'
const BAND = 'M14.6 14.8Q20.2 11.4 26.6 12.2L26.8 15.2Q20.4 14.6 15 17.8Z'
const ROBE = 'M16.4 33.4Q24 31.6 29.6 35Q31.6 38.4 31.2 46L34.2 95.6H6.2L10.2 50Q11 38.4 16.4 33.4Z'
const TIERS: readonly (readonly [number, number, number])[] = [
  [56, 9.4, 32],
  [67, 8.6, 32.6],
  [78, 7.8, 33.2],
  [89, 7, 33.8],
]
const BEADS = 'M17 33.2Q21.4 36.2 26.2 34.2'
const ARMS = 'M26 37.6Q29.4 46 26.8 51.6Q23.2 53.6 19 51L13.4 47.4Q10.8 45.6 12.2 43.2Q13.8 41.4 16.4 43L21 45.6Q21.6 41 22.4 37Z'
const HANDS = 'M14.6 40.8Q10.8 39.4 9.4 42.4Q8.8 45.6 11.8 46.8Q14.4 46.8 15.2 44.6Z'
const FEET = 'M7 95.4Q5.4 98.8 8 99.4H15.4V95.4ZM24 95.4V99.4H31.8Q33.6 98.6 32.4 95.4Z'

/** The queen, her robe in her suit's ink. */
export function Queen({ ink }: { ink: string }) {
  return (
    <g>
      <path d={HAIR} fill={P.clayDark} {...LINE} />
      <path d={HAIR_WAVES} {...fine(P.clay, 0.8)} />
      <path d={FEET} fill={P.clayLit} {...LINE} />
      <path d={ROBE} fill={ink} {...LINE} />
      {TIERS.map(([y, x0, x1]) => (
        <path key={y} d={scallops(x0, x1, y, 3.2)} {...fine(P.ivory, 1)} />
      ))}
      <path d={ARMS} fill={ink} {...LINE} />
      <path d={HANDS} fill={P.clayLit} {...LINE} />
      <path d={FACE} fill={P.clayLit} {...LINE} />
      <path d={BEADS} {...fine(P.gold, 1.8)} strokeDasharray="0.1 2.2" />
      <path d={EYE} fill={P.ink} />
      <path d="M14.4 17.6Q16.4 16.6 18.6 17.4" {...fine(P.ink, 0.9)} />
      <path d={BAND} fill={P.gold} {...LINE} />
      <circle cx={20.6} cy={13.6} r={1.9} fill={P.goldLit} {...LINE} strokeWidth={0.9} />
    </g>
  )
}
