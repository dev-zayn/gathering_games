import { CategoryPicker } from '../lobby/CategoryPicker'
import { SetupPanel } from '../lobby/SetupPanel'
import { PaperSheet } from '../sheets/PaperSheet'

/** The گعدة this phone deals when it hosts, set before the room: the lobby shows the same and keeps it. */
export function SetupSheet({ onClose }: { onClose: () => void }) {
  return (
    <PaperSheet title="رتّب الگعدة" description="شلون تسألون، كم دور، والسوالف" onClose={onClose}>
      <div className="flex flex-col gap-4 pb-2">
        <SetupPanel />
        <CategoryPicker />
      </div>
    </PaperSheet>
  )
}
