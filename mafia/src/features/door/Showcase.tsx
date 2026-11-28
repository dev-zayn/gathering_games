import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { ROLES } from '@shared/data/mafia-roles'
import { CardBack } from '@/features/mafia/art/CardBack'
import { FlipCard } from '@/features/mafia/cards/FlipCard'
import { ROLE_ORDER } from '@/features/mafia/data/role-looks'
import { RISE } from './door-motion'

const STEP_MS = 1500

/**
 * The deal in one picture: three cards face down, the middle one turning over
 * to show a role and what it does, turning back, the next one coming up. A
 * tap moves it on.
 */
export function Showcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [step, setStep] = useState(1)
  const next = () => {
    setStep((s) => s + 1)
  }
  useEffect(() => {
    if (!open || still) return
    const t = window.setInterval(() => {
      setStep((s) => s + 1)
    }, STEP_MS)
    return () => {
      window.clearInterval(t)
    }
  }, [open, still])

  // Odd steps show a role face up; the even ones between turn it back down for the next.
  const role = ROLE_ORDER[Math.floor(step / 2) % ROLE_ORDER.length] ?? 'mafia'
  const faceUp = step % 2 === 1
  const says = faceUp ? `${ROLES[role].name}: ${ROLES[role].short}` : 'كل واحد ياخذ ورقة بالسر…'

  return (
    <m.button
      type="button"
      variants={RISE}
      onClick={next}
      aria-label="الأدوار: دوس للدور الجاي"
      className="relative mx-auto flex w-full flex-col items-center gap-4 rounded-section pt-6 outline-none focus-visible:ring-3 focus-visible:ring-lamp short:gap-3 short:pt-2"
    >
      <div className="flex items-end justify-center" dir="ltr">
        <CardBack className="-me-6 w-22 -rotate-12 drop-shadow-lg short:w-16" />
        <FlipCard role={role} faceUp={faceUp} size="sm" className="relative z-10 w-32 short:w-24" />
        <CardBack className="-ms-6 w-22 rotate-12 drop-shadow-lg short:w-16" />
      </div>
      <span key={says} className="min-h-8 animate-pop rounded-full border-2 border-ink bg-night-dark/75 px-3 pt-0.5 font-display text-17 leading-snug text-chalk">
        {says}
      </span>
    </m.button>
  )
}
