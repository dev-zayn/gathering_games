import { cn } from '@/lib/utils'

const DOTS = ['bg-red', 'bg-green', 'bg-yellow', 'bg-blue'] as const

/** «لودو» in cream with a dark outline, the board's four colours in a row under it. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex flex-col items-center', className)}>
      <span
        className="font-decree leading-[1.15] whitespace-nowrap text-transparent [-webkit-text-stroke:0.07em_#2a1709] [paint-order:stroke_fill]"
        style={{
          backgroundImage: 'linear-gradient(180deg, #fffaf0 0%, #fbf1e1 45%, #f0a83a 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 4px 0 #2a1709) drop-shadow(0 12px 16px rgb(0 0 0 / 0.55))',
        }}
      >
        لودو
      </span>
      <span aria-hidden className="mt-[0.05em] flex gap-[0.12em]">
        {DOTS.map((d) => (
          <span key={d} className={cn('size-[0.22em] rounded-full border-[0.03em] border-paper-ink shadow-key', d)} />
        ))}
      </span>
    </span>
  )
}
