import type { ClockId } from '@shared/protocol'
import { PickRow } from './PickRow'

const CHOICES: readonly { value: ClockId; title: string; note: string }[] = [
  { value: 'none', title: 'بلا', note: 'على راحتكم' },
  { value: '3+2', title: '3+2', note: 'خاطف' },
  { value: '5+3', title: '5+3', note: 'سريع' },
  { value: '10+5', title: '10+5', note: 'هادي' },
  { value: '15+10', title: '15+10', note: 'طويل' },
  { value: '30+0', title: '30', note: 'كلاسيك' },
]

/** The clock: minutes each and the seconds added after every move. */
export function ClockPicker({ value, onChange }: { value: ClockId; onChange: (next: ClockId) => void }) {
  return (
    <PickRow<ClockId>
      title="الساعة"
      note="دقايق لكل واحد + ثواني تنزاد بعد كل نقلة"
      columns="grid-cols-3"
      choices={CHOICES}
      value={value}
      onChange={onChange}
    />
  )
}
