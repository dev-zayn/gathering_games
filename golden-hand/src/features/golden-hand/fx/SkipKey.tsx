import { director } from './director'

/** The whole screen as a key while a big moment plays: a tap skips it on this phone; the engine's timing holds for the rest of the table. */
export function SkipKey({ shown }: { shown: boolean }) {
  if (!shown) return null
  return (
    <button
      type="button"
      aria-label="تخطي"
      data-own-feedback
      onClick={() => {
        director.skip()
      }}
      className="pointer-events-auto absolute inset-0 cursor-pointer"
    />
  )
}
