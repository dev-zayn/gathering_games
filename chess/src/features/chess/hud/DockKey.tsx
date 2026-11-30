import type { ComponentType } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  icon: ComponentType<{ className?: string }>
  label: string
  onClick: () => void
  disabled?: boolean
  tone?: 'plain' | 'danger' | 'glaze'
}

/** One key in the dock: a round walnut key with brass rim, its word under it. */
export function DockKey({ icon: Icon, label, onClick, disabled, tone = 'plain' }: Props) {
  return (
    <Button
      variant="ghost"
      disabled={disabled}
      onClick={onClick}
      className="h-auto min-w-0 flex-1 flex-col gap-1 rounded-control px-0.5 py-1 hover:bg-transparent"
    >
      <span
        className={cn(
          'grid size-11 place-items-center rounded-full border-2 shadow-key transition-transform group-active/button:translate-y-0.5',
          tone === 'danger' ? 'border-crimson-deep bg-crimson-soft text-crimson-lit' : tone === 'glaze' ? 'border-turquoise-deep turquoise-face text-paper-lit' : 'border-gold-deep wood-face text-gold-lit',
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="text-11 leading-none font-semibold text-ink-soft">{label}</span>
    </Button>
  )
}
