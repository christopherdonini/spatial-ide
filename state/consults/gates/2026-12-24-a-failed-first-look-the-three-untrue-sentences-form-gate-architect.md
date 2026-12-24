VERDICT: PASS WITH NOTES — a failed first look, repair A, form gate, architect: blocking 3; corrections 15; parts of the ruling kept 3 of 3, taken beyond it 0; rows of 2.2 honest 14 of 14; claims that can be falsified 6 of 6; limitation items made untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md against main at a2b0c134

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-form-gate-architect.md

Commit with my pairs; no redesign. Every outcome named here is a PREDICTION from reading. Nothing was run.

## What blocks

**B1 (Correctness): ADR-028 is not named.** Its accepted Amendment 2, clause (c), has failures feed "typed, generation-gated accounting rather than silence". Its note of 2026-12-24 lets the failed-load sentence stand where a load failed (paraphrase). After this piece a failed look feeds neither, once a plan has run. That does not meet the amendment's reopen condition on covering tiles, because a covering tile that fails still counts. It does change what the ADR describes, and each earlier change to this reading left an appended note. One is owed here. Pairs A1, A5, A6, A7, A15.

**B2 (Correctness, a limit stated too small).** The form says that only rows 8 and 10 leave the failure untold. Rows 4, 5, 7, 12, 13 and 14 leave it untold too. Pairs A2, A3.

**B3 (Correctness): §2.4 says the map is empty after an end.** On the table's own route it is not. `TableSource` sets the end in `App.tsx` only, the map's session is not told, and the rows drawn stay. Fact 11 of the form says as much. Hiding the line is still right; the reason given is wrong. Pair A4.

## The topics

**1. The ruling (ADV-2026-12-24-18, items 1, 6, 8).** All three parts are kept: PS with the kernel test, the second node, the sentence after an end. Nothing of B or C is built: no cause shown, no button. What is left to B was named too narrowly (B2). The node for C stays open, as ruled.

**2. Principle 8 and ADR-010.**
- Rows 4, 5, 7, 13 and 14 become true sentences. The complete sentence speaks of the view, and every tile of the view was asked for on its own and arrived whole. In row 7 the tile's own state answers. Row 13 cannot read complete past the plan.
- Items 31 and 90 already tell the user of rows that no area request finds, and item 90 says the line can still read complete over them. Both stay true.
- ADR-010 rule 5 is about stale geometry and picks. It is not touched.
- In plain words: once the tiles are whole, a failed first load is told nowhere on the map screen. Only the session log and the Console hold it. I judge that right for this piece. P1 is untrue there, the next pan already takes it away today, and repair B is ordered. Principle 8 asks for "logged, and inspectable", and the log line stays. It must be said in the form, to the human and in the limitation.

**3. The source of the fact (§2.1).** `projectOffer === admitted.dataset` is right. It has one writer, in the same turn as the admission, and handles are minted afresh at each open. For a file saved as a project afterwards, W1 is true: opening the file again starts a new load. The cost is that the new open does not hold the project, and unsaved changes are lost.

**4. The test at the render (§2.4).** Right, and it follows `WatcherStatusItem`. A clear in `endSession` would miss a status that arrives later on the table's route.

**5. Two pieces, one table.** The rule covers both orders in substance. What it leaves out: the look reaches row 5 of the covering form only through the write that §2.2 deletes. Whichever comes second, a merge can take that away with no conflict, so the gate that reads it must be named (A8). The covering piece's failed count gives P1 through its own state, so it is not lost. Once the covering piece is in, L1, L2 and S8 reach their sentence only after its statement has answered.

**6. The sentences (§2.5).**

| Sentence | Whose words | What changes about when |
|---|---|---|
| W1 | the human's, ADV-2026-12-06-14 item 4 | not in an open from a project; not after an end |
| W2 | the human's, the same item | not after an end |
| P1 | ruled 2026-09-06, with the human's phrase | not for the look alone once a plan has run; not after an end |
| PS | first sentence the human's, second the advisor's, ADV-2026-12-06-19 item 2 | new, in W1's place |
| complete | the advisor's, ADV-2026-12-06-08 item 2, in by item 5 of the approved ADV-2026-12-06-14 | also where P1 stood wrongly; not after an end |
| some areas were not loaded | ruled 2026-09-06, entry 45 | also where P1 stood wrongly; not after an end |

I opened only item 4 of ADV-2026-12-06-14. The records for P1 and the last two rows come from the code's comments.

PS, clause by clause: its first sentence is as true as W1's. Its second is true, because opening something else closes the old open and `open_project` calls `release_ended` before it takes the lock. Two cases it does not cover: unsaved changes are lost on that way, and the project is still refused while a cancelled export of the old open has not ended. These go in the comment (A14).

The five sentences for the human are true and plain but not complete. My additions are under the advisor's part.

**7. The three rules and item 8.** Kept. No operation or tool is added, nothing reacts to a scroll, and the map does not move. The class and `role` stay, and §8 item 1 blocks a change.

**8. §§4 and 5.**
- C1 to C6 can each be falsified by a named test or step.
- Not running the look that fails after its tiles in the app is right. A built-in delay would test another build, and L7 and S8 use the real canvas.
- Run 1 settles both facts under "Not known": E4 saves after a Clear and then opens the project. The form's first stop covers the other outcome.
- W-9 is a real end-to-end test of PS's advice. Two of its steps need exact words (A11, A12).
- The walkthrough Part is enough. T6 (c) asks the operator to record the code shown for a load that fails at its first row. That needs repair B, so leaving it is right.

**9. Order (§9).** Sound. The form's base, 096831fba, is the merge of the larger window, as the ruling asks. One question on the human's draft goes to the advisor.

**10. The five points, my own answers.**
1. Agree, W1: the ruling says opened from a project, and the sentence is true.
2. Agree, with the gate named: a silent merge is the danger, not the rule.
3. Accept with no guard, but disclose it and append ADR-028's note: the tiles are the view's own requests.
4. Accept: the unit tests use the real session, and a delay would be a second build.
5. Agree, and the fenced words must also add the new silent case: it outlives this piece.

**11. Posture.**
- (a) docs/09: changes nothing. No grant, network, credential, socket, predicate or telemetry rule is touched.
- (b) ADR-019 (Proposed) and ADR-020 (Accepted): changes nothing. No ticket, token, origin or socket is touched.
- (c) What the page may call, and `capabilities/default.json`: changes nothing. Its three permissions stay and no command is added.

## The pairs

**A1** — §0, Authority. BLOCKING

OLD
```
**Authority.** ADV-2026-12-24-18 items 1, 6 and 8; ADV-2026-12-06-19 items 1 to 3 (both in `state/directives/` once filed); docs/01 principle 8; ADR-010 rule 5.
```
NEW
```
**Authority.** ADV-2026-12-24-18 items 1, 6 and 8; ADV-2026-12-06-19 items 1 to 3 (both in `state/directives/` once filed); docs/01 principle 8; ADR-010 rule 5; ADR-028 Amendment 2 (c) and its appended note of 2026-12-24 (§2.6).
```

**A2** — §1, not claimed. BLOCKING

OLD
```
- that a failed first load is told after a Cancel or over the render budget (§2.2, rows 8 and 10: repair B);
```
NEW
```
- that a failed first load is told once a plan has run, or after a Cancel: in rows 4, 5, 7, 8, 10, 12, 13 and 14 of §2.2 nothing on the map screen says so, and only the session log and the Console hold it (repair B);
```

**A3** — §2.2, under the table. BLOCKING

OLD
```
Rows 8 and 10 say nothing untrue, and do not say that the load failed. Repair B holds them.
```
NEW
```
Rows 4, 5, 7, 8, 10, 12, 13 and 14 say nothing untrue, and do not say that the first load failed. In rows 4, 5, 7, 13 and 14 P1 hinted at it, and only until the next plan. After this piece only the session log and the Console hold it in all eight. Repair B tells it.
```

**A4** — §2.4, second paragraph. BLOCKING

OLD
```
One test at the render covers every route: a tile's end, the look's end, a tile refused before its start, a reissue refused before its start, the host's `dataset_session_ended` event, the table's route, and a status that arrives afterwards. A clear written into `endSession` would miss the last, and is not built. A refused new open leaves the ended state, and so the empty line. The line for the file watcher already hides in this way (`WatcherStatusItem`). Every sentence of the line goes, not only the failed ones: the map is empty then, and the message above it says why. The development-only baseline arm shares the slot and follows.
```
NEW
```
One test at the render covers every route: a tile's end, the look's end, a tile refused before its start, a reissue refused before its start, the host's `dataset_session_ended` event, the table's route, and a status that arrives afterwards. A clear written into `endSession` would miss the last, and is not built. A refused new open leaves the ended state, and so the empty line. The line for the file watcher already hides in this way (`WatcherStatusItem`). Every sentence of the line goes, not only the failed ones: the message above the map says that the open has ended, and no sentence about loading helps the user then. The map is cleared on every route but the table's own. There the rows drawn stay until the map's session learns of the end, and the line goes all the same. The development-only baseline arm shares the slot and follows.
```

**A5** — §2.6, a bullet on ADR-028. BLOCKING

OLD
```
- No product line in the kernel, engine or protocol. No class of ADR-006 is touched: a status is not an operation. No dependence on the operating system.
```
NEW
```
- No product line in the kernel, engine or protocol. No class of ADR-006 is touched: a status is not an operation. No dependence on the operating system.
- **ADR-028 (paraphrase).** Amendment 2 (c) has failures feed the typed accounting, and the note of 2026-12-24 lets the failed-load sentence stand where a load failed. After this piece a failed look feeds neither once a plan has run; a failed tile still does. No accepted text is edited. A note is appended at the end of that file, its words ruled by the advisor before the build gates, and both build gates check it clause by clause against the code.
```

**A6** — §9, step 6. BLOCKING

OLD
```
6. Commit 3: the change of §2. Then the documents.
```
NEW
```
6. Commit 3: the change of §2. Then the documents, and ADR-028's note at the end of that file, once its words are ruled.
```

**A7** — §7, the table's last row. BLOCKING

OLD
```
| `MANUAL-WALKTHROUGH.md` | 45 |
```
NEW
```
| `MANUAL-WALKTHROUGH.md` | 45 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 6 |
```

**A8** — §2.3, the covering piece. NOT BLOCKING

OLD
```
The covering piece (`governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`) brings or counts those rows by a request of its own. Its §2.6 table, row 5, lists the look among the failures that give P1. **Whichever piece lands second ends that:** if this piece is second, it deletes the look from that row's code at its main-in; if the covering piece is second, an amendment of its form does. In both cases a failed count of its own request still keeps the complete sentence away. The second of the two takes main in and gets a narrow read.
```
NEW
```
The covering piece (`governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`) brings or counts those rows by a request of its own. Its §2.6 table, row 5, lists the look among the failures that give P1. **Whichever piece lands second ends that:** if this piece is second, it deletes the look from that row's code at its main-in; if the covering piece is second, an amendment of its form does. In both cases a failed count of its own request still keeps the complete sentence away. The second of the two takes main in and gets a narrow read. The look reaches row 5 only through the write that §2.2 deletes, so a merge can take it away and show no conflict. A gate reads it by name: if this piece is second, the reviewer's narrow read, with row 5 named in its brief; if the covering piece is second, its two build gates, which read the amendment. With both in, L1, L2 and S8 reach their sentence only after the covering piece's statement has answered; the second piece adapts them.
```

**A9** — §2.2, the comments to correct. NOT BLOCKING

OLD
```
Correct the comments that say the look is counted: the doc of `failedCoveringTerminals`; the "Piece 2(iii)" comment above the deleted block; the comments in `isFillComplete` and `emitResidencyStatus` that say "(or untiled)"; the comment that says an earlier look "records no failure here"; the doc of `hasCoveringFailure` in `residencyStatus.ts`. Each new comment says that a plan's own tiles decide, and names §2.3.
```
NEW
```
Correct the comments that say the look is counted: the doc of `failedCoveringTerminals`; the "Piece 2(iii)" comment above the deleted block; the comments in `isFillComplete` and `emitResidencyStatus` that say "(or untiled)"; the comment that says an earlier look "records no failure here"; the doc of `hasCoveringFailure` in `residencyStatus.ts`; the comment in `residencyStatusText` that names an untiled stream beside a covering tile; the doc of `selfCancelledUntiledStreams`; and the S-1 comment beside the log line, which points at the accounting below it. Each new comment says that a plan's own tiles decide, and names §2.3.
```

**A10** — §2.5, the last row. NOT BLOCKING

OLD
```
| the complete sentence and the others of the line | as they stand | their own records | shown where P1 stood wrongly; no longer after an open has ended |
```
NEW
```
| the complete sentence | the advisor's | ADV-2026-12-06-08 item 2, in by item 5 of the human's approved ADV-2026-12-06-14 | also shown where P1 stood wrongly; no longer after an open has ended |
| the sentence that some areas were not loaded | ruled 2026-09-06 | ledger entry 45 | also shown where P1 stood wrongly; no longer after an open has ended |
| the others of the line | as they stand | their own records | no longer after an open has ended |
```

**A11** — §4, W-9, step 4. NOT BLOCKING

OLD
```
4. Close A as the shell does, by `close_dataset`. The test does not call `release_ended`.
```
NEW
```
4. Close A by the host's `close_dataset`. From step 1 on the test does not call `release_ended`; the rig's setup may, before it. The shell's own command also starts one on another thread and does not wait for it.
```

**A12** — §4, W-9, step 6. NOT BLOCKING

OLD
```
6. The same once more, with another project in the place of the file.
```
NEW
```
6. The same once more, with another project in the place of the file. It needs a second project folder; the rig has one, so the test makes the other.
```

**A13** — §7, Documents. NOT BLOCKING (Documentation; must be fixed before the merge)

OLD
```
**Documents.** `MANUAL-WALKTHROUGH.md` gains one Part under the next free letters, with a result log left blank: a file opened directly (W1), the same data in a project (PS, and its advice followed), and the file changed on disk (the line goes). Row T6 (c) is not changed until repair B stands. KNOWN-LIMITATIONS.md: items 31, 56, 90, 107 and 110 stay true and are not touched. If the new item on a failed first load is on main by then, three of its points become untrue: that a project's session gets no usable advice, that the line says part failed though everything arrived, and that the sentence stays after an end. The worker writes no words for it: the advisor fences them, and they land in this pull request.
```
NEW
```
**Documents.** `MANUAL-WALKTHROUGH.md` gains one Part under the next free letters, with a result log left blank: a file opened directly (W1), the same data in a project (PS, and its advice followed), and the file changed on disk (the line goes). Row T6 (c) is not changed until repair B stands. KNOWN-LIMITATIONS.md: items 31, 56, 90, 107 and 110 stay true and are not touched. If the new item on a failed first load is on main by then, three of its points become untrue: that a project's session gets no usable advice, that the line says part failed though everything arrived, and that the sentence stays after an end. One point is new and is added whether or not that item is on main by then: once everything in view is loaded, a failed first load is told only in the session log and the Console. The visible text of item 56 stays true; its source comment names W1's constant alone for a load with no grid, and goes to the advisor. The worker writes no words for any of these: the advisor fences them, and they land in this pull request.
```

**A14** — §2.1, first paragraph. NOT BLOCKING

OLD
```
**`residency/residencyStatus.ts`.** Add the constant PS. Give `residencyStatusText` a second parameter, `openedFromProject: boolean = false`. In the case `candidate-first-look-failed` with `frame` false, answer PS when it is true, else W1. With `frame` true the answer is W2 in both. The doc comment of W1 says today that its second clause is untrue in a project session until this piece merges: replace that by where PS stands.
```
NEW
```
**`residency/residencyStatus.ts`.** Add the constant PS. Its comment names what PS does not cover: changes not saved are lost on that way, and the project is still refused while a cancelled export of the earlier open has not ended. Give `residencyStatusText` a second parameter, `openedFromProject: boolean = false`. In the case `candidate-first-look-failed` with `frame` false, answer PS when it is true, else W1. With `frame` true the answer is W2 in both. The doc comment of W1 says today that its second clause is untrue in a project session until this piece merges: replace that by where PS stands.
```

**A15** — §8, a twelfth item. BLOCKING

OLD
```
11. A row of §2.2 whose answer differs from the table without an amendment.
```
NEW
```
11. A row of §2.2 whose answer differs from the table without an amendment.
12. ADR-028's appended note missing at the build gates, a clause of it that the code does not bear, or an accepted line of that file edited.
```

## For the advisor, in one place

1. **ADR-028's note.** The words are yours, and whether it goes in as a note or needs the human's typed words is yours to say. A skeleton:
   - *Trigger.* The partial-failure sentence stood over views whose every tile was whole, because the first look had failed elsewhere in the file.
   - *What changes.* Once a plan has run, that plan's tiles alone decide between failed, not loaded and complete. A look that fails before any plan keeps its own sentences. After the open has ended the line is not shown.
   - *What does not.* The budget latch, the protection, the order of the sentences, the accounting of tiles, and the log line of the look's end.
   - *What is left.* A failed look with whole tiles is told only in the session log and the Console, until repair B. Rows no area request finds stay as limitation items 31 and 90 say.
   - *Consequences.* No wire change and no claim of speed.
   - *Reopen if.* The complete sentence stands over a tile that failed or is not whole, or the look alone gives the partial-failure sentence after a plan.
2. **The sentences for the human.** Proposed:
   - 1: say that it is a first load that fails before anything is drawn.
   - 2: add "Changes you have not saved are lost on that way."
   - 3: add "This also holds after you save such a file as a project."
   - 4: add "Until a later piece, nothing on the map screen then says that the first load failed; only the session log and the Console do."
   - 5: say that an open ends because its file changed or because the watch on it was lost.
3. **The limitation item.** Its added point, and the source comment of item 56 (A13).
4. **The order.** Does the form's commit wait until the draft is sent to the human, or until it is answered? Your ruling says it goes to them before the commit. §9 step 2 can be read both ways.

## Files read

Whole: form-draft-1.md and five-points.md. Under main at a2b0c134:
- `state/directives/`: ADV-2026-12-24-18, ADV-2026-12-06-19, ADV-2026-12-06-17, and the human's message of 2026-12-17.
- The architect's paper of 2026-12-24 on a failed first look.
- `frontends/shell/src/residency/residencyStatus.ts`, `frontends/shell/src-tauri/capabilities/default.json`, `docs/09_Security_and_Privacy.md`, and ADR-019.

In part:
- `frontends/shell/src/`: `App.tsx`, `residency/candidateArmSession.ts` (most of it), `canvas/WorkingCanvas.tsx`, `table/tableSource.ts`, `admission/AdmissionPanel.tsx`.
- Tests: the suites `candidateArmSession` (plain, refusal, firstLookPlace, viewShown, mintWindow) and `App.streamFailure.test.tsx` (test names only).
- Kernel: `kernel/src/project/mod.rs`, `kernel/tests/project_reopen_skp.rs`, `kernel/tests/manual_walkthrough_fixtures.rs`.
- Documents: `docs/01`, ADR-010, ADR-020 (to the start of Amendment 1), ADR-028 (Decision, Amendment 2, the notes of December 2026), KNOWN-LIMITATIONS items 31, 56, 90, 107 and 110, `frontends/shell/MANUAL-WALKTHROUGH.md` row T6, `docs/PREREGISTRATION-TEMPLATE.md`, the covering form, and `governance/PLAN.yaml` for the two nodes.

## What I did not read

ADV-2026-12-06-14 beyond item 4; ADV-2026-12-06-08; ledger entry 45; ADR-020 after the start of Amendment 1; the e2e suites the new one is modelled on; `App.lateResult.test.tsx` and `App.reopen.test.tsx`, so the claim in §3 about stand-ins is unchecked; the draft of the new limitation item. I did not look for the reviewer's report.

## Departures

One search named a path that does not exist and was asked again with the right one. Some searches printed cut lines; I narrowed them and opened no saved copy. My context was condensed once before this report; I read the form and the five points again whole after it, and the other findings on code rest on my notes from the first reading.

No call was refused.

---

*Filed by the custodian as it arrived, (22524 bytes, sha256 0065d8185bab82a2d551990bb95f062e216024fb1948d81ade9827fc08c2ec66). The custodian's script puts the fifteen pairs into the draft, each found once; five of them meet a pair of the reviewer in the same place, and those places went to the advisor.*
