import type { RoomView } from '@shared/protocol'
import { lookOf, type Look } from '../data/suspect-looks'

// Every seat keeps one mugshot for the whole game: its place in the room's
// list of players, the same on every phone.

/** The look of the player with this id (an unknown id gets the first). */
export function lookById(room: RoomView, id: string): Look {
  return lookOf(Math.max(0, room.players.findIndex((p) => p.id === id)))
}

/** The look of the player with this name: the views name the dead and the dealt by name. */
export function lookByName(room: RoomView, name: string): Look {
  return lookOf(Math.max(0, room.players.findIndex((p) => p.name === name)))
}

/** This phone's own name in the room. */
export function myName(room: RoomView): string {
  return room.players.find((p) => p.id === room.you)?.name ?? ''
}
