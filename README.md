# گعدة's games

Every minigame گعدة plays, one folder each, outside both projects: the
platform (`../gathering`) lists and serves them, the app (`../gathering_app`)
opens them in its game frame, and neither holds a copy. A game is a mini app
as a studio would ship one: a page beside its manifest at
`.well-known/gathering-game.json`, talking to گعدة only through
`window.gathering` (`../gathering_app/docs/GAME_BRIDGE.md`).

| Folder | Registry id | Players | What it is |
| --- | --- | --- | --- |
| `xo/` | `fixture.xo` | 2 | إكس أو: turn by turn, an authoritative host and a state blob. Plain HTML, CSS and JS. |
| `tap/` | `fixture.tap` | 2–8 | سباق النقر: ten seconds of real-time tapping, no state blob. Plain HTML, CSS and JS. |
| `outsider/` | `arcade.outsider` | 3–12 | برا السالفة: find the one who doesn't know the word. |
| `outsider-2/` | `arcade.outsider-2` | 3–12 | برا السالفة, rebuilt on طابو's architecture (the store's «برا السالفة 2»): every change a played event, typed or out-loud questions, a secret vote with a runoff, the outsider's last guess from eight. A look of its own: an afternoon گعدة on a red rug, cut out of paper, twelve faces drawn for it. The first version stays beside it. |
| `mafia/` | `arcade.mafia` | 5–16 | المافيا: private roles, night moves, a day vote. A look of its own: a noir city in the rain, the morning's news as the city's paper, the verdict as a stamped case file, a card drawn for each role and a mugshot for each player. |
| `charades/` | `arcade.charades` | 4–16 | مثّلها: two teams, the actor's phone shows the word. |
| `most-likely/` | `arcade.most-likely` | 3–16 | منو أكثر واحد؟: secret votes, crowns as scores, a round of 5, 10 or 20 cards ending on the champion's podium. A look of its own: a TV game show, spotlights and a sign of bulbs, contestants at their podiums and a crown dropping on whoever the room picks. |
| `reflex/` | `arcade.reflex` | 2–12 | أسرع إصبع: every phone lights at once, first finger down takes the point (timed on each phone, so lag never decides). Without a room: «وحدك», five lights and their average on the platform's board, and the split-screen duel on one phone. |
| `spot-it/` | `arcade.spot-it` | 2–8 | لگطها!: any two cards share one symbol; first to tap it wins. The box's five mini-games, a race made fair over Wi-Fi. Without a room: «ضد الساعة», twenty cards against the clock on the platform's board. |
| `giant-uno/` | `arcade.giant-uno` | 2–10 | بقت وحدة!: the colour-and-number card game (the Giant edition's 108 cards, its blank house-rule wilds): match the pile, Draw Four challenges, say «وحدة!» on your last card. One hand, or hands to 200 or 500. Without a room: «ضد الكمبيوتر», against 1 to 5 computer players, a won hand's points on the platform's board. A look of its own: game night at a red card table, cards drawn in the game's own style. |
| `backgammon/` | `arcade.backgammon` | 2 | طاولي: backgammon by the box's rules (the cube, gammons, Crawford), each side on its own phone; without a room, against الحجّي or two on one phone. A look of its own: a Baghdad café at night, not the arcade's. |
| `coup/` | `arcade.coup` | 2–6 | انقلاب: Coup by the box's rules: two hidden characters each, claim any of them, «ما أصدّگ!» to challenge, block, coup. The Ambassador or the newer edition's Inquisitor, one game or the first to 2/3. A look of its own: a palace at midnight, the six characters' emblems. |
| `monopoly/` | `arcade.monopoly` | 2–8 | طابو: Monopoly by the box's rules on a board of Iraq's places (Baghdad's markets to Baghdad Tower): each on their own phone, computer players in any free seat, or alone against the computer. Must-ask rent, auctions, even building, trades at any time. A look of its own: the Ishtar Gate at night, a toy city in CSS 3D, every picture a moving SVG. |
| `chess/` | `arcade.chess` | 2 | كش ملك: chess by the rules (castling, en passant, promotion, every draw), each side on its own phone with a clock if the host wants one; without a room, against the computer (أبو جاسم, الأستاذ, الصولي: a real search, three strengths) with take-backs and a hint, or two passing one phone. A look of its own: a night in Abbasid Baghdad's House of Wisdom, a walnut board inlaid with mother-of-pearl, ivory and ebony pieces drawn for it. |
| `golden-hand/` | `arcade.golden-hand` | 2–8 | اليد الذهبية: a poker-hand run up the eight floors of a 1920s card club: play up to five cards as a hand, count points × mult against each table's target, buy gold charms, tickets and magician's tricks in the shop, face each floor's dealer and his house rule. A room races on the same shuffle (3, 5 or all 8 floors), the furthest wins; without a room, a run alone (eight floors and on) with its reach and biggest play on the platform's boards. A look of its own: an art deco club at night, black lacquer and gold, every card, charm and dealer drawn for it; neutral Arabic, not the arcade's Iraqi. |
| `fleet/` | `arcade.fleet` | 2 | معركة الأساطيل: two hidden fleets on a 9×9 grid (a battleship, an attack plane, a spy plane, a fighter, a tank), shots called by coordinate; a classic battle (one shot a turn) or an advanced one (three a turn, a missile salvo, an air raid, an artillery blast, a radar scan). Each side on its own phone; without a room, against the computer (الملازم، الرائد، الأدميرال), a classic win's attacks on the platform's board. A look of its own: a command centre at night, radar green and stencil yellow; neutral Arabic. |
| `ludo/` | `arcade.ludo` | 2–4 | لودو: the classic race round a cross board: a six brings a pawn out, captures send pawns back to their yard, the stars and start squares are safe, home must be reached exactly; house rules for blocks, the bonus rolls and playing on to the last place. Each on their own phone with the computer in the free seats; without a room, against the computer (سهل، متوسط، صعب) or friends passing one phone, a win's turns on the platform's board. A look of its own: the classic printed board on a walnut games table; neutral Arabic. |
| `domino/` | `arcade.domino` | 2–4 | الدومينو: double-six dominoes, draw or block, to 50, 100 or 150 or one round, four as two teams: match an open end, draw or knock when nothing fits, go out first and take the pips left in the other hands. Each on their own phone (the host's phone deals and sends every phone its own hand only) with the computer in the free seats; without a room, against the computer (سهل، متوسط، صعب) or friends passing one phone. A look of its own: a courtyard at night, ivory tiles on a dark terrazzo table under a string of bulbs; neutral Arabic. Rebuilt 2026-12-05 on لودو's kit (version 1 was a plain game). |

## Two shapes

- **A plain game** (`xo`, `tap`): the folder is the page. No build step,
  nothing loaded from the network; opened from disk in a desktop browser, a
  stand-in bridge keeps it working.
- **A built game** (the sixteen arcade games): a React + Vite project of its
  own (`bun install`, `bun run build`, `bun run lint`, `bun run test`), with
  its own `package.json`, `bun.lock`, tests, README and CLAUDE.md. The
  manifest's source is `public/.well-known/`; the build puts the page and
  the manifest in `dist/`. The first five began as one project and share a
  kit (components, the bridge, the host's table, the look); `spot-it` was
  built from منو أكثر واحد؟'s copy, `giant-uno` from `spot-it`'s,
  `backgammon` from `giant-uno`'s, `coup` from `backgammon`'s, `monopoly`
  from `coup`'s, `outsider-2` and `chess` from `monopoly`'s, `golden-hand` from `chess`'s, `fleet` from `golden-hand`'s with `chess`'s two seats, `ludo` from `fleet`'s, and `domino` from `ludo`'s (the logic only: each look is its own). Each holds its own copy cut down to what
  it uses: change the kit in each game that has it. Only `spot-it`'s and
  `reflex`'s copies read the host's clock (`host-clock.ts`, `ping`/`pong` on
  the wire), which a reaction race needs.

## What every game takes from the frame

The app's whole surface (`../gathering_app/docs/GAME_BRIDGE.md`), the same way
in each game; in a built game through `src/lib/miniapp.ts` and `src/hooks/use-host-bar.ts`:

- **The splash is the loading screen.** Every manifest says `splash: true`; the
  page lowers it (`hideSplash`) when its first screen is honest: the poster or
  the front door outside a room, the first view in a round. A guest waiting on
  the host's page reads that on the splash (`showSplash(line)`). No game draws
  a loading bar of its own. Outside a room the poster, the box or the palace
  doors follow as an attract screen; a round goes straight to the game.
- **The bar wears the game's colour** (`setAppBarColor`, `setStatusBarColor`,
  from the page's `theme-color`). **In play the game hides it** (`setAppBar`)
  and has its own navigation, the way out behind `showDialog`, because an iPhone
  has no back key. It comes back when the round ends. On Android the app stops
  the frame under the status bar. `xo` keeps the bar: it is the samples' shape for
  a game that leaves it up, and it holds the chat's key.
- **Every round ends in `celebrate`,** each phone with its own result. A game
  played without a room celebrates too.
- **Haptics and sounds:** every button answers the thumb (`selection`, `tap`), and
  a surface tapped against the clock carries `data-own-feedback` and answers for
  itself. The game's own turn, a phase moving on, the go, the last seconds of a
  clock, someone joining or dropping use `haptic` and `playSound`, which honour
  the player's sound switch. `backgammon`, `coup`, `monopoly`, `chess`, `golden-hand`, `fleet`, `ludo` and `domino` also have their own Web Audio
  sounds, which that switch does not reach yet (`monopoly`, `chess`, `golden-hand`, `fleet`, `ludo` and `domino` have their own switch in «أكثر»).
- **Toasts** are the app's (`showToast`); only one with an action key stays the game's.
  The host's early end of a round is behind `showDialog`.
- **A game played alone keeps its best on a board** (`../gathering/docs/SCORES.md`):
  the manifest declares `scores.boards`, the page keeps the best on the phone at
  once and, only when the bridge has `scores` (an app from before them and a
  browser have none), sends it with `scores.submit` and shows `scores.board`
  among friends. Nothing waits on the platform and no refusal is shown.
  `reflex`, `spot-it`, `giant-uno`, `golden-hand`, `fleet` and `ludo` do (`?dev&door` shows their front door
  with stand-in boards in a browser).

## Tournaments

The room games take part in the platform's tournaments
(`../gathering/docs/TOURNAMENTS.md`) through `window.gathering.tournament`.
Opened outside a room, `xo`, `tap`, `reflex`, `spot-it`, `giant-uno`, `backgammon`, `coup`, `monopoly`, `chess`, `golden-hand`, `fleet`, `ludo` and `domino` offer «سوّي
بطولة» and «انضم لبطولة» (any format: they seat two), and the four other
arcade room games offer a league («سوّي دوري»: they seat three or more, too
many for a knockout's duels). In a match room each shows a
banner with the match from `room.current().tournament` (the stage or the
league's round, the tally) that opens the tournament (`tournament.open()`),
and reads the tally again shortly after a round ends.

## Serving them on the laptop

The platform's fixtures server serves this folder. A game with a `dist/` is
answered from it (its sources and `node_modules` are never served), any
other from the folder itself, and `${PUBLIC_URL}` in a manifest or a page is
filled in with the server's address.

    cd ../gathering
    make games      # build the arcade games, then the brand check over this folder
    PUBLIC_URL=http://localhost:8091 API_URL=http://localhost:8080 make fixtures

The registry keeps each game's manifest address, so the games live at
`http://localhost:8091`, which no change of network breaks: an iOS simulator
reaches the Mac's localhost as is, an Android emulator through `adb reverse
tcp:8091 tcp:8091` (and `tcp:8080` for the api). `scripts/games-local.sh` in
`../gathering` restarts the fixtures there, runs the `adb reverse` for every
emulator it sees and moves every game in the registry to them. A phone on
the Wi-Fi cannot reach the Mac's localhost: `scripts/games-local.sh wifi`
serves and moves them at the Mac's address instead, again after every
change of network.

On ga3da.fun every game is at `https://games.ga3da.fun/<folder>/`; to send
one game without the rest, see `../gathering/deploy/hetzner/README.md`, "One
game alone".

## Adding a game

A new folder with its page and `.well-known/gathering-game.json` (`id`,
`entry` as `${PUBLIC_URL}/<folder>/`, `room`, `scopes`; see the platform's
`docs/ROOMS.md` and the developer docs), then register it from the console
(Games, Register by URL: `<PUBLIC_URL>/<folder>/`). A built game also goes in
the platform Makefile's `ARCADE` so `make games` builds it. Nothing of
another product's brand: `make games` fails on one.
