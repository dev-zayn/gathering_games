import type { AnimationEvent } from 'react'
import type { CoupRole } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Emblem } from '../components/Emblem'
import { ROLE_STYLE } from '../lib/roles'

interface Props {
  text: string
  sub?: string
  role: CoupRole | null
  tone: 'gold' | 'crimson' | 'role'
  delay: number
  onDone: () => void
}

const TONES = {
  gold: 'border-gold-lit text-gold-lit bg-gold-soft/90',
  crimson: 'border-crimson-lit text-crimson-lit bg-crimson-soft/90',
} as const

/**
 * A decree stamped across the hall: «أنا الدوق» with the emblem, «ما
 * أصدّگ!», «كذّاب!», «انقلاب!». It slams down, throws a ring, holds, lifts.
 */
export function Stamp({ text, sub, role, tone, delay, onDone }: Props) {
  const colours = tone === 'role' && role ? ROLE_STYLE[role].chip : TONES[tone === 'role' ? 'gold' : tone]
  const end = (e: AnimationEvent) => {
    if (e.target === e.currentTarget) onDone()
  }
  return (
    <div className="absolute inset-x-0 top-1/3 flex justify-center px-6">
      <div
        onAnimationEnd={end}
        style={{ animationDelay: `${String(delay)}ms` }}
        className={cn('relative flex animate-stamp items-center gap-3 rounded-card border-4 px-5 py-3 shadow-court', colours)}
      >
        <span
          aria-hidden
          style={{ animationDelay: `${String(delay + 200)}ms` }}
          className="absolute inset-0 animate-shockwave rounded-card border-2 border-current"
        />
        {role && <Emblem role={role} className="w-12" />}
        <span dir="rtl" className="flex flex-col items-center">
          <span className="font-decree text-40 leading-none font-bold whitespace-nowrap">{text}</span>
          {sub && <span className="mt-1 text-14 font-semibold whitespace-nowrap text-ink">{sub}</span>}
        </span>
      </div>
    </div>
  )
}
