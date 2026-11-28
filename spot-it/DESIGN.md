# لگطها!: the look and the moving parts

«لگطها!» is Iraqi for "catch it!": any two cards share exactly one thing, and the
first finger on it takes it. Read `shared/` first: it is the contract
(`data/spot-symbols.ts`, `protocol.ts`), and `engine/games/spot-it/` (the deck,
the five mini-games, the fair race).

## The look

**The arcade at night**, the look the arcade games share: a night floor with a
faint pixel grid, cabinet panels on hard "pixel" shadows, the CRT's black for
screens and chips, and three neon tubes: **coin yellow** (the call to action,
the middle card, scores), **cyan neon** (yours, links), **hot pink plasma** (the
other players' cards, a foul). Every card is a round disc in its tube, eight
emoji on it; face down it is the CRT with the blinking eye. 8-bit Latin in
pixels for the marquee words (QUICK EYE, THE TOWER, TIME ATTACK, PLAYER 1);
Arabic never in the pixel face, which has no Arabic glyphs. On 2026-11-28 the
game wore a market look (سوگ الشورجة) for a few hours; the user switched back to
the arcade and kept everything else that came with it.

Tokens (Tailwind, `src/index.css`): `bg-background` (the night floor),
`bg-card` (a cabinet), `bg-screen` (the CRT), `text-ink ink-soft ink-faint`,
`border-hairline`, `border-rule`, `text-coin`, `text-neon`, `text-plasma`,
`text-success`, the `-soft` and `-deep` of each. Utilities: `pixel-grid`,
`shadow-pixel(-lg)`, `glow-text`, `glow-box`, `scanlines`. Font sizes are
px-named (`text-9 … text-72`). Fonts: `font-display` (Alexandria: names, keys,
big words), `font-sans` (IBM Plex Sans Arabic: sentences), `font-pixel` (Press
Start 2P: Latin only). Sprites (`components/PixelSprite`, `data/sprites.ts`): the
eye, the crown. Motion: CSS keyframes that tick (`steps()`): `animate-blink`,
`animate-sprite-hop`, `animate-pixel-pop`, `animate-deal`, `animate-flare`,
`animate-shake`, `animate-count-slam`, `animate-crt-on/off`.

**Kept from the market's pass, whatever the theme** (the pieces are named for
what they do, so a theme is a repaint): `components/game/` holds `Marquee` (the
screen's header bar), `Sign`, `Tag`, `Panel`, `SymbolBadge`; the symbols are emoji
(`shared/data/spot-symbols.ts`, `src/lib/symbols.ts`); the front door is a title
screen on one screen with sheets; the cards are sized by the phone's height.

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL, `dir="rtl"` on the page; cards
are placed by numbers, so they are `dir="ltr"` inside. Western digits. Tap
targets ≥ 44 px (a card's symbols are smaller on the small cards, as on the
printed cards). Respect `useReducedMotion`. Nothing may make the page wider than
the phone (`html` and the frame clip sideways overflow): on iOS a wider page
slides whatever is pinned to the screen.

The front door (outside a room) is a game's title screen on one screen, no scroll
at 360×640 (`short:` draws its pictures smaller under 720 px high): the marquee
with PLAYER 1 and the rules' key; the logo (the eye, «لگطها!» in neon, QUICK
EYE); two cards that share one symbol and a pointer tapping it every few seconds,
the cards dealt again (a tap deals the next); then the ways in where the thumb is:
one coin key («العب ويّا ربعك» in گعدة, «ضد الساعة» outside it) and tiles
(ضد الساعة, a league or the rules), each opening a sheet. The attract screen (the
CRT switching on, the eye, PRESS START) lies over it until tapped, and the door
plays its entrance as the tube collapses.

In a round, back to front: the night floor; the marquee with the mini-game (its
pixel code and its name), the deal's tag and the round keys (the host's trophy,
«إنهاء الجولة», and the way out); the line of the latest catch; the cards; the
players' standings at the bottom. The cards are as big as the phone lets them be
(`tray-half` for two stacked, `tray-run` for ضد الساعة's, `tray-third` for the
main card over a table of rivals, in `src/index.css`: sized by the screen's
height, so a round never scrolls); a card's own tag hangs on its empty corner,
not on a row of its own. The pile's tube is coin, yours neon, a rival's plasma.
Covers (the countdown's 3·2·1, the freeze) sit over the cards only.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks
one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` from
`@/components/ui/button` first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only (no `text-[13px]`, no `bg-[#…]`); `style={{}}`
only for runtime values. Logical properties (`ps- pe- ms- me- start- end-`).
framer is `m.*` under `LazyMotion`, never `motion.*`. Words: light Iraqi Arabic
(هسه، شكو، ويّا، گ for the hard g, چ for ch). Lint is strict and type-checked
(`bun run lint`). Never `npm`.
