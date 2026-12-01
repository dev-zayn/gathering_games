# جنجفة بابل: the look and the moving parts

«جنجفة» is Iraqi for a deck of playing cards. A poker-hand run through Babylon's eight
gates. Read `RULES.md` and `shared/` first: they are the contract.

## The look

**Babylon at dusk, in fired clay.** The ground is a mud-brick wall in the last light,
its courses in dark joints, an amber glow falling from above; the panels are kiln-dark
clay; glazed yellow-gold is every key a hand reaches for; a clay tablet's face is what is
written down (the rules, the pay, a seal's words); the glaze's turquoise is this
player's own (a lifted card) and the mult; fired clay's orange is the points; lapis is
only ever the gates and the keepers' glazed tiles; red is a keeper's curse or a run lost.
**Not طابو's look:** طابو's ground and panels are lapis brick at night; here the brick
is bare and warm and the lapis is something you walk toward. It must not look like a
generic template, a casino or a jester's game, neon, glassmorphism or a purple gradient.

The cards are ivory with four inks (sun amber, crescent lapis, star red, spade green)
and Babylon's sky for suits: Shamash's sun, Sin's crescent, Ishtar's star, Marduk's
spade. The faces are a king in a tall crown, a queen, a young guard. Seals are cylinder
seals (limestone, lapis or carnelian by rarity) with their emblem in relief; tablets
carry their constellation in gold dots; omens are clay amulets; keepers are gold relief
on a glazed lapis tile.

Tokens (Tailwind, `src/index.css`; the art's hex values are `art/palette.ts`): `bg-palace
bg-velvet bg-velvet-raised bg-velvet-deep` are the kit's names for the brick ground and
the clay panels. `text-ink ink-soft ink-faint`, `border-hairline(-strong)`, `gold
gold-lit gold-deep gold-ink`, `crimson…`, `paper…` (a clay tablet), `turquoise…`,
`clay clay-lit clay-deep`, `lapis lapis-lit lapis-deep glaze`, `silver`, `ivory`,
`suit-sun suit-moon suit-star suit-spade`. Utilities: `palace-ground`, `wood-face` (clay),
`lapis-face`, `gold-face`, `clay-face` (the points' box), `turquoise-face` (the mult's
box), `crimson-face`, `paper-face`, `inlay-face` (the gate's rosette band),
`shadow-slab`, `shadow-key(-pressed)`, `shadow-court`. Font sizes are px-named: `text-9 …
text-64`. Fonts: `font-decree` / `font-deed` (Reem Kufi: titles, numbers, big moments,
the square Kufic of an inscription), `font-sans` (IBM Plex Sans Arabic: every sentence).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Numbers are Latin digits, grouped
(«12,450»). The hand is fanned with its first card at the right, as Arabic reads, and
cards score in that order; the seals speak in their order, right to left. Tap targets ≥
44 px. Respect `useReducedMotion`. At 360×640 a trial has no scroll.

Back to front (fixed, full screen): the run's screen (`BabylonRoom`: the top bar, then
the map, the table, the pay, the bazaar or the end), z-20 the theatre's world layer
(words over the table), z-50 sheets, z-60 big moments (a keeper waking, a gate
opening, the run's end), z-70 the title screen, z-80 the turn alert.

## How the run moves

The host's phone runs the engine. Every change is an event in `view.log` (`deal`,
`draw`, `play`, `discard`, `blown`, `cleared`, `lost`, `won`, `skip`, `buy`, `sell`,
`use`, `reroll`, `grow`). The truth arrives at once; **the screen plays it**: the
director (`fx/director`) queues fresh lines and plays each one's script, moving
`shownStore` (the hand, the cards on the table, the trial's total, the count, the
stage) as it goes. The screens draw the hand and the total from it, never from the view,
so a card never leaves the hand before its play is counted and the next screen never
shows before the gate has opened. A play's count is beats: each `ScoreStep` fires a
pulse at its card or seal (`fx/pulse-store`), which floats the word it added, while the
count's plate climbs; a tap hurries it to the end. Cards keep their ids and a shared
`layoutId`, so a played card glides from the hand to the table. Keys wait for the
director (`useBusy(view)`).

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` first; never a `div` with
`onClick`. Lucide icons in UI chrome only. Tailwind tokens only; `style={{}}` only for
runtime values. Logical properties. framer is `m.*` under `LazyMotion`. Words: light
Iraqi Arabic (هسه، شكو، ويّا، گ for the hard g); the cards' names: ولد، بنت، شايب، آص.
Lint is strict and type-checked, `noUncheckedIndexedAccess` is on. Never `npm`. Never
`git commit` unless asked.
