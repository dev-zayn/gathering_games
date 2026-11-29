# منو أكثر واحد؟: the look and the moving parts

A card asks «منو أكثر واحد…» («who's most likely to…»), everyone votes in
secret for someone at the table, and whoever gets the most votes is crowned.
Read `shared/` first: it is the contract (`data/most-likely-prompts.ts`, the
cards; `protocol.ts`, the view and the options), then
`engine/games/most-likely.ts`. This file is the screens.

## The look

**A TV game show**: a purple studio between velvet curtains, two spotlights
swinging over the stage, a sign lit by a frame of bulbs that take turns to
blink, cream question cards, contestants smiling at their podiums in coloured
lights, and a gold crown that drops onto whoever the room picks with confetti
over the stage. Warm, loud, a party: the arcade's neon, CRT and pixel font are
gone (2026-11-28).

Tokens (Tailwind, `src/index.css`): grounds `stage-ground` (the utility: the
curtain's folds, a wash from the lights above, the floor glowing),
`bg-stage stage-lit stage-deep stage-dark`, `bg-pane` (a key at rest on the
stage); panels `bg-cream cream-deep`, `bg-paper`; type `text-ink ink-soft
ink-faint` on cream, `text-chalk chalk-soft chalk-faint` on the stage; `gold
gold-lit gold-deep gold-soft` (keys, crowns, a score); `velvet velvet-lit
velvet-deep` (the curtains, the sign's ribbon); the podium lights
`light-rose light-sky light-mint light-sun`; `success`, `danger(-soft, -ink)`;
`border-ink`. Effects: `shadow-card`, `shadow-edge-<colour>` (a key's hard
edge in its own darker colour, which the press sinks into), `glow-gold` (the
sign's lettering), `lift` (big words on the stage), `bulb`, `beam`. Font sizes
are px-named (`text-9 … text-96`). Fonts: `font-display` (Marhey 700, round
and bouncy: the sign, the question, keys, names) and `font-sans` (IBM Plex
Sans Arabic: every sentence). `short:` is a phone under 720 px high.

## The art

`src/features/most-likely/art/`, flat SVG with an ink outline (`#22102e`, 2.5
units, round joins), raw colours from `art/palette.ts` in step with the
tokens. `Contestant`: a smiling bust with a big round head (eyes, brows,
cheeks; beaming with the mouth open when crowned), dressed by the seat's look
(`data/contestant-looks.ts`: eight hairdos and hats that suit anyone (short,
cap, curls, beanie, quiff, headphones, bun, spiky), five hair colours, four
skins, eight shirts, six podium lights; every seat of sixteen different, kept
by the seat's place in the room so it is the same on every phone all game; a
look never guesses at who sits in it, so no hijab, beard or long hair).
`Crown` (three points, a velvet band, three jewels), `Bulbs` (round a box in
two sets that take turns to blink: two layers, however many bulbs),
`Spotlights` (two beams swinging out of step), `Curtains` (a drape down each
side, a scalloped valance), `Confetti` (a burst falling once). Nothing animates
inside an SVG (on Android an animation inside an SVG makes a layer even when
paused): what moves is the element around it.

`cards/`: `Portrait` (a contestant in their podium's light, a round window,
the crown on top when they have it, dropped on with a bounce when new),
`ContestantTile` (the portrait over a name plate), `QuestionCard` (cream stock,
«منو أكثر واحد…» over the question, «البطاقة 3 من 10» on a gold tab).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Nothing may make the page
wider than the phone (`html` and the frame clip sideways overflow). Every screen
of a round fits 360×640 without scrolling up to sixteen players (five
contestants across past twelve); the room's lobby may scroll.

**The title** (`features/intro/TitleScreen`): the stage between its curtains,
the spotlights, the sign, three contestants at the front (the middle one
crowned), «دوس وابدأ». A tap slides it up off the front door, which plays its
entrance as it goes.

**The front door** (`room/components/FrontDoor`): one screen, no scroll at
360×640, under the spotlights. A hello and the rules' key; the sign (`Logo`:
the crown over the name in a frame of bulbs, «صوّت بالسر… والتاج لمنو؟» on a
velvet ribbon); the showcase (`door/Showcase`: a question card and three
contestants, the votes counted under them, the crown dropping on the most,
every 1.5 s, a tap moves it on); the ways in: one gold key («العب ويّا ربعك» in
گعدة, the rules outside it) with the crown breaking out of its top, and cream
tiles («كم بطاقة؟», «دوري الربع» or the rules). Sheets: `FriendsSheet`,
`CardsSheet` (the round's length, and a taste of the deck), `TournamentSheet`
(a league), `RulesSheet`.

**The room's lobby**: the room's code, «المتسابقين» (everyone at their
podium, the host's crown, faded while away), the host's «كم بطاقة؟»
(`lobby/CardsPicker`: 5 · 10 · 20 · ∞), «شلون نلعب؟», and «يلا نبدأ».

**A round** (`play/ShowRoom`): the bar (`PlayBar`: «تيجانك 2», the board's key
for everyone's crowns in a sheet, the room's keys), then one screen a moment:
- the vote (`VoteScreen`): the question card, «صوّت بالسر», everyone else at
  their podiums (`ContestantGrid`); a tap tries the crown on one, who steps up
  into the light while the rest dim, and «التاج لـ …» sends the vote.
- the wait (`VotedScreen`): 🤫 «صوتك وصل», and who the card still waits on,
  by name.
- the crowning (`RevealScreen`): the spotlights swing, confetti falls, the
  crown drops onto whoever the room picked (everyone tied for the top in a
  tie), «التاج إلك!» on their own phone, how the votes fell as bars
  (`VoteBars`, the crowned in gold), and the host's «البطاقة الجاية», or after
  the round's last card «للتتويج».
- the champion (`OverScreen`): «بطل الجولة» over the podium (`Podium`: the top
  three counts on their steps, two faces a step and «+N»), everyone else's
  crowns as chips (`RestChips`), the host's «النتائج».

## Motion

CSS keyframes in `@theme`: `animate-pop`, `slap`, `crown-drop`, `confetti`
(its drift a CSS variable), `sway` (the spotlights), `twinkle` (the bulbs,
stepped), `grow` (a vote's bar), `breathe`, `float`, `blink`, `rise-in`,
`celebrate`, `badge-pop`, `fade-in`. framer `m.*` under `LazyMotion` for the
door's entrance (`door-motion.ts`), the title's lift and a picked contestant
stepping up. Transform and opacity only; `useReducedMotion` respected.

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines;
hooks one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button`
(variants `default` (gold), `cream`, `velvet`, `stage`, `ghost`, `link`) and
`Toggle` (`tile`) first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only; `style={{}}` only for runtime values (a
seat's light, a bulb's place, a bar's width, a delay). Logical properties.
Words: light Iraqi Arabic, the cards playful: the table laughs with the
crowned one, not at them. Lint is strict and type-checked. Never `npm`. The
icon is drawn by `bun scripts/render-icon.tsx` from the art components.
