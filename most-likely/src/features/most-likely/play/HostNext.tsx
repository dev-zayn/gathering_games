import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dock } from './Dock'

interface Props {
  isHost: boolean
  children: ReactNode
  onNext: () => void
}

/** The host turns the next card (or calls the crowning); everyone else waits on them. */
export function HostNext({ isHost, children, onNext }: Props) {
  return (
    <Dock>
      {isHost ? (
        <Button size="xl" className="animate-rise-in" onClick={onNext}>
          {children}
        </Button>
      ) : (
        <p className="py-3 text-center font-display text-20 leading-snug text-chalk-soft">ننتظر صاحب الغرفة يقلب البطاقة…</p>
      )}
    </Dock>
  )
}
