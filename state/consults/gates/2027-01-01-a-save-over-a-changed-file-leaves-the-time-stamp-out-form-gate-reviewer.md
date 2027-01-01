VERDICT: PASS WITH NOTES — by reading, the rule cures the fault with row 25 as its only silent row, and ten findings need words, none blocking; but the probe stopped early through a fault in my own test file, so facts P1, P2, P3 and the left-out half of P5 are NOT shown by a run.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-form-gate-reviewer.md

Read: the form (43,391 bytes, hash begins 27178558) against main @ 0832f1d21. Correctness: no finding. Evidence: F1, F3, F4, F7, F8. Wording: F2, F5, F6, F9, F10. None of the sentences changed below is the human's own wording.

## The probe

One run, one hold: it compiled, and all three tests failed (cargo exit 101). Cause: I wrote the left-out time into the project file on one line. `read_project` also compares the file's layout with the writer's (`check_spelling`), so it refused my file as not canonical. That says nothing against the form. I did not correct and rerun it, because the order allows a second run only for a probe that does not compile.

| | Run | By reading |
|---|---|---|
| P1 | not shown; my file was refused for its layout | holds: `expect_state` takes any non-blank basis within its bound; `check_spelling` compares layout, not that text; `a_named_states_basis_is_free_text_and_its_word_is_closed` covers the entry |
| P2 | not shown with the time left out | holds: `differing_components` |
| P3 | not reached | holds: one `check` in `open_project`, and it is the value replied |
| P4 | **the platform takes a time before 1970**, reads it back equal, the engine opens the file, and main names `mtime` against a recorded time | the left-out half names nothing |
| P5 | with the time present: the record's header holds the file's time, and Recover at a start finds no difference | the same with it left out: the header comes from the open file |

**K6 can stand; E1 is not needed.** To close the rest by a run, `leave_out` must write the state over four lines in the writer's indentation. The probe as run is `D:/wt-data/ed-form-1231/redraft/gate/r/zz_probe.rs.txt`, the log `probe.log` beside it. `zz_probe.rs` is removed and `git status --porcelain` in the probe's checkout is empty.

## The answers

**1. A second silent row?** None found, by reading. The rule changes one recorded value, and after a marked save every file with a time is named. A Recover, a second open in the run, a filter card switched off and on, a step from an unrelated card, the earlier file put back, a colleague's edition and a second folder all either mark again or count as an answer the form names. I found no undo in the shell; Reset sends a `fillColor` step only when it changes the colour.

**2. Asked for ever, or no way out?** No dead end beyond those in section 5(a). With a filter not applied, Clear, a change, or Apply ends the line. With a history that cannot be written, Clear and One colour end it, because nothing unanswered is then in force. A style not shown counts for nothing. A user who wants neither changed has the button, once the filter has been sent to the map.

**3. Does a step mean the user looked?** It means the user acted, not that they looked. No step of the two kinds is sent without a press. The only enqueue places are `commitFilterChange` and `handleStyleCommit` (`App.tsx`). `handleReopened` and `handleRecovered` record none. `styleTransitions` compares the match by value, so an opacity change after a reopen sends no `fillColor`. A late Apply from an earlier open is dropped by `forThisApply` in `applyFilterWith`.

**4. Save beside step.** Only the two orders of row 24. `handleSaveProject` does not wait for the step queue, so a save behind several waiting steps can last longer than one round trip, but that order only asks once more.

**5. Can the marks and the line disagree?** Only between the kernel's write and its reply. Both end a part on the same two kinds of step. In the view a fill colour always ends the match, so `FillColor` ending `colours` is right.

**6. Readers of `observed`.** `open_project`'s check is the only product reader that compares it. Recover, `same`, `copy`, re-link, export and the command line are as the form says. None of the suites I searched saves after a reopen over a changed file. v0.2.0: not checked by me.

**7. The words, against all 26 rows.**

| Sentence | Untrue or misleading in |
|---|---|
| L1, button, L2 | none. Nearest: 10 and 22, where the user has just set it and the step was not written |
| Basis text; comment in 3.2 | none |
| Question: opening, "No", last paragraph | none |
| Question: "Yes" | true, but leaves out a consequence in every row where L1 stands (F6) |
| Amendment 1 to 4 | none |
| Item 132, item 76, docs/09 note | none |
| SKP sentence | 10, when an earlier step of that kind was written (F2) |
| Case table, row 10 | the same case (F5) |
| Section 13, "no request" | every press that removes L1 (F9) |

No case is left where a sentence is needed and none stands, beyond those the form names as open.

**8. The amendment.** True and whole. It departs from §5's definition of `observed` and from the Consequences' "no difference passes silently", and names both. I found no sentence of docs/01, docs/09 or the protocol document that it makes untrue.

**9. The literal.** Right to stay. No key, value, code or command is added, and the protocol's change log has dated notes of that kind.

**10. Both answers.** The form holds for each without a second gate, once F6 and F7 are in.

**11. The tests.** By reading, each named mutation turns its test red. Gaps: F3, F4, F7, F8. No test of today has to change; E-CHANGED saves neither a filter nor a match, so its notice stays under either answer. The window step is enough for the seam. It uses the same bytes with a later time, not a renumbered edition; the form says so, and K1 carries other values.

**12. Left of the old design.** Only what is meant to be there: section 2.2, K5's third mutation, and the third sentence of the docs/09 note. No symbol or count is left over.

**13. Order and ceilings.** My sums agree: 311 + 627 = 938 lines, 14 + 6 = 20 files, 17 tests and one window step. With both optional files it is about 983 lines and 22 files, under the ceiling. No stop is missing and none is idle.

**14. The three rules.** Each is kept. The third needs F9's words.

**15. Posture.**
(a) Access changes nothing; a shared project file newly shows by a gap that something may be unconfirmed, and it carries less about the data file, not more.
(b) Changes nothing.
(c) Changes nothing.

## The findings

**F1. Does not block.** Evidence. K6 is decided: its path exists.

OLD:
```
**K6 stands if the platform takes a file time before 1970 and the engine then opens the file; else E1 stands in its place. The reviewer's probe tries K6's path first and says which.**
```
NEW:
```
**K6 stands, and E1 is not built.** The reviewer's probe gave a file a time before 1970: the engine opened it, and the check named `mtime` against a recorded time. The probe did not reach the half with the time left out; K6 (ii) shows it.
```

**F2. Does not block.** Wording. If one filter step was written and a later one refused, the saved filter is one that no recorded step set, yet the kernel writes the time. The amendment is right; the protocol sentence is not.

OLD:
```
is the state `not-reported` while the saved workspace holds a filter, or a `fillColor` match, that no recorded step has set since that open (ADR-036 §5).
```
NEW:
```
is the state `not-reported` if the saved workspace holds a filter and no `filter.apply` step has been recorded since that open, or holds a `fillColor` match and no `style.set` step on `fillColor` has been recorded since that open (ADR-036 §5 and its amendment on the time stamp).
```

**F3. Does not block.** Evidence. A `machine-recorded` locator holds the dataset's identity, not a path. After a re-link outside the folder the locators are equal before and after, so K5's last assertion would prove nothing.

OLD:
```
after a re-link, and after the answer `copy`, the time is left out; after the re-link the saved locators are the new file's
```
NEW:
```
after a re-link to a file of another name inside the project folder, and after the answer `copy`, the time is left out; after the re-link the saved `project-relative` locator is the new file's
```

**F4. Does not block.** Evidence. K1's editions come from two seeds, so the first file probably differs in size or footer anyway. The assertion must name the time.

OLD:
```
the first file with its time stamp put back still differs
```
NEW:
```
the first file with its time stamp put back still differs, and `mtime` is among the components named
```

**F5. Does not block.** Wording. Row 10 leaves out the case of F2.

OLD:
```
save | current; – | left out. A refused Clear
```
NEW:
```
save | current; – | left out, unless a step of that kind was already written since the open: then that part is answered. A refused Clear
```

**F6. Does not block.** Wording of a question to the human. With Yes, the app does not say before the answer that the file changed or in what, since L1 says neither. They should know that when they choose.

OLD:
```
Yes: the new line stands alone. Once they are confirmed,
```
NEW:
```
Yes: the new line stands alone, and while it stands the app does not say that the data differs from what the project recorded, or in what. Once they are confirmed,
```

**F7. Does not block.** Evidence, for the answer Yes alone. A build that also hides the sentence after a re-link would pass every listed test.

OLD:
```
C1 gains the case without S10's text;
```
NEW:
```
C1 gains the case without S10's text; A1 gains an open after a re-link, where S12 stays whole with L1 below it;
```

**F8. Does not block.** Evidence. Section 5 cites K4 and U1 for row 21, but K4 does not hold that a claims-only difference sets no mark in the kernel. I found no way to reach that difference at a project's open: the open passes the recorded claims, and the engine refuses an assertion over a declared CRS.

OLD:
```
the build gate reads in `record_step` that the part ends only after the append.
```
NEW:
```
the build gate reads in `record_step` that the part ends only after the append. No kernel test holds that a difference in the claims alone sets no mark (row 21): the build gate reads that in `open_project` too.
```

**F9. Does not block.** Wording. When L1 goes, the strip gets shorter and the map taller. `onResize` in `WorkingCanvas.tsx` then asks for the uncovered part if it lies outside the area last asked for. A2 cannot see this, since jsdom has no layout. The camera is not changed.

OLD:
```
A press sends steps only: no request, no camera (A2)
```
NEW:
```
The press itself sends steps only: no request, no camera (A2). When L1 goes, the strip gets shorter and the map taller, as when any line of the strip goes; the app may then ask for the part that comes into view
```

**F10. Does not block.** Wording of the evidence asked for. The strip is at most 128 px high and scrolls (`ATTENTION_MAX_HEIGHT_PX`). With S10, L1 and the button in it, the button can lie below its edge in a narrow window. A scripted click may scroll to it and not show this.

OLD:
```
one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight;
```
NEW:
```
one picture each of L1 in the strip, L1 in Problems and L2, for the human's sight, and one of the strip in a window 1024 px wide, which shows whether the button is seen without scrolling;
```

## Not established

- By a run: P1, P2, P3, the left-out halves of P4 and P5, and how K1's two seeds differ.
- v0.2.0's behaviour; whether the strip really hides the button at any width; anything on macOS.
- That no Recover test in the app covers L1 over a recovered filter (row 18) is as the form says: by reading.

No call was refused.

---

ADDENDUM: the probe's second run: P1 holds, P2 holds, P3 holds, P4 with the time left out holds, P5 with the time left out holds; the verdict PASS WITH NOTES stands

**The changed line.** Only the one line in `leave_out`; nothing else in the test file.

Old:
```
    let new = format!("{{\"state\":\"not-reported\",\"basis\":\"{BASIS}\"}}");
```
New:
```
    let new = format!("{{\n          \"state\": \"not-reported\",\n          \"basis\": \"{BASIS}\"\n        }}");
```
Before the hold I compared it with the `content_hash` state in a project file the product's writer wrote. With that block's two values exchanged, the texts were equal.

**What each showed.** The tests print and assert almost nothing, so "3 passed" says only that nothing panicked. The results are these log lines. The time was left out by editing the project file, since the rule is not built.

- **P1:** `P1 reader accepts left-out time with another basis: true`. Main writes its own text when it writes the file again.
- **P2, one side alone:** `P2 recorded none, file has a time: Differs { observed: ["mtime"], admission: [] }`. The other direction is `P4 recorded time, file before 1970: Differs { observed: ["mtime"], admission: [] }`.
- **P2, neither side:** `row 26, next open of it: NoChangeDetected`.
- **P3:** `P3 reply check: ReopenCheck { observed: [Mtime], admission: [] }`. The reply carries the difference. That the open makes only one check is by reading; the run does not count them.
- **P4:** `P4 time left out, file before 1970: NoChangeDetected`. Row 25 is as the form says: main names `mtime`, and a file with the time left out names nothing.
- **P5, header:** `P5 left out true: header's modified_ns "1798765636446056200"`, the same value as with the time present. Recover at a start then finds no difference: `P5 adopt_new check: Some(ReopenCheck { observed: [], admission: [] }), steps 1`.
- **P5, a project's own record:** `P5 project's record: open's check Differs { observed: ["mtime"], admission: [] }`, then `P5 offered at the project's open: 1` and `P5 adopt_bound: opened false, steps 1`. The left-out time does not stop Recover.

**Also shown.**
- Today's fault: after main's save, `fault today, next open: NoChangeDetected`.
- The answer `copy` keeps the time left out.
- F4 is confirmed: `K1 edition of seed 2 against seed 1: Differs { observed: ["size", "mtime", "footer-hash"], admission: [] }`. Size and footer differ without the time, so K1's last clause needs F4's words. They stay as given.

**The run.** One hold. The cargo command started at 01:07:00 UTC and ended with exit 0 at 01:07:17 UTC. The log's last line, the release (exit 0), was written at 01:07:20 UTC. The log does not stamp the moment the hold was granted. Both floor readings were above. The machine script's check found no difference.

**F1's words change,** because the left-out half is now run. OLD stays as in my report. NEW is now:
```
**K6 stands, and E1 is not built.** The reviewer's probe gave a file a time before 1970. The engine opened it, and the check named `mtime` against a recorded time and no change against a project file whose time was left out by hand. K6 shows the same with the time left out by `save`.
```
The other nine findings stand as written. Under "Not established", the first line now falls away, except that the single check in P3 is by reading.

**Left behind.** `kernel/tests/zz_probe.rs` is removed, and `git status --porcelain` in that checkout prints nothing. The text is kept as `D:/wt-data/ed-form-1231/redraft/gate/r/zz_probe-2.rs.txt` and the log as `D:/wt-data/ed-form-1231/redraft/gate/r/probe-2.log`. The first log is unchanged. Nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave both parts, the report and the addendum beneath it, unchanged.*
