import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { playSolo } from '@/lib/realtime/connection'
import { PieceArt } from '../art/pieces'
import { ClockPicker } from '../lobby/ClockPicker'
import { localOptions, patchSetup, useSetup } from '../lobby/setup-store'
import { SlabSheet } from '../sheets/SlabSheet'

/** Two people and one phone: the board between them, each plays their move and passes it. */
export function LocalSheet({ onClose }: { onClose: () => void }) {
  const setup = useSetup()
  return (
    <SlabSheet
      title="اثنين بموبايل واحد"
      bare
      onClose={onClose}
      footer={
        <Button size="xl" className="w-full font-decree text-24" onClick={() => { playSolo(localOptions(setup)) }}>
          <Play />
          يلا نلعب
        </Button>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <span dir="ltr" className="flex items-end">
          <PieceArt type="k" color="w" className="size-20 -rotate-6" />
          <PieceArt type="k" color="b" className="-ms-4 size-20 rotate-6" />
        </span>
        <p className="text-center text-14 leading-relaxed text-ink-soft">حطّوا الموبايل بيناتكم: الأبيض يبدي، وكل واحد يلعب نقلته ويخلّي الثاني. تگدرون ترجّعون نقلة.</p>
        <div className="w-full">
          <ClockPicker value={setup.soloClock} onChange={(soloClock) => { patchSetup({ soloClock }) }} />
        </div>
      </div>
    </SlabSheet>
  )
}
