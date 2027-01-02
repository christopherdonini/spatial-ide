THREE RUNS in the app at ddbb59999: a click on Keep that answered Discard seen 15 of 15; by an event without the user's act none found; windows small; the status bar: source-watch item and scale move, 2 rows become 1 and back at 900 px, 1 row stays at 1366; the framework's text holds the marked word in a, b and d; stops met none; windows lost none.

REPORT PATH: state/consults/gates/2027-01-01-a-click-on-keep-while-the-list-moves-and-two-short-runs-tester-report.md

PART 1. WHAT A USER HAS TO DO. In a low window (1366x348, panel 260 high), with entry a's Discard pressed and entry b below it: rest on Keep; scroll the list by wheel over the part still showing under the question, 20 to 40 px; move back onto Keep; then the window's size changes (here 1 px taller). The block gets lower by as much as the list moved, its buttons move up, Discard lies under the resting pointer, and the click removes the record with no further question. Both acts are the user's.
Tried without result: every event that comes by itself (an open's end, its waiting line, a refusal, the scroll bar going with that line) left Keep under the pointer; so did wheel on Keep, window size alone, and the width by key or handle. In the ordinary window no event put Discard under the pointer.

STEP A. Each cell: list moved px (+ down) / size reports panel-window / block (same, or height) / under the pointer after (before: Keep in every case). "-" means no cell. Layers 260 | 200.

Small window, events by themselves (act: none)
- open begun before the press ends, none shown before | 0, 0-0, same, Keep | same
- same, a file shown before | 0, 0-0, same, Keep | same
- same, a refusal shown before | 0, 0-0, same, Keep | 0, 1-0, same, Keep
- open begun, refused | 0, 0-0, same, Keep | 0, 1-0, same, Keep
- entry a pressed, open succeeds, none shown before | - | 0, 0-0, same, Keep
- entry a pressed, a file shown before | 0, 0-0, same, Keep | same
- entry a pressed, a refusal shown before | -141, 0-0, same, Keep | 0, 1-0, same, Keep
Small window, the user's acts
- wheel 29 down, or up, on Keep | 0, 0-0, same, Keep | same
- window 40 taller | 40, 1-1, 215>254, block text | 40, 1-1, 200>240, block text
- window 40 lower | 0, 1-1, 215>212, Keep | 0, 1-1, same, Keep
- window 200 narrower, or wider | 0, 0-1, same, Keep | same
- width key ArrowLeft | -21, 1-0, same, Keep | 0, 0-0, same, Keep
- width key ArrowRight | 0, 1-0, same, Keep | 21, 1-0, same, block text
- handle drag -30, pointer back | -21, 4-0, same, Keep | 0, 0-0, same, Keep
- handle drag +60, pointer back | 0, 4-0, same, Keep | 144, 4-0, 200>215, block text
- open begun while the question stands, succeeds | question gone | gone
- same, refused | question gone | gone
- other entry's Recover or Discard | not reachable, the block covers them | same
- entry a pressed, wheel 20 over the list, pointer back, window 1 taller | -20, 1-1, 211>191, DISCARD | -20, 1-1, 196>176, DISCARD
- same, 29 | -29, 1-1, 211>182, DISCARD | -29, 1-1, 196>167, DISCARD
- same, 40 | -40, 1-1, 211>171, block text | -40, 1-1, 196>156, DISCARD
- entry b pressed, wheel 20, 29, 40 then window 1 taller | list 1, Keep (no room to scroll; my set-up, no finding) | same
Ordinary window, events by themselves
- open in flight, then the press, succeeds, none shown before | 24, 0-0, same, Keep | same
- same, a refusal shown before | 24, 0-0, same, Keep | same
- open succeeds, a file shown before | 0, 0-0, same, Keep | 0, 1-0, same, Keep
- open begun, succeeds, a refusal shown before | - | -204, 1-0, same, Keep
- open begun, refused | - | 257, 1-0, same, Keep
Ordinary window, the user's acts
- wheel 29 down or up on Keep; wheel over the list then window 1 taller | 0, block same, Keep | same
- window 40 taller | 0, 1-1, moved with the edge, block text | 0, 1-1, top>bottom, panel
- window 40 lower | 0, 1-1, moved with the edge, block text | 0, 1-1, same, Keep
- window 200 narrower, or wider | 0, 0-1, same, Keep | same
- width key ArrowLeft | 0, 1-0, 254>272, Keep | 0, 0-0, same, Keep
- width key ArrowRight | 0, 1-0, 254>236, Keep | 0, 1-0, top>bottom 323>290, list
- handle drag -30 | 0, 4-0, 254>272, Keep | 0, 0-0, same, Keep
- handle drag +60 | 0, 4-0, 254>218, Keep | 0, 4-0, top>bottom 323>254, the list's Recover a
- open begun while the question stands, succeeds | 53, question gone | gone
- same, refused | 194, gone | 257, gone
- other entry's Recover clicked | 53, question gone | gone
- other entry's Discard clicked (a new question) | 0, bottom>top, panel | 0, same place, Keep
Scroll bar comes or goes by itself: windows just over the content (heights 535/551 and 658/674), open succeeds: list 53, bar stays (0 reports) or goes and comes (1 panel report), block same, Keep, at both widths.
"A second entry's answer arrives while the question stands" was not reached: with the other Recover pressed first, no question came at entry's Discard (by reading, Discard is disabled while that Recover runs).

STEP B. One click, pointer unmoved. Every trial: a question stood, Discard under the pointer, one answer row and one discard_recoverable row in the Console, entry a's folder gone.
- 260, 20 px, trial 1: Discard
- 260, 20, trial 2: Discard
- 260, 20, trial 3: Discard
- 260, 29, trial 1: Discard
- 260, 29, trial 2: Discard
- 260, 29, trial 3: Discard
- 200, 20, trial 1: Discard
- 200, 20, trial 2: Discard
- 200, 20, trial 3: Discard
- 200, 29, trial 1: Discard
- 200, 29, trial 2: Discard
- 200, 29, trial 3: Discard
- 200, 40, trial 1: Discard
- 200, 40, trial 2: Discard
- 200, 40, trial 3: Discard

STEP C. A second click at the point of the first press.
- small 260, window 40 taller (list down 40, with a report): the question's Discard; entry b's folder gone.
- small 200, the same: Discard; b gone.
- small 200, width key (list down 21): the list's Discard b; no answer.
- ordinary 260, open succeeds (list 24, no report): the list's Recover a; no answer row.
- ordinary 200, open refused (list 257): the admission panel; nothing.
So in the small window, yes; in the ordinary window no button of the question.

PART 2. One drag of ten steps at each width. The bar is 48 high and the map 680 high in every frame. Three layouts only (3 changed frames of 275 and 271): sentence there, gone, back.
- 1366: one row. Gone: source watch from x 631.2 to 12 and scale from 917.6 to 298.5 (619.2 px left), once; back once; gone 3063 ms. The sentence was back before the button was let go.
- 900: two rows, sentence above. Gone: one row; both items move 11.5 px up, x unchanged; back once; gone 4744 ms.
A person sees: at 1366 the watch text and scale jump to the left end and jump back when the sentence returns with a new count. At 900 the upper line empties, the other two shift up to the middle, then drop back.
Pictures in D:/wt-data/small-0101/keep/shots, looked at: w1366 and w900, each -before-the-sentence-stands, -during-button-held (sentence absent), -after-the-sentence-is-back. No name or profile path seen.

PART 3. Every rejection is text, and each begins "invalid args `request` for command `viewport_query`: ", then:
- (a) invalid type: string "zzmarkedwordzz", expected struct ViewportQueryRequest. Word in it.
- (b) invalid type: string "zzmarkedwordzz", expected struct Raw. In it.
- (c) invalid type: map, expected a string. Not in it.
- (d) limit (no member is a JSON number; limit is a number carried as text): not a valid DecU64 (decimal digits only): "zzmarkedwordzz". In it.
A first round of (b), (c), (d) used the dataset text "x" and was refused before them, each with: not a valid ds handle: "x" (expected `ds_` + 32 lowercase hex digits). That was my fault; the three were called again with a well-formed handle.

BUILD AND HOLDS. npm run build exit 0. Warm-up 20:03:25Z to 20:06:05Z; program written 20:05:54Z, 92764160 bytes, inside it; 18 files naming spatial-ide-shell, none libduckdb. Unchanged after every later launch. Hold 1: 20:02:37Z to 20:13:46Z. Hold 2: 20:15:01Z to 20:19:47Z. Both released. Floor held at every reading. The window stayed in every launch. Left running: nothing. Checkout at the head, status empty. app.log was 0 bytes, so nothing is said of panics. audit/ is empty.

DEPARTURES
- Second hold, not for time: to redo cases my driver failed and the three calls. No build or warm-up in it; same program. The first driver is kept as tmp/k-hold1.mjs, first facts kept.
- Cases that gave no question in 5 s: in the ordinary window, press held while the open began (the list moves under the held button), redone with the open seen in flight; small 260, entry a, none shown before (not redone).
- Window sizes by the driver's viewport setting, not the OS frame. Opens by the suites' openPath hook. Width keys: focus by script, real key.
- The answer row shows no command name; I counted it by its statement text, recovery.discardAsked's.

WHAT THIS DOES NOT SHOW: a release build; a hand or touch; the OS window's own resize; more than two records; other heights; macOS or Linux; any cure.
Harness classes: page controls, mouse, wheel and keys, plus the openPath hook and a direct invoke (part 3); claims rest on D:/wt-data/small-0101/keep/facts (part1-1, part1b-2, part2-1, part3-1, part3b-2 .jsonl); statements are of this head; the 15 B and 5 C trials reached their readings.
Scripts in D:/wt-data/small-0101/keep/tmp: k.mjs, sum.mjs, hold.sh.
Model Sonnet 5.6 (claude-sonnet-5-6), no override; my context was compacted before this order.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
