# لودو: the look and the moving parts

The classic race game for two to four. Read `RULES.md` and `shared/` first: they are the
contract.

## The look

**A games table at home.** The ground is a walnut table top with its grain, a lamp's
warm pool from above; the panels are dark lacquered wood; brass is every key a hand
reaches for; the board is a printed ivory card on a wooden rim: a colour's yard in each
corner (a white inset with four rings), the cross's squares inked, each start square in
its colour with a white star, a star on the other four safe squares, the home columns in
their colours running to the centre's four triangles, an arrow into each column. Pawns
are glossy pegs (a ball on a waisted body), the die is white with black pips. The four
colours are a printed board's: a warm red, a field green, a sunflower yellow, a sky blue.
Our own art throughout: not another Ludo app's board, pawns, frames or box. No Iraqi motif.

Tokens (Tailwind, `src/index.css`; the art's hex values are `art/palette.ts`) keep the
kit's names: `palace` (the walnut table), `velvet` (lacquered panels), `gold` (brass),
`crimson` (red, danger), `paper` (the ivory card), `turquoise` (a fresh green, good
news), `clay` (light wood), `lapis` (the board's rim), `silver` (the die's white), plus
the four colours `red`, `green`, `yellow`, `blue` (each with `-lit` and `-deep`).
Utilities: `palace-ground`, `wood-face`, `lapis-face`, `inlay-face` (the four colours in
a band), `gold-face`, `turquoise-face`, `crimson-face`, `clay-face`, `paper-face`, and a
face per colour (`red-face` …). Fonts: `font-decree` / `font-deed` (Baloo Bhaijaan 2,
round like a board game's box), `font-sans` (IBM Plex Sans Arabic), `font-num`.

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. **The board is `dir="ltr"`** and turned
(`turn` in `shared/ludo/board.ts`) so this phone's colour sits at the bottom left; the
rules never turn. Each seat's plate stands by its yard's corner: two above the board, two
below. The roll key is under the board, where the thumb is; a pawn that may move lifts
and pulses (its tap target is half again its size) and a dot marks where it would land.
At 360×640 a game has no scroll.

Back to front: the game (`LudoRoom`: the menu, the plates, the board, the roll bar), z-20
the theatre's world layer (words over the board), z-50 sheets and the result's plate,
z-60 big moments (a seat finished, the result), z-70 the title screen, z-80 the turn alert.

## How the game moves

The host's phone runs the engine. Every change is an event in `view.log` (`start`,
`roll`, `move`, `pass`, `turn`, `done`, `out`, `over`). The director (`fx/director`)
plays fresh lines one by one, pacing to the host's `busyUntil` so every phone sees the
same hop at the same time, and moves `shownStore` (`shared/shown.ts`): the board and the
plates draw from it. A roll's script tumbles the die on its seat's plate (`die-store`); a
move's hops the pawn a square at a time (`shownStore.patch`), then sends any captured
pawn gliding home. The computer's steps, a clock run out and a phone gone are played in
`wake` once the screens are done and the pause is over.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/` and `board/layout.ts`, tables in `data/`. shadcn `Button`
first; never a `div` with `onClick`. Lucide icons in UI chrome only. Tailwind tokens
only; `style={{}}` only for runtime values (a pawn's place, a clock's length). Logical
properties (but the board is LTR on purpose). framer is `m.*` under `LazyMotion`. Words:
neutral Arabic. Lint is strict and type-checked, `noUncheckedIndexedAccess` is on. Never
`npm`. Never `git commit` unless asked.
