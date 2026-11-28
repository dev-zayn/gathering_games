import { Hourglass } from 'lucide-react'

/** «ننتظر 3 لاعبين»: how many the phase still waits on, a count and never names, so the night gives nothing away. */
export function WaitLine({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <p role="status" className="flex items-center justify-center gap-2 text-center font-display text-17 leading-snug text-chalk-soft">
      <Hourglass aria-hidden className="size-4 animate-float text-lamp" />
      {count === 1 ? 'ننتظر لاعب واحد' : `ننتظر ${String(count)} لاعبين`}
    </p>
  )
}
