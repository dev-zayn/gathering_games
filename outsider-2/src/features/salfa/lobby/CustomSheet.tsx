import { useState } from 'react'
import { Save, Trash2 } from 'lucide-react'
import { CATEGORIES } from '@shared/data/categories'
import { CUSTOM_LIMITS, MIN_WORDS, secretsOf, splitLines } from '@shared/words'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { saveCustom, useSetup } from './setup-store'

interface Props {
  /** Empty for a new one. */
  name: string
  lines: readonly string[]
  onClose: () => void
}

/**
 * A category only the group knows: a name, then a word a line (or comma
 * separated). «اريل = قاسم» shows the insiders whom a nickname means; the one
 * outside the talk only ever sees the category's name.
 */
export function CustomSheet({ name, lines, onClose }: Props) {
  const setup = useSetup()
  const [title, setTitle] = useState(name)
  const [text, setText] = useState(lines.join('\n'))
  const words = splitLines(text).slice(0, CUSTOM_LIMITS.lines)
  const clean = title.trim().slice(0, CUSTOM_LIMITS.title)
  const clash = clean in CATEGORIES || (clean !== name && clean in setup.custom)
  const enough = secretsOf(words).length >= MIN_WORDS
  const full = Object.keys(setup.custom).length >= CUSTOM_LIMITS.categories && !name
  return (
    <Sheet
      open
      onOpenChange={(o) => {
        if (!o) onClose()
      }}
    >
      <SheetContent side="bottom" className="gap-3">
        <SheetHeader className="p-0 text-start">
          <SheetTitle>{name ? 'عدّل سالفة الشلة' : 'سالفة جديدة للشلة'}</SheetTitle>
          <SheetDescription>كلمات ما يعرفها غيركم: ألقاب، أماكن، قصص. كل كلمة بسطر، و«لقب = اسم» حتى اللي يعرف يشوف شنو تعني.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="custom-name">اسم السالفة</Label>
          <Input id="custom-name" value={title} maxLength={CUSTOM_LIMITS.title} placeholder="مثلاً: مصطلحات الشلة" onChange={(e) => { setTitle(e.target.value) }} />
          {clash && <span className="text-12 text-pome">هالاسم موجود، اختار غيره</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="custom-lines">{`الكلمات (${String(words.length)})`}</Label>
          <Textarea id="custom-lines" dir="auto" value={text} rows={6} placeholder={'اريل = قاسم\nحبار = سجاد\nكرايب'} onChange={(e) => { setText(e.target.value) }} />
          {!enough && <span className="text-12 text-ink-faint">{`تحتاج ${String(MIN_WORDS)} كلمات على الأقل`}</span>}
          {full && <span className="text-12 text-pome">{`${String(CUSTOM_LIMITS.categories)} سوالف بالأكثر`}</span>}
        </div>
        <div className="flex gap-2">
          {name && (
            <Button variant="paper" size="lg" aria-label="احذفها" onClick={() => { saveCustom(name, [], name); onClose() }}>
              <Trash2 />
            </Button>
          )}
          <Button
            size="lg"
            className="flex-1"
            disabled={!clean || clash || !enough || full}
            onClick={() => {
              saveCustom(clean, words.map((w) => w.slice(0, CUSTOM_LIMITS.chars)), name || undefined)
              onClose()
            }}
          >
            <Save />
            احفظها
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
