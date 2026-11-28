# برا السالفة: the look and the moving parts

«السالفة» is the talk going round a gathering; «برا السالفة» is the one who
doesn't know what it's about. Everyone's phone holds the same secret word except
one. They ask each other questions, vote, and the one outside the talk tries to
guess the word. Read `shared/` first: it is the contract (`data/categories.ts`,
`protocol.ts`, `timing.ts`, `shown.ts`).

## The look

**An afternoon گعدة in a Baghdadi living room, cut out of paper.** The ground is
the house's cream floor tiles (كاشي); the table is a red Iraqi rug seen from above
(زولية) with the players' cushions round it and a brass tea tray in the middle.
Everything else is a die-cut sticker: flat colour, a dark ink outline, a hard ink
shadow straight down, a little tilt. Saffron is every key a hand reaches for;
mint is what the insiders know (the word, a right vote); pomegranate is the one
outside the talk (the mask, an accusation, a wrong guess). Bright, warm, loud,
funny: a party, not a casino, never neon, glass or a purple gradient. It must
not look like the arcade's old cabinet (that game's art is not used here).

Tokens (Tailwind, `src/index.css`): grounds `bg-floor bg-floor-deep`, panels
`bg-paper bg-paper-deep`, ink `text-ink ink-soft ink-faint`, `border-ink`
(every sticker's outline), `border-hairline(-strong)`, the rug `carpet
carpet-deep carpet-lit`, `indigo indigo-deep indigo-lit`, `saffron saffron-lit
saffron-deep saffron-soft`, `mint mint-lit mint-deep mint-soft`, `pome pome-lit
pome-deep pome-soft`, `sky plum olive`. Utilities: `floor-ground`, `sticker`
(ink outline + drop), `shadow-sticker`, `shadow-sticker-sm`, `shadow-sticker-lg`,
`shadow-sticker-pressed`, `paper-grain`. Font sizes are px-named: `text-9 …
text-64`. Fonts: `font-display` (Baloo Bhaijaan 2, 600 and 800: the name, the
secret word, a big moment, a number) and `font-sans` (IBM Plex Sans Arabic: every
sentence). A seat's colour as a raw value comes from `LOOKS` in
`src/features/salfa/data/looks.ts`.

## Art style (every SVG)

"Cut-paper stickers". `viewBox="0 0 100 100"` unless stated, transparent
background, flat fills in 2 to 3 tones (light, base, shadow), one warm highlight,
a dark ink outline (`#2a1a14`, stroke 2.5 to 3, round joins and caps), chunky
rounded shapes readable at 40 px. No gradients unless really needed (then ids
from `useId`), no filters, no raster, no text except where stated. Real Iraqi
detail: the agal and shemagh, the sidara, an istikan of tea on its saucer, a
brass tray, a rug's border of medallions. Each art file is one component, named
export, with `className` and `style` props, rendering
`<svg className={cn('art', className)} aria-hidden …>`. Colours come from
`art/ink.ts` (`P`, the palette as raw values, and `INK`, the outline).

Animated parts are CSS classes in `art/art.css`, prefixed by the art's name
(`.face-blink`, `.tray-steam`). A picture's loops run only under class `live` (on
it or an ancestor); anywhere else `art.css` takes its animations away entirely,
because on Android even a paused animation inside an SVG makes its element a
layer (`CLAUDE.md`, "Performance"). A burst that plays once carries `art-once`.
Keep one or two things `live` on a screen, never a row of them (the speaking
face, the tray's steam). Transform and opacity only;
`transform-box: fill-box; transform-origin: …` on parts that turn round
themselves. Loops gentle and short (1 to 5 s), never strobing.

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL, `dir="rtl"` on the page. The
rug and the seats are placed by numbers, so the stage is `dir="ltr"` inside.
Western digits. Tap targets ≥ 44 px. Respect `useReducedMotion`.

The front door (outside a room) is a game's title screen on one screen, no
scroll at 360×640 (`short:` draws its pictures smaller under 720 px high): a
hello and round keys for the rules and the sound, the logo slapped down over an
indigo ribbon, four round a little rug with the hand's category by the tray,
three cards with the word and one «؟», the mask flying to a new outsider every
few seconds (a tap deals the next), then the ways in where the thumb is: one
saffron key («العب ويّا ربعك» in گعدة, the rules outside it) and paper tiles
(the set-up, a league or the rules), each opening a sheet. It rises in as the
title lifts. Two `live` pictures there: the logo and the outsider's face.

Layers, back to front (fixed, full screen):
- z-0 `Stage`: the floor, the rug, the tray, the seats round it (this phone's
  seat at the bottom, the others round the rug in the order of play).
- z-20 `Theatre` world overlays (cards dealt, the question's arc, fingers
  flying to a seat, the spotlight): `pointer-events-none`.
- z-30 HUD: `TopBar` (the hand, the category, the clock, «أكثر»), `Dock` at the
  bottom (what this phone does now).
- z-50 sheets (the talk so far, the rules, the card).
- z-60 big theatre moments (the vote's word, the unmasking, the guess).
- z-80 `TurnAlert`.

`data-fx` keys so effects can find things: `seat:<playerId>` (a seat on the rug),
`tray` (the middle), `score:<playerId>` (the score on a seat). `stage.seatBox(id)`.

## How the table moves

The host's phone runs the engine. Every change of the table is an event in
`view.log`. The truth arrives at once; **the screen plays it**: the director
(`fx/director`) queues fresh lines, plays each one's script, and moves
`shownStore` one event at a time (`shared/shown.ts`). The seats and the scores
draw from `useShown()`, never from the view, so a vote never shows before its
finger has flown. Decisions (`view.can`, the keys) come from the view but only
show when the director is idle (`useBusy()` false). Lines already said when a
page opens are not replayed: it snaps to the truth. A long queue speeds up (×2,
×4) and a hidden page skips the theatre. `shared/timing.ts` is the time each
event takes, and the engine waits for it (`busyUntil`) before it starts a clock.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks
one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` from
`@/components/ui/button` first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only (no `text-[13px]`, no `bg-[#…]`); `style={{}}`
only for runtime values. Logical properties (`ps- pe- ms- me- start- end-`).
framer is `m.*` under `LazyMotion`, never `motion.*`. Words: light Iraqi Arabic
(هسه، شكو، ويّا، شنو، منو، گ for the hard g, چ for ch). Lint is strict and
type-checked (`bun run lint`), `noUncheckedIndexedAccess` is on. Never `npm`.
