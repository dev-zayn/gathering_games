import { Bulbs } from '@/features/most-likely/art/Bulbs'
import { Crown } from '@/features/most-likely/art/Crown'
import { cn } from '@/lib/utils'

/** The show's sign: the name lit in gold inside a frame of bulbs taking turns to blink, the crown on top, the question on a velvet ribbon. */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <Crown className="relative z-10 -mb-4 w-20 -rotate-6 short:w-16" />
      <div className="relative rounded-card border-2 border-ink bg-stage-dark px-7 pt-4 pb-3 shadow-card short:px-6 short:pt-3 short:pb-2">
        <Bulbs across={10} down={3} />
        <h1 className="font-display text-48 leading-tight whitespace-nowrap glow-gold short:text-40">منو أكثر واحد؟</h1>
      </div>
      <p className="-mt-2 rotate-2 rounded-full border-2 border-ink bg-velvet px-4 pt-0.5 font-display text-17 leading-snug text-paper shadow-card">صوّت بالسر… والتاج لمنو؟</p>
    </div>
  )
}
