/** Every face can wear every mood. `talk` moves its mouth and `sweat` its drop under
 *  `.live`; every mood blinks there. */
export const MOODS = ['calm', 'talk', 'think', 'shock', 'smug', 'sweat', 'happy', 'sad'] as const

export type Mood = (typeof MOODS)[number]
