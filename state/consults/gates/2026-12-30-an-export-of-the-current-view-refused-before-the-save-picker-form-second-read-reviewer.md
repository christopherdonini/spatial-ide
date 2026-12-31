VERDICT: PASS WITH NOTES — the early export refusal, third draft, the lines that changed, reviewer: B1 closed yes; notes answered 4 of 8; lines of no gate true yes; ceilings add up yes, enough yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing.

"4 of 8" means my four. The architect's report is not in my two folders, so I cannot match their four one by one. I found no fault in the changed lines that may be theirs (answer 2).

Read: `form-3.md`, sha256 01ca0fda931a5806a3956aebc6bbe8c37ec0cf374cd06a7649e4b8a1fa28cec6, 16334 bytes, against `form-2.md` (hash as briefed). Code: 27b419d24022e2e13805b2fc56d79e8f38cdb32f, tree clean. My own diff has the same count of changed lines as `drafts.diff`. All by reading.

**1. B1: closed.** F10's words are true: the sentence has no placeholder mark, the list does not hold it, and the P5 answer records it with no verdict on its words. Item 1 of the ruling gives the advisor's answer. F10's last sentence is now out of date (note A).

**2. The notes**
- N1: C10 is in, and true. The summary reads `covering()`, fixed at the open.
- N2: done.
- N3: the architect's two bullets stand in 2.4, as item 2 rules. Both fit the present doc comments of `preflight_pinless` and `preflight`.
- N4: "touched, and kept", with my reason, as item 3 rules. The three quoted rules are in the human's message of 2026-12-17, by exact search.
- Other changed lines:
  - F2 is true: `stream_inner` calls `check_source_unchanged` before `build_sql`. Between them stands only the `bbox_crs` check, for which the app sends `None`.
  - F7 is true: `layout.rs` has its own text.
  - The `MAX_FEATURES` limit in 2.2 is true.
  - Block item 10 matches 2.2 and 2.4.

**3. Lines of no gate: true, and each test can be built**

| Test | At the base | Under its mutation |
|---|---|---|
| T1 | green | red at the count; the type assertion before it still passes, so the order is right |
| T2 | red | red at the text |
| T3 | green | red, `NoCoveringBbox` for `Style` |
| T4 | red | red at C5 |
| T5 | green | red at the button |

- T1, T3 and T5 guard today's behaviour, so they are not red at the base. The form does not say they are; the build report should not either.
- T2, second file: `covering_names_absent_column` needs `with_covering_bbox: true` (the default). Such a file opens, and its detail is "the covering names … , which the file's schema does not contain" (paraphrase of `CoveringFinding::detail`), so other words than the undeclared case. `build_sql` passes an empty `why`, so the texts are equal.
- T4: the helper `export` calls `digest_of`, which panics on a refusal. `a_license_refusal_reaches_export_with_progress_before_any_pin_is_taken` already calls `export_with_progress` itself in a `logged_workspace`. The refusal returns before the log is opened.
- T5: the string is the one the host gives; the mounted tests' mock can return it.
- Section 1: the "Whole dataset" radio stands above the `RefusalBlock` in `PublishControls`, and the refusal does not name it. True.

**4. Ceilings.** 8 + 42 + 70 + 95 + 80 + 40 + 3 + 6 = 344, eight files. By estimate each is enough and none is loose. `kernel/tests/permission_boundary.rs` at 70 is the tightest: a counting source, a fixture and the test. An overrun there is a class 8 record.

**5. Other lines made untrue:** none beyond note A. No broken pointer to a section, test or fact. Section 3 opens with one file with no covering; the paragraph after the table covers T2's second.

**6. Posture**
- (a) docs/09: changes nothing. What needs an approval and what the boundary records stay. In the app such a request no longer reaches the boundary, so its two records are not written; 2.3 says so openly.
- (b) ADR-019, ADR-020: changes nothing. ADR-019's check of the covering is in `viewport_query`, which is not touched; no ticket and no origin is touched. ADR-019 is Proposed, ADR-020 Accepted.
- (c) What the page may call: changes nothing. No command, argument or capability.

**Findings**

Blocking (Correctness, Evidence): none.

Documentation, to fix before the merge; neither needs another read:

A. F10, last sentence: the advisor has answered.
```
OLD: By ADV-2026-12-27-71 item 1 it goes to the advisor before the build.
NEW: ADV-2026-12-30-20 item 1 lets the piece go on with the sentence as it is.
```

B. T5, M5: P1 is not the only test that should fail with it. By reading, P7, the test of a moved map and the test of a late answer also assert that the button is off with no current summary. As written, a tester could take those reds for a fault.
```
OLD: It is the mutation already recorded for the test P1 of that file, which fails with it
NEW: It is the mutation already recorded for the test P1 of that file, which fails with it, as do the other tests there that assert the button is off with no current summary
```

**Not checked**
- The architect's report and its four notes.
- Any build, test, mutation or app run; every red and green above is a prediction.
- `publish-approval-kernel-parity` as merged: the worker reads the symbols again, and the new invalidator covers it.
- ADR-019 and ADR-020 beyond their opening parts.

First and last command: the floor check, exit 0, both volumes above the floor. In the checkout I changed nothing; in the read2 folder I made one file, `recomputed.diff`.

REPORT PATH: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-second-read-reviewer.md

Refusals: none. No call was refused by a hook or a check.

---

ADDENDUM — the architect's four notes against the third draft: answered 4 of 4; the verdict stands yes.

Read: `architect-form-gate.md`, sha256 66185c40313baccdd1921c71f1e072b41ddcff0f67c6be9268b05d519c3b428c. I searched for each of its NEW lines in `form-3.md` by script.

- **A (2.4, the two doc comments):** in, with the architect's exact words. True: both comments now read as if the two functions made the same refusals, and `publish-bundle` goes straight to the boundary.
- **B (C7 and T4, the audit log):** in, with the exact words in both rows. True: `export_with_progress` returns at `compose_summary`, before the log is opened, and `logged_workspace` names a log that the test can find absent. T4's added sentence on the helper `export` is true too.
- **C (the three rules):** answered in other words and another place, section 1. The architect wrote "None is touched"; the draft says "touched, and kept" for the first rule, as item 3 of the ruling decides. The other two have the same sense. True of `PublishControls`.
- **D (block item 10):** in, with the exact words. The line in 2.2 on the comment at the new check matches it.

Two remarks outside the four are in as well: T5 uses C5's own string, and F7 names the text of `layout.rs`. The architect called the shell's 48 lines tight; the ceiling is now 80.

**What changes in my report:** only the count, "notes answered 8 of 8" in place of "4 of 8", and the line that says the report was not checked. The verdict PASS WITH NOTES, notes A and B of my own, the ceilings and the posture stand. The architect's posture answers are the same as mine.

Floor check first and last: exit 0. I made one file in the read2 folder, `arch-new.txt`; nothing else was changed.

Refusals: none. No call was refused by a hook or a check.

---

*Filed by the custodian as the reviewer gave it, unchanged; the addendum came after it, once the architect's report lay in the reviewer's folder, where the custodian had left it out.*
