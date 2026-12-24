VERDICT: PASS WITH NOTES — a failed load says its cause, repair B, form gate, architect: blocking 3; corrections 16; parts of the ruling kept 6, taken beyond it 0; pairs of texts that contradict 0; codes the table lacks 0; clauses of LF-1 and LF-2 untrue 1; limitation items made untrue 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md against repair A's head 35a09b311

REPORT PATH: state/consults/gates/2026-12-24-a-failed-load-says-its-cause-form-gate-architect.md

I read and ran nothing. Every outcome named here is a PREDICTION from reading.

## What blocks

Three findings, closed by six pairs of words and one named test. No redesign is needed.

1. **Claim 1 is wider than the design (A1, A2; Correctness).**
   - The strip shows one report, the oldest refusal (item 83). A failed load can therefore stand in Problems alone while an older report stands.
   - A second failure with the same code is told only in the session log.
   - The list of what may not be claimed denies only that a failure is told more than once. It must deny that every failed load is told.
2. **LF-2 goes stale (A4, A7, A8; Correctness).**
   - After a pan has loaded everything, "The app cannot tell whether trying again will help." still stands beside the complete sentence.
   - Ordinary use reaches this: a broken socket, then a pan.
   - Section 2.6 excuses this by the past tense, but that clause is in the present tense. The past tense cures it.
3. **The seam with the covering statement has no proof (A13; Evidence).**
   - The covering form builds the statement's request "on the pattern of `issueUntiledQuery`". That is the function whose sink gains the `onLoadFailed` call, so a copy would carry the call along.
   - The form says it must not happen, but names no test.

## Topics

**1. The ruling (ADV-2026-12-24-18).** Six parts are kept:
- the codes are classed;
- the first kind is worded otherwise;
- the three status sentences are untouched;
- the placeholder messages are listed;
- T6 (c) is answered;
- item 4's open point is described from the code.

Nothing of repair C is taken: there is no button and no change in what is asked for. Tiles belong here, since the piece is the one of ADV-2026-12-24-14 item 3's node.

**2. The status sentences.** Words and timing are unchanged. The two new calls stand beside the existing emits and feed none of them. The pairs, read as a user would:

| Status sentence | Beside LF-1 |
|---|---|
| "Reopen the file to try again." | Pulls against it, no contradiction. The line says how to try; LF-1 says what a try will not change |
| "Pan or zoom to try again." | Same. Areas without the bad row do load |
| "pan or zoom to retry" (a tile) | The strongest pull. The same area fails again |
| the project sentence | Same as the first |

- None promises success, so none is a contradiction and there is no question to the human.
- The advisor may prefer a second sentence for LF-1 that does not echo "try again": "Any load that reads this row stops in the same way." It is true by the same clause check. I do not require it.

**3. The place.**
- `stream-terminal` allows the second caller. Its owner is the stream, its target the view, its urgency 2.
- `owner-cleared` is the right end. `ownerClear` is ignored today because the route does not declare that end.
- `query-issued` is sent inside `reissueUnrestricted`, after the session-ended return and before the request. The old look's streams are cancelled as self-cancelled before it, so none can report late.
- A report that outlives its failure is honest once LF-2 is in the past tense.
- **The third human rule is kept.** The report comes from a load, not from opening a tool. The strip's height is capped, and a long message scrolls inside it.
- **With "a larger map asks": no loop.** Dismiss can cause at most one plan, which tries the failed tile once more. The set of told codes keeps that silent. That form also says that a map returning to a size already planned asks for nothing.

**4. The two classes.** Exactly `engine.wkb` and `engine.feature_too_large` is right.
- Every error in `wkb.rs`, and the null geometry, is a fault of one row. `FeatureTooLarge` comes only for a batch of one row over a fixed limit.
- **The table lacks no code.** `engine.connections_exhausted`, `engine.connection_setup`, `engine.source` (no thread), `engine.no_covering_bbox` and the viewport CRS codes look missing, but they are not. In the shipped shell the engine stream is opened inside `viewport_query`, before a ticket exists. These codes are therefore refusals before a stream starts, which is the table's last row.
- **One way `engine.wkb` can pass later.** The file is rewritten while it is being read. The engine then keeps the row's own error as the end, and the change only ends the session. "If the file changes, the session ends" is true, but it does not stop LF-1 from having been shown. This needs timing inside a stream, so it goes in the source comment (A6).
- `engine.encoding_mismatch` with LF-2 is honest as the user's text, since the shell has only the code. The source comment should say that by reading it does come again.

**5. The words.**
- LF-1 is true in each clause, plain, and promises nothing. "can" is needed and is there.
- For a null geometry, `row <n>` beside "a row it read" does mislead: it counts inside a chunk of the result. I would show it, because the shell must not edit the engine's text. The item says so, and an engine piece should mend the number.
- LF-2: see blocking finding 2.

**6. Principle 8 and ADR-010.** Still less told than known:

| Case | Told | Where it must be said |
|---|---|---|
| A tile refused before its stream | log | item 56 has it |
| A second message of one code | log | section 2.6 has it; the item must |
| A second code while a report stands | Problems | A1; item 83 |
| The covering statement's own failure | the failed-load sentence with no cause | not in the form: A13 |
| A pick | cannot fail as a load: `clickPick.ts` imports no kernel call and reads held batches | A3 |

ADR-010 rule 7 (failures are observable) is better served than today.

**7. Once per code and per look.** Right, since the alternative raises a report at each pan. A user who dismissed the first report and then pans to another bad row sees only the failed-load sentence, which advises a retry. That user is not told:
- the cause;
- that it is another row;
- that a retry does not help.

If the first report still stands, its message is about the first row. The form's text for the limitation item names only "one report per code", which does not say this (A5, A11).

**8. Section 3.** The account of the code is right. The planner skips a tile only where `isTileResident` is true, and that is `isTileWhole`. Two corrections to the cost (A9):
- The human's phrase in that sentence is "part of this view failed to load", not the retry clause.
- The change would also make a sentence of ADR-028's note of 2026-12-22 untrue: a failed tile "is asked for again as any incomplete tile is". A new appended note would then be owed.

**9. Documents.**
- Item 113 becomes untrue (its first paragraph). Items 31, 56, 77, 79, 83, 107 and 114 stay true.
- The form lacks item 83, which explains why a report can be in Problems only.
- **Repair A's proposed walkthrough Part.** The architect's build gate proposes a step that says "Wait for the attention strip." Once this piece lands, the strip already shows LF-1 at that step. It must wait for the block with `engine.source_changed` (A12). Repair A's suite waits for `.canvas-session-ended`, so it is safe.
- T6 (c) and L6: the form is right on both.
- ADR-028: the conditional sentence on repair A's note is right and will probably be owed. The proposed note says a failed look with whole tiles is told only in the log.
- `QUICKSTART.md`: my search for a failed load, the first look and the session log found nothing.

**10. Order.** I agree: repair A, the covering half, then this piece. The seam with the covering half is not named well enough yet; see blocking finding 3.

**11. The six questions.**
1. LF-1 yes, LF-2 in the past tense: a standing report must stay true after a later load works.
2. Yes, given those words: a second rule for taking it away would hide that a load failed.
3. Show it: the shell must not edit the engine's text. The limit goes in the item and the number is mended in the engine. That piece need not land first.
4. Yes: the row and filter clauses of LF-1 would be untrue for it.
5. Yes: it is true, and it is the only sign on the map screen. The reason given in the form is too strong (A10).
6. No: item 56 describes it, and the app asks once more by itself.

**12. Posture.**
- **(a) docs/09: changes nothing.** A database message can hold the file's path, a part of the filter or a value from the file. The person at this window sees it in the strip and in Problems. A screen reader on the same machine may speak it, since the strip's copy is an alert. The session log already holds it. Nothing of it leaves the window by this piece: it is not sent, not saved in a project, not put in a bundle.
- **(b) ADR-019 and ADR-020: changes nothing.** Tickets, token and origin check are not touched; an end frame already received is read. ADR-019's file still reads Proposed; ADR-020 is Accepted.
- **(c) Page calls and `capabilities/`: changes nothing.** `default.json` holds three default permissions and needs no other.

## Corrections

**A1** — section 1, claim 1. BLOCKING

OLD
```
1. When a load of the map stops with a failure, a message above the map says so, with the code and the message that came with it.
```
NEW
```
1. When a load of the map starts and then stops with a failure, the app reports it, with the code and the message that came with it: once for each code until a new first load starts. The report stands above the map, or in Problems alone while an older report or an ended session stands above the map (items 79 and 83 of `KNOWN-LIMITATIONS.md`).
```

**A2** — section 1, what may not be claimed. BLOCKING

OLD
```
**May not be claimed:** that the app says which row in the file it is; that a filter will help in a given case; that any other failure will or will not pass; that every failed load is told more than once; that a screen reader speaks the message (item 114 of `KNOWN-LIMITATIONS.md` stands); that the app was tried on a feature too large to carry.
```
NEW
```
**May not be claimed:** that the app says which row in the file it is; that a filter will help in a given case; that any other failure will or will not pass; that every failed load is told on the screen (a second one with the same code is not, and a tile refused before its stream starts is not); that every report stands above the map; that a screen reader speaks the message (item 114 of `KNOWN-LIMITATIONS.md` stands); that the app was tried on a feature too large to carry.
```

**A3** — section 2.1, the pick. NOT BLOCKING

OLD
```
| A pick | not named by the architect's paper as a load that fails | not established | unchanged |
```
NEW
```
| A pick | not a load: `canvas/clickPick.ts` reads the batches the map holds and asks the kernel for nothing | nothing to lose | unchanged |
```

**A4** — section 2.6, a report that outlives its failure. BLOCKING

OLD
```
- A report of a failure that has since passed stays until it is dismissed or a new look starts. It can stand beside *"Showing all features in view."* Its words are in the past tense for that reason.
```
NEW
```
- A report of a failure that has since passed stays until it is dismissed or a new look starts. It can stand beside *"Showing all features in view."* LF-2 is wholly in the past tense for that reason. LF-1 speaks of a row, and stays true.
```

**A5** — section 2.6, one message for each code. NOT BLOCKING

OLD
```
- Only the first message of each code is shown per look. A second bad row, or a second failure without a code, is in the session log alone.
```
NEW
```
- Only the first message of each code is shown per look. A second bad row, or a second failure without a code, is in the session log alone. A user who dismissed the first report and then pans to another bad row sees only the status sentence, which advises a retry. That user is not told the cause, that it is another row, or that a retry does not help. If the first report still stands, its message is about the first row.
```

**A6** — section 4, LF-1, second clause. NOT BLOCKING

OLD
```
| Trying again does not change that | same bytes, same declared type, fixed limit. If the file changes, the session ends |
```
NEW
```
| Trying again does not change that | same bytes, same declared type, fixed limit. If the check sees that the file changed, the session ends. Not covered, named in the source comment: a file rewritten while the stream reads it can end that stream with `engine.wkb`, and the session's end is told after it |
```

**A7** — section 4, LF-2. BLOCKING

OLD
```
> A load of the map’s data stopped. The app cannot tell whether trying again will help.
```
NEW
```
> A load of the map’s data stopped. The app could not tell whether trying again would help.
```

**A8** — section 4, LF-2, its clause. BLOCKING

OLD
```
| The app cannot tell | §2.5: the shell has a code and a text, and neither says so |
```
NEW
```
| The app could not tell whether trying again would help | §2.5: when the load stopped, the shell had a code and a text, and neither said so. Past tense, because the report can stand after a later load has worked (§2.6) |
```

**A9** — section 3, the cost. NOT BLOCKING

OLD
```
**What it costs.** It takes back a part of the ruled piece that asks again for a failed tile. It makes *"pan or zoom to retry"* untrue there, and that phrase is the human's. It makes a sentence of item 107 untrue. If such a tile's drawn rows are let go for room, they would not come back until a new look. What it saves is one request per pan over the row. After this piece the user already knows that trying again does not help.
```
NEW
```
**What it costs.** It takes back a part of the ruled piece that asks again for a failed tile. It makes *"pan or zoom to retry"* untrue there; the sentence that holds it was approved at string sight 24 (b), and a change to it would be the human's. It makes a sentence of item 107 untrue, and one of ADR-028's note of 2026-12-22, that a failed tile "is asked for again as any incomplete tile is", so a new appended note would be owed. If such a tile's drawn rows are let go for room, they would not come back until a new look. What it saves is one request per pan over the row. After this piece a user who has read the report already knows that trying again does not help.
```

**A10** — section 2.6, a whole map. NOT BLOCKING

OLD
```
- A look that fails after every area in view has loaded is told too. The map is whole there, but the file holds a row that will also stop an export of the whole dataset.
```
NEW
```
- A look that fails after every area in view has loaded is told too. The map is whole there. With `engine.wkb` the file holds a row that would also stop an export of the whole dataset. With another code nothing is known of an export.
```

**A11** — section 10, item 113's new paragraph. NOT BLOCKING

OLD
```
The title stays true: the status bar still does not say why. The item needs a new paragraph on what the strip says, and §2.6's limits in a user's words: one report per code, and a row number that is not the file's. The advisor words it.
```
NEW
```
The title stays true: the status bar still does not say why. The item needs a new paragraph on what the strip says, and §2.6's limits in a user's words: one report per code until a new first load starts; that after Dismiss a pan to another such row brings back only the status sentence, which advises a retry that does not help; that the report can stand in Problems alone (item 83, which stays true); and a row number that is not the file's. The advisor words it.
```

**A12** — section 10, the walkthrough. NOT BLOCKING

OLD
```
**The walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`). **Row T6 (c)** opens a file whose first row stops the look and says *"Record the code shown and the message verbatim."* Today neither is shown on the map. After this piece both are: the look asks for no area, so `engine.wkb` comes and `engine.no_covering_bbox` does not come first. Repair B makes the row true, and the row is not edited. **Row L6**, last bracket, says that the failure sentence cannot be reached on demand. That is already untrue on the base, because `broken-last-row.parquet` reaches it. It is a finding for the custodian, not this piece's change. **Rows AF2 and AF3** (baseline arm) stay true. One new Part, the next free one at the last main-in: open the broken file, read the strip, dismiss, open again.
```
NEW
```
**The walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`). **Row T6 (c)** opens a file whose first row stops the look and says *"Record the code shown and the message verbatim."* Today neither is shown on the map. After this piece both are: the look asks for no area, so `engine.wkb` comes and `engine.no_covering_bbox` does not come first. Repair B makes the row true, and the row is not edited. **Row L6**, last bracket, says that the failure sentence cannot be reached on demand. That is already untrue on the base, because `broken-last-row.parquet` reaches it. It is a finding for the custodian, not this piece's change. **Rows AF2 and AF3** (baseline arm) stay true. **The Part repair A brings:** a step that waits for the attention strip after the file is touched must wait for the block with `engine.source_changed`, because from this piece on the strip already shows LF-1 there. One new Part, the next free one at the last main-in: open the broken file, read the strip, dismiss, open again.
```

**A13** — section 11, the seam with the covering half. BLOCKING

OLD
```
| The covering fix's second half | the session (about 170 lines by its form), `App.tsx` (one member) | near in the session: options, sink, resets. Its own statement's failure is not a look or a tile and must not call `onLoadFailed` |
```
NEW
```
| The covering fix's second half | the session (about 170 lines by its form), `App.tsx` (one member) | near in the session: options, sink, resets. Its own statement's failure is not a look or a tile and must not call `onLoadFailed`. Its sink is written on the pattern of `issueUntiledQuery`, so a copy would carry the call. The later of the two pieces therefore adds test LB7 (`candidateArmSession.loadFailed.test.ts`): a statement that starts and fails makes no call of `onLoadFailed`. Mutation: put the call in the statement's sink. Gap, disclosed: such a failure then shows the failed-load sentence with no cause on the screen; whether to tell it is the advisor's to decide |
```

**A14** — section 8, item 9. NOT BLOCKING

OLD
```
9. `onLoadFailed` or `lead` without its product caller.
```
NEW
```
9. `onLoadFailed` or `lead` without its product caller, or `onLoadFailed` called for anything but the look or a tile.
```

**A15** — section 7, the number of test files. NOT BLOCKING

OLD
```
| unit tests, six files | 330 | 450 | 600 |
```
NEW
```
| unit tests, five files | 330 | 450 | 600 |
```

**A16** — section 7, the file count. NOT BLOCKING. Section 2.2 names six product files, section 5 names five test files, and section 7 names three under `e2e/`: fourteen.

OLD
```
Lines are insertions plus deletions. Twelve code and test files are expected and fourteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.
```
NEW
```
Lines are insertions plus deletions. Fourteen code and test files are expected and sixteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.
```

## For the advisor, in one place

1. The fence of LF-1 and LF-2. LF-2 as in A7. For LF-1, whether to take the softer second sentence of topic 2. If so, claim 2 and the clause table follow.
2. Whether the covering statement's own failure should be told with its cause, and in which piece.
3. The same test, LB7, should stand in the covering form if that piece lands second.
4. Item 113's new paragraph, with the Dismiss case.
5. The step in repair A's walkthrough Part that waits for the strip. It is best worded now, before repair A merges.
6. An engine piece for the null geometry's row number. It is not a condition of this one.
7. ADR-028: one dated sentence, if repair A's note says a failed look is told only in the log.
8. The custodian's finding on row L6.

No question to the human comes from this form. The placeholder messages go to their sitting, as ruled.

## Files read

- **Inputs:** form-draft-1.md and after-the-form.md, whole; both build gates of repair A, whole.
- **Repair A's head, engine:** `error.rs`, large parts of `stream.rs`; the errors of `wkb.rs`, `geoarrow.rs`, `envelope.rs`, `pool.rs` and `descriptor.rs` by search.
- **Kernel:** parts of `lib.rs` and `skp.rs`. **Data plane:** the admission and refusal part of `server.rs`.
- **Shell:** `candidateArmSession.ts` and `App.tsx` in part; `tileViewportStreamManager.ts` in part; `conditions.ts`, `ConditionView.tsx`, `formatTerminalRefusal.ts`, `shownText.ts` and `residencyStatus.ts` whole; `conditions.test.ts`, `clickPick.ts`, `styles.css` and `failed-first-look.mjs` by search; `capabilities/default.json`.
- **Main's records:** the rulings named in the brief, the approval of -31, and ADV-2026-11-23-30; the architect's paper; docs/09 whole; docs/01's principles; ADR-010 by search; ADR-020 to its decision; the end of ADR-028; rows T6, L6 and Part AF; the covering form, the larger map's draft and repair A's form by search.
- **KNOWN-LIMITATIONS.md** as it will stand: items 31, 56, 77 to 83, 107 and 113 to 114.

## Not read

- ADR-019 beyond its status and decision lines; ADR-010 in full; docs/PREREGISTRATION-TEMPLATE.md.
- `broken-row.mjs`; the baseline arm's stream manager.
- The covering form's test section in full.

## Departures

- Verdict of notes with blocking pairs, as the brief allows: commit with the pairs applied, no redesign.
- One pair (A13) names a new test, LB7.

No call was refused.

---

*Filed by the custodian as it arrived, (22237 bytes, sha256 04eac2884119d5dfb4df51bfe532085ea6e9333358f7c206a867926c8a0c293b). The custodian's script finds each of the sixteen pairs once in the draft; two places are changed by both gates. The draft is not committed as a form.*
