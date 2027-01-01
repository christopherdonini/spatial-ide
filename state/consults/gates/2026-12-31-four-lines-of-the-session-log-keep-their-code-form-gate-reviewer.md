VERDICT: FAIL — the design is right and closes the leak on all four lines, but two sentences of the form are untrue (F1, F2); both close by entering words (form.md of the form gate, no branch yet, read against main @ 4e7c3a5a306d6f63b54af3e034fb39d4d05382d1).

REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-form-gate-reviewer.md

Two findings block. Both are wording, and the design, the list and the scope do not change. Seven more do not block. I only read and searched. I ran no test, build or app.

## Answers

**1. The closed list (2.1).** I found no counterexample.
- `class` is a static string from `LeaseClass::as_str` or the literal `"physical"`.
- `capacity` is a `usize`.
- `detail` is written only when it equals one of our own constants.
- The code is always a word of ours on these routes. `error_of` puts `engine.` before literal names, and `viewport_query` and `record_step` use literal names. The one name that is built at run time (`joined` in `commands.rs`) feeds neither.
- A panic gives our literal code. Its message can hold anything, and it is dropped.
- The page wraps a typed refusal in one place only (`call` in `skp/client.ts`) and makes none of its own.
- The builder should test `typeof` before each check, and anchor the digits check at both ends (F4).

**2. `engine.source_changed` (2.2).** The texts in the table are as the code has them, and its rows cover every detail these two commands can send. Each detail sent today keeps its S5d verdict. A detail on no list changes from INCONCLUSIVE C2 to FAIL C3. The table shows that, but the prose does not say it is a change (F8). S4 reads only the name and the code. R4 still finds `{"detail":"{mtime}"}`.

**3. The lines and their ways in (2.3).** The ways in are complete, and each line is written at one place. One statement is wrong: a step line can keep a `detail` (F1). `tile-session-ended-source-changed` still writes the same refusal's message at the same moment, after a refused tile and after refused unplaced rows. The form says so, and it is ruled out of this piece. `candidate-look-refused` comes just before `filter-recovery-failed` on the candidate arm, with the code and no text.

**4. What is given up.** A maintainer can still tell the typed faults apart by code. What else keeps the lost text:

| Text | Screen | Console, while the app runs, newest 128 rows of its kind |
|---|---|---|
| A typed refusal | Only for a step | Yes |
| An untyped failure of `viewport_query` or `record_step` | Only for a step | Yes |
| An untyped failure of `dataPlaneAttach` | No | No, the command's name only |

Sections 2.4 and 7 each tell half of this (F6).

**5. The step line's `error: unknown`.** It is safe. The report goes only to App's `report` and to `noticeText`, which reads `message`. The condition store and the screen get `text` alone.

**6. The words of item 133, clause by clause.**

| Clause | Result |
|---|---|
| A refused open, reopen or recover: the log gets the message | True. A reopen's and a recover's message is cut at 1,024 units. |
| That message can hold a column's name, a value of the file or typed text | True |
| A refused filter: the code | True for the shipped arm. The Table logs nothing for a typed refusal. |
| A refused filter: not its message | True after the piece. The session-ended line does write a message, but there the source was refused, not the filter. The item already covers its path in the clause on a file that cannot be read. |
| Comment: the four symbols and their files | True |
| Comment: the last clause | **Untrue** (F2) |

I found no line outside the four that holds a refused filter's message or field. Item 133 is the advisor's wording, not the human's.

**7. The tests.** Each named mutation turns its test red as the form says. T5 and T6 can be driven through the real `App`: `App.reopenNotApplied.test.tsx` already runs both arms, and its `recordStep` only has to become refusable. Wrong builds that would pass all six:
- the unplaced rows keep `String(err)` for an untyped error (F3);
- the step line keeps the text of an untyped error (F3);
- the digits check is not anchored (F4);
- `step-record-not-sent` still writes the notice. That notice holds no user text, so I ask for no test. The reviewer of the build reads that line in the diff.

T2 as worded need not notice a further ended sentence or pool word (F5).

**8. Text that becomes untrue.** One text is missing from section 5: the bug-report form's warning, which pull request 539 adds (F7). What the form lists as still true is still true. The comment in `dataPlaneClient.ts`, that the real text is not lost, now holds only because the error is thrown again.

**9. Class, ceilings, stops, blocks.** Full class is right. The stops and blocks are right, and none stops the piece for nothing. The lines by file are plausible. With F3 to F5 the sum is about 290 to 300, under the ceiling of 340, still in 10 files. The type of `refuseAsks` must widen. That changes the harness and no assertion, so block 4 does not apply.

**10. The human's three rules of 2026-12-17.** All three are kept. No operation, button, control, tool or camera code changes.

**11. Posture.**
- (a) docs/09: changes nothing in its text; four lines write less.
- (b) How the data plane admits a consumer: changes nothing; no origin, token or upgrade code is touched.
- (c) What the page may call: changes nothing; the logging command keeps the same two texts.

**12. "ADR-010 rule 8".** ADR-010 has seven rules. Rule 7 is meant: its first clause is that async entry points surface their errors. The last comment in `applyFilter` already says rule 7. The corrected line at `frontends/shell/src/App.tsx:396`, inside a spot this piece edits:
```
      // dropped (ADR-010 rule 7), and not re-thrown -- a caller awaiting `applyFilter` has no way to
```
The same wrong number stands at `frontends/shell/src/App.tsx:2047`, outside the three spots. It can be corrected here for two counted lines or left for another piece.

## Findings

**F1. BLOCKS.** Wording: an untrue claim. `record_step` (`kernel/src/session_history.rs`) calls `require_live` before it records. After the session has ended, a step is refused as `engine.source_changed` with a listed detail, and the helper keeps it. Ordinary use reaches this: the file changes, then the user changes the style. Nothing leaks, since the detail is our constant.

OLD:
```
On the step lines no code keeps a field.
```
NEW:
```
On the step lines only `engine.source_changed` keeps one: `record_step` asks `require_live` first, so a step sent after the session has ended is refused with the third detail of 2.2.
```

**F2. BLOCKS.** Wording: a clause of item 133's comment. These words go to the advisor before the form is committed. An Apply refused for want of a free admission connection carries `engine.connections_exhausted` (`predicate_admit_error_of` in `kernel/src/skp.rs`), and that code is on the list. Checked: no `skp.filter_` code is on the list, and the other code keeps `class` and `capacity`.

OLD:
```
no filter refusal's code has a field on that file's list.
```
NEW:
```
no skp.filter_ code has a field on that file's list, and a filter refused for want of a free connection (engine.connections_exhausted) keeps class and capacity.
```

**F3. Does not block.** Evidence. Section 2.4 rules `unknown {}` for all four lines. T5 proves it at its call. No test proves it at the unplaced rows, where today's code has a separate `String(err)` branch, or at the step line. I advise entering all three changes.

OLD:
```
through `refuseAsks`).
```
NEW:
```
through `refuseAsks`, whose type widens to `unknown[]`). A marked refusal gives its code and `{}`; then an `Error` that holds M gives `unknown {}`. The exact lines.
```
OLD:
```
Mutation: `refusalDetailOf(err)` is put back at the log call.
```
NEW:
```
Mutation: the old argument is put back at the log call, `refusalDetailOf(err)` for a typed refusal and `String(err)` for any other.
```
OLD:
```
The `.record-notice` still holds M.
```
NEW:
```
The `.record-notice` still holds M. Then `recordStep` fails with an `Error` that holds M: the line is `filter.apply: unknown {}`, and the notice holds M.
```

**F4. Does not block.** Evidence. T1 passes a digits check that is not anchored.

OLD:
```
with M in `class` and `capacity`,
```
NEW:
```
with M in `class` and `capacity`, once also with digits before M in `capacity`,
```

**F5. Does not block.** Evidence. T2 should take everything the sources hold, and count it.

OLD:
```
It takes every name pushed in `differing_components`, both ended sentences, the re-read prefix and the four pool words, and asserts that the helper keeps each as 2.2 has it.
```
NEW:
```
It takes every name pushed in `differing_components`, every detail given for `SessionEndReason::ObservedChange` (exactly two), the re-read prefix (exactly one), every word of `LeaseClass::as_str` and every quoted `class:` literal of `pool.rs`, and asserts that the helper keeps each as 2.1 and 2.2 have it and that the lists hold no other. A further detail made at another place is not seen by this test; the helper then writes `{}`.
```

**F6. Does not block.** Wording. What the Console keeps, in two places.

OLD:
```
The cost is real for `filter-recovery-failed` and the unplaced rows: this line was the only record of that text.
```
NEW:
```
The cost is real for `filter-recovery-failed` and the unplaced rows. When `viewport_query` itself fails, the Console's row still holds the text while the app runs. When `dataPlaneAttach` fails, the Console holds the command's name and no text, so this line was the only record.
```
OLD:
```
or for the Console's row, which keeps the refusal.
```
NEW:
```
or for the Console's row, which keeps a refusal, and the text of a failed `viewport_query` or `record_step`, while the app runs and until 128 newer rows of its kind have come. The text of a failed `dataPlaneAttach` is kept nowhere.
```

**F7. Does not block.** Wording. The bug-report form's warning is missing from section 5.

OLD:
```
- No sentence of the human's is changed.
```
NEW:
```
- The warning in the bug-report form (`.github/ISSUE_TEMPLATE/bug-report.yml`, pull request 539) names text typed into a filter. After this piece no route from a refused filter is known; the lines of a load that failed and of an unexpected error are not shown to be free of it. The warning stays, not edited.
- No sentence of the human's is changed.
```

**F8. Does not block.** Wording. The one changed verdict is not called a change.

OLD:
```
- No suite changes. What a suite can no longer tell:
```
NEW:
```
- No suite changes. Every detail the kernel sends today keeps its verdict. A detail on no list, which S5d reads as INCONCLUSIVE today, becomes a FAIL of class C3. What a suite can no longer tell:
```

**F9. Does not block.** Wording. The kept fields are part of what a refusal says.

OLD:
```
and no part of a refusal's text.
```
NEW:
```
and of a refusal only its code and the fields of section 2.1.
```

By script, each OLD text above stands exactly once in the form.

## What I did not establish

- What the app framework puts into a rejection. ADV-2026-12-31-71 item 3 orders that run. The form does not depend on it, since all four lines write `unknown {}`.
- Whether a load that fails while it runs can quote a filter in ordinary use. F7's words leave that open.
- Whether the open branches touch the same lines of `App.tsx`.
- The text of pull request 539 itself. I read item 133 from the copy in the input folder, and its OLD words match the form's.
- The node of this piece is not in `governance/PLAN.yaml` at this commit. ADV-2026-12-31-71 item 7 orders it on main before the form is committed.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
