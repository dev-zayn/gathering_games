import { useRef } from 'react'
import { BoardCenter } from './BoardCenter'
import { BoardSlab } from './BoardSlab'
import { BoardTiles } from './BoardTiles'
import { BuildingLayer } from './BuildingLayer'
import { BuildingShadows } from './BuildingShadows'
import { CenterStanding } from './CenterStanding'
import { DaylightWash } from './DaylightWash'
import { FocusedTile } from './FocusedTile'
import { FocusSign } from './FocusSign'
import { OwnerMarks } from './OwnerMarks'
import { PennantLayer } from './PennantLayer'
import { RoomNight } from './RoomNight'
import { StreetLamps } from './StreetLamps'
import { TableGround } from './TableGround'
import { TableProps } from './TableProps'
import { TokenLayer } from './TokenLayer'
import { useLookAround } from './use-look-around'
import { useStageEngine } from './use-stage-engine'
import './stage.css'

interface Props {
  me: string
  onTile: (tile: number) => void
}

/**
 * The board: pure CSS 3D, full bleed behind everything. A perspective root, one
 * camera transform, then flat layers in depth order (table, slab, tiles, middle,
 * marks, the day's wash, effects, shadows) and the billboards on top.
 */
export function Stage({ me, onTile }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const camera = useRef<HTMLDivElement>(null)
  const billboards = useRef<HTMLDivElement>(null)
  const fx = useRef<HTMLDivElement>(null)
  const tiles = useRef<HTMLDivElement>(null)
  const engine = useStageEngine({ root, camera, billboards, fx, tiles })
  const look = useLookAround(engine, onTile)
  return (
    <div ref={root} dir="ltr" className="st-root bg-palace" {...look}>
      <div ref={camera} className="st-camera">
        <TableGround />
        <TableProps />
        <RoomNight />
        <BoardSlab />
        <div className="st-plane">
          <BoardTiles ref={tiles} />
        </div>
        <BoardCenter />
        <FocusedTile />
        <div className="st-marks">
          <div className="st-dense-plain">
            <BuildingShadows />
            <OwnerMarks />
          </div>
        </div>
        <DaylightWash />
        <div ref={fx} className="st-fx" />
        <div ref={billboards} className="st-billboards">
          <CenterStanding />
          <StreetLamps />
          <PennantLayer />
          <BuildingLayer camera={engine.camera} />
          <FocusSign />
          <TokenLayer me={me} rig={engine.tokens} />
        </div>
      </div>
      <div className="st-vignette" />
    </div>
  )
}
