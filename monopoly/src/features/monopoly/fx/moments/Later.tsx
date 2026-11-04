import { useEffect, useState, type ReactNode } from 'react'

/** Mounts its children after `ms`: for art whose own animation starts the moment it appears. */
export function Later({ ms, children }: { ms: number; children: ReactNode }) {
  const [due, setDue] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDue(true)
    }, ms)
    return () => {
      window.clearTimeout(timer)
    }
  }, [ms])
  return due ? children : null
}
