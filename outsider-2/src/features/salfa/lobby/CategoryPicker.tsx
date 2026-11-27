import { useState } from 'react'
import { Pencil, Plus } from 'lucide-react'
import { CATEGORY_NAMES } from '@shared/data/categories'
import { MIN_WORDS, secretsOf } from '@shared/words'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CustomSheet } from './CustomSheet'
import { toggleCategory, useSetup } from './setup-store'

/** The categories as stickers to switch on and off, and the group's own, written here. */
export function CategoryPicker() {
  const setup = useSetup()
  const [editing, setEditing] = useState<{ name: string } | null>(null)
  const own = Object.keys(setup.custom)
  const on = setup.enabled.filter((c) => CATEGORY_NAMES.includes(c) || own.includes(c)).length
  const chip = (name: string, mine: boolean) => {
    const picked = setup.enabled.includes(name)
    const short = mine && secretsOf(setup.custom[name]).length < MIN_WORDS
    return (
      <li key={name} className="flex">
        <button
          type="button"
          aria-pressed={picked}
          disabled={short}
          onClick={() => {
            toggleCategory(name)
          }}
          className={cn(
            'min-h-10 rounded-full border-[2.5px] border-ink px-3 font-display text-14 shadow-sticker-sm transition active:translate-y-0.5 disabled:opacity-50',
            picked ? 'bg-carpet text-paper' : 'bg-paper text-ink-soft',
            mine && 'rounded-e-none border-e-0',
          )}
        >
          {name}
        </button>
        {mine && (
          <button
            type="button"
            aria-label={`عدّل ${name}`}
            onClick={() => {
              setEditing({ name })
            }}
            className="grid min-h-10 w-9 place-items-center rounded-e-full border-[2.5px] border-ink bg-saffron-soft text-ink shadow-sticker-sm"
          >
            <Pencil className="size-4" />
          </button>
        )}
      </li>
    )
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="font-display text-16 leading-tight text-ink">السوالف</span>
        <span className="text-12 text-ink-faint">{on === 0 ? 'فعّل وحدة على الأقل' : `${String(on)} مفعّلة`}</span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {CATEGORY_NAMES.map((c) => chip(c, false))}
        {own.map((c) => chip(c, true))}
        <li>
          <Button
            variant="paper"
            size="sm"
            className="rounded-full"
            onClick={() => {
              setEditing({ name: '' })
            }}
          >
            <Plus />
            سالفة الشلة
          </Button>
        </li>
      </ul>
      {editing && (
        <CustomSheet
          name={editing.name}
          lines={setup.custom[editing.name] ?? []}
          onClose={() => {
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}
