# لگطها!: the look and the moving parts

«لگطها!» is Iraqi for "catch it!": any two cards share exactly one thing, and the
first finger on it takes it. Read `shared/` first: it is the contract
(`data/spot-symbols.ts`, `protocol.ts`), and `engine/games/spot-it/` (the deck,
the five mini-games, the fair race).

## The look

**سوگ الشورجة at noon: Baghdad's busiest market under its striped awnings.** The
ground is jute sacking (a coarse weave); over the top of a screen hangs the
stall's awning, stripes of sumac and cream with a scalloped edge. Every card is a
round **brass tray** seen from above, piled with eight things (the deck's 57
emoji, so a symbol looks like itself on each phone's own emoji set); a
card not turned up yet is a tray **under a cloth**. Signs are the shop's painted
tin: cream boards with a teal frame and red hand-lettering (the logo, a mini-game's
name, the big moments). Prices and counts hang on little paper **tags** on a
string. A wrong tap freezes you on a block from the ice seller.

Colour has jobs. **Teal** is every key a hand reaches for (a shop's painted door).
**Turmeric** is yours (your tray's cloth, your count, the clock). **Sumac** is the
other stalls' and what hurts (a rival's tray, the poisoned gift, a wrong tap).
**Pistachio** is a catch that stands. **Ice** is a freeze. Brass and copper are the
trays and the fittings. Bright, warm, busy, funny: a market, not an arcade, never
neon, pixels, glass or a purple gradient. It must not look like the arcade's old
cabinet (nothing of it is kept), nor like طابو's lapis night or برا السالفة's rug.

Tokens (Tailwind, `src/index.css`): grounds `bg-jute bg-jute-deep bg-jute-dark`,
boards `bg-cream bg-cream-deep`, ink `text-ink ink-soft ink-faint`, `border-ink`
(every sticker's outline), `teal teal-lit teal-deep teal-soft`, `turmeric
turmeric-lit turmeric-deep turmeric-soft`, `sumac sumac-lit sumac-deep sumac-soft`,
`pistachio pistachio-lit pistachio-deep pistachio-soft`, `brass brass-lit
brass-deep`, `copper`, `indigo`, `ice ice-deep`. Utilities: `jute-ground`,
`awning` (the striped edge), `sticker` (ink outline), `shadow-sticker(-sm|-lg)`,
`shadow-sticker-pressed`, `tin` (a painted sign's board and frame). Font sizes are
px-named: `text-9 … text-64`. Fonts: `font-sign` (Lalezar, one weight, never
bold: the name, a sign, a big moment, a number) and `font-sans` (IBM Plex Sans
Arabic: every sentence). Raw values for SVGs come from `P` in `src/art/ink.ts`.

## Art style (every SVG)

"Market stickers". `viewBox="0 0 100 100"`, transparent background, flat fills in
2 to 3 tones of one main colour (light, base, shadow) with one white or lit
highlight, a dark ink outline (`INK`: `#2a1a10`, stroke 3, round joins and caps),
chunky rounded shapes that fill most of the box (about 12–88 on the long axis) and
read at **20 px**. No gradients, no filters, no raster, no text. A hard ink shadow
straight down (the same path filled `P.ink`, `translate(0 3)`, drawn first) only on
the part that stands on something. Real Iraqi detail where it helps reading (the
istikan's waist, the dallah's beak, the agal's two black rings), never fine
lines that vanish small. Each art file is one component, named export, with
`className` and `style` props, rendering
`<svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>`;
it imports only `./ink` and `@/lib/utils`. The art is the stall's, not the
symbols': the tray, its cloth, the ice block, the finger.

**The 57 symbols are emoji** (`shared/data/spot-symbols.ts`: a glyph and its
Arabic name, `src/lib/symbols.ts` to read them). A tray draws each at its
layout's size and turn; the door's keys
and sheets use emoji pictures too (`features/door/Emoji.tsx`).

Animated parts are CSS classes in `src/art/art.css`, prefixed by the art's name.
A picture's loops run only under class `live` (on it or an ancestor); anywhere
else `art.css` takes its animations away entirely, because on Android even a
paused animation inside an SVG makes its element a layer. Keep one or two things
`live` on a screen, never a row of them; the symbols never move by themselves.
Transform and opacity only; loops gentle and short (1 to 5 s), never strobing.

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL, `dir="rtl"` on the page; trays
and the pictures are placed by numbers, so they are `dir="ltr"` inside. Western
digits. Tap targets ≥ 44 px (a tray's things are smaller on the small trays, as on
the printed cards). Respect `useReducedMotion`.

The front door (outside a room) is a game's title screen on one screen, no scroll
at 360×640 (`short:` draws its pictures smaller under 720 px high): the awning, a
hello and round keys for the rules and the sound, the shop sign («لگطها!») swinging
on its wires, two trays that share one thing, a hand that taps it every few seconds
and the trays dealt again (a tap deals the next), then the ways in where the thumb
is: one teal key («العب ويّا ربعك» in گعدة, «ضد الساعة» outside it) and tiles
(ضد الساعة, a league or the rules), each opening a sheet.

In a round, back to front: the jute ground; the awning with the mini-game's sign,
the deal's tag and the round keys (the host's «إنهاء الجولة», the way out); the
line of the latest catch; the trays; the players' tags (who has how many) at the
bottom. The trays are as big as the phone lets them be (`tray-half` for two
stacked, `tray-run` for ضد الساعة's, `tray-third` for the main tray over a table
of rivals, in `src/index.css`: sized by the screen's height, so a round never
scrolls); a tray's own tag hangs on its empty corner, not on a row of its own.
Yours sits on a stitched band of turmeric cloth, a rival's on sumac, the pile's
on its own hard shadow. Covers (the countdown's three tin numbers, the ice
block) sit over the trays only, never over the whole screen.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks
one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` from
`@/components/ui/button` first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only (no `text-[13px]`, no `bg-[#…]`); `style={{}}`
only for runtime values. Logical properties (`ps- pe- ms- me- start- end-`).
framer is `m.*` under `LazyMotion`, never `motion.*`. Words: light Iraqi Arabic
(هسه، شكو، ويّا، گ for the hard g, چ for ch). Lint is strict and type-checked
(`bun run lint`). Never `npm`.
