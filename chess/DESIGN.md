# كش ملك: the look and the moving parts

«كش ملك» is what every Iraqi player says at the mate. Chess by the rules, two phones at one
board, or one phone against the computer. Read `shared/` first: it is the contract
(`protocol.ts`, `timing.ts`, `shown.ts`, and `chess/` for the rules).

## The look

**A night in Abbasid Baghdad's House of Wisdom.** The ground is the hall's turquoise-glazed
tiles in the dark, eight-pointed stars in a faint brass line; the panels are the walnut of
a carved chess table; brass is every key a hand reaches for; ivory paper is what is
written down (the move list, the rules, a result's line); the glaze's turquoise is this
player's own (a chosen piece, where it may go, the plate whose move it is); red is only ever
a king in danger or a flag falling. A brass lantern hangs over the title and the door. The
board is maple and walnut in a frame of mother-of-pearl inlay. It must not look like a
generic template, a casino, neon, glassmorphism or a purple gradient.

The computer's three players are أبو جاسم (easy, a pawn), الأستاذ (medium, a knight) and
الصولي (hard, a queen): as-Suli was the master of Abbasid Baghdad's chess.

Tokens (Tailwind, `src/index.css`): `bg-palace bg-velvet bg-velvet-raised bg-velvet-deep`
are the kit's names for the night ground and the walnut. `text-ink ink-soft ink-faint`,
`border-hairline(-strong)`, `gold gold-lit gold-deep gold-ink` (brass), `crimson…`,
`paper paper-lit paper-deep paper-ink paper-soft`, `turquoise turquoise-lit
turquoise-deep turquoise-soft`, `square-light square-dark walnut walnut-deep`.
Utilities: `palace-ground`, `wood-face`, `gold-face`, `turquoise-face`, `crimson-face`,
`paper-face`, `inlay-face`, `shadow-slab`, `shadow-key(-pressed)`, `shadow-court`.
Font sizes are px-named: `text-9 … text-64`. Fonts: `font-decree` / `font-deed` (El
Messiri 700: titles, names, big moments), `font-sans` (IBM Plex Sans Arabic: every
sentence).

## Art (every SVG)

Lathe-turned Staunton silhouettes, readable to any player at 32 px, with an Abbasid touch: a
brass band on the king and the queen, the king's top a small dome (no cross), the knight an
Arabian horse facing left. Ivory and ebony in two or three flat tones, a dark outline, ebony
with a light inner edge so it reads on walnut (`art/pieces/tones.ts`). Props in the same hand
(`art/props`: lantern, chess clock, crown, scroll, hourglass). `bun scripts/render-pieces.tsx`
draws a contact sheet to `scripts/out/` (git-ignored); `bun scripts/render-icon.tsx` draws the
store icon and the favicon. A loop inside an SVG runs only under `.live` (`art/art.css`):
on Android even a paused animation in an SVG makes a compositing layer. Keep one `live`
thing on a screen (the lantern).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. The board and every row of moves are
`dir="ltr"`; a move is figurines (`hud/SanText`). Western digits. Tap targets ≥ 44 px.
Respect `useReducedMotion`. At 360×640 the game has no scroll and the board is full width.

Back to front (fixed, full screen): the table (`ChessRoom`: the other side's plate, the move
strip, the board, the draw strip, this phone's plate, the dock), z-20 the theatre's world
layer (a word or sparks off a square, placed by `boardEl.rectOf`), z-50 sheets and the
result's card, z-60 big moments (the kings facing off, the result), z-70 the title screen,
z-80 the turn alert.

## How the board moves

The host's phone runs the engine. Every change is an event in `view.log` (`start`, `move`,
`offer`, `offerOff`, `undo`, `over`). The truth arrives at once; **the screen plays it**: the
director (`fx/director`) queues fresh lines, plays each one's script and moves `shownStore`
event by event. The pieces, the marks and the plates draw from it, never from the view,
so a piece never lands before its slide. Pieces keep their ids, so a move is a glide and a
take-back slides them home and brings a taken piece back. This phone's own move is on its
board the instant the finger lets go (`board/optimistic.ts`); the director then lands the
host's line without playing it again. Keys and the hand wait for the director
(`useBusy(view)`), and a phone that has sent a move takes no other until the host's answer
moves the board on (`playStore.sent`, given up after 4 s).

A side's clock counts from when every screen has shown the move before it (`busyUntil`),
never before both sides have made a first move; the increment is added after each counted
move. The computer moves in `wake` once the screens are done and its pause is over.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` first; never a `div` with
`onClick` (the board's one pointer surface is a `role="grid"`). Lucide icons in UI chrome
only. Tailwind tokens only; `style={{}}` only for runtime values. Logical properties. framer
is `m.*` under `LazyMotion`. Words: light Iraqi Arabic (هسه، شكو، ويّا، گ for the hard g).
The pieces' names: ملك، وزير، طابية، فيل، حصان، بيدق. Lint is strict and type-checked,
`noUncheckedIndexedAccess` is on. Never `npm`. Never `git commit` unless asked.
