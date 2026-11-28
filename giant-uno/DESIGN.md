# بقت وحدة!: the look and the moving parts

«بقت وحدة!» is Iraqi for "one left!": the shout on the way down to your last
card. Read `shared/` first: it is the contract (`data/deck.ts`, `protocol.ts`),
then `engine/games/giant-uno/` (the rules, the moves, the computer player).
This file is the screens.

## The look

**Game night at the card table**, the feel of the classic colour-and-number
card game, in a drawing of its own (never the box's oval, logo or name). A red
table under the lamp, lit in the middle with faint rays turning out from the
top third; cream card stock for every panel, sheet and chip; ink outlines and a
hard ink shadow straight down under every key and panel (pressing a key sinks
it into its shadow); gold for the key to press, the turn and a score; and the
deck's four colours, bright and flat. Loud, friendly, a party: no neon, no
glass, no gradients but the table's own light. On 2026-11-28 it replaced the
arcade cabinet look the game was born with.

Tokens (Tailwind, `src/index.css`): grounds `table-ground` (the utility),
`bg-table table-lit table-deep table-dark`; panels `bg-cream bg-cream-deep
bg-paper`; type `text-ink ink-soft ink-faint` on cream, `text-chalk
chalk-soft chalk-faint` on the table; `gold gold-lit gold-deep gold-soft`;
the deck `suit-red suit-yellow suit-green suit-blue suit-wild`, `suit-ink`
(type on a card); `success`, `danger(-soft, -ink)`; `border-ink`,
`shadow-hard`, `shadow-hard-lg`, `shadow-card`, `ink-outline` (big words straight
on the table). Font sizes are px-named (`text-9 … text-96`). Fonts:
`font-display` (Lalezar, one weight: the name, keys, big words, the cards'
numbers) and `font-sans` (IBM Plex Sans Arabic: every sentence). `short:`
is a phone under 720 px high.

## The cards

`features/giant-uno/cards/`: one SVG per card, 100 × 150 units, width from
the class and the height at 2:3. White card stock with a 5-unit border; the
face in its colour (the wilds black); a white disc in the middle with the
number (Lalezar, leaning 8°, outlined in ink) or the mark; the same small in
the top-left and bottom-right corners, so an overlapped hand still reads. 6
and 9 carry a bar under them. Marks (`marks.tsx`): skip is a no-entry ring,
reverse two arrows passing, the wild a wheel of the four colours, «+4» over
the wheel, the blank wild a pencil in a dashed ring. The back is black with a
red disc tilted on it and «وحدة!» in gold. The SVG sets `direction="ltr"`
(SVG text ignores `dir`): «+4» reads «4+» in the Arabic page without it. Fills
and strokes are token classes (`TONE_FILL`, `TONE_STROKE` in `lib/cards.ts`),
never raw colours. Nothing inside a card ever animates (an animation inside
an SVG makes a layer on Android even when paused).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Nothing may make the page
wider than the phone (`html` and the frame clip sideways overflow): on iOS a
wider page slides whatever is pinned to the screen. A round fits the screen
at 360×640 without scrolling; the end of a hand may scroll.

**The title** (`features/intro/TitleScreen`): a hand fanned open on the red
table, the name slapped down over it, «دوس وابدأ» breathing. A tap slides the
whole title up off the front door, which plays its entrance as it goes
(`intro-store`).

**The front door** (outside a room, `room/components/FrontDoor`): one screen,
no scroll at 360×640. A hello chip and the rules' round key; the logo (the
name in gold over a cream ribbon); the showcase (`door/Showcase`: a hand and
the pile, one card flying across every 1.9 s with why it fits, «وحدة!» on
the last but one, out on a wild, dealt again; a tap moves it on); then the
ways in where the thumb is: one gold key («العب ويّا ربعك» in گعدة, «ضد
الكمبيوتر» outside it) with a fan of cards breaking out of its top, and
cream tiles («ضد الكمبيوتر» with the best score, «بطولة الربع» or the rules).
Each opens a sheet: `FriendsSheet`, `SoloSheet`, `TournamentSheet`,
`RulesSheet`.

**The table** (`features/giant-uno/table/TableScreen`), top to bottom: the
bar (which hand, the target, the room's round keys: the connection when it
drops, the tournament, the host's end, the way out); everyone else as pods in
seat order from you (their initial on a cream disc, a black badge with how
many cards, a gold ring, bob and seconds on their move, a gold «وحدة!»
bubble, the red «مسكته!» key when they forget it); the middle (the deck with
its count and a gold «اسحب» on your move, the pile with the two cards before
the top showing under it at their own tilts, the ring turning the way play
goes, a glow in the colour to follow, the colour on a chip, and what the last
card did stamped over the pile: «طار الدور!», «انعكس!», «+2», «+4», a wild's
colour flaring out); what just happened on a tag (gold for your move, red
when it lands on you); then the dock («دورك!» with its seconds, the hint,
«وحدة!» breathing red, draw or pass) over your hand. The hand
(`lib/fan-layout.ts`) overlaps across the phone and grows into rows, every
card's corner showing; the cards that fit stand up, the rest dim on your
move; bigger on a tall phone. A wild's colour (`ColorWheel`, four quarters
on an ink ring), a Draw Four's challenge and a shown hand rise from the
bottom as cream panels (`TablePanel`).

**Motion on the table** (`fx/`): a card you play flies from its place in your
hand to the pile (`keepCardRects`, measured every render); another player's
from their pod; a new hand's first card from the deck (`usePlayOrigin` works
out which as each view arrives). Cards you draw fly from the deck into your
hand (`useArrivals`; a new hand is dealt one by one); card backs fly from the
deck to a pod whose hand grows (`useDrawFlights`, `FlightLayer`). Places are
`anchor(key)` refs: `deck`, `pile`, `seat:<id>`.

**The end of a hand** (`end/HandOver`): the card that went out, the headline
(«خلّصت ورقك!», «فزت!»…), the points, against the computer the score and the
friends' board, everyone's leftover cards in a cream panel, then the next
deal's seconds or the way on.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines;
hooks one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button`
first (variants `default` gold, `cream`, `red`, `ink` round keys on the
table, `ghost`, `link`); never a `div` with `onClick`. A key sizes only its
own icons (`[&>svg]`), so a picture of cards inside it keeps its size. Lucide
icons in UI chrome only. Tailwind tokens only (no `text-[13px]`, no
`bg-[#…]`); `style={{}}` only for runtime values (a card's place in the fan,
its tilt by id). Logical properties (`ps- pe- ms- me- start- end-`); the
table's card rows are `dir="ltr"` inside, placed by numbers. framer is `m.*`
under `LazyMotion` (`domMax`, for the showcase's `layoutId`), never
`motion.*`. Words: light Iraqi Arabic. Lint is strict and type-checked
(`bun run lint`). Never `npm`.
