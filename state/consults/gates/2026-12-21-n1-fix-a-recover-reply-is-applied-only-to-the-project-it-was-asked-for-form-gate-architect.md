VERDICT: FAIL — N-1's fix form before its commit, architect: edits as given; ruling items entered 6 of 6; docs/01 kept; ADR-006 class workspace mutation (unchanged, the guard adds no class); residual not (the cases are complete, but clause 3 and the span-2 words say a drop happens where it does not; C1 and C2 fix this); item 89 wordable (once C1 is applied); tests decidable 5 of 5; mutations fail their rows 5 of 5; red-first holds; three rules said; corrections proposed 9; posture (a) changes nothing (b) changes nothing (c) changes nothing — reviewed at the detached read checkout D:/wt/read-main-d2019e3b @ d2019e3b84aedba203343c08c9a8bfa460430777 (its code is main d274603b's); the form is D:/wt-data/n1-fgate-1221/a/form-n1.md as briefed.

Map onto AUTONOMY §22: Correctness blocks (findings 1 and 2). Evidence blocks (finding 3). The Documentation findings (4 to 6) must be fixed before the commit.

## 1. The edits
I compared these by reading, one line at a time:
- the draft's §3, from its first-line quote to its last-line quote, as in state/drafts/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-architect-draft.md;
- with EDIT 1 to EDIT 26 of state/drafts/2026-12-21-n1-fix-form-edits-under-adv-2026-12-21-09-architect.md applied;
- against form-n1.md, lines 1 to 225.

Results:
- Each of the 26 NEW blocks is in the form as given, and each OLD is gone.
- Every line no edit touches is the draft's.
- The form says nothing the edit list did not. The one exception is the EDIT 5 token: it is replaced by bd3fe621…6557, as the brief says.
- I did not recompute that hash, because I ran no command. The reviewer, or verify-quotes, recomputes it.
- By reading at d2019e3b, the code is unchanged since d274603b. Both §2.x spans match `handleRecovered`'s doc comment byte for byte. Its fourth line counts `/**` as the first. The F1 and F6 verbatim spans also match (`RecoveryOffer.recover`, the `idle` line, `isOpenInFlight`).

## 2. ADV-2026-12-21-09 entered
- Item 1: entered (§2 heading and (a) to (e); "no wire, no kernel code, no command, no string" is in §8 items 3 and 4).
- Item 2: entered (§2 Binding; §8 item 5).
- Item 3: entered (§2 Binding; §8 item 10).
- Item 4: entered:
  - §2 Record text; §2.y; §7 (KNOWN-LIMITATIONS.md ≤ 20); §8 item 8;
  - the advisor words item 89 before the build gates, from the residual and the tests;
  - the custodian re-describes the node in the form's commit.
- Item 5: entered (§2 Binding; §4 K; §8 item 3; §9 Operator, "the merge does not wait for a sitting").
- Item 7: entered (§9 Posture, each gate in so many words).
- Item 6's lead is kept out. §0 says item 6 places it outside the form, and §2 Binding says nothing of it is in this piece.

## 3. The design against the constitution
The docs/01 rules choice 3 touches:
- Principle 7, never block the canvas: kept by §2 "Under the constitution" and §8 item 5. Only a control's enabled state changes, and the panel's Cancel and `confirmOpen` are unchanged.
- Auditable beyond revertible (ADR-006): kept by §2's ADR-006 bullet and the F4 premise. No step is recorded and no class is added.
- Principle 6, platform first: kept by §8 item 3. Kernel, protocol, src-tauri and capabilities are all out of the diff, and the guard is page-local.
- Principle 4: kept. Recover stays the same `recover_session` call, and no action is GUI-only.
- Principle 8: no transform is added, and a dropped reply applies none. The residual's silent loss is disclosed by §2.y. ADV-21-09 item 3, which rules no log line, sits under docs/01 and conflicts with nothing in it, because principle 8 governs transforms.

ADR-006 class: Recover stays a workspace mutation. The guard and the disabled state are not operations.

Do the kernel's record and the page's state stay in step outside the residual? Case by case:
- Open first, then Recover: Recover is disabled, so no `recover_session` is sent and nothing is bound.
- Recover alone, or the other open refused or cancelled: applied to P.
- The other open admitted after the reply lands: applied to P, then replaced. This is the designed life that K records.
- A kernel refusal (P's handle already closed; `adopt_bound`'s catalog and `bindable` checks): nothing is bound.

All of these hold, with one hole: finding 2. Under one permitted reading of §2 (e), the order "start offer's Recover in flight, then P reopened" re-enables P's Recover during an open. That breaks §1's second claim in ordinary use.

## 4. The residual and item 89
- **The cases are complete.** The guard drops exactly the replies that land after another open is admitted. `admittedDatasetRef` is written only by `handleAdmitted`, and an `applied` reply comes only after `adopt_bound` → `push`. Every such reply is reached in one of two ways:
  - an open that started before the click, before the offer rendered it as in flight;
  - an open that started after the click (panel, command bar, or the start offer's Recover) and was admitted inside the call.
- **The wording overclaims.** Clause 3 and the span-2 New words say a Recover clicked in case (i) "drops the reply" outright. That is untrue when the started open is refused or cancelled, or is admitted after the reply lands. This is an untrue claim of a limit (finding 1).
- **The first-look clause has lost its antecedent.** In the old comment, "the open" was the open admitted while Recover's call was in flight. That open can no longer get the steps. In substance the clause now holds for the open on the map: `reportViewportOutcome`'s resolved arm runs `ownerClear` for the current dataset. C2 says so.
- **Item 89 can be worded** from §2.x as C1 corrects it, from T1 (the drop at the page, case (ii)'s order) and from K (the bound record's life; the kernel cannot tell an applied reply from a dropped one). Case (i) stays by reading.
- **§2.y's step and byte check can be done as written** for a ruling of one heading fence and one text fence. KNOWN-LIMITATIONS items are one indented line each. If the advisor adds a third line, like item 90's italic note, "the text's lines joined" would join it, and the check would fail. That failure is safe: the check stops the work and the item goes to the advisor. No correction proposed.

## 5. Tests and mutations
Every assertion in T1 to T4 and K can be decided, through the harness of `App.recover.test.tsx` (`mocks.reopenReply`, `mocks.recoverReply`, `mocks.lists`, `mocks.recovers`). jsdom does not activate a click on a disabled button.

At the head, T1 reaches the guard. P's reopen reports in-flight false once it is admitted, and Q's open is not gated.

Mutations:
- **M1** fails T1 at the filter assertion (as observed at 5c01a53a).
- **M2** fails T2 and T3. It also fails T4 at its first disabled assertion, which the form does not predict.
- **M3** fails T2, and also T4 (not predicted).
- **M4** fails T3.
- **M5 as written** fails T4, but its prediction "T1, T2 and T3 pass" is false. Reporting only when in flight latches `App`'s panel boolean at true from P's own reopen through the panel. P's Recover is then disabled at T1's click, and T1 fails at "the first project's Recover is held in flight". So do the file's existing project-Recover tests, for example `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none`. The edit list's stated aim, "so that only T4 fails", is not met (finding 3).

Red first (R2) holds, as EDIT 13 corrects it:
- T1 fails at its filter assertion.
- T2, T3 and T4 each fail at their first disabled assertion.
- `RecoveryOffer.test.tsx`'s added props are ignored at run time on the base product.

## 6. The three rules
Said in paraphrase, cited by item 5 of the 2026-12-17 message. The paraphrases match lines 20 to 22 of that file in substance. All three are kept: the first is not engaged, the second and third are kept, and §9's reasons hold.

## 7. Posture
- (a) docs/09: changes nothing. No command, capability, data or file. §8 item 3 keeps src-tauri and capabilities out.
- (b) Data-plane admission of a consumer (ADR-019, ADR-020): changes nothing. No consumer, origin or ticket. A dropped reply issues one `viewport_query` fewer.
- (c) What the page may call (the app's commands, `capabilities/`): changes nothing. The set is unchanged; the occasions narrow.

## Findings
1. **Correctness, blocks.** §2.x clause 3 and the span-2 New words say a Recover clicked in case (i) "drops the reply" with no condition, which is an untrue limit claim. The span-2 words also leave "the open's first look" pointing at an open that can no longer get the steps. Fixed by C1 and C2. These are the architect's words, not the human's or the advisor's, so under §31 the custodian applies them with no re-gate.
2. **Correctness, blocks.** §2 (e) says "two booleans, one per reporter", but (d) makes `onOpenInFlightChange` required on both `RecoveryOffer` instances.
   - If the project instance is wired to the start offer's boolean, its mount reports `false` over a start-offer open still in flight.
   - Ordinary use reaches this: start offer's Recover, then Open project P before that open ends.
   - §1's second claim is then false, and no planned test or mutation fails.
   - Fixed by C3 and C4. They fix what the code will do, so §31's no-re-gate path does not cover them. A narrow re-read of the two lines is enough.
3. **Evidence, blocks.** M5's prediction is false by reading (see answer 5). Fixed by C5, which isolates the refusal's `false` report. Under it, T1, T2 and T3 pass and T4 fails at "Recover can be clicked again after the other open is refused".
4. **Documentation, must-fix.** M2's and M3's predictions omit T4. Fixed by C6a and C6b.
5. **Documentation, must-fix.** R1 does not say which files it runs. Under the product change, `RecoveryOffer.test.tsx`'s base renders lack the required callback, and calling it at mount throws. If R1 runs that file, the invalidator "R1 … failing any other set" stops the work for nothing. Fixed by C7.
6. **Documentation, must-fix.** §2 cites ADV-2026-12-17-07 item 4, and §2.y and §8 cite its item 3, but §0 Authority lists only items 2 and 5. Fixed by C8.

No byte of the human's or the advisor's was found different. The form quotes none of the advisor's text as verbatim.

## Corrections proposed (exact whole lines; each OLD occurs once in the form)
C1
OLD:
```
  3. Not covered (AUTONOMY §31), named: a Recover clicked after an open has started and before the offer has rendered that state; and an open started after Recover's click and admitted inside Recover's call. In both the reply is dropped after the kernel has bound the record (`adopt_bound`, `push`), so the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss.
```
NEW:
```
  3. Not covered (AUTONOMY §31), named: a reply that lands after another open is admitted, where that open started before Recover's click and the offer had not yet rendered it as in flight, or started after the click and was admitted inside Recover's call. An `applied` reply comes only after the kernel has bound the record (`adopt_bound`, `push`), so when the page drops it the record is not offered again in that run (`reopened`, `held_names`) and a normal end removes it (`end_session`). That is the loss. An open started in either way that is refused or cancelled, or admitted after the reply lands, drops nothing.
```
Each clause checked against the code:
- The guard compares against `admittedDatasetRef`, which `handleAdmitted` writes first.
- The in-flight report goes through an effect, so it shows after a render.
- The Open controls are not gated by Recover (3b not taken).
- `admitRecovered` returns `applied` only when `opened === null`, which comes after `adopt_bound` → `push`.
- The record is not offered again because of `held_names` and `reopened`.
- `end_session` takes and removes `state.records`.
- A refused or cancelled open never writes the ref.

C2
OLD:
```
    Not covered, AUTONOMY section 31: a Recover clicked after an open has started and before the offer has rendered it, or an open started after Recover's click and admitted inside Recover's call, drops the reply after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the open's first look answered after the refusal can clear it; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```
NEW:
```
    Not covered, AUTONOMY section 31: when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight, or after the click and inside Recover's call, the reply is dropped after the kernel has bound the project's record to that project's open, so the record is not offered again in the run and a normal end removes it; the first look of the open on the map, answered after this query's refusal, can clear that refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
```
The clauses are checked as for C1. The first-look clause: `reportViewportOutcome`'s resolved arm runs `ownerClear` on `viewport-refusal` when `forDataset === admittedDatasetRef.current`. The baseline clause is unchanged.

C3
OLD:
```
- (e) `App` holds two booleans, one per reporter, and passes their OR as `openInFlight` to the project instance and `false` to the start instance.
```
NEW:
```
- (e) `App` holds two booleans, one per reporter: `AdmissionPanel`, and the start instance (`projectDataset === null`). It passes their OR as `openInFlight` to the project instance and `false` to the start instance. The project instance's `onOpenInFlightChange` writes neither boolean, so its mount cannot report `false` over an open the start offer has in flight.
```

C4
OLD:
```
6. A new prop is optional, or has no product caller.
```
NEW:
```
6. A new prop is optional, or has no product caller, or the project instance's `onOpenInFlightChange` writes either of `App`'s two booleans (§2 (e)).
```

C5
OLD:
```
  - **M5:** `AdmissionPanel`'s report effect calls `onOpenInFlightChange` only when `isOpenInFlight(state)` is true. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
```
NEW:
```
  - **M5:** `AdmissionPanel`'s report effect does not call `onOpenInFlightChange` while the state's `kind` is `refused`. T4 fails at "Recover can be clicked again after the other open is refused", and T1, T2 and T3 pass. Any other failure is recorded by name and is not a stop.
```

C6a
OLD:
```
  - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 likewise.
```
NEW:
```
  - **M2:** drop `openInFlight` from the Recover condition and the early return. T2 fails at its disabled assertion, and T3 and T4 likewise.
```

C6b
OLD:
```
  - **M3:** delete `AdmissionPanel`'s report effect. T2 fails. This proves the seam from the panel's real state.
```
NEW:
```
  - **M3:** delete `AdmissionPanel`'s report effect. T2 fails at its disabled assertion, and T4 likewise. This proves the seam from the panel's real state.
```

C7
OLD:
```
- **R1, the product change on the base tests:** `App.recover.test.tsx` fails exactly T1, with "Expect test to fail".
```
NEW:
```
- **R1, the product change on the base tests:** `App.recover.test.tsx` fails exactly T1, with "Expect test to fail". `RecoveryOffer.test.tsx` is not run in R1: its base renders lack the two required props the product change adds.
```

C8
OLD:
```
  - ADV-2026-12-17-07 items 2 and 5.
```
NEW:
```
  - ADV-2026-12-17-07 items 2, 4 and 5, and item 3, whose words are not landed (§2.y).
```

## Files read
- D:/wt-data/n1-fgate-1221/a/form-n1.md (whole)
- At the checkout D:/wt/read-main-d2019e3b:
  - state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-09-n1-fix-choice-3-the-guard-and-prevention-at-the-page-item-89-for-the-residual.md (whole)
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-28-n1-s2-by-reading-a-seam-test-first-the-fix-a-node-of-its-own.md (whole)
  - state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-07-n1-outcome-taken-s2-stands-the-fix-gets-its-node-a-known-limitations-item-on-main-in-the-advisors-words.md (whole)
  - state/drafts/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-architect-draft.md (whole)
  - state/drafts/2026-12-21-n1-fix-form-edits-under-adv-2026-12-21-09-architect.md (whole)
  - state/directives/2026-12-17-the-humans-message-design-direction-…-a-finishing-pass.md (item 5, by search)
  - frontends/shell/src/App.tsx (`handleAdmitted`, `handleReopened`, `handleRecovered`, `confirmOpen`, `reportViewportOutcome`, the offers' JSX; symbol search)
  - frontends/shell/src/project/RecoveryOffer.tsx (whole)
  - frontends/shell/src/admission/AdmissionPanel.tsx (`runAdmitPath`; `isOpenInFlight` and `requestPick`/`requestProjectPick` by search)
  - frontends/shell/src/App.recover.test.tsx (harness, the first test, T1 / the N-1 test, project-Recover tests by search)
  - frontends/shell/src/project/RecoveryOffer.test.tsx (the render sites, by search)
  - frontends/shell/src-tauri/src/commands.rs (`recover_on_page`, by search)
  - kernel/src/recovery.rs (`adopt_bound`, `bindable`, `push`; others by search)
  - kernel/src/session_history.rs (`reopened`, `end_session`)
  - KNOWN-LIMITATIONS.md (items 87 to 90)
  - docs/01_Principles.md (principles, derived rules)
  - docs/adr/ADR-006-lineage-undo-side-effects.md (headings and the table, by search)
  - docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md (§9; Note 2026-12-10)
  - governance/AUTONOMY.md (§21a, §31)
  - Present by name only: docs/09_Security_and_Privacy.md and the ADR-019/020/037 files.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-form-gate-architect.md

No call was refused.
