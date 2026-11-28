import { ROLES, type Role } from '@shared/data/mafia-roles'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { RolePortrait } from '../art/RolePortrait'
import { ROLE_LOOK } from '../data/role-looks'
import { mafiaStore, useMafiaOptions } from '../mafia-store'

const SPECIAL: readonly Role[] = ['doctor', 'detective']

/** The special roles the host deals, each a tile with its portrait that the lamp lights when it is in. */
export function RolePicker() {
  const opts = useMafiaOptions()
  const value = SPECIAL.filter((r) => (r === 'doctor' ? opts.doctor : opts.detective))
  return (
    <div className="flex flex-col gap-2">
      <ToggleGroup
        type="multiple"
        variant="tile"
        value={value}
        onValueChange={(v) => {
          mafiaStore.set({ doctor: v.includes('doctor'), detective: v.includes('detective') })
        }}
        className="grid w-full grid-cols-2 gap-3"
      >
        {SPECIAL.map((role) => (
          <ToggleGroupItem key={role} value={role} aria-label={ROLES[role].name} className="h-auto flex-col gap-1 py-2.5 whitespace-normal">
            <span className={cn('size-14 overflow-hidden rounded-full border-2 border-ink grayscale transition group-data-[state=on]/toggle:grayscale-0', ROLE_LOOK[role].panel)}>
              <RolePortrait role={role} className="size-full" />
            </span>
            <span className="font-display text-20 leading-tight">{ROLES[role].name}</span>
            <span className="text-11 leading-snug font-medium">{ROLES[role].short}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-center text-12 text-ink-soft">المافيا والمواطنين بكل لعبة. دوس على دور حتى تشيله أو ترجّعه.</p>
    </div>
  )
}
