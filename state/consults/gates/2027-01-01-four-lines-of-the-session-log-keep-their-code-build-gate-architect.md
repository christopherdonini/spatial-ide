VERDICT: PASS WITH NOTES — four log lines at e41eb8011, architect: a failure less observable than the form admits no; the list walks itself yes; an ordinary change that T2 misses the detail's shape in `SourceDescriptor::refuse_if_changed`; the untouched lines listed whole no; sights clear; documents now untrue 0 (two source comments, F3); blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: pull request 547 @ e41eb8011e3a0095bf64b422b0be0ff105fd0aa3, base 894f8a6e274e2cc10983729e4ecb4063bdb8bff0. By reading only; I ran nothing.

**1. Observability (ADR-010 rule 7; docs/01 principle 8): holds.** Every refusal is still named and persisted.

| Line | Base | HEAD | Where the lost part is still told |
|---|---|---|---|
| `tile-stream-mint-refused` | code and every field, no message | code and listed fields | Console `viewport_query` row (message and fields; newest 128, this window). For an ended session, also the next line, `tile-session-ended-source-changed` |
| `candidate-unplaced-rows-refused` | code and message, or the error's text | code and listed fields | Console row; a failed `dataPlaneAttach`: nowhere, as form section 2.4 admits |
| `filter-recovery-failed` | message with its code | fixed sentence, code, listed fields | the same; on the tiled map `candidate-look-refused` also gives the code |
| `step-record-*` | notice text, no code | action and code | `.record-notice` and the Console row |

- The fourth line gains: stopped, full and unwritable are now told apart.
- `skp.session_history_unwritable` has several causes, which the log no longer tells apart. The form admits it.
- Not harder than the form admits. Section 2.3's column of what is no longer seen omits `reason` (`filter_type_not_admitted`), the numbers of `ceiling_exceeded`, and the case in the `source_coverage_lost` detail. Section 7's "Given up" covers them in general terms.

**2. docs/09: agrees.**
- Posture: actions stay attributable and logged.
- Credentials: that line has no exception; the piece only reduces what a typed secret can reach.
- Telemetry: nothing is sent.
- To be specified: untouched.
- No docs/09 edit, and nothing rests on the human's open draft (ADV-2026-12-31-70). Nothing would have to be undone if they refuse it. `unknown {}` is narrower than the draft's exception for an unexpected error's text; that exception permits, it does not order, and ADV-2026-12-31-71 item 2 lets `unknown {}` stand either way.

**3. The seam and T2: the right guard.**
- The words are Rust literals with no exported list, and `s5dVerdict.mjs` already reads the same sources as text.
- T2 asserts its counts before it compares. `product-ci-shell.yml` triggers on `engine/**` and `kernel/**`, so T2 runs on an engine-only change.
- Dropping comment lines is right: only lines that begin with `//` go, and a doc comment is not a word the engine sends. It departs from section 4 and should be recorded (F4).
- **Missed by an ordinary change:** the shape of the detail in `SourceDescriptor::refuse_if_changed` (braces, separator, or an old and new value beside a name). T2 takes only the names from `differing_components` and builds the braces itself. The list then drops those details to `{}` while T2 is green. R4 of `source-changed.mjs` catches a change to the one-name form, not a changed separator.
- Also missed: a name pushed through a constant or `extend`; a detail built by `format!` or a constant in `kernel/src/skp.rs`; the field key renamed in `error_of`.
- In every case the log loses a word and never gains one. See F1.

**4. The list walks itself: yes.** In `refusalForLog`, `for (const [name, check] of KEPT.get(code) ?? [])` goes over the table and looks each name up in the refusal.
- New field: not written.
- New code: the code and `{}`.
- New component: the whole detail is dropped; T2 goes red if it is pushed as a literal.
- A new field or code is announced to nobody. That is the safe direction, by design.

**5. FAIL instead of INCONCLUSIVE: the right way round.** INCONCLUSIVE C2 would blame a sibling's pre-check on a detail nobody can read. The next engine piece normally meets T2 first, in CI. C3's message does not say that the page itself may have withheld the detail; a later suite piece can add it, since this one may not touch a suite.

**6. The untouched list: not whole (F2).** Missing from section 5:
- `table-failed` (`tableSource.ts`, `refuse`): writes an untyped error's text. The filter is an argument of that call, so section 2.4's open point applies to it.
- `session-ended:` on the development arm (`viewportStreamManager.ts`, `onTerminal`): the terminal's detail, which can hold the re-read cause with a path.
- Lower risk (an error's text, with a handle or nothing as the argument): `tile-stream-cancel-rejected`, `untiled-stream-cancel-rejected`, `candidate-unplaced-rows-cancel-rejected`, `table-cancel-failed`, `failed-connection-cancel-rejected`, and the `dataset_session_ended` warnings in `App.tsx` and `events.ts`.
- `canvas-refusal` and `deckgl-error`: the error's message.

Will the helper serve the later lines?
- **Six refused lines: yes as it stands.** Pass the caught error, not the shown refusal. The table needs number fields, and T2's assertion on the open-only sentence must be looked at again.
- **Session-ended and stream lines: no.** They hold one string, code then text, for which the helper gives `unknown {}` and loses the code. They need a second entry over the same table. T2 must then also read the second copies: `post_check_source` (`engine/src/stream.rs`) and `liveness_refusal` (`kernel/src/lib.rs`).
- **Global handlers: no.** They need the stack.

**7. Sights.**
1. Clear: no message, failed value or stringified error is written.
2. Clear: the loop is over the list.
3. Clear: an unknown detail is dropped.
4. Clear: no suite and no old assertion changed; the older test files gain only a stand-in, a reset and a wider type.
5. Clear: no dependency, no screen string, no Rust.
6. Clear: only the four calls changed. All four are product callers, and the new `error` on `not-confirmed` is read by `App.tsx`.
7. Clear: no new second list. `endRefusedLook`'s own pick of class and capacity is older, and the form leaves it.

**8. Documents.**
- Items 127 and 133 and 133's comment are true against the code and equal the form's new texts. They are the advisor's words, not the human's.
- The ADR-028 note is one added paragraph at the end of the file; nothing above it changed. Its three cases match `candidate-unplaced-rows-terminal`, a typed refusal and an untyped one.
- ADR-037 section 3 and ADR-020 do not describe these lines.
- Searched: "session log" and "session-log" over `docs/`, `KNOWN-LIMITATIONS.md`, `governance/`, the shell's documents and the issue template; the line names over the same. Nothing found is untrue. The issue template's warning about typed filter text stays true, because other lines still hold it.
- "rule 8" is gone from `frontends/shell`.

**9. The human's three rules.**
- An operation says plainly what it does to records: no operation or button changes.
- Scrolling never alters a setting: no control changes.
- Opening a tool leaves the map where it was: no tool or camera code changes.

**10. Posture.**
(a) changes nothing: docs/09 is unedited; four log lines write less.
(b) changes nothing: no origin, token, ticket or upgrade code is touched.
(c) changes nothing: the same log command is called with the same two texts.

**FINDINGS. None blocks.**

**F1, Architecture, does not block.** T2 does not see the detail's shape (check 3). Described change: T2 also asserts that the body of `refuse_if_changed` still holds `format!("{{{}}}", differing.join(", "))`. Now, or in the next piece that touches the list.

**F2, Documentation, must be carried before the merge.** Section 5's list is not whole (check 6). Described change: one appended line on the follow-up node naming the lines above. No code in this piece.

**F3, Documentation, fix before the merge.** Two comments, a worker's words and not the human's, now promise more than holds. The gap existed at base for a refused tile; this piece widens it to two more callers.
- `dataPlaneClient.ts`, the rejection arm. OLD: `still rethrown unchanged, so the real text is not lost, only kept out of the console.` NEW: `still rethrown unchanged, so the caller has the real text; the console does not, and the session log has it only where a caller or a global handler writes it.`
- `recorder.ts`, the comment of `BindingCommandEntry`. OLD: `The real message is not lost -- ` NEW: `The real message goes to the caller -- `
- Clause check. Caller has it: the arm rethrows the same error. Console does not: `resolveThrew` takes no message. Log only where written: `refusalForLog` gives `unknown {}` at its callers, `table-failed` writes the text, and the global handlers write an uncaught one.
- Both are outside the form's file list. If the 11-file ceiling matters, put them on the follow-up node with F2.

**F4, Documentation, before the merge.** T2 drops comment lines and section 4 does not say so. Described change: one line in the closing amendment or the PR body.

**F5, Documentation, older and small.** The comment at `logMintRefused` cites `SkpCallError` by an old line range of `skp/client.ts`. Described change: cite it by symbol.

**FOR THE ADVISOR, in one place**
- F2's extra lines, `table-failed` first, for the pieces after the human's word.
- The later pieces need a string entry to the helper and a longer table. It should include the closed sentences of `source_coverage_lost`: today only the session-ended line still tells its two cases apart, and they are lost if that line is shortened without them.
- `consoleViewModel.ts` has a fixed screen sentence that sends the reader to the session log. For a failed attach at these callers the log no longer has the text. It is a screen string (P6), and section 2.4 admits the gap.
- C3's message (check 5).
- F1, if not taken now.

**EVIDENCE OF OTHERS**
- CI at e41eb8011: the runs exist and every row ended in success, both vitest runs included (`ci.txt`).
- The tester, same commit: source-changed (default, reopen, post) PASS; regression 17 PASS, 0 FAIL; nine distinct tile lines read, all in the expected form.
- The worker, at 6883d90d9: six mutations seen red by name.

**NOT ESTABLISHED**
- Whether the framework's own rejection quotes an argument (section 2.4's open point).
- On a real kernel: the other three lines, the re-read case, the two session-ended sentences, and a refused filter. Unit tests only.
- `step-record-not-sent` has no test; I read it, and it holds an action and a count.
- Every literal name given to `SkpError::protocol`. I read `error_of`, `filter_error_of` and the shell's own calls, not every kernel call.
- One long row of `MANUAL-WALKTHROUGH.md` that names the tile line came back cut; I read its opening only.

**FILES READ**
- In MAIN: the form; ADV-2026-12-31-58, -60, -71, -72, -73; the draft -70; the reviewer's reading of the log.
- In HEAD, documents: docs/01; docs/09; ADR-010 rule 7; ADR-020 in part; ADR-028 from its December notes; ADR-037 section 3; `KNOWN-LIMITATIONS.md` at 127 and 133; the issue template in part; `product-ci-shell.yml`.
- In HEAD, page: `refusalForLog.ts` and its test; `skp/client.ts`; `stepRecorder.ts`; `App.tsx`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts` and `tableSource.ts` in part; `openProject.ts`; `RecoveryOffer.tsx`; `recorder.ts`; `dataPlaneClient.ts`; `s5dVerdict.mjs`; `source-changed.mjs` by search.
- In HEAD, Rust, in part: `descriptor.rs`, `pool.rs`, `stream.rs`, `skp.rs`, `lib.rs`, `error.rs`, `fixtures.rs`.
- In the gate folder: the diff, the three leads, `ci.txt`.

REPORT PATH: state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
