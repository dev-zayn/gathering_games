# لودو: every rule

Classic Ludo (the traditional race game that came from India's Pachisi), as `shared/ludo`
plays it. A change here lands in `shared/ludo` and its tests in the same change.

## The board

A 15 × 15 cross. The track is 52 squares round the cross; each colour has a yard in its
corner, a start square on the track just out of the yard, a home column of five squares
up the middle of its arm, and the centre (home). Colours sit clockwise: **أحمر** (red,
top left), **أخضر** (green, top right), **أصفر** (yellow, bottom right), **أزرق** (blue,
bottom left). Each phone sees its own colour at the bottom left; the board is the same.

Pawns go clockwise. A pawn's progress is counted from its colour's start square: 0 is the
start square, 50 the last track square (just before its home column), 51–55 the home
column, 56 home. −1 is the yard.

**Safe squares (★):** the four start squares, and the square eight on from each (a star).
Pawns of any colours may share a safe square; none is captured there.

## Who plays

Two to four players, one colour each. Two take opposite corners (red and yellow), three
take red, green and yellow, four all four. In a room the host is red and the others follow
in the room's order; the computer takes the colours left. On one phone the player picks
their own colour and the rest follow it clockwise.

## A turn

1. Roll the die.
2. **A six** brings a pawn out of the yard onto its start square, or moves a pawn six.
   Nothing else brings a pawn out.
3. Otherwise move one pawn forward by the roll.
4. Home must be reached **exactly**: a roll that would take a pawn past home cannot move it.
5. When no pawn can move, the turn passes.
6. When the pawns that can move would all end the same way (pawns sharing a square, or
   pawns all in the yard), there is nothing to choose: the move is made at once.

**Rolling again.** After a six, roll again. After capturing a pawn, roll again (house rule
«الالتقاط يمنح رمية», on by default). After bringing a pawn home, roll again («الوصول يمنح
رمية», on). One move earns one more roll at most. **Three sixes in a row** end the turn at
once, the third six unplayed.

## Capturing

A pawn that lands on a track square holding other colours' pawns sends them all back to
their yards, unless the square is safe. A colour's own pawns may share any square.

**House rule «الحواجز» (blocks), off by default.** Two or more pawns of one colour on a
track square make a block: no other colour's pawn may land on it or pass it (its own may).
A block on a colour's start square keeps that colour's pawns in the yard. A block cannot
be captured.

## The end

A player whose four pawns are all home has finished. **The first to finish wins** and the
game ends; the others are placed by how far their pawns have come (their progress added
up). House rule «حتى آخر لاعب» (off by default): play on, places in the order players
finish, until one is left.

A player who leaves the game (resigns) is out: their pawns leave the board, and they are
placed after everyone still playing. When one player is left, the game ends.

## The clock (rooms)

In a room each step (a roll, a move) has «مهلة الدور» (15 or 30 seconds, or none). When it
runs out, the phone's step is played for it: it rolls, and the computer's own choice moves.
A phone gone from the room is played for after 5 seconds. On one phone there is no clock.

## The computer

Three levels: **سهل** moves at random; **متوسط** weighs each move (a capture, a pawn home,
out of the yard, onto a safe square, out of reach of the pawns behind it) but misses the
best one one time in five; **صعب** never misses, and also counts each pawn's chance of
being captured before and after, which of the others' pawns is worth capturing, which
it can line up to capture next, and blocks when blocks are on. Each level beats the one below it over
many games (`test/ai.test.ts`).

## Scores for گعدة

Places 1, 2, 3, 4 as above, people only; the score is the pawns brought home. Against the
computer on one phone, a win sends the turns it took (fewer is better) to the app's `fast`
board and keeps this phone's best.
