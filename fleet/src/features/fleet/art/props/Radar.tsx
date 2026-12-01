import { cn } from '@/lib/utils'
import { arc, circle, INK, num, polar, rivet } from '../kit'
import { P } from '../palette'
import { Scope } from '../fx/Scope'
import { stripes } from './stripes'

const PANEL = 'M22 6H338Q352 6 352 20V220Q352 234 338 234H22Q8 234 8 220V20Q8 6 22 6Z'
const PANEL_LIT = 'M22 6H338Q352 6 352 20V22H8V20Q8 6 22 6Z'
const BAY_L = 'M28 30H82Q86 30 86 34V192Q86 196 82 196H28Q24 196 24 192V34Q24 30 28 30Z'
const BAY_R = 'M278 30H332Q336 30 336 34V192Q336 196 332 196H278Q274 196 274 192V34Q274 30 278 30Z'
const RIVETS = [[16, 14], [180, 14], [344, 14], [16, 226], [344, 226], [16, 120], [344, 120]].map(([x = 0, y = 0]) => rivet(x, y, 3))
const LAMPS: readonly (readonly [string, number, boolean])[] = [[P.red, 52, true], [P.yellow, 82, false], [P.radar, 112, true]]
const GAUGE_TICKS = Array.from({ length: 9 }, (_, i) => {
  const deg = -120 + i * 30
  const [x0, y0] = polar(305, 64, 17, deg)
  const [x1, y1] = polar(305, 64, 21, deg)
  return `M${num(x0)} ${num(y0)}L${num(x1)} ${num(y1)}`
}).join('')
const KNOB_TICKS = Array.from({ length: 7 }, (_, i) => {
  const deg = -135 + i * 45
  const [x0, y0] = polar(55, 160, 20, deg)
  const [x1, y1] = polar(55, 160, 24, deg)
  return `M${num(x0)} ${num(y0)}L${num(x1)} ${num(y1)}`
}).join('')
/** Stencilled stock numbers in bars, no words: a plate's code. */
const CODE = 'M286 168H300M304 168H310M314 168H326M286 176H292M296 176H316M320 176H326M286 184H306M310 184H316'

/** The title screen's radar console: a gunmetal panel, a big round scope (its sweep
 *  turns under `.live`, its lamps blink), lamps and a knob in one bay, a gauge,
 *  switches and a stencilled code in the other, a hazard band along its foot. */
export function Radar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={PANEL} fill={P.panel} strokeWidth={4} />
        <path d={PANEL_LIT} fill={P.panelLit} stroke="none" />
        <path d={`${BAY_L}${BAY_R}`} fill={P.panelDeep} strokeWidth={2.4} />
        {RIVETS.map((r) => (
          <g key={r.d} stroke="none">
            <path d={r.d} fill={P.panelDeep} />
            <path d={r.lit} fill={P.steelLit} />
          </g>
        ))}
        {/* the scope in its bezel */}
        <path d={circle(180, 112, 98)} fill={P.steel} strokeWidth={4} />
        <path d={arc(180, 112, 93, 285, 435)} fill="none" stroke={P.steelLit} strokeWidth={5} />
        <path d={arc(180, 112, 93, 120, 240)} fill="none" stroke={P.panel} strokeWidth={5} />
        <Scope cx={180} cy={112} r={86} blips={[[42, 0.58], [118, 0.82], [205, 0.4], [300, 0.7]]} />
        <path d={circle(180, 112, 86)} fill="none" strokeWidth={4} />
        {/* the left bay: three lamps and a knob */}
        {LAMPS.map(([color, y, blink]) => (
          <g key={color} className={blink ? 'lamp-blink' : undefined}>
            <path d={circle(55, y, 13)} fill={color} stroke="none" opacity={0.18} />
            <path d={circle(55, y, 9)} fill={color} strokeWidth={3} />
            <path d={circle(52, y - 3, 3)} fill={P.white} stroke="none" opacity={0.6} />
          </g>
        ))}
        <path d={KNOB_TICKS} fill="none" stroke={P.yellow} strokeWidth={2.2} />
        <path d={circle(55, 160, 16)} fill={P.steel} strokeWidth={3} />
        <path d={arc(55, 160, 13, 290, 420)} fill="none" stroke={P.steelLit} strokeWidth={2.6} />
        <path d="M55 160L64 151" fill="none" stroke={P.yellow} strokeWidth={3.4} />
        {/* the right bay: a gauge, three switches, a code */}
        <path d={circle(305, 64, 24)} fill={P.glass} strokeWidth={3} />
        <path d={GAUGE_TICKS} fill="none" stroke={P.radar} strokeWidth={2} />
        <path d="M305 64L317 52" fill="none" stroke={P.radarLit} strokeWidth={2.6} />
        <path d={circle(305, 64, 3)} fill={P.radarLit} stroke="none" />
        {[289, 305, 321].map((x, i) => (
          <g key={x}>
            <path d={`M${num(x - 6)} 118H${num(x + 6)}V138H${num(x - 6)}Z`} fill={P.steel} strokeWidth={2.4} />
            <path d={`M${num(x)} 128L${num(x)} ${num(i === 1 ? 140 : 114)}`} fill="none" strokeWidth={6} />
            <path d={`M${num(x)} 128L${num(x)} ${num(i === 1 ? 140 : 114)}`} fill="none" stroke={P.steelLit} strokeWidth={2.6} />
            <path d={circle(x, i === 1 ? 141 : 113, 3.6)} fill={P.yellow} strokeWidth={2} />
          </g>
        ))}
        <path d={CODE} fill="none" stroke={P.yellow} strokeWidth={4} strokeLinecap="butt" opacity={0.85} />
        {/* the hazard band along the foot */}
        <svg x={24} y={206} width={312} height={18} viewBox="0 0 312 18">
          <rect width={312} height={18} fill={P.yellow} />
          <path d={stripes(312, 18)} fill={P.ink} stroke="none" />
          <rect width={312} height={2.4} fill={P.yellowLit} opacity={0.5} />
        </svg>
        <path d="M24 206H336V224H24Z" fill="none" strokeWidth={2.4} />
      </g>
    </svg>
  )
}
