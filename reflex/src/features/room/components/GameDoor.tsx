import { Smartphone, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ReflexRules } from '@/features/reflex/components/ReflexRules'
import { door } from '@/features/reflex/door-store'

/**
 * The game's own part of its front door: for when there is no room, the run
 * alone («وحدك») and the duel on one phone, then how it is played.
 */
export function GameDoor() {
  return (
    <>
      <section className="flex flex-col gap-3 rounded-card border-2 border-hairline bg-card p-4 shadow-pixel">
        <h2 className="font-display text-16 font-bold">بدون غرفة</h2>
        <p className="text-14 text-ink-soft">
          وحدك: خمس إشارات، ونحسبلك معدّل سرعتك. اثنين: الشاشة تنقسم نصين، وكل واحد يدوس على نصه.
        </p>
        <Button
          variant="neon"
          onClick={() => {
            door.open('solo')
          }}
        >
          <Timer />
          وحدك
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            door.open('duel')
          }}
        >
          <Smartphone />
          مبارزة على موبايل واحد
        </Button>
      </section>
      <ReflexRules />
    </>
  )
}
