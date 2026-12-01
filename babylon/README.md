# جنجفة بابل · Babylon's cards for گعدة

`arcade.babylon`: a poker-hand run to open Babylon's eight gates. Play up to five
cards as a poker hand, count its points × its mult, beat each trial's target with the
plays and throws you have; spend silver between trials on cylinder seals that change
the count, star tablets that raise a hand and omens that change cards; face each
gate's keeper and its curse. Alone on one phone (eight gates, and on past them), or a
**race** in one of گعدة's rooms: everyone plays the same shuffle, the furthest wins.
Arabic (RTL), mobile, portrait. Every card, seal, tablet, omen and keeper was drawn for
this game as SVG.

**`RULES.md` is every rule with its numbers** (the hands, the 32 seals, the tablets
and omens, the 10 keepers, the gates' targets, the bazaar, the randomness).

## What the host picks

| Setting | Choices |
| --- | --- |
| لوين السباق؟ | 3 بوابات (default) · 5 بوابات · كل بابل (8) |

Scores for گعدة: every point a run scored; the rank is by how far it got (trials
passed), then points. A run alone sends its reach and its biggest play to the app's
boards (`reach`, `play`) and keeps its bests on the phone.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`): one run per player,
all from one seed (the same shuffles, the same bazaar), each moved only by its own
player. Every phone is sent its own run (no seed, the draw pile's order hidden) and
where everyone stands. Every change of a run is an event in `view.log`; **the screen
plays them one by one** (cards laid on the table, each card and seal speaking in turn,
the total running up, a keeper waking, a gate opening). A host's reload resumes from
localStorage; a host who leaves ends a race under way (the kit's rule). A run alone is
saved as it goes («كمّل رحلتك»).

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; without `?dev`, the front door outside the app |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules (hands, the count, the run's flow), the bot over 300 runs, the race engine |
| `bun scripts/render-art.tsx` | a contact sheet of all the art in `scripts/out/` |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
| `bun scripts/check-art.tsx` | renders every drawing and flags a broken path (NaN) |
