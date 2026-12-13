# The advisor's ruling ADV-2026-12-11-04, under the human's delegation of 2026-11-13, not the human's words: the retry's trace in the shell's session log; Amendment 1, class 9, its text; Amendment 8 and the grandparent note go in with the code

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-04.md in the advisory folder, 10475 bytes, sha256 fdc038b47b9c4623507c398fb857e370b2a8686f9036f17996a251e021ec0c51, UTF-8, last modified at 2026-12-11T01:51:41Z by the file system. It was named by a session message received before 2026-12-11T01:52:45Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-04, to the custodian, 2026-12-11 (01:51Z). The retry's form after the architect's form gate (gate-log row 1067, FAIL on words): the trace goes to the shell's session log; the line's words; Amendment 1, its class and its text; the words for SOURCE-WATCHER's Amendment 8 and for the note on the grandparent form; what follows.

Read by me: the architect's report, whole; the form's headings as committed at b84c7674 and the spans the report's replacements name; the template's classes 1 to 9; in the shell's host on main, `SessionLog::append`, and `setup` where it builds the host and manages the log; line 36 of the grandparent form. Not read: the form whole as committed (I read its draft whole); SOURCE-WATCHER's form; the kernel's `open_under` on main.

1. **Q-1, the place: the shell's session log,** as the architect proposes: one `pub` builder on `SkpHost`, called by `open_under` where it takes the second attempt, with `setup` as its product caller. The kernel keeps its standard-error line.
   - A terminal that shows a line and keeps no file of it does not "keep" it in the sense of ADV-2026-12-11-02 item 6, and an installed build has no terminal. The human's approved sentence is about the app, not about one build of it.

2. **The line's words are mine and stand as drafted:** item 2 of the fence below.

3. **Amendment 1 is class 9.** A directive of the human's, their approval of ADV-2026-12-06-37 with its item 2, adds work to a form already committed. Its first line carries the words `scope addition`, and it declares the addition's shape, test, mutation, invalidators and block-on-sight items before any code, as the template asks of that class.

4. **Amendment 1's text** is the fence below, appended to the form's §10 with nothing above it edited. The fence starts at the first column. It is the architect's proposal with these changes of mine:
   - its sentence that the builder and the closure are the only change under `frontends/` left out the new test; item 3 says it rightly and names every sentence of the form that is read with the place;
   - item 4 names the test;
   - item 5 declares what no test pins;
   - item 6 carries what class 9 asks for;
   - items 13 and 14 carry the words of the two texts for other forms.

```text
### Amendment 1 — 2026-12-11, declared before any code, after the architect's form gate (`state/consults/gates/2026-12-11-open-tried-once-more-after-a-notification-before-admission-form-gate-architect.md`, gate-log row 1067): scope addition, the trace's place; the tests' words; the words of the two texts appended to other forms

Class 9, a scope addition on a standing directive: the human's approval in `state/directives/2026-12-10-the-humans-message-adv-2026-12-07-12-adv-2026-12-06-37-and-adv-2026-12-10-11-approved.md`, of the approved draft's item 2, cited and not reproduced. The class and the words are the advisor's, on the architect's proposal (ADV-2026-12-11-04); they are not the human's words. Nothing above is edited, and §7 is not edited. No code of the piece exists.

1. **The place (§2a item 5).** The trace (C6) is written in two places by one call. The kernel keeps its standard-error line. `SkpHost` gains one `pub` builder, `with_open_retry_trace(self, trace: Arc<dyn Fn(&str) + Send + Sync>) -> Self`, kept as an `Option`. `open_under` calls it with the same line, once, where it takes the second attempt. Its product caller is `setup` in `frontends/shell/src-tauri/src/lib.rs`: a closure that looks up the managed `SessionLog` and calls `append("info", line)`. With no log, nothing more is written. So every build keeps the line in the shell's session-log file.
2. **The line's words,** in place of `<TRACE-LINE>` wherever this form has it:
   `an open was tried once more: a change notification ({action}) arrived for its source before admission`
3. **What is read with item 1.** The builder is the only `pub` item. The closure in `setup` and the test of item 4 are the only changes under `frontends/`, and none is under `frontends/shell/src`. With that are read: the Header's sentence that this form changes nothing under `frontends/`; §1's sentence that the trace line goes to standard error; §2a item 5's "What it does not reach"; §2a item 6's sentence on what the session log holds; §2a item 7's and §5's empty diff for `frontends/`; §8 items 10 and 11. §7's row "Trace lines per open call" and §8 item 8's "more than one per open call" are read for each place.
4. **New test (§4), C6 at the place:** `a_second_attempt_appends_one_trace_line_to_the_session_log`, in the shell's host crate, where `SessionLog` is in scope with no further `pub` item. From the real shape: a real `SkpHost` built with the builder over a closure that appends to a real `SessionLog` in a test folder; a local `SourceWatchArm` that delivers one `Change { action: "added" }` inside its first `arm()` only; one open. Asserts: `Ok`; the log file holds exactly one line with the words of item 2 and `added`; no line holds the fixture's path or the returned handle. Mutation: the builder's call in `open_under` removed; fails at the count (0).
5. **Not pinned by a test:** that `setup` builds the host with the builder, and that its closure reaches the managed log. The gates read both in the diff. The reviewer's form gate says whether a test can pin either with no new dependency and no new feature of one. If one can, it is added by a further amendment before code. If none can, the human's sighting of AD2 after the merge is the only run of that wiring, and the closing amendment says so.
6. **§5, §8 and §9 with the addition.** Declared unchanged: no wire member, no command, no binding, no file under `capabilities/`, no lockfile, no string the window shows. Invalidators added: the place needs a second `pub` item, a command, a dependency or a feature of one, or a change under `frontends/shell/src`. Block-on-sight added: a session-log line of the trace that holds a path, a handle, a session reference, a user name or a duration; such a line for an open admitted at once; the line's text built in two places. §9: both build gates read the closure in `setup`, and say the three posture sentences with the addition in view.
7. **Budget added, estimated:** `kernel/src/skp.rs` 10 to 20 more lines; `frontends/shell/src-tauri/src/lib.rs` 10 to 20; the shell test 30 to 50. About 635 to 930 lines across 7 or 8 files.
8. **K-R4:** "`arm_count` for the data file is 2" is read as "`arm_count` for the data file rises by 2 across `open_project_command`". The queue and the count are keyed on the exact path string that the reopen passes in `OpenDatasetRequest.path`.
9. **K6 and GS1:** the arm count is asserted before any later open of the same fixture.
10. **K-T1:** the child's standard output and standard error are each drained on their own reader thread, and the channel is sent when both have reached their end. The wait is one wait on that channel within `CHILD_WAIT`, with no poll.
11. **W-R1:** `<W-R1 repeats>` is 5, each on a fresh file in its own folder under the tests' own temporary folder. The rewrite writes the same bytes, calls `sync_all` and closes its handle before the wait on the channel.
12. **Two sentences of this form.** §1a's line above the quotation is read as: "The words of the approved draft ADV-2026-12-06-37, item 4, which the human approved; byte-copied and marked verbatim:". The opening note's "It is not committed." is superseded: the form is committed at b84c7674.
13. **SOURCE-WATCHER's Amendment 8,** whose draft stands at the end of this form, is class 5, a scope narrowed on a ruling. Its line in angle brackets is replaced by "Class 5, a scope narrowed on a ruling." Its text is read with two replacements. "It changes no code of this piece and reopens none of its gates." becomes "It changes no code itself: the code is that form's piece's, under that form's gates, and none of this piece's gates reopens." And "4. The brief's case (e), §7's row on re-arms per open and §8 item 6 hold for the second attempt:" becomes "4. The brief's case (e), §2b's "Watch lifetime" bullet, §7's rows on re-arms per open and on handles and threads per open, and §8 item 6 are read per attempt, with at most one watch standing, and hold for the second attempt:".
14. **A note on `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`,** class 5, one item: "§1 (i), for a `Change` only, is read with `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` Amendment 8: the open is tried once more, and a `Change` in the second attempt refuses it. GS1 queues its `Change` on two arms. Nothing else changes." Amendment 8 and this note are appended to their forms in this piece's pull request, with the code they describe, and not before.
```

5. **Amendment 8 and the grandparent note are not committed now.** Both say in the present tense what the code does, and the code does not exist. They go in with the piece's pull request, in the words of items 13 and 14, each with a first line that says it was written after that form's results were seen and after its merge. Now only Amendment 1 is committed.

6. **After the commit.**
   - The architect reads Amendment 1 against its own findings C1, E1 to E3, A3, D1 and D2 and against items 3, 5 and 6, and gives a verdict with a row. A FAIL does not stand as its last verdict on the form.
   - The reviewer's form gate may read the same commit without waiting for that. Besides its own checks it answers: the place of item 4's test; item 5's question; whether anything in the window shows a line that the host appends to the session log; the exact path string of E1; the quotation of ADV-2026-12-05-49 item 2 in §0; K-R1c's fixture name and whether the engine still holds the first file open; the code K-R2c expects.

7. **D3 and the operator's note.** D3 is taken for item 86's words, which I rule at the worker's head. The sitting after the merge needs a build of main, and the sitting folder is the human's own: I bring that to the human when that sitting is prepared. The form's Operator line stays.

8. **Posture.** The architect says "changes nothing" three times for the place, without having read ADR-019 and ADR-020 whole. Nothing is reserved at this stage. The build gates say the three sentences with the code before them. If either cannot say "changes nothing" for the addition, the piece comes to the human.
