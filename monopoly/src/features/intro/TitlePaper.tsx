import { m } from 'framer-motion'
import { Guilloche } from '@/features/monopoly/docs/Guilloche'
import { TabuLogo } from '@/features/monopoly/docs/Logo'
import { RegistrarSeal } from '@/features/monopoly/docs/RegistrarSeal'
import { Rosette } from '@/features/monopoly/docs/Rosette'
import { InkSplat } from './InkSplat'

interface Props {
  printed: boolean
  peeling: boolean
  reduced: boolean
}

const CORNERS = ['-start-1 -top-1', '-end-1 -top-1', '-start-1 -bottom-1', '-end-1 -bottom-1']

/** The giant blank deed. It carries the logo's ghost until the stamp prints it, then peels off upward from a corner. */
export function TitlePaper({ printed, peeling, reduced }: Props) {
  const peel = reduced
    ? { opacity: peeling ? 0 : 1 }
    : peeling
      ? { rotate: [-2, -5, -22], rotateX: [0, 22, 82], x: ['0%', '3%', '30%'], y: ['0vh', '-4vh', '-105vh'], opacity: 1 }
      : { rotate: -2, rotateX: 0, x: '0%', y: '0vh', opacity: 1 }
  return (
    <m.div
      initial={false}
      animate={peel}
      transition={{ duration: reduced ? 0.25 : 0.68, times: reduced ? undefined : [0, 0.28, 1], ease: 'easeIn' }}
      style={{ transformOrigin: '100% 0%', transformPerspective: 1000 }}
      className="relative aspect-[5/7] max-h-[82dvh] w-full max-w-88 overflow-hidden rounded-card paper-face shadow-court"
    >
      <Guilloche className="absolute -inset-x-[8%] inset-y-0 size-auto opacity-40" />
      <div aria-hidden className="absolute inset-3 rounded-control border-4 border-double border-paper-soft/60">
        {CORNERS.map((corner) => (
          <Rosette key={corner} className={`absolute size-6 ${corner}`} />
        ))}
      </div>
      <div className="relative flex h-full flex-col items-center px-7 pt-8 pb-7 text-paper-ink">
        <p className="font-deed text-14 text-paper-soft">دائرة طابو المحلة</p>
        <p className="font-deed text-28 font-bold">سند ملكية</p>
        <span className="mt-1 h-px w-3/5 bg-paper-soft/50" />
        {/* Where the stamp comes down. */}
        <div className="relative my-auto w-full">
          {printed ? (
            <>
              <InkSplat reduced={reduced} className="absolute -inset-6" />
              <m.div initial={reduced ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 0.18, ease: 'easeOut' }}>
                <TabuLogo className="block w-full" />
              </m.div>
            </>
          ) : (
            <TabuLogo ghost className="block w-full opacity-40" />
          )}
        </div>
        <div className="flex w-full items-end justify-between gap-3">
          <p className="font-deed text-14 text-paper-soft">باسم: ...............</p>
          <RegistrarSeal className="size-12 -rotate-12 opacity-70" />
        </div>
        <p className={`mt-3 font-decree text-22 text-crimson-deep ${printed ? 'invisible' : 'animate-lamp'}`}>دوس حتى تختم</p>
      </div>
    </m.div>
  )
}
