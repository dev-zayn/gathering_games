# أسرع إصبع · QUICK DRAW

A reaction party game for گعدة (`arcade.reflex`), 2–12 players, every one on
**their own phone** in one of گعدة's rooms. Each draw, every phone waits
dark; at a random moment they all light together, and the first finger down
takes the point. A tap before the light is a false start. First to the
target (3, 5 or 7, the host's pick) wins. One of the arcade games, each a
project of its own in `gathering_games/`.

Without a room (in گعدة outside one, or in a plain browser), the front door
also offers «وحدك», a reaction test for one player, and the original duel:
two players on **one phone**, the screen split in two.

## Alone: «وحدك»

Five lights on one pad. The pad says «جاهز؟ دوس على الشاشة وابدي»; a tap
starts the run. Each light comes a random 1.5–4.5 s later («استنى…», then
«دوس!» on the coin-yellow flood), timed the way the room times a draw: from
the frame the lit pad was painted to the finger's `pointerdown`. Its time
stays on the pad for 0.9 s («تجهّز للجاية») and fills its slot in the strip
of five under the pad; then the next light arms.

A finger down before the light (or under 100 ms after it) is a false start:
«استعجلت! دست قبل الإشارة، ما تنحسب ونعيدها». It counts nothing and that
light comes again; the strip counts the fouls.

After the fifth: the **average of the five** in whole milliseconds (the
score), «أسرع وحدة» (the fastest of the five), and the «HI» comparison with
this phone's best average («كسرت رقمك! كان …ms», «أحسن معدّل إلك …ms، بعدك
ما كسرته», or «هذا أول رقم إلك، حاول تكسره»). «مرة ثانية» starts the next run
at once; «رجوع» goes back to the front door.

### The friends' board

The game declares one board in its manifest (`scores.boards`: `reaction`,
`order: low`, `min: 100`, `max: 3000`; gathering/docs/SCORES.md). At the end
of a run the average is always kept on the phone (the «HI»); then, only when
the app has `gathering.scores`, it is sent to `reaction` (an average outside
100–3000 is not) and `scores.board('reaction')` is read. The board shows
when it arrives, «ترتيبك بين ربعك»: rank, name and best for the top five, and
the player's own line («أنت»). No app, an app from before scores, a refusal,
or a board with nobody but the player: nothing more on the screen, and it
never waits for any of it.

## Fair over Wi-Fi

A reaction is a few hundred milliseconds, so the network must not decide it:

1. **One signal on every phone.** A draw carries `goAt`, a time on the host's
   clock. Guests read the host's clock NTP-style (`lib/gathering/host-clock.ts`:
   `ping`/`pong` through the relay, half the round trip, the fastest of the
   recent samples), so all the pads light within a few milliseconds of each
   other.
2. **Timed on the phone.** Each phone times its own player, from the frame
   its pad lit (`requestAnimationFrame`) to the finger's `pointerdown`
   `timeStamp`, and sends the milliseconds. How long the message takes to
   reach the host changes nothing. The host only collects the times.
3. **False starts.** A tap before the light, a time under 100 ms (`MIN_MS`,
   quicker than a human), or a time that reaches the host before the signal
   is a foul: out of that draw. The first tap counts; a draw closes when
   everyone here has gone, or 3 s after the signal (`TAP_WINDOW_MS`).

## How a round runs

```
host's phone                         گعدة relay                 other phones
┌───────────────────────────┐   room.send(view, {to})   ┌──────────────────────┐
│ Table (lib/gathering)     │ ─────────────────────────▶│ its own pad, lit at  │
│  engine/ (pure rules)     │ ◀───────────────────────── │ goAt; sends its ms   │
│  mailer: ≤ 20 frames/s    │                            │ {k:'act'|'ping'}     │
└───────────────────────────┘                            └──────────────────────┘
```

- Opened from the store, outside a room: «العب ويا ربعك» (`room.create()`),
  «انضم لغرفة» (`room.join()`), a tournament (it seats two, so knockout or
  league: `tournament.create()` with no format), «وحدك» alone, or the duel
  on one phone.
- In the room's lobby the host picks the target and starts. Each draw: the
  pad says «استنى…», lights «دوس!», then the draw's table (every time, foul
  and miss) stays up 3 s before the next draw arms.
- The match is over at the target: the host's «النتائج» calls
  `room.end({scores})` with the points; گعدة ranks them, and «العب مرة
  ثانية» plays the next round in the same room.
- A host's page reload resumes the round from localStorage; a host who
  leaves ends a round under way.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; open `http://localhost:5173/?dev&name=P1` in several tabs to play one room across them; `?dev&door` for the front door with a stand-in friends' board behind «وحدك» (without `?dev`: the front door, «وحدك» and the duel) |
| `bun run build` | `tsc -b`, then the page into `dist/` (the manifest included) |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the draws and a whole match against the engine, the host's table over a fake relay, the run alone and its board |
| `bun run fonts` | re-download the self-hosted fonts into `src/fonts/` |

## Project structure

```
engine/                 the rules, run on the host's phone
├── engine.ts           the engine contract + helpers
└── games/reflex.ts     draws, false starts, points
shared/                 the view, the options
src/
├── lib/gathering/      bridge, table (the host's room), mailer, wire, host-clock, dev-bridge, dev-scores
├── lib/realtime/       the store the screens read (useRealtime / realtime.*)
├── lib/hi-scores.ts    the «HI» readout (this phone's best)
├── lib/solo-run.ts     the run alone: lights, false starts, the average
├── lib/scores.ts       a run's score kept: the «HI», then گعدة's board
├── features/room/      the round's screen: front door, lobby, play, round over
├── features/reflex/    the room game (ReflexRoom, DrawPad, SignalPad, use-signal, use-draw-tap…),
│                       the run alone (Solo, SoloPad, SoloLights, SoloOver, FriendsBoard, use-solo-run)
│                       and the one-phone duel (Reflex, ReflexPad, use-reflex)
└── features/arcade/    the loading screen, the cabinet
public/.well-known/     the manifest, copied into dist/
test/                   reflex.test.ts, table.test.ts, solo.test.ts
```

## The look

An arcade after closing. A night floor with a pixel grid, cabinets on hard
"pixel" shadows, CRT screens with scanlines, and three neon tubes: coin yellow,
cyan and hot pink. The pad is one CRT that floods coin yellow on the signal.
Latin labels (DRAW, NOW!, FOUL) are 8-bit Press Start 2P; Arabic text is
Alexandria. The game boots through its loading screen (the bolt sprite).
