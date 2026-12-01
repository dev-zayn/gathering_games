# اليد الذهبية: the look and the moving parts

A poker-hand run up the eight floors of a 1920s card club. Read `RULES.md` and
`shared/` first: they are the contract.

## The look

**An art deco card club at night.** The ground is black lacquer under a faint gold fan
pattern, a chandelier's warm glow from above; the panels are lacquer with fine gold
rules; gold leaf is every key a hand reaches for; cream card stock is what is written
down (the rules, the tally, a charm's words); emerald is this player's own (a lifted
card) and the mult; champagne is the points; ruby is a dealer's house rule or a run
lost. Its own look: not another game's (no CRT, no jesters, no psychedelic swirls, no
white cards with a grey frame), not a neon casino, no glassmorphism, no purple gradient, no Iraqi or
Babylonian motif (the arcade's other games carry those).

**Every picture is original pixel art** (the user's pick): square pixels in the club's
palette, drawn as SVG grids (`shape-rendering="crispEdges"`, sprites as string maps), no
anti-aliased curves. The screens around them (panels, keys, type) stay smooth. The cards
are a standard French deck (♥ ♦ ruby, ♣ ♠ ink) on cream stock with a gold pixel frame;
the faces are our own 1920s figures (a king with a small crown, a flapper queen, a
valet jack). Charms are gold pixel medallions (brass, emerald or ruby enamel by rarity)
with an emblem; tickets are admission tickets with their hand drawn small; tricks are
black magician's cards with a gold glyph; dealers are pixel portraits on a lacquer
tile. Nothing is traced or taken from another game's art.

Tokens (Tailwind, `src/index.css`; the art's hex values are `art/palette.ts`) keep the
kit's names: `bg-palace bg-velvet bg-velvet-raised bg-velvet-deep` the lacquer,
`text-ink ink-soft ink-faint`, `border-hairline(-strong)` (gold hairlines), `gold
gold-lit gold-deep gold-ink`, `crimson…` (ruby), `paper…` (cream stock), `turquoise…`
(emerald), `clay…` (champagne), `lapis…` (smoked lacquer), `silver` (pearl, the chips),
`ivory`, `suit-heart suit-diamond suit-club suit-spade`. Utilities: `palace-ground`,
`wood-face` (a lacquer panel), `lapis-face` (a pinstriped band), `gold-face`,
`clay-face` (the points' box), `turquoise-face` (the mult's box), `crimson-face`,
`paper-face`, `inlay-face` (a gold chevron band), `shadow-slab`, `shadow-key(-pressed)`,
`shadow-court`. Font sizes are px-named: `text-9 … text-64`. Fonts: `font-decree` /
`font-deed` (Reem Kufi, geometric like the club's gold line: titles and big moments),
`font-sans` (IBM Plex Sans Arabic: every sentence), `font-num` (Plex's bold digits for
every number: Reem Kufi's round 0 reads as an Arabic ٥).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Numbers are Latin digits, grouped
(«12,450»); a «+3» inside Arabic is isolated (`lib/format` `plus`, `bidi`) or it shows
as «3+». The hand is fanned with its first card at the right, as Arabic reads, and cards
score in that order; the charms speak in their order, right to left. Tap targets ≥ 44
px. Respect `useReducedMotion`. At 360×640 a table has no scroll.

Back to front (fixed, full screen): the run's screen (`GoldenRoom`: the top bar, then
the map, the table, the pay, the shop or the end), z-20 the theatre's world layer (words
over the table), z-50 sheets, z-60 big moments (a dealer sitting down, a table won, the
run's end), z-70 the title screen, z-80 the turn alert.

## How the run moves

The host's phone runs the engine. Every change is an event in `view.log` (`deal`,
`draw`, `play`, `discard`, `blown`, `cleared`, `lost`, `won`, `skip`, `buy`, `sell`,
`use`, `reroll`, `grow`). The truth arrives at once; **the screen plays it**: the
director (`fx/director`) queues fresh lines and plays each one's script, moving
`shownStore` (the hand, the cards on the table, the table's total, the count, the
stage) as it goes. The screens draw the hand and the total from it, never from the view,
so a card never leaves the hand before its play is counted and the next screen never
shows before the table is won. A play's count is beats: each `ScoreStep` fires a pulse
at its card or charm (`fx/pulse-store`), which floats the word it added, while the
count's plate climbs; a tap hurries it to the end. Cards keep their ids and a shared
`layoutId`, so a played card glides from the hand to the table. Keys wait for the
director (`useBusy(view)`).

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` first; never a `div` with
`onClick`. Lucide icons in UI chrome only. Tailwind tokens only; `style={{}}` only for
runtime values. Logical properties. framer is `m.*` under `LazyMotion`. Words: neutral
Arabic (أنت، الآن، حتى، لكن); the cards' names: ولد، ملكة، ملك، آس; the suits: قلب،
ديناري، سباتي، بستوني. Lint is strict and type-checked, `noUncheckedIndexedAccess` is on.
Never `npm`. Never `git commit` unless asked.
