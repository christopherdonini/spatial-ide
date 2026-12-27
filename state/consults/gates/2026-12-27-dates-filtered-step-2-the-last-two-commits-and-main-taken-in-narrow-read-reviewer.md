VERDICT: PASS WITH NOTES — dates filtered, step 2, the last two commits and main taken in at 90238bb03, reviewer: bytes as ruled yes; code lines changed 0; clauses of the line true 11 of 11; clauses of item 112 untrue 0; other texts untrue 0; F4 closed; the merge as described yes; run R3 passes through lines of 500 or 502 yes, they can alter what it reads no; findings of the gates still open 0; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/dates-filtered-step-2 @ 90238bb03fc025412d512ab7766905e6c13ac8e3 (range 962ca46ac..90238bb03)

**For the advisor:** "yes" to the first question of ADV-2026-12-26-61 item 2 meets that item's own condition. Run R3 is then made again at this head, as is being done, and its result goes back to the advisor. This verdict does not rest on that second run.

## 1. The bytes
`node r-01-bytes.mjs`, exit 0, every check ok. Script and log are in D:/wt-data/dates2-line-1226/r (r-01, r-02).

- **dc967c024:** one file, kernel/tests/skp_projection.rs. Five lines change, all comment lines on both sides. Joined, the new text is the old one with the ruled words of ADV-2026-12-26-50 item 2 in place of the old sentence, and nothing else.
- **fe04b8eb1:** one file, KNOWN-LIMITATIONS.md, two adjacent lines inside item 112.
  - Line one has 2123 bytes and the sha256 of the ruling. It equals the paper's second fence, and the old line equals the first.
  - The comment is the old one with a space and the paper's 435 bytes before its closing mark, and nothing else.
- **The merge:** its parents are fe04b8eb1 and 1619388fe.
  - 12 of the piece's 13 files are as at fe04b8eb1, by mode and blob.
  - All 7609 other files are main's.
  - KNOWN-LIMITATIONS.md is the sum: against fe04b8eb1 it shows main's changes, against main it shows the piece's.
  - 96 item numbers, the same in both sides, the base and the merge; none twice. Item 112 is as at fe04b8eb1.
- **No product line** of the piece changes. In the whole range, nothing under engine/, kernel/ or protocol/ changes but those five comment lines.
- **Size:** 1844 lines against main (product 239, tests 1568 of 1650, documents 37), as before.

## 2. The line against run R3

| # | Clause | True | Place in the tester's report |
|---|---|---|---|
| 1 | "In that run," no date literal, function, bundle, time of day or timestamp (F4) | yes | the report of 2026-12-25: one filter, `d > 0`, no export |
| 2 | run again on 2026-12-26, on Windows | yes | "Builds and runs"; "What the run does not show" |
| 3 | the same file of 16 rows | yes | "Driver, file, pictures": size and hash equal those in the report of 2026-12-25 |
| 4 | filters typed in the Filter section, rows read in the Table | yes | "Harness failure classes", 1 |
| 5 | the `AND` text gave the four rows that fit | yes | step a: 9, 11, 13, 15 |
| 6 | three texts each refused with a message | yes | steps b, c, d |
| 7 | the filter applied before stayed | yes | "Applied line"; the same ids in b, c, d |
| 8 | the `FILTER` text taken with no message | yes | "Absence of a message in a, e and f" |
| 9 | seven rows, three from the other zone | yes | step e: 9 to 15; 10, 12, 14 are zone b |
| 10 | of the comparisons with a date only `>=` in that run | yes | steps a, b, c, e |
| 11 | `BETWEEN`, `IN` and the other spellings were not | yes | "What the run does not show" |

**Between the run's head and this one.** fe04b8eb1 changes text only. The merge brings changes to three product files of the shell: WorkingCanvas.tsx, candidateArmSession.ts and residencyStatus.ts (comments only). By reading:

**(i) Does any step of run R3 pass through the lines that 500 and 502 changed? Yes.** Neither change does anything there beyond what is said here.
- **500, at the open, before step a.** Making the Deck now runs `onDeviceInitialized`, which stores the canvas's context. The run is a `tauri dev` build under `React.StrictMode`, so the canvas's effect is also set up, cleaned up and set up again. That cleanup reaches `if (!canvas.isConnected) canvasContext?.destroy();` with the canvas still on the page, so nothing is destroyed. Steps a to f make no new canvas: it is keyed by the dataset, and one file is open.
- **502, whenever the map reports a view.** `handleViewportChange` tests `outcome.kind !== "planned"` on every such report, and the scale bar shows that the zoom changed between e and f. If no tile frame exists at a report, the new inner condition is tested too.
- **502's new block itself is not reached.** It needs `lastEmittedRelinquishedUntiled`. Only `emitResidencyRelinquished` can set that to true. Its two callers are `relinquishFill`, called only by the Cancel button's handler, and a repeat that needs the flag already set. The driver presses Apply, Clear, the Activity toggle and tabs, and no Cancel.

**(ii) Can what they changed alter what R3 reads? No.**
- **The filter's messages** are the kernel's answer to the request, shown in the Filter section. No changed line stands on that way.
- **The rows and the line of the Table** come from the Table's own stream (`TableSource`), not from the canvas.
- **The status texts** come from the session. In a run without a Cancel, 502 sends no status, clears no flag and returns where the old code returned. 500 stores one reference and sends nothing.
- **The one way 500 could disturb the map** is that `getDefaultCanvasContext` throws. It does so only for a device without a canvas context, and this Deck is given a canvas. Read in the installed @deck.gl/core 9.3.9 and @luma.gl/core 9.3.6.

## 3. Item 112 whole
**No clause is untrue beside the new ones, and none says that a thing was not tried which run R3 tried.**
- "the app was not run on these files" speaks of the files of 2026-12-24.
- "A date rewritten as text was not tried" means a text column. Step c compared a date column with plain text.
- "both were refused; that was before a filter could take a date" carries its own time.
- The body agrees with steps a to e: plain text and a function are refused, the `FILTER` condition is ignored without a message, and a refused filter leaves the earlier one.
- Main changed the source comment of item 64, and one bullet and the comment of item 113. All concern a Cancel in the first load and touch nothing in item 112.

**F4: closed, by fe04b8eb1.** The words "In the app, a filter with a date literal or a function was not tried" are gone; "In that run," stands in their place.

**Source comment: a note, no change asked.** Its older list still puts "every sentence on the window" under what rests on reading alone, but for the run of 2026-12-25. Run R3 also shows that the message gives the form to use, and that the dropped part brings no message. The added sentences name the run, so the comment understates its evidence and is not untrue.

## 4. The other texts on runs in the app
**Search 1:** `grep -n -i -E` over the piece's other 12 files and ADR-023, for: app itself was run, app was (not) run, run in the app, run of the app, not tried, in the app, has not been run, was not run, never run, R3, in no run.
**Search 2:** every line the piece adds against main that holds app, run, runs, ran, tried, window or shown.
**Search 3:** `git grep` for date literals, filters, columns, conditions and `Date32` over docs (without the ADRs), the shell, kernel/src, protocol and the READMEs. I cut its output at 50 lines and did not read the rest.

- **docs/09's note:** speaks of "the texts that were run", which are the engine's. True.
- **SKP-V0, ADR-021's note, the engine's README:** no statement on a run of the app.
- **Source comments:** they tell of test and mutation runs and of probe P3. None speaks of the app.

**Run R3 makes none untrue.**

## 5. The kernel test's comment beside its code: true
- **"comes back from its own producer thread":** that thread alone releases or drops the lease (`release_healthy`, or `Lease::drop` and `discard`). These files are as I read them at 962ca46ac.
- **"the cancel does not wait for it":** `StreamRegistry::cancel` replaces the state and drops the source; `BatchStream::drop` only calls `cancel_for_drop`. Nothing is joined. The words now also hold where the producer ends before the cancel.
- **"four connections":** `MAX_STREAM_CONNECTIONS` is 4. **"more than four":** seven attribute columns in the first file.
- **"waits for the connection before it goes on":** the loop on `active_leases()` stands before the next column.
- **"a bound of the test and no claim of speed":** `LEASE_RETURN_LIMIT` is used in the assertion alone.

## 6. What the gates rested on, and the state of each finding
**Nothing the build gates or my reads rested on has changed.** The sources of the engine, the kernel and the protocol are byte for byte as at 962ca46ac, and so are docs/09 and the ADR-021 note. Main brings the shell's three files, one test file and one changed test file, a walkthrough row, two notes of ADR-028, items 64 and 113, and records. My table of the places in the shell that ask for a stream stands: 502 adds none.

| Finding | State |
|---|---|
| Architect 1, reviewer D2: class 8, product 239 against 205 | closing amendment |
| Reviewer D2, second part: the line of record on `CAST(? AS DATE)` | closing amendment |
| Architect 2, reviewer D3 and D4: the documents' words | closed, e1c261e98 and 5f9083061, with 962ca46ac |
| Architect 3: the removed test claimed in step 1's form | pin is on main; the closing amendment names it |
| Architect 4 and 5, reviewer D1: docs of `referenced_columns` and `bind_admit` | placed in a later piece (ADV-2026-12-26-31 item 5), in the plan |
| Architect 6 and 7: rows of T1 | closed, fb9ff2a74 |
| Architect 8: `type_of_division` and rule 1 | placed with steps 3 to 6, in the plan |
| Architect 9: `verify-mutation` pairs | nothing was asked |
| Reviewer E1 and E2 | closed, fb9ff2a74 |
| Reviewer E3: sight 8, the exception of C5 | recorded in Amendment 4; the closing amendment names it |
| First narrow read, F1, F2, F3, F5 | closed, 962ca46ac |
| First narrow read, F4 | closed, fe04b8eb1 |
| Follow-up read, D1 | closed, dc967c024 |
| Follow-up read, the refusal for want of a connection | a node of its own on main (ADV-2026-12-26-50 item 3) |
| The gap in `bind_admit`'s doc on a name before `date` (ADV-2026-12-26-38 item 3) | closing amendment names it; plan line on main |
| Signing of the line, P1 to P3 and the comment | closed, fe04b8eb1 |

**None is open.** ADV-2026-12-26-61 item 3 adds to the closing amendment: that R3 stands at dc967c024, what came after it, and where the three conditions are shown. That line should also carry the "yes" of (i) and the result of the second run.

## 7. Posture
Posture (a): changes nothing. Neither the two commits nor the merge touches docs/09. The piece as a whole changes it by its one dated note, as read before.
Posture (b): changes nothing. ADR-019, ADR-020 and the code that admits a consumer are in neither.
Posture (c): changes nothing. The two commits touch no shell file. Beside main the merge adds nothing, and what main brings holds no command, capability or policy file.

## Findings
**Blocking: none. Correctness: none. Evidence: none.**

**Documentation, one, for the closing amendment; no file of the pull request changes:**
- **N1.** The form's Amendment 5, item 2, still gives the cause in the words that D1 corrected in the test. The form is a record and is not edited; one line in the closing amendment corrects it. The words are the custodian's, not the human's.
  - OLD: `The connection of a cancelled stream is given back by that stream's own producer thread, after the cancel has returned.`
  - NEW: `The connection of a cancelled stream is given back by that stream's own producer thread, and the cancel does not wait for it.`
  - Checked against the code as in answer 5.

## Files read
- **In the checkout:** both commits and the merge's product and document diffs; item 112 whole; the changed test and the cancel way in kernel/src/skp.rs, engine/src/stream.rs and pool.rs (by symbol); the canvas's mount in App.tsx, `handleViewportChange` and `emitResidencyRelinquished`; bootstrap.tsx; e2e/lib.mjs (by search); the form's Amendments 3 to 6; the plan's lines on this piece.
- **Records:** ADV-2026-12-26-31, 36, 38, 50, 55 and 61; the paper for the fence; both worker reports. The findings sections of both build gates and of my earlier reads. The tester's report of R3 and its result file I read whole when I signed the line.
- **Not read or not run:** the second run of R3; the CI of this head; the tests that 500 and 502 bring; the bodies of ADR-028's new notes beyond their first part. verify-cites, verify-test-claims and verify-mutation are the workers' runs, not mine. Nothing was built, tested or started.

**Final state:** porcelain empty, HEAD 90238bb03fc025412d512ab7766905e6c13ac8e3, nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-27-dates-filtered-step-2-the-last-two-commits-and-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it.**
