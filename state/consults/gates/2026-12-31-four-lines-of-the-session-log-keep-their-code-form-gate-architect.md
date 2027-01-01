VERDICT: PASS WITH NOTES - main @ 4e7c3a5a306d6f63b54af3e034fb39d4d05382d1, form hash begins 1751944a: no finding blocks, and the words of F1 to F10 go in before the form is committed.

REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-form-gate-architect.md

All of this is reading. Nothing was built or run, and nothing was changed.

## Answers

**1. The closed list.** No, for all three fields.
- `class` is a `&'static str`. It has two sources in `engine/src/pool.rs`: `LeaseClass::as_str` and the literal `"physical"`.
- `capacity` is a `usize`.
- `detail` is written only when it equals our own words.
- `code` is always a literal of ours: `engine.` before a literal name, the `skp.` names, and the host's own refusals. The page makes no refusal itself.
- I found no counterexample.

**2. `source_changed`.**
- The rows are right. The kernel has one further literal detail, for a notification before admission. Only an open gives it, so it reaches none of the four lines (F7).
- For every detail the kernel can send at a tile mint, the suite keeps its class: PASS, C1, C2, C3 and R.
- "Anything else" fails by name as C3. Today the same input is INCONCLUSIVE as C2, so the suite becomes stricter.

**3. The four lines.** The ways in are right, and no other code writes these lines. Another line does carry the same refusal text at the same moment: `candidate-session-ended-source-changed` (F2).

**4. What is given up.**
- A maintainer can still tell the faults apart by code, pool and source case. What the engine said is lost.
- For `viewport_query` and `record_step`, the Console keeps the text among the newest 128 rows of a kind, while the window is open.
- For a failed `dataPlaneAttach` it keeps no text. The form's sentence on the Console is too wide (F6).
- On the screen, the step notice keeps its text. The unplaced rows show a status without a cause. A refused tile and a failed recovery are not named.

**5. `error: unknown` in the step report.** Safe. The report goes only to the handler in `App.tsx`. The screen and the conditions get `noticeText(report)`, which reads `message`. R1 and R2 do not compare the whole report, so the new member does not turn them red.

**6. Item 133.**
- The new words fit the list, and the item's title stays true.
- One clause of the source comment is wider than its check. An Apply can also be refused with `engine.connections_exhausted`, which keeps fields. The exact words would be "no `skp.filter_*` code has a field on that file's list". This is for the advisor, who owns these words.
- `docs/01`, `docs/09` and ADR-010 rule 7 stay true, since each failure is still recorded. Two notes of ADR-028 become narrower but not false (F8).

**7. The tests.**
- By reading, each mutation turns its test red on the assertion named.
- T5 can be driven: T-R5 in the same file already drives a refused recovery on both arms. An `Error` there is caught in `applyFilter`, and both arms give their side promise a no-op rejection handler.
- T6 can be driven: RC16 in `App.command.test` already shows a refused step's notice through the real `App`.
- T2 reads the Rust sources, and such tests exist already. It fails on a further component name. As worded, it does not fail on a further sentence or pool word (F3).
- All six let through `String(err)` kept at the call for an untyped error at the unplaced rows or the step line (F4). They also let through any text of `step-record-not-sent` (F5).

**8. Text that becomes untrue.** Missing from section 5: items 126 (its comment) and 127, ADR-028's two notes (F8), and the Console's fixed sentence (F6). Nothing listed there as still true was found untrue.

**9. Class and ceilings.**
- The class is right: ruling 60 item 2 settles it.
- By file, 10 files and 275 lines are plausible: helper 60, its test 75, tile manager 14 and 28, unplaced rows 3 and 22, `App.tsx` 16 and 47, step recorder 6, limitations 4.
- F3 to F5 and F10 add about 20 lines, which stays under 340.
- No stop and no block would halt the piece for nothing.

**10. The three rules of 2026-12-17.** All three are kept. No operation, no control, no tool and no camera code changes.

**11. Posture.**
- (a) changes nothing in `docs/09`; four lines of a local file write less.
- (b) changes nothing.
- (c) changes nothing.

**12. The comment in `applyFilter`.** Rule 7 is meant: failure and recovery are observable. ADR-010 has seven rules and no rule 8. The corrected line:

```
      // dropped (ADR-010 rule 7), and not re-thrown -- a caller awaiting `applyFilter` has no way to
```

The same wrong number stands in the comment of `onFailureTerminal` in `App.tsx`. That is outside this piece's three spots, so a later piece should correct it.

## Findings

**F1. Does not block.** Correctness. The step line does keep fields. `record_step` calls `require_live` and `predicate_admit_error_of` (`kernel/src/session_history.rs`), so both listed codes can reach it.

OLD:
```
On the step lines no code keeps a field.
```
NEW:
```
The same two codes keep them on `step-record-not-confirmed`: `record_step` takes the live check and the filter check that `viewport_query` takes. No other code of a step keeps a field.
```

**F2. Does not block.** Correctness. A second line can still hold the path. It should join the lines that wait for the human's word.

OLD:
```
Also untouched: `tile-session-ended-source-changed`, which can still hold a full path.
```
NEW:
```
Also untouched: `tile-session-ended-source-changed` and, straight after it on the tiled map, `candidate-session-ended-source-changed` (`endCandidateSession` in `candidateArmSession.ts`). Both take the refusal's code and message, so both can still hold a full path.
```

**F3. Does not block.** Evidence. T2 needs counts, or a further sentence or pool word passes unseen.

OLD:
```
It takes every name pushed in `differing_components`, both ended sentences, the re-read prefix and the four pool words, and asserts that the helper keeps each as 2.2 has it.
```
NEW:
```
It takes every name pushed in `differing_components` (that function alone), every literal `detail` of an `EngineError::SourceChanged` built in `kernel/src/skp.rs`, the re-read prefix and the pool words, and asserts the counts first: four distinct names, three literal details, one prefix, three class words and one literal class. The helper keeps each as 2.2 has it, and writes `{}` for the one literal that only an open gives. A further name, sentence or pool word so turns this test red until someone decides on it.
```

**F4. Does not block.** Evidence. Only T5 sends an untyped error through a real call. `refuseAsks` is typed for `SkpCallError` alone, so its type widens. No existing assertion changes.

OLD:
```
(`candidateArmSession.unplacedRows.test.tsx`, through `refuseAsks`).
```
NEW:
```
(`candidateArmSession.unplacedRows.test.tsx`, through `refuseAsks`). A marked refusal, then an `Error` that holds M: its line is `unknown {}`.
```

OLD:
```
The `.record-notice` still holds M.
```
NEW:
```
The `.record-notice` still holds M. A second step fails with an `Error` that holds M: its line is `filter.apply: unknown {}`, and the notice holds M.
```

**F5. Does not block.** Evidence. No test shows the new text of `step-record-not-sent`, and the form should say so.

OLD:
```
They rest on T1 to T6.
```
NEW:
```
They rest on T1 to T6. The new text of `step-record-not-sent` is shown by no test: it holds the action and a count, and the build gates read it.
```

**F6. Does not block.** Correctness of a claim. The Console is not a full second record. For a failed attach, its fixed sentence points to the session log.

OLD:
```
The cost is real for `filter-recovery-failed` and the unplaced rows: this line was the only record of that text.
```
NEW:
```
The cost is real for `filter-recovery-failed` and the unplaced rows. Where `viewport_query` itself failed, the Console's row still holds the text while it is among the newest 128 of its kind and the window is open. Where `dataPlaneAttach` failed, the Console keeps no text by design, and this line was the only record. The Console's fixed sentence for such a row points to the session log. For a refused tile the log already lacks that text today; after this piece it lacks it for these two lines too. That sentence is a string of the screen and is not changed here.
```

OLD:
```
A maintainer asks the reporter for them, or for the Console's row, which keeps the refusal.
```
NEW:
```
A maintainer asks the reporter for them, or for the Console's row: it keeps the refusal or the error's text of `viewport_query` and `record_step` while it is among the newest 128 of its kind and the window is open, and no text of a failed `dataPlaneAttach`.
```

**F7. Does not block.** Wording. Section 2.2 omits today's class for the last row, omits the further detail, and names a function that does not hold the sentence.

OLD:
```
| anything else | no `detail`: `{}` | `other`, a FAIL of class C3 |
```
NEW:
```
| anything else | no `detail`: `{}` | `other`, a FAIL of class C3; today `sibling-precheck`, INCONCLUSIVE of class C2 |
```

OLD:
```
- The fourth row is the one that carries a full path today.
```
NEW:
```
- The fourth row is the one that carries a full path today.
- The kernel has one further detail, for a notification that arrived before admission (`engine_error_of_pre_admission_signal` in `kernel/src/skp.rs`). Only an open gives it, so it reaches none of the four lines; the helper would write `{}`.
```

OLD:
```
and from `viewport_query_mint` and `require_live` (`kernel/src/skp.rs`).
```
NEW:
```
and from `viewport_query_attribute` and `require_live` (`kernel/src/skp.rs`).
```

**F8. Does not block.** Wording. Section 5 should name the texts that send a reader to the log for a cause.

OLD:
```
ADR-028 (the log as evidence of its trials).
```
NEW:
```
ADR-028 (the log as evidence of its trials; its notes of 2026-12-25 and 2026-12-28 say that the cause of a tile refused before its stream starts, and of a failed request for the unplaced rows, is told in the log alone: the code still tells it, the message no longer does).
```

OLD:
```
and every item that says a refused tile's code is written to the log;
```
NEW:
```
and every item that says a refused tile's code is written to the log; item 126's comment; item 127's sentence that the cause of a failed request for the unplaced rows goes to the log alone (a refusal's code still does, and a stream that fails keeps its own line; an error that is no typed refusal is only `unknown`);
```

**F9. Does not block.** Wording. The ruling that settles `unknown {}` and the four lines is missing from the authority line.

OLD:
```
ADV-2026-12-31-60 items 2 and 3.
```
NEW:
```
ADV-2026-12-31-60 items 2 and 3; ADV-2026-12-31-71.
```

**F10. Does not block.** Wording. The wrong rule number stands in the catch that this piece edits, so the form should order its correction (answer 12).

OLD:
```
The line takes the code, and only the fields that `refusalForLog` lists: a field can hold what the user typed."
```
NEW:
```
The line takes the code, and only the fields that `refusalForLog` lists: a field can hold what the user typed."
- The comment in `applyFilter`'s catch cites ADR-010 rule 8. That ADR has seven rules, and rule 7 is meant. The number is corrected there.
```

## What I did not establish

- What the app framework quotes in a rejected call. Ruling 71 item 3 orders that run.
- The two long rows of `MANUAL-WALKTHROUGH.md` that name these lines. My output was cut. The form names M16 and N6.
- Whether the open branches touch the same lines of `App.tsx`. The form says how to settle it.
- The text of `governance/AUTONOMY.md` section 40 (ii) itself, which was cut in my output. I rest the class on ruling 60 item 2.
- That the tests go red and green as described. That is read from the code and was not run.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
