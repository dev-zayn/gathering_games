/**
 * The table: glazed lapis bricks reaching far past the view on every side, with
 * the board's shadow painted into it. A small layer blown up, so it costs little
 * memory; up close it softens like a table out of focus.
 */
export function TableGround() {
  return (
    <div className="st-ground">
      <div className="st-ground-frieze" />
      <div className="st-ground-pool" />
      <div className="st-ground-shadow" />
    </div>
  )
}
