import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tile } from '../art'

/** Friends passing one phone: the next hand face down until its player takes the phone and says so. */
export function Handover({ name, count, onShow }: { name: string; count: number; onShow: () => void }) {
  return (
    <div className="flex min-h-24 flex-col items-center justify-end gap-1.5 pt-2">
      <span dir="ltr" className="flex -space-x-3">
        {Array.from({ length: Math.min(count, 9) }, (_, i) => (
          <Tile key={i} a={0} b={0} vertical back className="h-12 w-6" />
        ))}
      </span>
      <p className="text-center text-14 font-semibold text-ink-soft">{`أعطِ الهاتف لـ ${name}`}</p>
      <Button size="lg" className="w-full font-decree text-18" onClick={onShow}>
        <Eye />
        {`أنا ${name}: اكشف أحجاري`}
      </Button>
    </div>
  )
}
