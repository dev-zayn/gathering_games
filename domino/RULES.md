# الدومينو: every rule

Classic double-six dominoes, as `shared/domino` plays it. A change here lands in
`shared/domino` and its tests in the same change.

## The set and the deal

- 28 tiles, every pair of numbers from 0 to 6 once ([0|0] to [6|6]); seven are doubles.
- Two to four players. Each is dealt **seven** tiles, but **five** each when three or four
  play a draw game (so a boneyard is left to draw from). The rest lie face down: the
  boneyard (`الكومة`) in a draw game; set aside, unused, in a block game.
- Hands are secret: each phone is sent its own hands only, and the others' tiles are taken
  out of its copy of the log. The round's end turns every hand up.

## Who opens

- **The first round**, and any round after one nobody won: the holder of the highest
  double opens with it (`[6|6]`, else `[5|5]` …). With no double dealt (a draw game can do
  that), the holder of the heaviest tile opens with it. That tile is the only play.
- **Later rounds**: the winner of the last round opens, with any tile.

## A turn

- Lay one tile whose number matches an open end of the chain; the matching number touches
  it, the other becomes the new end. The first tile has two open ends, its two numbers.
- A tile that fits both ends: the player picks the end. When both ends would come out the
  same (the ends show the same number), it is one play.
- A double lies crosswise, a single end (no spinner: the chain has only ever two ends).
- **Nothing fits** (done for the player, never a choice): in a draw game, draw from the
  boneyard one tile at a time until one fits; with the boneyard empty, or in a block
  game, knock («دق») and the turn passes. A player who can play must play.
- Turns go round in seat order.

## The round's end

- **Domino** (`دومينو`): a player lays their last tile. They score the pips left in every
  other hand (with teams, in the other team's two hands).
- **Blocked** (`مقفولة`): nobody can lay a tile and nobody can draw (every hand knocked
  in turn, or the chain's ends can be met by no tile left anywhere). The fewest pips win
  (a team's two hands counted together) and score the pips in the other hands; tied for
  the fewest, nobody scores. With teams, the partner holding fewer pips opens the next round.

## Teams

Four players may play as two teams, partners opposite (seats 1 and 3, 2 and 4). Partners
share one score and win or lose together; a team's hands count together at a block.
Ignored with fewer than four.

## The match

- The target (`الفوز عند`): **50**, **100** (default) or **150** points; or one round alone.
- After a round, the match ends as soon as a score reaches the target (or after its only
  round). Places: the higher score first; tied scores, the fewer pips left in the last
  round; still tied, they share the place.
- Between rounds every hand is shown with its pips and the scores. **In a room** the next
  round deals when every person here says they are ready, or by itself after a few
  seconds; **on one phone** it waits for «الجولة التالية».

## The house rules

| Rule | Choices |
| --- | --- |
| نوع اللعب | سحب (draw, default) · بلوك (block) |
| الفوز عند | جولة واحدة · 50 · 100 (default) · 150 |
| فريقان | off (default); four players only |

## In a room

- The host's phone runs the game; every phone plays its own hand.
- A clock on each turn if the host picks one (20 s, 45 s default, or none): run out, the
  turn is played for the phone (its heaviest tile that fits).
- A phone gone has its turns played for it after five seconds until it comes back.
- The computer can take the seats no phone takes (سهل: any tile that fits; متوسط: its
  heaviest; صعب: it remembers which numbers each hand lacks, keeps its own ends open,
  shuts the others' and plays for its partner). The computer sees only what a player at
  the table sees.

## On one phone

Against the computer (one to three of them, at سهل، متوسط or صعب), or friends passing
the phone (two to four): between turns the hand is turned face down until the next player
says it is them. A game on one phone is saved as it goes and can be carried on later.
