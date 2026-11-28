import { cn } from '@/lib/utils'

/** The name in red neon over the street, flickering now and then, and what the game asks on a strip of newsprint. */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <h1 className="animate-flicker px-4 font-display text-96 leading-tight neon-blood short:text-72">المافيا</h1>
      <p className="-mt-3 -rotate-2 rounded-paper newsprint px-4 pt-0.5 font-display text-20 leading-snug text-ink shadow-paper short:-mt-2 short:text-17">
        منو القاتل بيناتنا؟
      </p>
    </div>
  )
}
