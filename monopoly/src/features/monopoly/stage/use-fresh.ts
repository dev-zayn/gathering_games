import { useState } from 'react'
import { isSettled } from './lib/settled'

/** True for something that appeared while the game was on: it plays its entrance. */
export function useFresh(): boolean {
  const [fresh] = useState(isSettled)
  return fresh
}
