# اليد الذهبية · The Golden Hand, for گعدة

`arcade.golden-hand`: a poker-hand run up the eight floors of a 1920s art deco card
club. Play up to five cards as a poker hand, count its points × its mult, win each
table's target with the plays and discards you have; spend chips between tables on gold
charms that change the count, tickets that raise a hand and magician's tricks that
change cards; face each floor's dealer and his house rule. Alone on one phone (eight
floors, and on past them), or a **race** in one of گعدة's rooms: everyone plays the same
shuffle, the furthest wins. Arabic (RTL, neutral Arabic), mobile, portrait. Every card,
charm, ticket, trick and dealer is original pixel art drawn for this game. Its own game: the
genre's mechanics, none of another game's names, characters or look.

**`RULES.md` is every rule with its numbers** (the hands, the 32 charms, the tickets and
tricks, the 10 dealers, the floors' targets, the shop, the randomness).

## What the host picks

| Setting | Choices |
| --- | --- |
| إلى أين السباق؟ | 3 طوابق (default) · 5 طوابق · كل الطوابق (8) |

Scores for گعدة: every point a run scored; the rank is by how far it got (tables
passed), then points. A run alone sends its reach and its biggest play to the app's
boards (`reach`, `play`), keeps its bests on the phone, and shows the friends' `reach`
board at its end.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`): one run per player,
all from one seed (the same shuffles, the same shop), each moved only by its own
player. Every phone is sent its own run (no seed, the draw pile's order hidden) and
where everyone stands. Every change of a run is an event in `view.log`; **the screen
plays them one by one** (cards laid on the table, each card and charm speaking in turn,
the total running up, a dealer sitting down, a table won). A host's reload resumes from
localStorage; a host who leaves ends a race under way (the kit's rule). A run alone is
saved as it goes («أكمل سهرتك»).

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; `?dev&door` the front door as in گعدة, with stand-in boards (`dev-scores.ts`: three made-up friends); without `?dev`, the front door outside the app; dev builds have `window.__botMove()` (`lib/dev-hooks.ts`) |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules (hands, the count, the run's flow), the bot over 300 runs, the race engine |
| `bun scripts/render-art.tsx` | a contact sheet of all the art in `scripts/out/` |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
| `bun scripts/check-art.tsx` | renders every drawing and flags a broken path (NaN) |
