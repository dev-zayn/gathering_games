# المافيا: the look and the moving parts

Every phone gets a secret card; by night the mafia choose a victim, the doctor
guards, the detective checks; by day the town argues and votes someone out.
Read `shared/` first: it is the contract (`data/mafia-roles.ts`,
`protocol.ts`), then `engine/games/mafia.ts` (the phases, what each phone may
see). This file is the screens.

## The look

**Night City**: a noir city in the rain, the feel of the old gangster films,
drawn flat. A navy night going down to the glow of the streets, a moon in its
haze, rooftops with a few windows still burning, rain sliding past; by day a
smoky rose dawn over the same roofs. Everything you read is paper lying in the
lamplight: newsprint for panels, sheets and chips (with a faint halftone),
manila folders for the case files, photographs for the players. The
streetlamp's amber is every key a thumb is meant for; the mafia's red is a neon
sign, a killing, a guilty stamp. Each role has its own colour, seen only on
its card. On 2026-11-28 it replaced the arcade cabinet look the game was born
with (that look's pixel font, CRT and sprites are gone).

Tokens (Tailwind, `src/index.css`): grounds `city-ground` and `dawn-ground`
(utilities), `bg-night night-lit night-deep night-dark`, `bg-pane` (a dark
window, a key at rest on the night); paper `newsprint` (the utility),
`bg-paper paper-lit paper-deep`, `bg-manila manila-deep`; type `text-ink
ink-soft ink-faint` on paper, `text-chalk chalk-soft chalk-faint` on the
night; `lamp lamp-lit lamp-deep lamp-soft`; `blood blood-lit blood-deep
blood-soft`; the roles `doctor(-deep) detective(-deep) citizen(-deep)` (the
mafia's is `blood`); `success`, `danger(-soft, -ink)`; `border-ink`. Effects:
`shadow-paper` (paper lying in the dark), `shadow-edge-<colour>` (a key's
hard edge in its own darker colour, which the press sinks into: an ink shadow
would not show on the night), `neon-blood` and `neon-lamp` (type as a lit
tube), `night-lift` (big moonlit words lifted off the night), `rain-streaks`.
Font sizes are px-named (`text-9 … text-96`). Fonts: `font-display`
(Rakkas, one weight, an old film poster's face: the sign, keys, names,
headlines) and `font-sans` (IBM Plex Sans Arabic: every sentence). `short:` is
a phone under 720 px high.

## The art

`src/features/mafia/art/`, every picture an SVG drawn flat with an ink
outline (`#17110d`, 2.5 units, round joins), two tones a shape (lit and in
shadow, the shadow on the side away from the lamp), raw colours from
`art/palette.ts` in step with the tokens. The four role portraits (`Mafioso`,
`Doctor`, `Detective`, `Citizen`, picked by `RolePortrait`) are cut from one
bust (`bust.ts`): the mafioso's fedora with a red band shading glinting eyes,
pinstripes, a red tie and a rose; the doctor's white coat, stethoscope, round
glasses and head mirror; the detective's raised trench collar, felt hat and
one eye huge behind the magnifying glass; the citizen's cardigan, flat cap and
honest smile. The players are mugshots (`Suspect`): the same bust in front of
the station's wall with its height lines, dressed by the seat's look
(`data/suspect-looks.ts`: eight headwears, eight coats, four skins, five hair
colours and eight walls, every seat of sixteen different, kept by the seat's
place in the room so it is the same on every phone all game). `CardBack` (the
same for every card: a lattice, a lamp-gold frame, the fedora on a red moon,
«المافيا»), `Moon`, `Skyline`, `Rain` (a layer of streaks translated one tile
a beat, compositor only), `CrimeScene` (the paper's photograph: a chalk line
round where they lay and the hat they lost, the doctor's bag, or a quiet moon
over the roofs), `ClosedEyes`. Nothing inside an SVG ever animates (on Android
an animation inside an SVG makes a layer even when paused): what moves is the
element around it.

`cards/`: `RoleCard` (a role face up: its portrait on its colour under a
spotlight, a band with its name and its side), `FlipCard` (a card turning over
in 3D, the back the table sees, the face only its holder does), `Mugshot` (a
player's photograph on its print with their name, struck through in red when
out).

## Screen

Phone portrait, 360–430 wide, 640–932 high, RTL. Nothing may make the page
wider than the phone (`html` and the frame clip sideways overflow): on iOS a
wider page slides whatever is pinned to the screen. Every screen of a round
fits 360×640 without scrolling up to sixteen players (five photographs across
past twelve); the end may scroll on a small phone with a full table.

**The title** (`features/intro/TitleScreen`): rain over the city, the moon,
three cards dealt (the mafioso's face up), the name in red neon flickering
over «منو القاتل بيناتنا؟» on a strip of newsprint, «دوس وابدأ» breathing. A
tap slides the title up off the front door, which plays its entrance as it
goes (`intro-store`).

**The front door** (outside a room, `room/components/FrontDoor`): one screen,
no scroll at 360×640, in the rain with the moon behind the sign and the roofs
along the bottom. A hello chip and the rules' round key; the sign (`Logo`);
the showcase (`door/Showcase`: three cards face down, the middle one turning
over every 1.5 s to show a role and its job, turning back for the next; a tap
moves it on); then the ways in where the thumb is: one lamp key («العب ويّا
ربعك» in گعدة, the rules outside it) with a fan of cards breaking out of its
top, and newsprint tiles («الأدوار» with what this phone deals, «دوري الربع»
or the rules). Each opens a sheet: `FriendsSheet`, `RolesSheet` (the special
roles and how many mafiosi a table gets), `TournamentSheet` (a league: the
game seats too many for a knockout's duels), `RulesSheet`.

**The room's lobby**: the room's code, the players as mugshots on the board
(«المشتبه بيهم», the host's crown, faded while away), the host's roles
(`lobby/RolePicker`: the doctor and the detective as tiles the lamp lights,
the cast they make for the room as it is, `CastLine`), «شلون نلعب؟», and «وزّع
الأدوار» at the bottom.

**A round** (`play/MafiaRoom`): the city behind (`Scene`: night with its moon
and rain for the deal and the night; dawn, its sun behind the roofs, for the
morning, the vote, the verdict and the end), the bar (`PlayBar`: the hour, how
many are left, the eye that shows your card again, the room's keys), and one
screen a phase, its keys in the `Dock` at the bottom:
- the deal (`reveal/RevealScreen`): your card face down; a tap turns it over
  (what it does, and on a mafioso's phone the others in on it), «حفظت دوري»
  turns it back and tells the host you are ready. The eye (`RolePeek`) shows it
  again any time, over the whole screen until a tap or five seconds, with the
  detective's notebook (`Notes`) under it.
- the night and the vote (`pick/PickScreen`): the question, the photographs to
  pick from (`SuspectGrid`), and a key that only says «تأكيد: …» whatever the
  role. Everyone living picks by night (the town a decoy), so the screens look
  the same across the table; a tap chooses, the key sends. By day, «محد يطلع
  اليوم» too. Once made: eyes shut (`DoneScreen`, the detective's `CaseFile`
  above them) or «صوتك وصل», and how many the hour still waits on, a count and
  never names. The dead get `GhostScreen`: their photograph struck through,
  watch and say nothing.
- the morning (`news/DawnScreen`): the city's paper spins in (`Newspaper`):
  «مقتل …!» with the chalk outline, «نجاة بآخر لحظة!» with the doctor's bag, or
  «ليلة هادئة». The detective's file stays under it (the night may have ended
  on their pick). The host's key calls the vote.
- the verdict (`news/VerdictScreen`): on a manila file, the photograph of the
  one voted out, their card turned over and the stamp, «مافيا!» or «بريء!», or
  «محد طلع اليوم»; the votes in strokes (`Tally`). The host's key lets the
  night fall.
- the end (`over/OverScreen`): «المدينة نظفت!» in amber or «المافيا سيطرت!» in
  red neon, whether your side won, the paper's last line (`LastNews`: the game
  ends the moment a side wins, so the town never saw that night's paper or
  that vote's verdict), and every photograph with its card (`Lineup`, the
  mafia first). The host's «النتائج» ends the round.

Secrecy is in the drawing too: a role's colour appears only on its own card,
the verdict and the end; night screens are the same for every role but for
the question's words; the keys never say what a pick does.

## Motion

CSS keyframes in `@theme` for loops and entrances (`animate-pop`, `slap`,
`stamp`, `spin-in` (the paper), `shake`, `breathe`, `float`, `flicker` (the
neon), `rain`, `blink`, `rise-in`, `celebrate`, `badge-pop`, `fade-in`);
framer `m.*` under `LazyMotion` for the card flip, the door's entrance
(`door-motion.ts`), the title's lift and a chosen photograph lifting.
Transform and opacity only; `useReducedMotion` respected (the flip turns at
once, the showcase stands still).

## Rules of the code

One component per `.tsx`, named like the file, named export, ≤ 200 lines;
hooks one per file; pure helpers in `lib/`, tables in `data/`. shadcn `Button`
(variants `default` (lamp), `paper`, `blood`, `night`, `ghost`, `link`) and
`Toggle` (`tile`) first; never a `div` with `onClick`. Lucide icons in UI
chrome only. Tailwind tokens only (no `text-[13px]`, no `bg-[#…]`); `style={{}}`
only for runtime values. Logical properties. Words: light Iraqi Arabic. Lint is
strict and type-checked (`bun run lint`). Never `npm`. The icon is drawn by
`bun scripts/render-icon.tsx` from the art components (favicon, `art/icon.png`).
