import type { FaceLook } from '../looks'
import type { Mood } from '../moods'

const DARK = '#6b1f24'
const TONGUE = '#ff6b81'

/** Two front teeth with a gap between them, for the kid. */
const GAP = 'M46.4 57.9H49.3V60.6Q47.8 61.4 46.4 60.6ZM50.7 57.9H53.6V60.6Q52.2 61.4 50.7 60.6Z'

/** The mouth in the mood. `talk` opens and shuts under `.live` (`.face-talk`). */
export function Mouth({ look, mood }: { look: FaceLook; mood: Mood }) {
  const gap = look.extras.includes('gap')
  const teeth = gap && <path d={GAP} fill="#ffffff" strokeWidth={1.4} />

  switch (mood) {
    case 'talk':
      return (
        <g className="face-talk">
          <path d="M44 57.4Q50 56.2 56 57.4Q55.4 65 50 65Q44.6 65 44 57.4Z" fill={DARK} />
          <path d="M46.6 62.6Q50 60 53.4 62.6Q52 64.2 50 64.2Q48 64.2 46.6 62.6Z" fill={TONGUE} stroke="none" />
          {teeth}
        </g>
      )
    case 'think':
      return <path d="M50.6 59.4Q53.4 57.2 56.2 59.4Q53.4 61.6 50.6 59.4Z" fill={DARK} strokeWidth={2.2} />
    case 'shock':
      return <path d="M50 55.6C53 55.6 54.4 58 54.4 60.6C54.4 63.6 52.4 65.6 50 65.6C47.6 65.6 45.6 63.6 45.6 60.6C45.6 58 47 55.6 50 55.6Z" fill={DARK} />
    case 'smug':
      return <path d="M44.2 59.6Q50.6 61.8 56.2 56.6M56.6 55Q58.2 56.6 57.4 58.6" fill="none" />
    case 'sweat':
      return <path d="M43.2 59.6Q45.3 57.2 47.4 59.6T51.6 59.6T55.8 59.6" fill="none" />
    case 'happy':
      return (
        <>
          <path d="M41.6 56.4Q50 58.6 58.4 56.4Q57.4 67 50 67Q42.6 67 41.6 56.4Z" fill={DARK} />
          {gap ? (
            teeth
          ) : (
            <path d="M43 57.3Q50 59.3 57 57.3L56.6 59.4Q50 61 43.4 59.4Z" fill="#ffffff" stroke="none" />
          )}
          <path d="M45.2 64.4Q50 60.8 54.8 64.4Q52.6 66.2 50 66.2Q47.4 66.2 45.2 64.4Z" fill={TONGUE} stroke="none" />
        </>
      )
    case 'sad':
      return <path d="M44.6 61.8Q50 57.4 55.4 61.8" fill="none" />
    case 'calm':
      return gap ? (
        <>
          <path d="M44.4 57.4Q50 58.4 55.6 57.4Q54.8 62.8 50 62.8Q45.2 62.8 44.4 57.4Z" fill={DARK} />
          {teeth}
        </>
      ) : (
        <path d="M44.6 58.2Q50 62.8 55.4 58.2" fill="none" />
      )
  }
}
