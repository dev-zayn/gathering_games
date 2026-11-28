# طابو: the look and the moving parts

«طابو» is Iraqi for a title deed. Monopoly by the box's rules on a board of
Iraq's places, every player on their own phone. Read `shared/` first: it is the
contract (`data/board.ts`, `data/cards.ts`, `data/tokens.ts`, `protocol.ts`,
`timing.ts`, `shown.ts`). Never Hasbro's name, wording or art on any screen.

## The look

**The Ishtar Gate at night, a toy city on a table, old dinar notes.** The ground
and panels are glazed lapis bricks, documents (tiles, deeds, cards) are cream
banknote paper with guilloche lines, gold is money and every key a hand reaches
for, the rubber stamp's red is what is final. Warm, hand-made, a little funny:
a street's sign painter, not a bank's app. It must not look like a generic
template, a casino, neon, glassmorphism or a purple gradient.

Tokens (Tailwind, `src/index.css`): `bg-palace bg-velvet bg-velvet-raised
bg-velvet-deep` are the lapis surfaces (kit names). `text-ink ink-soft ink-faint`,
`border-hairline(-strong)`, `gold gold-lit gold-deep gold-ink`, `crimson
crimson-lit crimson-deep`, `paper paper-lit paper-deep paper-ink paper-soft`,
`turquoise terracotta jade azure`, and `g-souq g-water g-ancient g-basra g-north
g-culture g-tigris g-capital`. Utilities: `palace-ground`, `paper-face`,
`gold-face`, `crimson-face`, `jade-face`, `coin-face`, `shadow-slab`, `shadow-key`,
`shadow-key-pressed`, `shadow-court`. Font sizes are px-named: `text-9 … text-64`.
Fonts: `font-decree` (Lalezar, one weight, never `font-bold`: titles, amounts,
big moments), `font-deed` (Aref Ruqaa 400/700: deeds, stamps, card titles),
`font-sans` (IBM Plex Sans Arabic: every sentence). Group colours as raw values
come from `GROUPS` in `shared/data/board.ts`; a token's colour from `TOKENS`.

## Art style (every SVG)

"Sign painter's toy poster". `viewBox="0 0 100 100"` (unless stated), transparent
background, flat fills in 2 to 3 tones (light, base, shadow) with a warm highlight,
a dark brown outline (`#2a1c10`, stroke 2 to 2.5, round joins and caps), chunky
rounded shapes readable at 40 px. No gradients unless really needed (then ids from
`useId`), no filters, no embedded raster, no text except where stated. Real
Iraqi detail: shanasheel balconies, brick, palm fronds, glazed tile. Each art file
is one component, named export, with `className` and `style` props, rendering
`<svg className={cn('art', className)} aria-hidden …>`.

Animated parts are CSS classes in the group's css file (`art/<group>/<group>.css`,
imported by `art/art.css`), prefixed by the art's name (`.tk-tuktuk-puff`). A
picture's loops run only under class `live` (on it or an ancestor); anywhere else
`art.css` takes its animations away entirely, because on Android even a paused
animation inside an SVG makes its element a layer (`CLAUDE.md`, "Performance").
A burst that plays once (dust, a firework, a spinning coin) carries `art-once`.
Keep one or two things `live` on a screen, never a row of them. Transform
and opacity only; `transform-box: fill-box; transform-origin: …` on parts that turn
round themselves. Loops gentle and short (1 to 5 s), never strobing.

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL, `dir="rtl"` on the page. Pictures
and the board are `dir="ltr"`. Western digits. Amounts inside Arabic lines sit in
`<bdi>` or LTR islands. Tap targets ≥ 44 px. Respect `useReducedMotion`.

Layers, back to front (fixed, full screen):
- z-0 `Stage`: the 3D board, full bleed.
- z-20 `Theatre` world overlays (dice, flights, stamps): `pointer-events-none`.
- z-30 HUD: `PlayerRail` at the top, `ActionDock` at the bottom.
- z-50 sheets (portfolio, trade, log, rules).
- z-60 big theatre moments (card reveal, auction, monopoly).
- z-80 `TurnAlert`.

`data-fx` keys so effects can find things: `purse:<playerId>` the cash in the rail,
`bank` the vault at the board's middle (a marker in the world), `deck:chance`,
`deck:chest` the two stacks on the board. `stage.tileBox(i)`, `stage.tokenBox(id)`.

## How the table moves

The host's phone runs the engine. Every change is an event in `view.log`. The
truth arrives at once; **the screen plays it**: the director (`fx/director`)
queues fresh lines, plays each one's script, and moves `shownStore` event by event
(`stage/shown-store.ts`). Board layers and the rail draw from `useShown()`, never
from the view, so a token never lands before its dice are thrown. Enter and exit
animations on those layers are reactive: a level going from 2 to 3 mounts a house
that drops in. Decisions (`view.can`, the keys) come from the view but only show
when the director is idle (`useBusy(view)` false). Lines already said when a page
opens are not replayed: it snaps to the truth. The director plays at the table's
pace and hurries only when this page is behind the host's `busyUntil` by more than
1.5 s (just enough to be done by then, at most ×3); a hidden page skips the theatre. `shared/timing.ts` is the time each event takes
and the engine waits for it (`busyUntil`).

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one
per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` from
`@/components/ui/button` first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only (no `text-[13px]`, no `bg-[#…]`); `style={{}}` only
for runtime values. Logical properties (`ps- pe- ms- me- start- end-`). framer is
`m.*` under `LazyMotion`, never `motion.*`. Words: light Iraqi Arabic (هسه، شكو،
ويّا، گ for the hard g, چ for ch): راح، خلّص، دفع… Amounts in dinars: the coin glyph
(`art/props/Coin`) or «دينار»; a plain number in Lalezar. Lint is strict and
type-checked (`bun run lint`), `noUncheckedIndexedAccess` is on. Never `npm`.
Never start a statement with a call to a function named `declare`. Never `git commit`.
