import { useState } from 'react'

interface Props {
  /** When the step is played for its phone, host epoch ms. */
  deadline: number
  /** Host epoch ms minus this phone's. */
  clockOffset: number
}

/** The step's clock: a brass bar drawn back to nothing as the seconds run out. Keyed by its deadline. */
export function Clock({ deadline, clockOffset }: Props) {
  const [ms] = useState(() => Math.max(0, deadline - clockOffset - Date.now()))
  return (
    <span aria-hidden className="absolute inset-x-2 bottom-0.5 h-1 overflow-hidden rounded-full bg-velvet-deep">
      <span className="absolute inset-0 origin-left animate-drain rounded-full gold-face" style={{ animationDuration: `${String(ms)}ms` }} />
    </span>
  )
}
