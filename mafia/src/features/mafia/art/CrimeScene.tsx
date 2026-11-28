import { cn } from '@/lib/utils'
import { INK, P } from './palette'

export type Scene = 'body' | 'saved' | 'quiet'

/**
 * The morning paper's photograph (viewBox 0 0 160 90): the chalk outline on the
 * wet pavement and the hat it lost, the doctor's bag left by a door, or a quiet
 * moon over the roofs.
 */
export function CrimeScene({ scene, className }: { scene: Scene; className?: string }) {
  return (
    <svg viewBox="0 0 160 90" className={cn('block', className)} aria-hidden>
      <rect width={160} height={90} fill={P.nightLit} />
      {scene === 'quiet' ? (
        <>
          <rect width={160} height={90} fill={P.night} />
          <circle cx={118} cy={30} r={14} fill={P.moon} />
          <path d="M0 90 V60 H22 V48 H40 V66 H58 V40 H78 V58 H96 V52 H118 V70 H136 V56 H160 V90 Z" fill={P.nightDeep} />
          <g fill={P.lamp} opacity={0.85}>
            <rect x={28} y={54} width={4} height={5} />
            <rect x={64} y={48} width={4} height={5} />
            <rect x={142} y={62} width={4} height={5} />
          </g>
        </>
      ) : (
        <>
          {/* Paving: a grid going into the distance. */}
          <g stroke={P.pane} strokeWidth={1.2}>
            <path d="M0 30 H160 M0 52 H160 M0 76 H160 M30 0 L18 90 M70 0 L64 90 M110 0 L112 90 M146 0 L156 90" />
          </g>
          <ellipse cx={92} cy={64} rx={40} ry={9} fill={P.moon} opacity={0.08} />
          {scene === 'body' ? (
            <>
              {/* The chalk line round where they lay: the figure stroked fat in chalk, then thinner in the pavement's blue, so only its edge is left. */}
              <Figure colour={P.paperLit} limb={10} torso={19} head={9.5} />
              <Figure colour={P.nightLit} limb={6} torso={15} head={7.5} />
              <g stroke={INK} strokeWidth={1.5} strokeLinejoin="round" transform="rotate(-14 30 72)">
                <ellipse cx={30} cy={74} rx={14} ry={3.5} fill={P.charcoal} />
                <path d="M20 74 Q19 62 26 61 Q30 64 34 61 Q41 62 40 74 Z" fill={P.charcoal} />
                <path d="M20.5 70 Q30 72 39.5 70" fill="none" stroke={P.blood} strokeWidth={2} />
              </g>
            </>
          ) : (
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
              <path d="M66 44 Q66 36 80 36 Q94 36 94 44" fill="none" strokeWidth={3} />
              <rect x={56} y={44} width={48} height={30} rx={5} fill={P.doctorDeep} />
              <rect x={56} y={44} width={48} height={8} rx={4} fill={P.doctor} />
              <path d="M80 54 V68 M73 61 H87" stroke={P.paperLit} strokeWidth={4} strokeLinecap="round" />
            </g>
          )}
        </>
      )}
    </svg>
  )
}

const LIMBS = 'M62 41 L70 26 L80 19 M63 50 L60 64 L69 73 M90 44 L108 35 L124 31 M90 50 L106 59 L119 70'

/** A figure lying on the ground, as one shape: limbs, a torso and a head. */
function Figure({ colour, limb, torso, head }: { colour: string; limb: number; torso: number; head: number }) {
  return (
    <g stroke={colour} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={LIMBS} strokeWidth={limb} />
      <path d="M56 45 L90 47" strokeWidth={torso} />
      <circle cx={45} cy={42} r={head} fill={colour} stroke="none" />
    </g>
  )
}
