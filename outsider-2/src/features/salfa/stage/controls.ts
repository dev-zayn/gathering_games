// The stage's remote: where a seat is on screen, for the theatre's flights.

const boxOf = (key: string): DOMRect | null => document.querySelector(`[data-fx="${key}"]`)?.getBoundingClientRect() ?? null

/** A rect's middle. */
export const middle = (r: DOMRect): { x: number; y: number } => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 })

export const stage = {
  seatBox: (id: string): DOMRect | null => boxOf(`seat:${id}`),
  trayBox: (): DOMRect | null => boxOf('tray'),
  /** The middle of a seat, or of the rug if it isn't on screen. */
  seatAt(id: string): { x: number; y: number } {
    const box = boxOf(`seat:${id}`) ?? boxOf('tray')
    return box ? middle(box) : { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  },
  trayAt(): { x: number; y: number } {
    const box = boxOf('tray')
    return box ? middle(box) : { x: window.innerWidth / 2, y: window.innerHeight * 0.4 }
  },
}
