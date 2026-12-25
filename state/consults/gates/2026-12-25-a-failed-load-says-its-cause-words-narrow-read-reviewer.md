VERDICT: PASS WITH NOTES — repair B, a failed load says its cause, the words and main taken in, narrow read at 019b1d8d8; the piece's change the same yes; texts as fenced 8 of 8; item 113 clauses true 20 of 21; item 107 true yes; the note's clauses true 13 of 14; the Part's rows as the app 5 of 5; row AN3 can be followed yes; code lines changed after the gates 0; size 1025 lines in 17 files; sentences of the body untrue 4; posture (a) unchanged since the gates (b) unchanged (c) unchanged

`cut/a-failed-load-says-its-cause @ 019b1d8d80c774a099486bfaac8ab7179e766bae`, against M = 73832f48fd776dea6c16eb579c028233a42b36a9.

**One finding must reach the advisor before the merge request (W1).** Item 113 and the ADR-028 note both leave out one case: the failure of a first load that a newer one has replaced. The code logs it and does not report it.

Ruling file: 13738 bytes, sha256 f11eaca1…825f, as given.

## 1. The merge (c1-merge.mjs, exit 0)
- The piece's diff, base to G against M to the merge commit, without `index` lines and hunk numbers: 1247 lines each, equal.
- The merge commit's tree equals `git merge-tree` of its two parents: f6a095e5267cb1cbabe8e4054bc78950c57005a4. The merge base of G and M is the named base.
- What main brought in reads or writes nothing of this piece. Its 97 files share none with the piece's 14. Its admission, open-summary and protocol changes do not name the terminal, the refusal parser or the condition store.

## 2. Texts against the fences

| Text | Result |
|---|---|
| Item 113 | 5027 bytes, sha256 7daff454…7125; its nine line sizes as the ruling gives them |
| Its comment | 2086 bytes, sha256 55e001d4…6fcef |
| Item 107, clause and comment (2 texts) | as fenced, inside item 107 |
| ADR-028 note with heading | 1760 bytes, sha256 de857fd5…f646f636; after one empty line at the file's end |
| Part AP | 3639 bytes, sha256 23964c8d…7302; after Part AO's result log |
| Row AN3 | the pair as ruled, Old once |
| The new paragraph's place | after the item's first paragraph, before its first point |

Every other line of the three files equals the merge commit's.

My first script (c2-texts.mjs) printed `false` for KNOWN-LIMITATIONS.md as a whole. The fault was its own: it put the new paragraph straight after Old (a), but that Old does not end its paragraph. I did not edit it. A second script (c2b-kl.mjs) puts the paragraph where the ruling says and prints `true`.

## 3. Items 113 and 107, by symbol

| Clause of item 113 | |
|---|---|
| (a) The strip gives the cause, or Problems does | true: `onLoadFailed`, `raise`, `ordered` |
| (a) A changed or unwatched file: the strip says that, the status bar nothing | true: `isSessionEndedTerminal` returns first; suite step E5 |
| (b1) "When a load of the map's data stops with a failure, the attention strip shows a report" | **untrue in one case, W1** |
| (b) Hidden characters replaced, long text cut | true: `shownRefusal` |
| (b) `stream-failed` where no code came | true: `formatTerminalRefusal` |
| (b) The two row codes, and what the report says of them | true: `ROW_CODES`, LF1 |
| (b) Every other code | true: LF2 |
| (b) An area is reported the same way | true: the manager's `onTerminal` |
| (b) Each code once until a new first load is asked for | true: `toldLoadFailures`, emptied in `reissueUnrestricted` before the query |
| (b) A later failure with the same code in the session log alone | true: the log line comes before `tellLoadFailure`, which returns |
| (b) After Dismiss, "at most the status bar's sentence" | true for another row of the same kind, which is what "another row that cannot be read" says; the set is not emptied by a Dismiss |
| (b) Stays until dismissed, a new first load is asked for, or another file or project is opened; also when a later load has worked | true: the ends of `stream-terminal`, `ownerClear` on `query-issued`, `opened`; nothing clears it on a completed load |
| (b) Problems alone (83); not kept when full (79) | true: `ordered`, `raise` |
| (b) No geometry: not the file's row number (31) | true: `binary_value` counts inside one chunk, as item 31 says |
| (b) A database message can hold path, filter part or value | true by reading: `classify` passes DuckDB's text on; not run |
| (c) The status bar says nothing of the failed first load | true |
| (c) The report does, until it goes, unless its code was already reported | true |
| (c) The session log has it in every case | true |
| (d) After a Cancel, a load that then fails is told | true: with no grid `relinquishFill` leaves the look running; LB3 |
| (e) Seen in runs on both files | true: E-B1 and E-B4 in the worker's logs, read at the build gate |

Items 23, 57, 77, 79 and 83 say what they are cited for. Item 107's new sentence is true; the full-places case is in item 113, which it cites.

## 4. The ADR-028 note

| Clause | |
|---|---|
| Trigger: what the earlier note says; that the piece changes it | true, true |
| When a report is raised | **untrue in one case, W1** |
| Sentence, code, message, once a code until a new first look is asked for | true |
| Before a plan, after one, after a Cancel that left the look running | true: LB1, LB2, LB3 |
| When the report goes | true |
| Status and its sentences unchanged | true: no emit and no status text is in the range |
| Latch, protection, cover, accounting, requests, log lines unchanged | true |
| The session's end keeps its own block | true |
| Left: a code already told, and a tile refused before its stream starts, in the log alone | true as said, but incomplete by the W1 case |
| Left: can stand beside the complete sentence | true |
| Left: the status sentence still advises a pan or zoom | true |
| Consequences | true |
| Reopen | true: AB2 and AB4 guard both halves |

The only earlier sentence of the ADR made untrue is the one the note names.

## 5. Part AP and row AN3
- **AP1: as the app.** Both sentences and the Problems line are the app's bytes (c5-quotes.mjs). The report and code are E-B1, the status line E1.
- **AP2: as the app.** AB2; the text is `NO_PROBLEMS_TEXT`. No plan has run, so the status line stands.
- **AP3: as the app,** by reading: `opened` drops the old open's report, so no `Raised` line.
- **AP4: as the app.** E-B2, E-B3.
- **AP5: as the app.** E-B4 before the pan, and suite checks (c) and (d) for the sentence after it. The empty strip after a Dismiss rests on AB2, since the suite pans without a Dismiss.
- **AN3: can be followed.** After the Dismiss no refusal stands above the saved line. The rest of Part AN is still true.
- `generate_the_broken` matches exactly two tests at H: `generate_the_broken_last_row_fixture` and `generate_the_broken_first_row_fixture`. They write 50,001 and 5,000 points under the checkout's `target/fixtures/manual-walkthrough`.
- The letters AP stood nowhere in the file before.

## 6. Comments
- ADR-010 rule 7 (D-4): as asked, true; rule 7 is the one on observable failure.
- The doc comment of `failedCoveringTerminals` (D-5): as asked, true.
- The added sentence at `tellLoadFailure` (D5): as asked, true.
- The two mutation lines: as asked; both mutations were seen red at my build gate.
- Eight changed lines in source and tests between the merge commit and H, all comment lines (c9-size.mjs). Code lines: 0.

## 7. Checks

| Check | Exit |
|---|---|
| verify-cites | 0 |
| verify-quotes, the two changed test files as absolute paths | 0, but it prints `0 checked`, so it proves nothing about them |
| verify-test-claims | 0 (1503 claims) |
| verify-mutation, M to H | 0; all 18 new tests have a record; it names none as missing |
| `git diff --check` | 0 |
| `npx vitest run`, the five test files, in one hold | 5 files, 56 tests passed |

The floor script returned 0 before the tests (the run is conditional on it) and again after the release.

## 8. The body
Four sentences are not true as they stand; the pairs are B1 to B4 below. The rest are true at H. The figures 1,912, five readings, three other suites, fifteen mutations, seventeen orders and 14 files agree with the filed reports.

## 9. Figures
`17 files changed, 1001 insertions(+), 24 deletions(-)`, 1025 in all. Numstat, added plus removed:

| Section 7 row | Lines | At most / stop |
|---|---|---|
| loadFailure.ts | 40 | 80 / 110 |
| candidateArmSession.ts | 36 | 40 / 60 |
| App.tsx | 10 | 28 / 40 |
| conditions.ts, ConditionView.tsx, shownText.ts | 11 | 22 / 35 |
| product | 97 | 170 / 230 |
| **unit tests, five files** (76, 302, 382, 50, 15) | **825** | **800** / 1000: over; class 8 is owed in the closing amendment |
| e2e, three files | 53 | 120 / 170 |

The other three files are documents of section 10: KNOWN-LIMITATIONS.md 15, ADR-028 4, the walkthrough 31. No file lies outside the form.

## 10. Posture
- (a) docs/09: nothing after G changes what the gates said; the words commit holds text and comments only.
- (b) ADR-019, ADR-020: the same; the merge brought no change to the data plane's admission into the piece.
- (c) What the page may call: the same; `capabilities/` is in neither the piece nor main's 97 files.

## Findings
None changes code. None of the sentences is the human's wording.

**W1. A first load that a newer one has replaced. Does not block; to the advisor before the merge request.**
- **What the code does.** `reissueUnrestricted` starts a new look and does not cancel the earlier one. If the earlier look then fails, `wasCurrent` is false: it is logged with `superseded` and no report is raised. LB6 scene 1 asserts exactly that. The app did not cancel it and the session did not end, so the note's condition is met and no report comes.
- **Reach.** An Apply or a Clear while the first load still runs. By reading, the window lasts as long as the earlier stream, not one request round trip. I did not time it.
- **Why I do not block.** On the screen nothing contradicts the sentence: the replaced load is not shown as failed anywhere, and only the session log tells of it. A stricter reading of AUTONOMY §31 (ordinary use can reach it) would block. The words are the same either way.
- The behaviour itself is right. Only the texts are incomplete.

W1a, ADR-028 note:
- Old: `and the app did not cancel it and the session did not end, the app raises a report`
- New: `and the app did not cancel it, no newer first look had been asked for, and the session did not end, the app raises a report`
- Check: `lookGeneration === untiledLookGeneration` in `wasCurrent`. For a tile, `manager.clearAll` cancels it when a new look is asked for.

W1b, ADR-028 note:
- Old: `The cause of a later failure with a code already told, and of a tile refused before its stream starts, is told only in the session log.`
- New: `The cause of a later failure with a code already told, of a first look that failed after a newer one was asked for, and of a tile refused before its stream starts, is told only in the session log.`
- Check: the `candidate-untiled-terminal` line is written for both cases of `wasCurrent`.

W1c, item 113:
- Old: `a later failure with the same code is written to the session log alone.`
- New: `a later failure with the same code is written to the session log alone, and so is the failure of a first load that the app has replaced with a newer one.`
- Check: as W1b.

With W1a and W1b the note is 1862 bytes, sha256 71b098f8bdea21baaa1a5604a55d4af595cd95d390aee4591fbdac63258e9639. With W1c item 113 is 5109 bytes, its third line 1616, sha256 e912d8b2dd1f512ca0bf66ad9001f49755d76946aeb4a88bf47049e8cb158ebe. Each Old stands once in its file.

**The body (Documentation, before the merge; none blocks). Each Old once.**
- **B1.** Untrue where no row had arrived. Old: `the status bar said that part of the view could not be loaded and gave no cause.` New: `the status bar said in most cases that data could not be loaded, and gave no cause.`
- **B2.** A transport or decode failure has no code of the engine and no message of the engine. Old: `One of two sentences, then the error's code, then the engine's own message, with a Dismiss button:` New: ``One of two sentences, then the error's code (`stream-failed` where none came), then the message that came with the failure, with a Dismiss button:``
- **B3.** The list leaves out one replaced sentence. Old: `that neither the strip nor Problems lists the failure, that a failed first load is told only in the session log,` New: `that neither the strip nor Problems lists the failure, that the strip speaks only when the file changed or can no longer be watched, that a failed first load is told only in the session log,`
- **B4.** I do not sign every clause. Old: `The reviewer read that head narrowly and signs every clause: <NARROW>.` New: `The reviewer read that head narrowly: <NARROW>.`

**Note, no change asked.** AP1 says to press Ctrl+J, which toggles Activity. It starts closed, so the row works; with Activity already open the key closes it.

Correctness: none. Evidence: none.

## Scripts (in D:/wt-data/repairb-narrow-1225/r)

| Name | Bytes | sha256 |
|---|---|---|
| c1-merge.mjs | 1871 | b31f07847d658d16680f4602cbb4d27c9fe0c45afd8a57ade7c26f9b187800b9 |
| c2-texts.mjs | 3654 | c43d8d9ce88b8edf67da26d916f1f3c1293f454ce1deed766c69578aa8c7d7e1 |
| c2b-kl.mjs | 1852 | 39d7d6b01d6ec0fddbd223a98fbdc038613386a968ce96b6088cbadb7d6b3a07 |
| c5-quotes.mjs | 1502 | 10a1922ee031385a0f9f7e4035f9a67dcff930c324e024ce01e2c5e4c8867090 |
| c9-size.mjs | 2054 | a2ea8f8c2e85c26300c927da85c2da6ce7e6610947cc840a8bbf93e76275acbb |
| c10-pairs.mjs | 2721 | 5c32e403754f3fd1bc4c7b32ea99851f4b2dd8ee2cfc5ad6cfd4138e884ebf20 |
| h-vitest.sh | 1039 | 2905c0fd5bf9f551ff154a3208c88263623e616526820d893e31f4833dcb4156 |

## Files read
- **In the checkout:** the product diff whole; `loadFailure.ts`, `conditions.ts`, `conditionsConstants.ts`, `ConditionView.tsx`; parts of `candidateArmSession.ts`, `App.tsx`, `residencyStatus.ts`, `tileViewportStreamManager.ts`, `formatTerminalRefusal.ts`, `StudioLayout.tsx`, `layoutState.ts`, `candidateArmSession.loadFailed.test.ts`; both suites; parts of `manual_walkthrough_fixtures.rs`, `engine/src/stream.rs`, `kernel/src/skp.rs`; items 23, 31, 57, 77, 79, 83, 107 and 113; ADR-028's last notes; ADR-010 by search; Parts AN and AP.
- **On main:** the form's sections 7 and 10 to 13; my build gate; the architect's sections 6 and 7 with D-4 and D-5; the worker's build report by search.
- **Leads:** the ruling, the worker's words report, the body.

## Departures
- I used `cd` in read-only calls.
- The hold ran from a script file in the background. I did not open its task output file, so I did not see the hold, floor and release lines it printed. The test log is my own file. Afterwards the machine's status no longer named my hold.
- Two commands printed more than the tool shows. I ran one again in parts and took what I needed of the other by narrower commands; neither saved copy was opened.
- Final state: HEAD is 019b1d8d80c774a099486bfaac8ab7179e766bae, porcelain empty, no difference against HEAD.

REPORT PATH: state/consults/gates/2026-12-25-a-failed-load-says-its-cause-words-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (15111 bytes, sha256 63973558ee129d5b1ded85eafd2feb2acb46674d134536ac1777d31bd915ee9e). Its finding W1 with the three pairs goes to the advisor before the merge request, as ADV-2026-12-25-04 orders for a clause found untrue.*
