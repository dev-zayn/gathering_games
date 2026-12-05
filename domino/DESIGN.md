# الدومينو: the look and the moving parts

Classic dominoes for two to four. Read `RULES.md` and `shared/` first: they are the
contract.

## The look

**A courtyard on a summer night.** The ground is a dark terrazzo table top, chips of the
four chalk colours and of ivory set in it, the warm light of a string of bulbs from above;
the panels are deep green enamel; the bulbs' amber is every key a hand reaches for. The
tiles are ivory with black pips, a line across the middle and a brass pin, a darker edge
underneath for their thickness; face down they are green enamel with a brass ring. The
four seats are marked by chalk colours (coral, sky, ochre, mint), each a chip cut like a
terrazzo stone with a pip per seat; partners share their team's colour. The scores are
chalked on a slate. Our own art throughout; no Iraqi motif, no other domino app's look.

Tokens (Tailwind, `src/index.css`; the art's hex values are `art/palette.ts`) keep the
kit's names: `palace` (the terrazzo), `velvet` (enamel panels), `gold` (the bulbs'
amber), `crimson` (coral red, danger), `paper` (the tiles' ivory), `turquoise` (mint,
good news), `clay` (concrete), `lapis` (the table's edge), `silver` (the tile's white),
`slate` and `chalk`, plus the seats' `coral`, `sky`, `ochre`, `mint` (each with `-lit`
and `-deep`). Utilities: `palace-ground`, `wood-face`, `lapis-face`, `slate-face`,
`inlay-face` (a string of bulbs), `gold-face`, `turquoise-face`, `crimson-face`,
`clay-face`, `paper-face`, and a face per seat colour (`coral-face` …). Fonts:
`font-decree` / `font-deed` (Lemonada, round and warm like a painted sign),
`font-sans` and `font-num` (IBM Plex Sans Arabic).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Top to bottom: the bar (the menu, the
round and the target, the boneyard, the slate), the other seats' plates (their tiles face
down, their score, a knock), the table, this seat's bar (its chip, what happens now, its
score, its clock) and the hand, stood up under the thumb.

**The table is `dir="ltr"`.** The chain is laid by `shared/domino/layout.ts`: the first
tile in the middle, each arm running out to the sides and turning a corner at the edge
(a snake), doubles crosswise. A tile once laid never moves; the camera (`board/camera.ts`)
pulls back to keep the whole chain in view. A tile that fits lifts in the hand; a tap
lays it, or, when it fits both ends, lifts it higher and puts a ghost on each end: a tap
on a ghost lays it there. The open ends glow while it is this phone's turn.

On one phone passed round, the hand under the thumb is always the turn's, face down
behind a curtain until its player says it is them (`hand/Handover`).

Back to front: the game (`DominoRoom`), z-20 the theatre's world layer (words over the
table), z-50 sheets and the round's and the match's panels, z-60 big moments (a round's
banner, the result), z-70 the title screen, z-80 the turn alert.

## How the game moves

The host's phone runs the engine. Every change is an event in `view.log` (`start`,
`deal`, `turn`, `play`, `draw`, `pass`, `round`, `over`). The director (`fx/director`)
plays fresh lines one by one, pacing to the host's `busyUntil` so every phone sees the
same tile land at the same time, and moves `shownStore` (`shared/shown.ts`): the table,
the hand and the plates draw from it. A script lands its event once (`r.land()`), at its
moment: the deal fills each hand a tile at a time (`shownStore.patch`) before it lands;
a play sets `landing-store` so the board flies that tile in from its thrower's side. The
computer's tiles, a clock run out, a phone gone and the next round's deal are played in
`wake` once the screens are done.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/` and `board/camera.ts`, tables in `data/`. shadcn `Button`
first; never a `div` with `onClick` (a bare `svg` inside a `Button` is sized by it:
wrap a picture in a sized span). Lucide icons in UI chrome only. Tailwind tokens only;
`style={{}}` only for runtime values (a tile's place, the camera, a clock's length).
Logical properties (but the table is LTR on purpose). framer is `m.*` under `LazyMotion`.
Words: neutral Arabic. Lint is strict and type-checked, `noUncheckedIndexedAccess` is
on. Never `npm`. Never `git commit` unless asked.
