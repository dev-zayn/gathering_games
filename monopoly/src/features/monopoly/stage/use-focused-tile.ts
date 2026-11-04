import { useSyncExternalStore } from 'react'
import { focusStore } from './lib/focus-store'

export const useFocusedTile = (): number | null => useSyncExternalStore(focusStore.subscribe, focusStore.get)
