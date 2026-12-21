VERDICT: PASS WITH NOTES — N-1 fix at d7872a71; constitution kept; sights clear; §2 holds; note 3 the start offer first; doc comment 6 of 6 hold; item 89 8 of 10 hold, 1 untrue (a §31 timing-only sub-case, not blocking), 1 cannot say; amendments resolved; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none — cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for @ d7872a710a723791f53d63f0b012f7ce35467396

Read at HEAD d7872a71 (checkout D:/wt/n1-build), with the form and the rulings at main c92ba27c (D:/wt/read-main-c92ba27c). The gate range is BASE d9be1ca7...HEAD, five commits. Everything below is paraphrase unless it is marked as quoted.

## 1. The constitution

- **docs/01 (never block the canvas): kept.** The piece changes only whether the project offer's Recover button is enabled. In `RecoveryOffer`, the button's `disabled` gains `projectDataset !== null && openInFlight`, and `recover` gains an early return. No open waits on anything new: `runAdmitPath`, `confirmOpen` and the panel's Open controls are unchanged. Recover's own call is still the same cancellable call.
- **docs/02 (shell control plane only): kept.** Five files are under `frontends/shell/src`, and the sixth is `KNOWN-LIMITATIONS.md`. Nothing is in kernel, engine, protocol, src-tauri or `capabilities/` (numstat.txt). No wire message or SKP shape changes.
- **ADR-006: kept.**
  - `handleRecovered`'s new first statement returns before any write.
  - The project arm still records no step: there is no `stepQueue` and no `record` on that path.
  - Recover stays a workspace mutation. The guard drops a reply and adds no operation class.
- **ADR-037 (the page gate): untouched.** `recover_on_page` in commands.rs is not in the diff. Its null-dataset branch still goes through `pages.admit`, and a request with a dataset still goes straight to `spawn_blocking`, as F2 says.
- **docs/08:** no budget is touched. The two report effects are O(1) setter calls.
- **docs/07 and scope:** the node was placed by ADV-2026-12-17-07 item 2. Nothing goes beyond §2, and nothing goes to `release/v0.2`.
- **Seams (the human's rule, round 4):**
  - `AdmissionPanel`→`App`: `onOpenInFlightChange` is fed `isOpenInFlight(state)`, the panel's real state.
  - `RecoveryOffer`→`App`: the same, from the offer's own `runAdmitPath` state.
  - `App`→project offer: `openInFlight`.
  - `RecoveryOffer`→`handleRecovered`: `askedFor`.
  - Each seam is written against the interface that actually exists. Each is proven end to end through the real `App` by T1 to T4, and each new prop has a product caller in `App`'s JSX.

## 2. §8, sight by sight, at HEAD

1. **Clear.** `{ fails: true }` is removed from T1. No `fails`, `skip` or `todo` is added in the diff.
2. **Clear.** The guard is the first statement of `handleRecovered`. It tests only `next === null && askedFor !== admittedDatasetRef.current`.
3. **Clear.** Six files, none of them kernel, engine, protocol, src-tauri or `capabilities/`. `kernel/tests/recovery.rs` is absent from numstat.
4. **Clear.** No string the app shows is added or changed (`RECOVER_LABEL`, `DISCARD_LABEL` and the rest are untouched). T4's assertion messages are test text.
5. **Clear.** Discard keeps `disabled={!idle}`. The start instance gets `openInFlight={false}`, so its Recover condition reduces to `!idle`. `confirmOpen` is unchanged, and nothing makes an open wait on Recover.
6. **Clear.**
   - All three props are required (none has `?`), and `App` passes each one.
   - The project instance's `onOpenInFlightChange` is `() => undefined` and writes neither `panelOpenInFlight` nor `startOfferOpenInFlight`.
7. **Clear.** The first-look and baseline-arm clauses remain, reworded only as §2.x's New words.
8. **Clear for everything I can read.**
   - `KNOWN-LIMITATIONS.md` has 4 insertions and 0 deletions: item 89's heading line, its text line, its comment line, and the blank separator line.
   - The heading and text are equal byte for byte to fences H and X of ADV-2026-12-21-15. The check is w-29-bytecheck.mjs, and w-29-bytecheck.log, quoted, reads: "heading: EQUAL (138 bytes against 138)" and "text: EQUAL (1133 bytes against 1133)", "exit=0".
   - The words of ADV-2026-12-17-07 item 3 are not landed (part 5).
   - Whether the byte check's output is recorded in the pull request body I cannot say: the body is not in my reads. The custodian or the reviewer should confirm it.
9. **Clear.**
   - No record calls a `verify-mutation` run an observation. Amendment 1 item 4 and Amendment 2 item 3 say the opposite.
   - The test comments' OBSERVED AT lines name the mutation runs (w-22 to w-27), not the check.
   - One wording note on item 89's word "rare" is in part 5. It is not a claim of the piece beyond §1: §2.y binds item 89 to the advisor's ruled words.
10. **Clear.** The guard returns silently: no `logSessionEvent`, no `dispatchConditions`.

## 3. §2 (a) to (f), and the bindings

- **(a) Holds.** `onRecovered` has a fourth parameter, `askedFor: string | null`. The project arm passes `projectDataset`, and the start arm's `onAdmitted` passes `null` (`RecoveryOffer.recover`).
- **(b) Holds.** The guard is `handleRecovered`'s first line, before `workspaceRef` is read.
  - `admittedDatasetRef` is written only by `handleAdmitted`, and first there.
  - `handleReopened` calls `handleAdmitted` before `setProjectOffer`, so in the ordinary path `askedFor === admittedDatasetRef.current`.
- **(c) Holds.** The `AdmissionPanel` prop `onOpenInFlightChange` is required. An effect on `[openInFlight, onOpenInFlightChange]` calls it, with `openInFlight = isOpenInFlight(state)`.
- **(d) Holds.** `RecoveryOffer` has two required props.
  - It reports its own state through an effect on `ownOpenInFlight`.
  - `openInFlight` is read only in the project arm and in the button condition gated by `projectDataset !== null`.
  - The early return is the first statement of the project arm. `setShown(null)` comes before the arm, as at the base.
- **(e) Holds.** `App` has two `useState` booleans. The project instance gets `openInFlight={panelOpenInFlight || startOfferOpenInFlight}`, and the start instance gets `false` with `onOpenInFlightChange={setStartOfferOpenInFlight}`.
  - `AdmissionPanel` stays mounted: `region.layers` sits in an `<aside hidden=…>` in `StudioLayout`, so it is hidden, not unmounted. Its flag therefore cannot go stale on unmount.
- **(f) Holds.** The doc comment is replaced (part 4). `RecoveryOffer.tsx`'s file comment now reads, quoted: "(`admission/AdmissionPanel.tsx`)".
- **Unchanged as ordered:** Discard, the start offer's controls, `confirmOpen` and the strings.
- **ADV-2026-12-21-09 bindings, all kept:**
  - No wait on Recover inside `confirmOpen` (item 2).
  - No log line or condition for a dropped reply (item 3).
  - Discard is unchanged (item 5).
  - `kernel/tests/recovery.rs` is not edited (item 5).
  - Nothing of the item 6 lead is in the piece.
- **ADV-2026-12-21-15 item 3, note 3:** the start offer is still rendered first. In `App`'s `region.layers` JSX, the unconditional `<RecoveryOffer projectDataset={null} …/>` comes before the conditional project instance. M6's prediction and T3's `recoverButtons()[1]` rest on that order, and both held (w-27).

## 4. The doc comment of `handleRecovered` (§2.x), clause by clause

The comment is not the human's wording.

1. "steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`)" (quoted): **holds** (the guard).
2. "a reply that lands after another open is admitted applies nothing" (quoted): **holds.** The return precedes every dispatch, `writeMark`, `issueQueryRef` and condition. T1 observes it.
3. "the offer does not enable Recover while an open is in flight (`openInFlight`)" (quoted): **holds** for the project's offer and for any open the panel or the start offer has rendered as in flight. T2 and T3 observe it.
4. The Not-covered clause, on a reply "the kernel gave after binding the project's record" (quoted span): **holds exactly.**
   - `adopt_bound` returns `Ok` with `opened: None` only after `push` sets `open.bound` and pushes the `Holder::Project` record.
   - `admitRecovered` maps that reply to `applied`.
   - `held_names` keeps the record out of `list_recoverable`, `reopened` binds a later reopen to it, and `end_session` removes it.
   - Both cases need timing inside one request round trip, so they are properly under AUTONOMY §31.
5. The first-look clause: **holds.** `reportViewportOutcome`'s resolved arm runs `ownerClear` on `viewport-refusal` for `forDataset` when that is still `admittedDatasetRef.current`.
6. The baseline-arm clause: **holds** as carried from the base (a dev-only switch).

The new prop and state doc comments (`App`'s two booleans, `AdmissionPanel.Props.onOpenInFlightChange`, and `RecoveryOffer.Props` `onRecovered`, `openInFlight` and `onOpenInFlightChange`) each hold against the code.

**Words for the custodian, for the doubled parentheses** (ADV-2026-12-21-18 item 6; not the human's wording, so the worker applies them with no re-gate and the pull request body lists them):
- OLD, byte-copied from the `handleRecovered` doc comment at HEAD, found once:
  ```text
  while an open is in flight (`openInFlight`) (the filter becomes
  ```
- NEW:
  ```text
  while an open is in flight, by its `openInFlight` prop (the filter becomes
  ```
- Clause check:
  - "its" is the offer, and `openInFlight` is a prop of `RecoveryOffer`.
  - The outer parenthesis that opens at "(the filter becomes" still closes after "unissued)", so the comment's parentheses stay balanced.
  - Nothing else changes.

## 5. Item 89 (§2.y; ADV-2026-12-21-15 item 4)

These are the advisor's words, not the human's. Fences H and X are checked clause by clause against the built code:

- **H, "can be lost when another file reaches the map during the one call … and nothing says so": holds** (T1 and K).
- **X1, a project's open can offer its changes back with Recover: holds.** Observed by `a_reopen_asks_for_its_projects_record` and by T2's setup.
- **X2, the offer does not enable Recover while another file is opening: holds.** T2 (the panel's open), T3 (the start offer's open), and T4's first assertion.
- **X3, the three cases where the offer cannot show the open in time: holds, read from the code.**
  - Started just before the click: the report is a passive effect, and a render comes between the panel's `setState` and `App`'s flag.
  - Waiting on the export ask: `runAdmitPath` awaits `confirmOpen` before its first `setState`, so `isOpenInFlight` is false while the ask stands.
  - Started after the click: the panel's controls are not gated by Recover.
  - Of the three, only the after-click case is observed (T1).
- **X4, if the file is on the map before the reply arrives, the app drops it, applies it to neither file, and nothing says so: holds for an `applied` reply** (T1: filter, not-applied mark, style, query, no step).
  - Note: the "nothing says so" part holds by the code, since the guard returns before any condition or log. T1's fixture reply carries no `check`, so the absence of R-S4 is not itself observed.
- **X5, "The project's own file is not touched, but its offered changes count as recovered: they are not offered again … and they are removed when the app is closed normally."** (quoted)
  - The first part holds: `adopt_bound` writes only the record's history (`cut`) and removes twins, never the project file.
  - The rest holds for every reply the kernel gave after binding: K, `push`, `held_names`, `reopened`, `end_session`.
  - **It is untrue in one timing-only sub-case.** Another open is admitted, and `App`'s close effect (`selectClosable` → `closeDataset`) reaches the kernel before `recover_session` binds. This can happen, for example, while `recover_session` waits on `GATE` behind a `list_recoverable`. `close_dataset` removes P from the catalog, so `adopt_bound` refuses (the catalog check, `bindable`, or `push` returning false).
  - Then `handleRecovered` is never called. `recover` hands the refusal to an offer that is no longer mounted. `admitRecovered` writes one `recover-refused` session-log line. The record is not bound, so it is offered again at P's next reopen: the outcome is better than the item says.
  - The sub-case needs timing inside one request round trip, so under AUTONOMY §31 it does not block; it is named for the source comment. By the brief and §2.y, an untrue clause goes to the advisor before the merge request. Words for the comment are below.
- **X6, refused, cancelled, or admitted after the reply → nothing is lost: holds, read from the code.** A refused or cancelled open never calls `onAdmitted`, so the ref is unchanged and the reply applies to P. T4 observes only that Recover is enabled again after a refusal, not a Recover after it.
- **X7, "has to finish opening during the one call that Recover makes" (quoted): holds.** The other open's admission must land between the click and the reply, because the offer unmounts once `projectOffer !== admitted.dataset`.
  - **"so this is rare" (quoted): cannot say.** It is an inference with no measurement behind it, and §1 excludes "how often either order is reached" (quoted, the form §1).
  - It is not untrue and does not block. It goes to the advisor as a note, and no gate drafts item words (§2.y).
- **X8, the after-click drop and the record's life are observed by test, the other orders read from the code: holds.** T1 is the after-click order and K is the record's life. They are two tests, not one end-to-end test, and the item does not claim one.

**Its comment against §2.y's list: complete.**
- ADV-2026-12-21-15 item 4, by id and path.
- The form, by path.
- T1 to T4, by full name.
- K, by name.
- `handleRecovered` (App.tsx); `StepRecorder::adopt_bound`, `StepRecorder::push` and `held_names` (kernel/src/recovery.rs); `StepRecorder::reopened` and `StepRecorder::end_session` (kernel/src/session_history.rs).
- No line number. The extra symbols it names (`RecoveryOffer`, `AdmissionPanel`) are true.

**ADV-2026-12-17-07 item 3: not landed.**
- Its heading is absent.
- Its own sentences are absent: on applying the filter and style to the other file, on the not-applied refusal, on the later save.
- Three sentences of fence X match item 3's sentences word for word: X1, X5 and the first clause of X7. They are ADV-2026-12-21-15's fence words, ruled by the advisor knowing item 3, and they are not item 3 landed.

**Words for the advisor, for item 89's comment** (appended before its closing marker; the comment is the worker's text, and the item's heading and text are unchanged):

> Not covered, AUTONOMY section 31: in the same window the reply can be a refusal. When the page's close of the project's open (the close effect over selectClosable in frontends/shell/src/App.tsx, once another open is admitted) reaches the kernel before recover_session binds the record, StepRecorder::adopt_bound in kernel/src/recovery.rs refuses (its catalog check or bindable fails, or StepRecorder::push returns false); handleRecovered is not called, RecoveryOffer's recover passes the refusal to an offer no longer shown, admitRecovered in frontends/shell/src/project/RecoveryOffer.tsx writes one recover-refused session-log line, and the record is not bound, so it is offered again at the project's next reopen in the run. The item's clause that the offered changes count as recovered holds for every reply the kernel gave after binding the record.

These are my words (paraphrase, not a quote). Each clause checked against the code:
- The close effect: `App`'s effect over `selectClosable` calls `closeDataset`.
- `close_dataset` (kernel/src/skp.rs) removes the dataset from the catalog.
- `adopt_bound` refuses on a missing catalog entry, on `!bindable`, or when `push` returns false.
- In `recover`, the project arm sends a `refused` outcome to `setShown`, and `onRecovered` is not called.
- `admitRecovered` calls `logSessionEvent("recover-refused", …)`.
- With no `push`, `held_names` does not hold the record, so `list_recoverable` at a reopen offers it.

## 6. The amendments

**Amendment 1:**
1. **Resolved.** The check exited 1 at f716a6f0, with T1 ok and T2 to T4 MISS. The quoted last line matches worker report 1 byte for byte by reading. The cause is the form's (§4 orders a comment on T1 only).
2. **Resolved.**
   - Each comment is in place: T2 names M2 and M3, T3 names M2, M4 and M6, and T4 names M2, M3 and M5.
   - Each names b76c4a0e and the right logs.
   - Each claim of red matches its log:
     - w-23: T2 at its first disabled assertion, T3 at the disabled assertion, T4 at the first disabled assertion.
     - w-24: T2 and T4 at the first disabled assertion; T3 passes.
     - w-25: T3.
     - w-26: T4 at "Recover can be clicked again after the other open is refused" (quoted), `[ true ]` against `[ false ]`.
     - w-27: T3.
   - The logs' failing line numbers (T2 at 607, T3 at 629, T4 at 646 and 650) fit the test file without the six comment lines. That places the runs at b76c4a0e.
   - "One commit with nothing else; no assertion, no product line": the test file's insertions go from 63 at f716a6f0 (report 1) to 69 at HEAD, and every other file's numstat is unchanged from report 1. Report 2 shows six comment insertions.
3. **Resolved.** T1's comment names d5ecda40 with the test text in the working tree, and w-22 shows T1 red under M1 at the filter assertion. The d5ecda40 observation itself (w-12) is not in my reads, so it rests on worker report 1.
4. **Resolved.** The check's second exit 1 is recorded by Amendment 2, and the other checks were held, per report 2.
5. **Discharged by this part.**

**Amendment 2:**
1. **Resolved.** Exit 1 at 7c650fc7 with T4 MISS, matching report 2's quoted line. The cause, the 500-character window, matches w-37-t4comment.mjs, which reads `MUTATION_WINDOW` from the script at the branch tree. The check's commit is the run's commit, 7c650fc7, and scripts/ is not in the diff.
2. **Resolved.**
   - At HEAD, T4's second comment line begins, quoted: "RECORDED MUTATION M2, M3 and M5, OBSERVED AT b76c4a0edd94f9b8edfe19245f2b756e86055f63".
   - Its sets, commit and logs are unchanged.
   - It is one line changed (report 3; consistent with the cumulative numstat).
   - w-37's measure, as reported: the nearest "mutation" is 299 characters before T4's name, within 500.
3. **Resolved by report 3:** verify-mutation 4 of 4 ok, verify-cites exit 0, test-claims exit 0, two files 29/29, then published. w-39 to w-42 are not in my reads.
4. **Discharged by this part.**

**Sight 9:** no record calls a run of the mutation check an observation.

**Round 25 item 2:** no §7 overrun (132 of 230; every file within its ceiling), so there is no class 8. There is no class 9 scope addition. No hash-pinned test span is at a branch commit.

## 7. The tests

- **What §1 may claim:**
  - §1's first claim is tested by T1: filter, not-applied line, style, query, step.
  - The second claim is tested by T2 (panel; disabled, click → `mocks.recovers` stays `[]` through Q's admission) and T3 (start offer; only the start record is asked for).
  - The third claim is tested by T4. It shows Recover enabled after a non-cancel refusal (`skp.open_project_panicked` leaves the panel `refused` with `inFlight: false`), but does not click it.
  - K is unchanged. It observes the kernel side of the loss, which is the same sequence whether the page applied or dropped the reply.
- **M1 to M6:** each reached what §4 says, per w-22 to w-27, and M5 left T1 to T3 green.
- **The declared unreached places:**
  - The early return in `recover`'s project arm cannot be reached in the shipped page either. A click handler carries the props of the render that set `disabled`, so it is a defensive line only.
  - The panel's report of `refused && inFlight` (a remediation resubmit) is reached by no row. That is true, and it is declared.

## 8. Posture and the form's statements

- **Posture (a)** docs/09: changes nothing. No capability, command, data path or file.
- **Posture (b)** data-plane admission of a consumer (ADR-019, ADR-020): changes nothing. No consumer, origin or stream; a dropped reply's `viewport_query` is simply not issued.
- **Posture (c)** the page's calls, its commands and `capabilities/`: changes nothing. The set is unchanged; only the occasions of `recover_session` and of one `viewport_query` narrow.
- **Posture (d)** reaches no integration binary. No Rust, Cargo or src-tauri file is in the diff. A release build of the shell embeds the changed page bundle, as for every page piece.
- **ADRs:** none needs a Note, an amendment or a new ADR. ADR-006's classes and ADR-037's gate stand.
- **Three rules:** hold at HEAD.
  - No operation and no button words are added; the first rule is not engaged.
  - No scroll handler is added.
  - No tool opens and no camera call is added.

## 9. Findings

1. **Correctness, non-blocking under AUTONOMY §31** (KNOWN-LIMITATIONS item 89, clause X5).
   - "count as recovered: they are not offered again" (quoted) is untrue when the page's close of P reaches the kernel before `StepRecorder::adopt_bound` binds the record. The reply is then a refusal, and the record is offered again.
   - The sub-case needs timing inside one round trip. Per the brief and §2.y, it goes to the advisor before the merge request, with the comment words in part 5. No item words are proposed.
2. **Documentation, must-fix before the merge** (`handleRecovered` doc comment): the doubled parentheses. The words are in part 4. The worker applies them with no re-gate (ADV-2026-12-21-18 item 6), and the pull request body lists them.
3. **Note to the advisor, not a finding** (item 89, X7): "so this is rare" (quoted) cannot be shown from the code or from any run, and §1 excludes frequency. These are the advisor's words, and I propose none.
4. **Evidence note, non-blocking** (T1): "nothing says so" is shown by the code, not by T1, because T1's reply has no `check`, so R-S4 could not arise. No change is asked.
5. **Architecture note, non-blocking** (`App`, the project `RecoveryOffer`): `onOpenInFlightChange={() => undefined}` is a new function each render, so that instance's report effect re-runs a no-op on every `App` render. It is harmless, and no change is asked.
6. **Leads outside my reads, for the custodian:**
   - Whether the pull request body records the byte check's output and names ADV-2026-12-21-15 by id and path.
   - Worker report 2 says its commit used `git commit -s`. I did not read the commit messages. Check them against the standing rule on addresses in commit messages.

## Files read

- D:/wt-data/n1-gate-1221/a: diff.txt (whole), numstat.txt (whole), log.txt (whole).
- D:/wt/n1-build:
  - frontends/shell/src/App.tsx: `handleAdmitted`, `handleReopened`, `handleRecovered` with its doc comment, the two booleans, `confirmOpen`, `commitFilterChange`, `applyFilterWith`, `reportViewportOutcome`, the close effect (`selectClosable`), and the `region.layers` JSX. Also a search for `admittedDatasetRef`.
  - project/RecoveryOffer.tsx: `RecoveryOffer`, `recover`, `discard` and the render. Also a search for `admitRecovered` and its log calls.
  - admission/AdmissionPanel.tsx: `isOpenInFlight`, `runAdmitPath`, `Props`, and the component's opening lines.
  - App.recover.test.tsx: T1 to T4 and its helpers.
  - layout/StudioLayout.tsx: the `region-layers` aside (departure: not in the brief's list; read to settle mount versus hidden).
  - A search for `runAdmitPath(` callers, which also listed admission/AdmissionPanel.test.ts lines as search output.
  - kernel/src/recovery.rs: `held_names`, `list_recoverable`, `reserve`, `recover_session`, `adopt_bound`, `bindable` and `push`, plus a search for `GATE`. Departure: `list_recoverable`, `reserve`, `bindable` and `GATE` are beyond the symbols named, in the same file.
  - kernel/src/session_history.rs: `reopened` and `end_session`.
  - kernel/src/skp.rs: the head of `close_dataset` (departure: not in the brief's list; read to settle the refusal sub-case).
  - kernel/tests/recovery.rs: K and the test above it.
  - frontends/shell/src-tauri/src/commands.rs: `recover_on_page` and `recover_admitted`.
- D:/wt/read-main-c92ba27c:
  - The form, whole, with Amendments 1 and 2.
  - The ADV-2026-12-21 rulings -09, -13, -15, -18 and -21, whole, and ADV-2026-12-17-07, whole.
  - Gate reports: build worker reports 1, 2 and 3, each whole with its filing note; the architect and reviewer form-gate second reads, whole. Not opened: the two first form-gate reports.
  - The docs/adr folder listing for ADR-006, -019, -020 and -037; ADR-037's headings and status, by search; ADR-006's class lines, by search. docs/01, docs/02 and docs/09 were not opened; I relied on their standing content.
- D:/wt-data/n1-build/w: w-22-m1.log and w-23-m2.log and w-24-m3.log (whole), w-25-m4.log, w-26-m5.log and w-27-m6.log (failure lines by search), w-29-bytecheck.mjs and w-29-bytecheck.log (whole), w-37-t4comment.mjs (whole). The folder listing was also read by glob.

No call was refused.

---

*Custodian's filing note (2026-12-21): the architect's build gate on N-1, whole as it arrived, its lines without the two-space indent the message frame adds (25204 bytes, sha256 414840417a58d66c01232ac2ce95bc8c9a36906aabb93d4ecffe60c160e96f88). The architect aa7d78bd166e50c34, claude-opus-5-5 alone by the facts script, Read, Grep and Glob only, its calls from 2026-12-21T09:48:25Z to 2026-12-21T09:57:03Z; no call names the main checkout. The text its part 4 gives as OLD occurs 1 time(s) in `frontends/shell/src/App.tsx` at d7872a710a723791f53d63f0b012f7ce35467396, counted by the custodian. Its untrue sub-case of clause X5, its note on clause X7 and its words for the doubled parentheses go to the advisor with the reviewer's. Its verdict is PASS WITH NOTES.*
