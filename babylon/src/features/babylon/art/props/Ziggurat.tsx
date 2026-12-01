import { cn } from '@/lib/utils'
import { P } from '../palette'
import { Relief } from '../Relief'
import { CLAY } from '../tones'

// Three terraces of fired brick, the temple on top glazed in lapis, the stair up the middle.
const TIERS = ['M6 92L10 72H90L94 92Z', 'M20 72L23 54H77L80 72Z', 'M33 54L35 39H65L67 54Z'] as const
const COURSES = 'M9 82H91M21.6 63H78.4M34 46.5H66'
const JOINTS = 'M24 72V82M40 72V82M60 72V82M76 72V82M32 82V92M50 82V92M68 82V92M34 54V63M66 54V63M48 63V72M42 39V46.5M58 39V46.5'
const STAIR = 'M43 92L45 54H55L57 92Z'
const STEPS = 'M43.4 86H56.6M43.8 80H56.2M44.1 74H55.9M44.4 68H55.6M44.7 62H55.3M44.9 58H55.1'
const SHRINE = 'M39 39V25H61V39Z'
const DOOR = 'M46.6 39V31.6Q50 28.4 53.4 31.6V39Z'

/** A small ziggurat: clay terraces, a stair, a lapis shrine with a gold door. */
export function Ziggurat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <Relief figure={{ parts: TIERS, cuts: `${COURSES}${JOINTS}` }} tone={CLAY} rim={1.2} edge={1.6} cut={1.2} />
      <Relief figure={{ parts: [STAIR], cuts: STEPS }} tone={{ ...CLAY, base: P.clayLit, lit: P.tablet }} rim={0.9} edge={1.4} cut={1.2} />
      <Relief figure={{ parts: [SHRINE] }} tone={{ base: P.lapis, lit: P.lapisLit, shade: P.lapisDeep, line: P.clayDark }} rim={1} edge={1.5} />
      <path d="M38 25H62" stroke={P.gold} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M41 21.6H45V25H41ZM48 21.6H52V25H48ZM55 21.6H59V25H55Z" fill={P.gold} stroke={P.clayDark} strokeWidth={1} />
      <path d={DOOR} fill={P.gold} stroke={P.clayDark} strokeWidth={1.2} />
    </svg>
  )
}
