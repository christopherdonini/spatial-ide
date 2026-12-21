VERDICT: FAIL — N-1's fix form before its commit, reviewer: bytes equal; edits applied 26; line hash equal; ruling items entered 6 of 6; verbatim spans equal 5 of 5; facts hold 8 of 8; tests decidable 5 of 5; red-first holds; mutations caught 5 of 5; item 89 step doable; ceilings fit; cites clean; three rules said; corrections proposed 17; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: detached checkout D:/wt/read-main-d2019e3b @ d2019e3b84aedba203343c08c9a8bfa460430777 (code equal to d274603b6d5875df81dde83413f98f32f042f15e, r-05), with the uncommitted form D:/wt-data/n1-fgate-1221/r/form-n1.md.

The verdict is FAIL on four blocking findings: two Evidence and two Correctness. All four close with the exact OLD/NEW lines under CORRECTIONS. Nothing in the form is the human's wording, and every correction is to the architect's text.

## The steps

Every script and output is in D:/wt-data/n1-fgate-1221/r/. The scripts are kept whole there and are referred to by path here (see departure 4).

**1. Bytes.** Script r-01-rebuild.mjs; output r-02-rebuild.out, exit 0.
- It takes draft section 3 from its first line to its last line, applies EDIT 1 to 26 in order (each OLD found exactly once), and fills SHA256-OF-THE-LINE.
- Result: 23190 bytes, sha256 9a2e9a0681710bfbab636049d714bcb4f7970340142f1b3cdf3371d9bc9d34ba, "PASS: rebuilt form byte-equal to form-n1.md".
- The line hash: one line of App.tsx at d274603b holds both spans (line 1320, the fourth line of handleRecovered's doc comment). Its sha256 with the LF is bd3fe621…6557, equal to the form's.
- Tampered control (one byte of the line changed): r-03-rebuild-tamper.out, exit 1. The hash differs and the form differs.

**2. ADV-2026-12-21-09 entered.**
- Item 1: entered. §2 has choice 3, the guard plus prevention.
- Item 2: entered. §2 Binding and §8 item 5: variant 3b is not taken, and confirmOpen gains no wait.
- Item 3: entered. §2 Binding and §8 item 10: no session-log line. The form adds "raises no condition", which agrees with choice 2 not being taken.
- Item 4: entered. §2 lists KNOWN-LIMITATIONS.md, and §2.y names item 89, the advisor's words, the node re-described by the custodian, and the residual's two cases.
- Item 5: entered. §2 Binding, §4 K, §8 item 3 and §9 Operator cover the seam test's comment not edited, Discard unchanged, and the operator row and fixture as the custodian's with no sitting awaited.
- Item 7: entered. §9 Posture has each gate state each part.

**3. Verbatim spans.** Script r-10-verbatim.mjs; output r-11-verbatim.out, exit 0, "verbatim spans equal 5 of 5".
- F1 `onRecovered(null, …)`: RecoveryOffer.tsx @ d274603b, EQUAL.
- F1 `const idle …`: RecoveryOffer.tsx, EQUAL.
- F6 `return state.kind === …`: AdmissionPanel.tsx, EQUAL.
- §2.x span 1: App.tsx, EQUAL.
- §2.x span 2: App.tsx, EQUAL.
- Tampered control: r-12-verbatim-tamper.out, exit 1, 0 of 5.

**4. Facts.** Read by symbol; outputs r-07-facts.out (exit 0) and r-09-f8.out (exit 0).
- F1 holds: `recover`'s project arm.
- F2 holds:
  - `recover_on_page` sends a request with a dataset straight to spawn_blocking, ungated.
  - `adopt_bound` calls `bindable`, `cut` and `push`, and `push` sets `open.bound` and pushes the `Holder::Project` record before the reply.
- F3 holds: `handleReopened` calls `handleAdmitted` then `setProjectOffer`; the mount condition is in App's render; the close effect runs over `selectClosable`.
- F4 holds: the null arm's `resource`, `commit`, the one issue and report, `styleTransitions` and `lastCommittedStyle`. Check is null, so no R-S4.
- F5 holds: `reopened` in session_history.rs, `held_names` in `list_recoverable`'s dataset arm, and `end_session`.
- F6 holds: both Open controls, `requestPick` and `requestProjectPick`, the command bar's onOpenDataset and onOpenProject, and `confirmOpen` resolving true when no export run stands.
- F7 holds.
- F8 holds: the merges of PR 435 (631693f7) and PR 436 (662b86bb) touch 0 of the §2 and R0 files.

**5. Tests.**
- Decidable with the harness:
  - T1 is the existing test.
  - T2: the disabled button, clicking it, `mocks.recovers`, Q's "Applied".
  - T3: the start offer's button comes first in the DOM.
  - T4: a refusal through admitProject's SkpCallError arm sets the panel's state to refused.
  - K exists (kernel/tests/recovery.rs).
- New test names: r-14-names.out, exit 0. Zero hits in frontends/ and kernel/. The only tree hit is the architect's draft under state/drafts.
- R2 holds by reading:
  - On base, P's Recover is enabled while Q's reopen or the start offer's open is held, so T2, T3 and T4 each fail at their first disabled assertion.
  - T1 fails at the filter assertion. That was observed at 5c01a53a, and App.tsx's diff since then touches only comments and one string outside the recovery path (r-24).

**6. Mutations.**
- M1: T1 fails.
- M2: T2, T3 and T4 fail. The form omits T4.
- M3: T2 and T4 fail. The form omits T4.
- M4: T3 fails.
- M5 as corrected in the edit list fails T1 and T4, not T4 alone:
  - Every test reopens P through `.admission-open-project`, which takes the panel to "opening". Under M5 the true report is never followed by a false one, so P's Recover is disabled when T1 clicks it.
  - T1 then fails at "the first project's Recover is held in flight".
  - So do the existing project-arm Recover tests in App.recover.test.tsx.
- Planned behaviour no row reaches and not declared:
  - (i) What App passes as the project instance's required `onOpenInFlightChange` (finding 3).
  - (ii) The early return in `recover`'s project arm: a disabled button takes no click.
  - (iii) The panel's report while a remediation resubmit is in flight.

**7. Item 89.**
- r-19-bytecheck-demo.out: no line starts with "89. ". Item 88 is at KNOWN-LIMITATIONS line 634 and item 90 at line 638, with no item between them.
- The check as §2.y describes it works only if the advisor's ruling gives the heading (with its `**`) and the text as one fence line each, the shape ADV-2026-12-17-07 item 3 uses.
  - The rulings for items 87 and 88 gave the whole block in one fence.
  - The demo of the described check against those two rulings: MISMATCH, exit 1. Control: r-20, exit 1.
  - It fails closed, so it stays doable with the stop proposed in correction 13.
- The stops are otherwise complete: ruling not on main, mismatch, a clause unsigned, and R0.

**8. Ceilings and block-on-sight.**
- r-22-ceilings.out, exit 0: six rows summing to 230, against "230 over 6", CONSISTENT, and every planned file has a row. A by-reading estimate fits each ceiling.
- §8 at the build gate:
  1. Grep the test diff.
  2. Read handleRecovered's first statement.
  3. `git diff --name-only` against kernel/, engine/, protocol/, src-tauri/ and capabilities/.
  4. Diff the string constants and JSX text.
  5. Diff Discard, the start offer and confirmOpen.
  6. tsc plus App's callers.
  7. Compare against §2.x.
  8. KNOWN-LIMITATIONS diff span, the byte-check output, and a grep showing the 12-17-07 item 3 words absent.
  9. Read the PR body.
  10. Grep the guard path for logSessionEvent and dispatchConditions.

**9. Cites.**
- r-16-paths.out, exit 0: every path exists except the form's own path, which is marked as its file. Bare names resolve uniquely, except `recovery.rs`, which the form qualifies.
- Both PLAN nodes are present, and `e2e:reopen` and e2e/recover.mjs exist.
- `timeout 600 node scripts/plan/verify-cites.mjs` in the checkout: r-17-verify-cites.out, exit 0, "verify:cites PASS — every rooted (in-tree) path:line reference across 6164 file(s) resolves. (325 loose reference(s) advised above.)"
- The form is untracked, so verify-cites scanned none of it. A grep found no path:line cite in the form (departure 3).

**10. The three rules.**
- First rule: said, not engaged.
- Second rule: said, kept.
- Third rule: said, kept.
- All three are labelled paraphrase, and each matches item 5 of the filed message.

**11. Posture.**
- (a) docs/09: changes nothing. No grant, network, credential or log rule is touched, and docs/09 does not cover recovery records.
- (b) Data-plane admission under ADR-019 and ADR-020: changes nothing. No consumer, origin or stream; one viewport_query is not issued.
- (c) The page's calls, its commands and `capabilities/`: changes nothing. Three .tsx files, no client or capability change; §8 item 3 forbids src-tauri.

## FINDINGS

**1. Evidence, blocking (r-26 C1; step 6).**
- M5's prediction "T1, T2 and T3 pass" is untrue by reading. The panel's true report from P's own reopen is never cleared, so T1 cannot click Recover.
- Corrections 1 and 2 redefine M5 so that it fails T4 alone.
- This is an untrue sentence: it goes to the advisor with those words.

**2. Evidence, blocking (r-26 C6a).**
- §5's restore check `git diff --exit-code <base> -- <file>` cannot exit 0 after the product commit, because the file differs from base by the fix.
- It has to compare with HEAD (correction 6).

**3. Correctness, blocking (r-26 C3, C4, C5; step 6).**
- §2 (d) and (e) give the project instance a required `onOpenInFlightChange` but do not say what App passes to it.
- Wiring it the way the two instances already share props lets the project offer's mount report false into the start offer's flag.
- Ordinary clicks reach that: start-offer Recover, then Open project while it opens. P's Recover is then enabled while an open is in flight, against §1 and the §2.x New words.
- No row reaches it.
- Corrections 3, 4 and 5 specify the wiring, reorder T3 to reach it (R2 still holds on base), and add M6.

**4. Correctness, blocking (r-26 C7a, C7b and C7c; untrue claim of a limit).**
- §2.x clause 3 and the span-2 New words say a Recover clicked before the offer renders the in-flight state "drops the reply" unconditionally.
- It drops only when that open is admitted inside Recover's call. Refused, or admitted after the reply, there is no drop.
- The words are the architect's, a doc comment, not the human's (§31 d).
- Clause check of the replacement:
  - "clicked after an open has started and before the offer has rendered it": by (c), (d) and (e) the gap is one report, setState and render.
  - "or an open is started after Recover's click": variant 3b is not taken, and the panel reads only its own state.
  - "and that open is admitted inside Recover's call, the reply is dropped": guard (b), with `handleAdmitted` writing the ref first (F3).
  - "after the kernel has bound…": F2.
  - "not offered again in the run": F5, `held_names`.
  - "a normal end removes it": `end_session`.
  - "clear that condition": the `viewport-refusal` condition named earlier in the same comment, where the old "it" pointed. The New "it" would read as the record.
- To the advisor with these words (correction 7 and 8).

**5. Evidence, not blocking, must-fix (r-26 C8, C9).**
- The M2 and M3 predictions omit T4.
- §5's invalidator "any other test failing" could stop the piece on it (corrections 9 and 10).

**6. Documentation, must-fix.**
- §0 Authority omits ADV-2026-12-17-07 item 4, which §2 cites (correction 11).
- The byte check's fence shape (correction 13).
- RecoveryOffer.tsx's file comment says "(`admission/AdmissionPanel.tsx`, not edited)", which this piece makes stale (correction 12).
- R1's file set: RecoveryOffer.test.tsx's base renders lack the required props (correction 14; r-29, exit 0).
- §7 does not say which numstat count is meant (correction 15).
- The template's §9 Suites line is missing (correction 16).
- The doc comment's "the reply is dropped" wording, beyond finding 4: none.

No byte of the human's or the advisor's was found different.

## CORRECTIONS

Each OLD below was found exactly once in form-n1.md (r-26-corrections.out, and r-29 for correction 14). r-27-form-corrected.md is the form with every correction applied except 14.

1.
```text
OLD:   - **M5:** `AdmissionPanel`'s report effect calls `onOpenInFlightChange` only when `isOpenInFlight(state)` is true. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
NEW:   - **M5:** `AdmissionPanel`'s report effect returns before it reports while `state.kind === "refused"`. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
```
2.
```text
OLD:   - Q's reopen is then refused. P is still on the map, P's offer is shown, and its Recover is enabled ("Recover can be clicked again after the other open is refused").
NEW:   - Q's reopen is then refused with a code other than `engine.cancelled`, so that the panel's state is "refused". P is still on the map, P's offer is shown, and its Recover is enabled ("Recover can be clicked again after the other open is refused").
```
3.
```text
OLD: - (e) `App` holds two booleans, one per reporter, and passes their OR as `openInFlight` to the project instance and `false` to the start instance.
NEW: - (e) `App` holds two booleans: the panel's report writes one, and the start instance's report the other. The project instance's report writes neither, since its `runAdmitPath` state never leaves idle. `App` passes the two booleans' OR as `openInFlight` to the project instance and `false` to the start instance.
```
4.
```text
OLD:   - The start list holds one `unsaved-` record and P is reopened. The start offer's Recover is clicked, with its reply held.
NEW:   - The start list holds one `unsaved-` record. The start offer's Recover is clicked, with its reply held, and P is then reopened, so that P's offer mounts while the start offer's open is in flight.
```
5.
```text
OLD:   - A `verify-mutation` run is not an observation of a mutation.
NEW:   - **M6:** `App` passes the start instance's report to the project instance as well. T3 fails at its disabled assertion.
  - Reached by no row, and declared: the early return at the start of `recover`'s project arm (a disabled button takes no click in the harness), and the panel's report of a remediation resubmit in flight (`state.kind === "refused" && state.inFlight`).
  - A `verify-mutation` run is not an observation of a mutation.
```
6.
```text
OLD: - **M1 to M5** as predicted in §4. After each, the restore is checked with `git diff --exit-code <base> -- <file>`.
NEW: - **M1 to M6** as predicted in §4. After each, the restore is checked with `git diff --exit-code HEAD -- <file>`.
```
7.
```text
OLD:   3. Not covered (AUTONOMY §31), named: a Recover clicked after an open has started and before the offer has rendered that state; and an open started after Recover's click and admitted inside Recover's call. In both the reply is dropped after the kernel has bound the record (`adopt_bound`, `push`), so the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss.
NEW:   3. Not covered (AUTONOMY §31), named: a Recover clicked after an open has started and before the offer has rendered that state, when that open is admitted inside Recover's call; and an open started after Recover's click and admitted inside Recover's call. In both the reply is dropped after the kernel has bound the record (`adopt_bound`, `push`), so the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss.
```
8.
```text
OLD:     Not covered, AUTONOMY section 31: a Recover clicked after an open has started and before the offer has rendered it, or an open started after Recover's click and admitted inside Recover's call, drops the reply after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
NEW:     Not covered, AUTONOMY section 31: when a Recover is clicked after an open has started and before the offer has rendered it, or an open is started after Recover's click, and that open is admitted inside Recover's call, the reply is dropped after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear that condition; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```
9.
```text
OLD:   - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 likewise.
NEW:   - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 and T4 likewise.
```
10.
```text
OLD:   - **M3:** delete `AdmissionPanel`'s report effect. T2 fails. This proves the seam from the panel's real state.
NEW:   - **M3:** delete `AdmissionPanel`'s report effect. T2 fails, and T4 at its first disabled assertion. This proves the seam from the panel's real state.
```
11.
```text
OLD:   - ADV-2026-12-17-07 items 2 and 5.
NEW:   - ADV-2026-12-17-07 items 2, 4 and 5.
```
12.
```text
OLD: - (f) The doc comment correction below.
NEW: - (f) The doc comment correction below. In `RecoveryOffer.tsx`'s file comment, "(`admission/AdmissionPanel.tsx`, not edited)" becomes "(`admission/AdmissionPanel.tsx`)", since this piece edits that file.
```
13.
```text
OLD:   - A mismatch stops the work, and the item goes to the advisor. The check is never edited by its runner after a failure.
NEW:   - If the ruling does not give item 89 as one fence line for the heading, its bold markers included, and one for the text, as ADV-2026-12-17-07 item 3 gives its item, the step stops and goes to the advisor before the item is entered.
  - A mismatch stops the work, and the item goes to the advisor. The check is never edited by its runner after a failure.
```
14.
```text
OLD: - **R1, the product change on the base tests:** `App.recover.test.tsx` fails exactly T1, with "Expect test to fail".
NEW: - **R1, the product change on the base tests:** `App.recover.test.tsx` alone is run, and it fails exactly T1, with "Expect test to fail". `RecoveryOffer.test.tsx` is not run at R1: its base renders lack the two required props.
```
15.
```text
OLD: - Size, by `git diff --numstat`:
NEW: - Size, insertions plus deletions, by `git diff --numstat <base>...HEAD`:
```
16.
```text
OLD: - Reviewer: form gate and build gate. The full diff; it repeats the runs of §5.
NEW: - Reviewer: form gate and build gate. The full diff; it repeats the runs of §5.
- Suites: the shell CI run and the checks of §5 (`verify-cites`, `verify-mutation`, `verify-test-claims`, the item 89 byte check) are green before the build gates.
```
17.
```text
OLD: - The gate repeats R2, R3 and M1 to M5.
NEW: - The gate repeats R2, R3 and M1 to M6.
```

## Files read

Everything under D:/wt/read-main-d2019e3b unless marked otherwise:
- D:/wt-data/n1-fgate-1221/r/form-n1.md
- The ruling ADV-2026-12-21-09, the architect's draft and the edit list (all whole).
- ADV-2026-12-17-07 (whole); the item lines of ADV-2026-12-16-28; item 4 of ADV-2026-12-17-39.
- The design-direction message, lines 1 to 40.
- The fence lines of ADV-2026-12-12-03 and ADV-2026-12-16-05.
- governance/AUTONOMY.md §21 to §21d and §31.
- docs/PREREGISTRATION-TEMPLATE.md, the full form.
- docs/09 lines 1 to 30.
- RecoveryOffer.tsx and App.recover.test.tsx (whole).
- App.tsx: handleAdmitted, handleReopened, handleRecovered, confirmOpen, the close effect, and render greps.
- AdmissionPanel.tsx lines 300 to 539, plus greps.
- RecoveryOffer.test.tsx lines 150 to 169, plus greps.
- openProject.ts lines 60 to 110.
- commands.rs lines 350 to 392.
- recovery.rs: held_names, list_recoverable, reserve, recover_session's head, adopt_bound, bindable, push.
- session_history.rs: reopened and end_session.
- KNOWN-LIMITATIONS.md lines 618 to 647.
- verify-cites.mjs, grep for its root only.
- PLAN.yaml, the two nodes; frontends/shell/package.json.

## Departures

1. `cd` was used in two early commands: the first size listing, and before the r-01 runs.
2. r-25's correction 14 named a substring the line does not hold, so r-26 reads FAIL, exit 1. r-25 was not edited; the new check r-28 ran it alone (r-29, exit 0).
3. Two outputs went to the tool and not to a file:
   - the grep finding no path:line cites in the form;
   - r-24's exit line.
4. Scripts are referred to by path in my folder rather than reproduced whole in this report.
5. verify-cites was moved to the background by the tool after 180 s. I waited for its completion notice and read only my own log.
6. The jsdom no-click-on-disabled claim rests on reading; node_modules is off limits, and nothing was run.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-gate-reviewer.md
No call was refused.
