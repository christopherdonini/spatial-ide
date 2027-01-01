BUILT e858ae128ff606c8486d0b60f11c9ae1ae04f524, 538 lines added plus removed (492 + 46), 13 files
REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-build-worker-report.md

Checkout D:/wt/discard-build-0101, branch cut/a-discard-asks-first, status empty, nothing pushed. Logs in D:/wt-data/dn-0101/build/logs/.
Commits: dc38f1cf5 tests; 19a7f5cea change; 5025a57c6 suite; e858ae128 documents.

**Step 1.** HEAD 418ecaa55 as named, status empty, floor.sh exit 0. Each OLD text of 2.8 (rows 1-4, 6-8, 10-14, 16-22) stood once, row 9's twice. "with no question" stands 5 times in KNOWN-LIMITATIONS; only the one after "in RecoveryOffer.tsx" went.

**Used, already there.** App's `askRef`/`asking`, `PanelQuestion` with its focus, Escape and off state, turn 2's `dropOpen` and `confirmOpen`, the export question's two layout classes, `DISCARD_LABEL` for Q4, `discardEntry`. No second question state, no change to `PanelQuestion.tsx`, `openPlace.ts`, `placeQuestion`, `styles.css`, manifests or workflows.

**Built (lines / section 7's figure)**
- `project/DiscardAsk.tsx`, new: 46 / 45
- `project/RecoveryOffer.tsx`: 24 / 47
- `App.tsx`: 68 / 50 (over by 18)
- `layout/StudioLayout.tsx`: 2 / 2
- `look.css`: 13 / 12
- `console/surfaceRegistry.ts`: 7 / 7
- `RecoveryOffer.test.tsx`: 34 / 50
- `App.recover.test.tsx`: 264 / 255
- `layout/PanelQuestion.test.tsx`: 15 / the 13th file
- `e2e/recover.mjs`: 39 / 80
- `e2e/README.md`: 2 / 8
- `KNOWN-LIMITATIONS.md`: 12 / 16
- `MANUAL-WALKTHROUGH.md`: 12 / 16

New exports and their product callers: `DiscardAsk` (App.tsx:104, :2601), `DiscardQuestion` (App.tsx:104, :1506; RecoveryOffer.tsx:35, :151), `DiscardWords` (App.tsx:104, :1408).

Interfaces read: `discard_recoverable` compares nothing (kernel/src/recovery.rs:802-843); the comment at `discard` says so. `runAdmitPath` awaits `confirmOpen` before `recover_session`, so a start's Recover answers a standing Discard's question before anything is opened.

**Tests.** Base: 11 failed, 52 passed in the three files; T1 to T10 (with T9's second case) red, T11 and T12 green. Each red one failed at its "nothing before the answer" assertion because a record went at the press; none for a missing name. Base lines: T1 RecoveryOffer.test.tsx:184; in App.recover.test.tsx T2 714, T3 738, T4 762, T5 795, T6 815, T7 831, T8 845, T9 862, T9 second 881, T10 895. Head: all green.

Each mutation alone, red by name, old bytes put back, tree clean after (logs mut-*.log). Changed line, then the failing assertion:
- T1 `a_press_on_discard_calls_the_kernel_for_nothing_before_the_answer`: `void discardQuestion.ask(...)`, no return: "nothing before the answer".
- T2 `the_answer_discards_the_record_of_the_press_after_the_list_has_changed`: (a) `discardEntry(listed!.entries[0]!.record)`: :724, the records differ; (b) count filtered to unanswered: "the answered entry is counted".
- T3 `keep_and_escape_discard_nothing_and_leave_the_entry_as_it_was`: (a) Keep calls `answerDiscard(id, true)`: "nothing is sent after Keep"; (b) `recordNamed` line removed: "one row for Keep".
- T4 `two_entries_with_the_same_words_are_told_apart_by_their_place`: (a) start's place is `null`: :763, two lines for three; (b) project's place `null`: "a project's entry"; (c) `<p>{words.entry}</p>` removed: :763.
- T5 `a_second_press_on_the_same_discard_asks_anew_and_discards_nothing`: `ask` answers a Discard's question yes: "nothing is discarded, and the replaced question writes no row"; second (a) no `key`, (b) standing number used again: "the second question's Discard is another element".
- T6 `a_projects_discard_question_goes_when_another_project_takes_its_place`: unmount effect removed: "the question is gone and nothing is removed".
- T7 `a_projects_recover_answers_its_standing_discard_question_no`: `drop` in `recover` removed: same words.
- T8 `an_open_that_begins_answers_a_standing_discard_question_no`: `confirmOpen` leaves a Discard's question: "the question is gone, nothing is removed, no row".
- T9 `a_press_on_discard_answers_the_question_of_an_open_no_and_then_asks`: `dropOpen` answers yes: "nothing more is recovered". Second case: `ask` answers the standing question yes: "no project is opened".
- T10 `an_export_reported_while_a_discards_question_stands_leaves_it_to_be_answered`: (a) the question's Discard calls `answerOpenAsk(true)`: "one discard, no cancel"; (b) `answerDiscard` compares the object `ask` made, not the number: the same.
- T11 "Q14, fourth case": the `pointerdown` listener of the off effect removed: "a tap elsewhere".
- T12 `after_a_recover_at_a_start_that_changes_no_value_the_next_open_asks`: `null` baseline dispatch removed: expected null not to be null.

Some mutations turned further tests of the file red as well; each named one was among them. My runner crashed after T1 printing a non-ASCII mark (tree already clean); I fixed its output encoding and ran from T2.

**Section 5.** Unchanged as predicted: kernel, wire, `PanelQuestion.tsx`, `placeQuestion.ts`, `styles.css`; `StudioLayout.tsx` one comment; lists' order, boxes, answered entry and both refusal lines (no line of theirs edited, their tests green); Recover but for the project's `drop`. "A record goes without an answer" and "another record than the named one": not seen, T1 to T10. "The block covers the pressed point": NOT tried, needs the app.

**2.8 and Amendment 1**
- Rows 1-4: KNOWN-LIMITATIONS, OLD 1 before, NEW 1 after, each.
- Row 5: both source comments name the symbols, the small-window case and ADV-2026-12-31-29; "with no question" gone.
- Rows 6 (step and outcome), 7, 8, 19, 20: walkthrough, 1 before, 1 after. Row 9: 2 and 2, plus a sentence in AI8 for Q1, Q1b, Q5, Q6 (the sentence is mine; the form rules none).
- Rows 10, 11, 16, 21 (README), 13, 14, 17, 22 (recover.mjs): 1 before, 1 after.
- Rows 12, 15, 18: applied, row 18 with item 5's NEW.
- Item 4: form text only; no product line. Item 5: the four comments are in. Item 6: the sentence for item 136 is not written (not mine).

**Suite, not started.** DISCARD: folder still there after a wait with the question standing, then the answer. A1: two presses at one point, focus back on the block, answer, press again, no question. A2 unchanged. Only `node --check` (exit 0).
Not tried without the app: the suite; how the question looks, scrolls and fits (no test reads look.css); where the block lands against the pressed point and whether its buttons are inside the window; focus, Escape and the off state in WebView2; a development build's double effects; the walkthrough steps.

**Checks**
- `npx tsc --noEmit` at head: exit 0 (tsc-head.log).
- At head, the three touched files, App's other test files with a list or a question, and src/console: 19 files, 279 tests, exit 0 (head-related.log).
- In the hold at head: `npm run build` exit 0; whole `npx vitest run` exit 0, 168 files, 2127 tests (build.log, vitest-all.log).
- verify-cites on KNOWN-LIMITATIONS.md: exit 0; on MANUAL-WALKTHROUGH.md: exit 0, advising 1 loose reference (my sentences carry no line cite). Run with both staged, same content as e858ae128 (cites-docs.log).
- Comments moved or lengthened and cited by line: one cite in a living file covers such a line, KNOWN-LIMITATIONS.md:520 to App.tsx:1442-1455; it is pinned to commit 203ceef1 with a hash, so the move does not touch it. 14 more such cites stand in state/, governance/, site/ and spikes/; not opened one by one.

**Hold** (hold.log): asked 16:48:09Z, begun 16:48:11Z, ended 16:50:22Z, released. The floor held at all three readings (first, after the build, last).

**Posture.** docs/09: changes nothing (it adds an approval before a call that exists). How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

**Not established, for the gates to weigh**
- `answerOpenAsk`'s return for a Discard's question is there as item 2 says; by reading, no path in the window reaches it, and no test turns red without it.
- PanelQuestion.tsx's header says a live question replaced "when a picker returns" leaves the new one live at once. A Discard press now does that too. Not untrue, but narrower than the code; the file may not change.
- The new source comments give only the small-window case, as row 5 asks; item 4's case in a window of any size is not in them.
- The new file's header year follows its neighbours (2026).

**Where I left the page or the form**
- One check beside the form in A1: before the second press it reads that the point still holds the entry's Discard. A press on the block's own background would keep the focus on the block and pass the form's reading.
- A1's "no row" for the two presses is read at the end (one row in the whole launch), with two folders read between: opening the Console between the presses could change the panel's inner size.
- The Discard's branch in the `question` prop sits inside the existing object's `keep` and `render`, not in an object of its own.
- Commit messages carry a `Claude-Session` line above `Co-Authored-By`; git's `-s` adds its sign-off below.

**Self-check before the gates.** Cross-module code read at its real interface: yes. Each completion claim has a log above. Words a user reads match behaviour at this head in the jsdom tests; the app steps are unrun. Every required test reaches its intended assertion.
Model observed: claude-sonnet-5-6; override: none; context: one summary mid-task, after the base run and before the tests' commit. `git status --porcelain`: empty.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
