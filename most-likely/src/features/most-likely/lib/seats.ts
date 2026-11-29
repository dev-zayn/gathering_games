import type { RoomView } from '@shared/protocol'

// Every seat keeps one contestant for the whole game: its place in the room's
// list of players, the same on every phone.

/** The seat of the player with this id (an unknown id gets the first). */
export const seatById = (room: RoomView, id: string): number => Math.max(0, room.players.findIndex((p) => p.id === id))

/** The seat of the player with this name: the view names the crowned and the counted by name. */
export const seatByName = (room: RoomView, name: string): number => Math.max(0, room.players.findIndex((p) => p.name === name))

/** This phone's own name in the room. */
export const myName = (room: RoomView): string => room.players.find((p) => p.id === room.you)?.name ?? ''
