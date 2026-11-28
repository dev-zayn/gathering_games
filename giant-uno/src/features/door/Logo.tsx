import { cn } from '@/lib/utils'

/** The name in gold, outlined in ink and leaning, over a cream ribbon with what the game is about. */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <h1 className="-rotate-3 font-display text-64 leading-none text-gold ink-outline short:text-56">بقت وحدة!</h1>
      <p className="-mt-1 rotate-1 rounded-full border-2 border-ink bg-cream px-4 pt-0.5 font-display text-17 leading-snug text-ink shadow-hard">
        خلّص ورقك قبل الكل
      </p>
    </div>
  )
}
