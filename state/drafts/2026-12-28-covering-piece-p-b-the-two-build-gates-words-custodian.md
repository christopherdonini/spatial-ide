# The covering piece P-B: the words of its two build gates, side by side

By the custodian, 2026-12-28, for the advisor. Both gates ended PASS WITH NOTES at `82ac49b3f`, no blocking finding, no product line to change. They worked apart. What is open is words. Under each place: the text as it stands at the head, the architect's words, the reviewer's, and what I would take. The texts as they stand and the gates' words are copied by a script from the head and from the two reports; "my view" is mine.

The reports: `state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-architect.md` with its addendum, and `state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-reviewer.md`.

## 1. ADR-028, the sentence that gate line G waits for (ADV-2026-12-27-10)

**The architect**

> "**The latch.** The note of 2026-12-27 whose heading begins \"a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget\" compares a sum of what the plan protects. These rows are left out of that sum: they are protected and take room, but their vertices never keep the over-budget latch up, and they are never let go to make room for a cut tile."

**The reviewer**

> "**The latch.** These rows are protected at every plan and take room, but they are left out of the sum of protected vertices by which the note of 2026-12-27 above (a tile cut at the render budget) raises or lowers the over-budget latch at a plan; so they alone never keep it up."

**My view**

The architect's: it names the note by its heading, and there are several notes of that date. The two say the same.

## 2. ADR-028, the last sentence on a cut by the render budget: the gates differ

**As it stands**

> In a view whose own tiles fill the budget it is cut again.

**The architect: untrue, since the statement is not asked for at all while the latch is up at rest**

> "Where the tiles of the view and the first look leave less room than these rows need up to their share, it is cut again after each such plan."

**The reviewer**

Every clause of the note is true; no words.

**My view**

The architect's. The sentence before it in the note says that the statement is asked again only after a plan whose tiles have ended with the latch down, so the last sentence as it stands reads against it. The Guardian takes only appended text in an accepted record, in a branch too, so the sentence is not rewritten in its place: a paragraph at the end of the note names it and gives the words that hold instead.

## 3. ADR-028, earlier notes that this piece narrows: the architect alone

**Words to add**

> "**What it narrows.** In the note of 2026-12-24 on a failed first look: the failure sentence no longer needs a tile of that plan that failed; it also stands when this statement failed or was refused. In the same note, rows that no request for an area finds can still be missing under the complete sentence where a stored box is in order but does not enclose its row, or where a row is left out without a count; no longer where the box is missing, not finite or out of order. The note of 2026-12-25 on the cause of a failed load does not cover this statement: its cause is written to the session log alone. In the note of 2026-12-27 on a tile cut at the render budget, the reopen condition on a budget sentence at rest over a view that is whole is not met by this statement's own cut."

**My view**

Take it, appended at the end of the same note with 1 and 2. The note is the last text of the file, so nothing stands between.

## 4. ADR-038, the status line and its copy in docs/README.md

**As it stands, from the clause that becomes untrue**

> No reader of code 6 exists in the shell yet: it comes with the piece that makes the shell ask for the statement, and until that piece is merged nothing in the app asks for it. And a tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`); whether a client lets the statement run beside tiles is the client's to settle and is not decided here.

**The architect**

> "The shell reads code 6 (`frontends/shell/src/streaming/wire.ts`) and asks for the statement since the piece `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`. A tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`). Whether a client lets the statement run beside tiles is the client's to settle and is not decided here; the shell asks only when no tile is tracked, and a plan that asks for a tile cancels the statement first."

**The reviewer**

> "The shell reads code 6 (`wire.ts`) and asks for the statement from `candidateArmSession.ts`, once a plan's tiles have ended. A tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`); the shell therefore cancels the statement before it asks for a tile."

**My view**

The architect's: it keeps the clause that the choice is the client's. An accepted record is not rewritten and the Guardian refuses it, so I would leave the status line as it was accepted and append a dated note at the end of ADR-038 that names the sentence no longer true and gives these words. Whether the index row in `docs/README.md` changes with it or stays the copy of the status line is yours; I would add "see its note of" and the date to the row.

## 5. Limitation item 127, four clauses that both or one of the gates find untrue

**5a. As it stands**

> once the areas in view have loaded, the map asks once for the features

**The architect alone**

> "once loading the areas in view has ended, the map asks, in a request of its own, for the features"

**5b. As it stands**

> beyond those its first load holds

**The architect**

> "beyond those the map already holds"

**The reviewer**

> "beyond those already on the map when they arrive."

**5c. As it stands**

> After a Cancel of later work a count already shown is not shown again until the map next comes to rest.

**The architect alone (the reviewer's probe shows the same course)**

> "After a Cancel of later work, a count already shown is not shown again until you pan or zoom and the map has come to rest."

**5d. As it stands**

> A map that you keep moving shows no count and no sentence that all features are shown until you let it rest, and the request starts from its beginning each time.

**The architect**

> "Until this request has ended, a map that you keep moving shows no count and no sentence that all features are shown; each pan or zoom that loads an area stops the request, and it then starts from its beginning."

**The reviewer, for the end of the sentence**

> "until you let it rest: until the request has ended, each pan or zoom that loads an area stops it, and it then starts again from its beginning."

**My view**

5a and 5c the architect's; 5b the reviewer's, which says when; 5d the architect's, which puts the condition before both halves.

## 6. Limitation item 127, three more clauses, one gate each

**6a. As it stands**

> the loads can hold all four of the map's connections

**The architect**

> "all four connections that the file has for loading"

**6b. The closing sentence on what shows it**

> "Shown by tests, and in part by the app on small files, on Windows"

**6c. As it stands; the reviewer: loose, it holds only within the render budget**

> Where this request fails, the status bar says that part of the view failed to load

**My view**

6a and 6b as given. 6c: "Where this request fails and the view is within the render budget, the status bar says that part of the view failed to load". The words are mine, so they need yours.

## 7. Limitation items 7, 90 and 107: the architect alone; the reviewer finds 7 and 90 true and does not speak of 107

**Item 7, as it stands**

> and says which of the two (item 127).

**The architect**

> "and says which of the two, or both (item 127)."

**Item 90, as it stands**

> the map also asks once, without an area, for the features

**The architect**

> "the map also makes a request of its own, without an area, for the features"

**Item 90, the sentence that begins "Nothing says that a feature was left out:"**

> "On `main`, the status line says so where features with a missing or damaged stored box could not be read or were more than the map loads (item 127); otherwise nothing says that a feature was left out:"

**Item 90, the sentence on the up to 10,000 rows: to add**

> "or by the request item 127 describes"

**Item 107, to add**

> "On `main`, the map's request of item 127 does not stop at such a row: it counts it, or leaves it out without a count, and goes on."

**My view**

Take all five. Item 105 is true by both.

## 8. kernel/README.md, engine/src/pool.rs and the paragraph on the map's own load: four admissions "cannot collide"

**The architect, two replacements and one addition for the README**

> "chosen so that the shell's three concurrent tile-keyed `viewport_query` admissions plus one more viewport query, the first look or the request for the unplaced rows, `3 + 1 = 4`, fit at this class. A request given up while its ticket was still being minted can hold its lease a moment longer, beside three tiles and a new first look: in that moment this class can refuse."
>
> "the **composition** claim that follows — that outside such a moment the map's own requests do not exhaust this class — is stated only here."
>
> "The request for the unplaced rows holds one of the four stream leases and is asked for only when no tile is tracked. After a plan has cancelled it, it can hold that lease beside the plan's three tiles until its producer has seen the cancel."

**The reviewer, one addition for the README**

> "The shell's request for the unplaced rows is asked only when none of these runs, but its own check can still be running for one round trip after it was given up; a fifth check can then be refused by name."

**The reviewer alone**

The doc comment of the ceiling in `engine/src/pool.rs`, and the limitations paragraph that begins "On `main` (not the v0.1.0 artifact above), the map's own load no longer exhausts the connections that check filters", say the same thing as the README and become incomplete with it. The reviewer gives no words for either.

**My view**

The architect's for the README: a replaced sentence is better than a true one beside an untrue one. For `pool.rs`: "in that composition, outside the moment in which a request given up while its ticket was being minted still holds its lease," before "this class is never the thing that refuses"; for the limitations paragraph, the README's last clause in plain words. Both are mine and need yours. If a comment line of a Rust file is not worth it now, the third comment of node `two-comments-that-name-a-place-the-code-has-left` can take it.

## 9. Comments of code and two sentences of the results file

**`unplaced_rows` in `frontends/shell/src/skp/types.ts`: both gates**

> the session sends `true` in its own request for these rows, and every other request sends `false`
>
> "`issueUnplacedRows` (`residency/candidateArmSession.ts`) is the one caller that sends `true`."

**`frontends/shell/e2e/console.mjs`: the reviewer alone**

> "`true` only in the session's own request for the unplaced rows."

**Eight doc comments: the architect alone, words 13 to 20 of answer 8**

Whole in the report; the reviewer finds the doc comments true but for the two above.

**The reason for Q4 in `frontends/shell/RESULTS.md` and in the line that the timing script prints: the reviewer alone**

> "Q4's frame times were not taken at rest: the view moves and is filled while they are taken, and on BA the statement is also asked again after each plan. They stand as a worst case."

**The results file lacks, by the reviewer**

the nine interrupt lines of the first Q4 cell on P; the asks that did not pass before cells 3, 9 and 15; that the hold ran longer than announced; how P2, P3 and P6 came out.

**My view**

The architect's for `types.ts`; the rest as given. The script's line is code, one printed string: the reviewer reads it narrowly after the correction, or it stays as it is and only the results file changes. I would change it.

## 10. Walkthrough row AQ3: the gates differ

**As it stands**

> **The finding:** a gap in the block, or squares gone after you come back.

**The architect: squares of 8 m stand 10 m apart, so gaps are ordinary**

> "**The finding:** a square missing from the block's rows, or squares gone after you come back."

**The reviewer**

Every sentence of the row is true.

**My view**

The architect's.

## 11. What is not words of a file, for you to rule

1. **The two tests past their time limit** (ADV-2026-12-27-46). The architect cannot say from the record whether the piece explains it. The reviewer says that it does not: four files more, 292 to 296, 1.4 parts in a hundred; one whole run of 244 s had both past the limit, three whole runs of 110 to 207 s passed both, and alone they took under 4 s. No whole run at the base has a time for them in the record. The one gate that could not say sends it to you.
2. **The statement's own failure** (ADV-2026-12-24-53 item 4). Both gates say what the screen shows: the general sentence that part of the view failed to load, no code and no cause, which stand in the session log alone. The architect adds that each later plan reads the file again, also after a failure that cannot change, and would take both points in one node. I find no node in the plan that keeps the point by name, so I would open one; its grade is yours.
3. **F12.** The approved draft says that the rows are read once for the open file and filter. That holds when nothing interrupts the read. It is read again after it gave way, after a Cancel, after a failure, after a cut by the budget and after a lost row. Whether the human is told in one line is yours; I would put the line into the one draft they get before the merge.
4. **The count of requests in flight** (ADV-2026-12-27-71 item 4). Both gates confirm each part of the reading. So the note and the test-only piece follow by that ruling, after this piece.
5. **The frame-time item** (ADV-2026-12-28-09 item 4). Each figure is true. Three clauses are not said in the two reports and stand on something else: "the most the app draws at once" on the ceiling in `limits.ts`; the ten million rows on the fixture; "on Windows" on the machine. One is short: 17 ms is the median of the other file, and its 95th percentile was 22.1 ms. My view: after "drew a frame in 17 ms" add "at the median".
6. **§9 of the form asks that no stop was met.** The stop on Q2 S was met and stands by ADV-2026-12-28-06; the closing amendment says so in those words.
7. **Over the form's counts** (class 8, for the closing amendment): 48 files against 46 and 2,340 test lines against 2,200 by the reviewer's count, both inside what Amendment 4 foresaw; three rows of tests over their own figure, the generators among them; the results file and the walkthrough over theirs.

## 12. The list for the human's one draft

Both gates give the same six lines with a new fact beside a sentence they have sat, the same line after a Cancel of this request alone, the same four endings in which the count is lost, and the count that a later Cancel hides. Both name items 31 and 56 as the human's own and list what this request does otherwise. The draft is written once your words on 1 to 10 are in.

## What follows

A worker takes main in, applies the ruled words, documents and comments in commits of their own, and changes no product line. By ADV-2026-12-24-37 a piece that changes KNOWN-LIMITATIONS takes main in before its merge request, so that comes anyway, and with it a macOS result at the new head. The drafts' comments in KNOWN-LIMITATIONS then name your ruling in place of the word DRAFT.
