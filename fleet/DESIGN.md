# معركة الأساطيل: the look and the moving parts

Two hidden fleets on a 9×9 grid. Read `RULES.md` and `shared/` first: they are the
contract.

## The look

**A command centre at night.** The ground is near-black glass under a faint radar grid;
the panels are gunmetal with rivets in their corners; stencil yellow is every key a hand
reaches for and every warning (hazard bands of yellow and black); a field manual's khaki
is what is written down (the rules); radar green is this side's own (its turn, its fleet's
glow); red is a hit, fire and danger; white is a miss; cyan is a scan. The sea under each
grid is a deep teal. Our own art: friendly crafts in navy grey, the enemy's in olive drab,
wrecks charred. Not another game's look (no logo, crafts, console or box art of any
published version), no Iraqi motif.

Tokens (Tailwind, `src/index.css`; the art's hex values are `art/palette.ts`) keep the
kit's names: `palace` (the dark glass), `velvet` (gunmetal), `gold` (stencil yellow),
`crimson` (red), `paper` (khaki), `turquoise` (radar green), `clay` (steel), `lapis`
(steel frames), `silver` (white, a miss), plus `cyan`, `sea`. Utilities: `palace-ground`,
`wood-face` (a riveted gunmetal panel), `lapis-face` (a steel plate), `inlay-face` (a
hazard band), `gold-face`, `turquoise-face`, `crimson-face`, `clay-face`, `paper-face`.
Fonts: `font-decree` / `font-deed` (Changa: condensed like an army's stencil), `font-sans`
(IBM Plex Sans Arabic), `font-num` (Plex's bold digits for counts and coordinates).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. **The grids are `dir="ltr"`**: A1 top
left, the row letters down the side, the numbers along the top. Coordinates are written
«B3» and said by radio word («برافو 3»). Tap targets: a grid's cell is small (about 34 px
on the enemy's grid at 360 wide), so a tap only aims and a second tap (or «أطلق») fires.
At 360×640 a battle has no scroll.

Back to front: the battle (`FleetRoom`: the menu, the enemy's plate, the enemy's waters,
the weapons in the advanced game, this side's small grid and plate), z-20 the theatre's
world layer (missiles, blasts, splashes, call-outs), z-50 sheets and the result's plate,
z-60 big moments (the battle joined, a sinking, the result), z-70 the title screen, z-80
the turn alert.

## How the battle moves

The host's phone runs the engine. Every change is an event in `view.log` (`start`,
`ready`, `battle`, `attack`, `turn`, `over`). The director (`fx/director`) plays fresh
lines one by one, pacing to the host's `busyUntil` so both phones see the same strike at
the same time, and moves `shownStore` (`shared/shown.ts`): the grids draw from it, so a
mark lands only when its missile does. An attack's script finds its cells on screen by
`data-grid` / `data-cell` (`fx/locate`), flies a missile there, lands each strike (a blast
or a splash, the mark set), then announces a sinking. The computer attacks in `wake` once
the screens are done and its pause is over.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines; hooks one per
file; pure helpers in `lib/`, tables in `data/`. shadcn `Button` first; never a `div` with
`onClick`. Lucide icons in UI chrome only. Tailwind tokens only; `style={{}}` only for
runtime values. Logical properties (but the grids are LTR on purpose). framer is `m.*`
under `LazyMotion`. Words: neutral Arabic. Lint is strict and type-checked,
`noUncheckedIndexedAccess` is on. Never `npm`. Never `git commit` unless asked.
