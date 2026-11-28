import { P } from '@/art/ink'
import { cn } from '@/lib/utils'

const BULBS = [8, 22, 36, 50, 64, 78, 92] as const

/**
 * The shop's sign: «لگطها!» painted in sumac on a cream tin board in a teal
 * frame, a row of bulbs along its top, hung from the awning on two wires and
 * swaying a little. `live` lets the bulbs glow one after another.
 */
export function ShopSign({ live = false, className }: { live?: boolean; className?: string }) {
  return (
    <div className={cn('relative flex flex-col items-center', className)}>
      <svg aria-hidden viewBox="0 0 200 28" className="h-6 w-52 short:h-4" preserveAspectRatio="none">
        <path d="M30 0L52 28M170 0L148 28" stroke={P.ink} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="origin-top animate-sway">
        <div className="tin relative rounded-card px-8 pt-5 pb-2 short:px-6 short:pt-4">
          <span aria-hidden className="absolute inset-x-6 top-2 flex justify-between">
            {BULBS.map((x, i) => (
              <svg key={x} viewBox="0 0 10 10" className="size-2.5">
                <circle
                  cx="5"
                  cy="5"
                  r="4"
                  fill={P.turmericLit}
                  stroke={P.ink}
                  strokeWidth="1.5"
                  className={cn(live && 'sign-bulb live')}
                  style={{ animationDelay: `${String(i * 300)}ms` }}
                />
              </svg>
            ))}
          </span>
          <h1 className="font-sign text-64 leading-none text-sumac [text-shadow:0_3px_0_var(--ink)] short:text-48">لگطها!</h1>
        </div>
      </div>
    </div>
  )
}
