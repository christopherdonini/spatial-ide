*The architect's narrow gate on PR 370's Amendment 78 (node:b2-piece-1c-step-3-recovery-offer@narrow-gate-architect, attempt 11 of the architect in the gate log), as Amendment 78 item 5 asks: PASS WITH NOTES at `377173e7ed3e9a1adacd113b8f430f8847f6c076`. Its D-2, a test file's comment line that S-16 made untrue, is taken by ADV-2026-12-06-43 item 7 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-43-g3s-three-open-points-and-three-strings-ruled-the-shell-halfs-invalidator-4-confirmed-and-pr-370s-comment-line-taken.md`) and landed alone at `3989179e03b4406460f4de1bf0fc33467f19ca7e`; its notes 2 and 3 are leads. Read only, by its brief: the form exported from main, the diff from `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5`, the code in D:/wt/recov and its own Amendment 76 round report in a detached checkout of main. Filed by the custodian from the agent's final message, received before 2026-12-06T11:38:55Z (date -u, the hold note), with the harness's two-space indent removed (11473 bytes, sha256 6cf2bcd563c8b6d40044b900659512c250aaab879f19b8274f091711257237b4); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T11:36:25.118Z to 2026-12-06T11:38:22.179Z, the model claude-opus-5-5 only (24 records); tool_use items Grep 10, Read 18, SubagentHandback 1 as the script counts them over the records; no entry against the main checkout. No call refused.*

---

GATE: PASS WITH NOTES — cut/b2-piece-1c-step-3-recovery-offer @ 377173e7ed3e9a1adacd113b8f430f8847f6c076 (PR 370, Amendment 78 narrow gate; worker commits 7534711175989f1d3733820a3a372d5be7d5c041 and 377173e7 over 2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5). Read only.

Mapped to AUTONOMY §22: Correctness pass. Evidence pass (on the code read; the red, green and mutation runs are the reviewer's under Amendment 78 item 5). Documentation: D-2, must-fix before the merge.

## 1. Amendment 78 item 1, against the code (`frontends/shell/src/App.tsx`, `handleRecovered`)

- **Filters committed in their order, `next === null`: holds.** The `for (const step of recovery.steps)` loop skips anything that is not `filter.apply` and calls the local `commit` for each, in array order. `commit` writes `activeFilterRef.current` synchronously and dispatches the `filter.apply` transition. The loop has no await.
- **One query, after the last `filter.apply` step, under the view's filter, reported by `reportViewportOutcome`: holds.** The issue line has moved out of the loop. It reads `issueQueryRef.current` once, then calls `reportViewportOutcome(issue(null, null, activeFilterRef.current), resource)` once. Because the loop is synchronous, `activeFilterRef.current` at that point is the filter of the last `filter.apply` step, which is also the filter the view's last transition set. When that step's filter is `null` (a clear), the query goes out unfiltered, as the view then is. The route by arm is unchanged from my round gate's section 1, "E1's route, by arm".
- **No query when the record has no filter step: holds.** The new `filtered` flag is set only inside the loop after a `commit`, and the guard is `next === null && filtered && resource !== null && issue !== null`.
- **The `next !== null` arm is unchanged: holds.** The guard still starts with `next === null`, so that arm issues nothing here, as at 2088f08a. Its first look still comes from the `[admitted]` effect. Setting `filtered` and reading `issueQueryRef.current` once are both inert on this arm. `handleAdmitted`, `resource`, `apply`, the style transitions, `lastCommittedStyle` and the check notice are untouched.
- **The doc comment of `handleRecovered` is unchanged and no word of it is now untrue: holds.** The diff's only hunk in this file is the loop and the lines after it. The doc comment still carries Amendment 77's New in full. I read its clauses again against the head:
  - "its query is issued through `issueQueryRef` and reported by `reportViewportOutcome`" (paraphrase) is now true in the singular.
  - The in-flight open case is unchanged: the function still reads `admittedDatasetRef` and `workspaceRef` when it is called.
  - "the open's first look answered after the refusal can clear it" (paraphrase): the resolved arm of `reportViewportOutcome` still calls `ownerClear` on `viewport-refusal`.
  - The baseline throttle "can leave this query unissued" (paraphrase): one query can still land inside `VIEWPORT_QUERY_MIN_INTERVAL_MS` of an earlier issue (`ViewportStreamManager.requestViewport` returns `throttled`), so "can" still holds.
- The new inline comment above the issue line ("issued here once, after the last filter step", paraphrase) matches the code.

## 2. S-16, against item 2 (`frontends/shell/src/App.recover.test.tsx`)

- **It tests what item 2 describes.**
  - The test is `a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands`.
  - It sets the candidate arm inside the test (`setResidencyArm("candidate")`, as S-15 does) and reopens a project.
  - `recoverReply` has `opened: null` and two `filter.apply` steps, `zone = 'a'` and then `zone = 'b'`.
  - `mocks.reissueReply` is set to the mocked client's `SkpCallError` only after the open, so only Recover's request meets it.
  - It takes `mocks.requests.length` just before Recover and asserts three things: exactly one request after Recover; that request carries `zone = 'b'`; and `.canvas-refusal .admission-refusal-code` reads `skp.filter_unknown_column`.
- **It goes through Amendment 76 item 2's stand-in.** The request is recorded by the stand-in `reissueUnrestricted` of the `./residency/candidateArmSession` module mock, which `issueQueryRef` reaches on the candidate arm.
- **The count covers every request after Recover**, not only `handleRecovered`'s direct call. Any request an effect issued off a per-step filter transition would also fail it.
- **Its mutation is the one item 2 names.** The RECORDED MUTATION comment puts the query back inside the loop, once per `filter.apply` step, with the expected failure at the count (two where one is asserted). Under that mutation, the code at 2088f08a makes two requests (`a`, then `b`). The first assertion, `toHaveLength(1)`, fails before the others. The refusal assertion alone would not tell the two apart, because both requests are refused. So the count is the only assertion that discriminates, which matches item 3's "fails at the count of requests" (paraphrase).
- **No standing test changed.** The diff to the test file is one hunk, purely additive, after S-15. S-4 to S-6, S-14, S-15 and `beforeEach` are byte-unchanged. S-13 (`frontends/shell/src/project/RecoveryOffer.test.tsx`, `an_empty_list_with_more_shows_the_footer`) is outside the diff.
- I had the combined patch only, not each commit. That S-16's text at 75347111 equals its text at the head is the reviewer's to show.

## 3. My Amendment 76 round-gate order list

- **D-1 (the doc comment pair): closed**, by 2088f08a under Amendment 77, not by this change. The New is present at the head in `handleRecovered`'s doc comment, and this change leaves it intact. See item 1.
- **A-1 (S-15's "request read from the stand-in"): not touched.** ADV-2026-12-06-36 item 3 ruled it: S-15 gets no further assertion, and S-15 is unchanged. S-16 does read the stand-in's recorded request, but that is a different row.
- **N-1 (a second open admitted while `recover_session` is in flight): stays open.**
  - `RecoveryOffer.recover` still calls `onRecovered` after the await with no dataset check.
  - `handleRecovered` still reads `admittedDatasetRef` and `workspaceRef` at call time.
  - It is still named in the doc comment and is still a proposed node (ADV-2026-12-06-36 item 5).
- **Section 2 interleavings:**
  - **1, session end: not touched.** The one query goes the same latch route.
  - **2:** this is N-1, above.
  - **3, the reopen's first look clearing E1's refusal: stays open,** as the doc comment names it. The change removes a self-made instance of the same kind: at 2088f08a an earlier step's superseded query resolving after the last one's refusal could clear it. That instance is gone.
  - **4, an Apply during Recover's round trip: not touched.**
  - **5, the baseline 120 ms throttle: stays open,** as named in the doc comment. Its near-certain self-made instance is gone: at 2088f08a, back-to-back queries left the last filter's query `throttled` on the baseline arm.
  - **6, strict mode and two clicks: not touched.**
- **The C-1 that ADV-2026-12-06-39 ruled as code** was the reviewer's (the earlier clause of the line, with two or more filter steps), not an order of mine. None of my orders closes it. The change itself closes it: one issue site after the loop, read under `activeFilterRef.current` after the last `commit`, pinned by S-16's count and filter assertions.

## 4. Anything new

None.
- **Ordering:** every `commit` (synchronous ref write and dispatch) comes before the single issue, and the style transitions follow it, the same relative order as before.
- **Cancellation or late result:** there is one in-flight request where there were N. `reportViewportOutcome`'s `forDataset` guard is unchanged.
- **A request under a filter that is not the last:** `handleRecovered` no longer issues one, and S-16's count would catch an effect-issued one.

## 5. Posture

- (a) **docs/09: changes nothing.** The same predicate reaches the same `viewport_query` admission, with fewer requests.
- (b) **ADR-019 and ADR-020: changes nothing.** The query goes through each arm's existing issue seam, one call fewer, with no new consumer, ticket path or origin. As in my round gate, I read these ADRs by name only.
- (c) **The app's commands and capabilities (page calls): changes nothing.** No src-tauri or `capabilities/` file is in the diff, and no new page call is made.

Constitution: no breach.
- docs/01: the query stays async and supersedable, and there is no performance claim.
- ADR-006: nothing is recorded, and S-16's path asserts no `recordStep`, as S-14 and S-15 do.
- There is no new `pub` item, seam, wire field or file.

Count, not recomputed by Amendment 74 item 6's method. By raw diff lines, the product is +5/−3 and the tests +36/−0. Both are inside Amendment 78 item 4's ranges on either reading (0 to +12; +26 to +45).

## Verdict: PASS WITH NOTES

1. **D-2. Documentation, must-fix before the merge.** These are not the human's words (a test-file comment), so the worker applies them with no re-gate and the PR body lists them.
   - **The defect.** The comment above the module mock of `./residency/candidateArmSession` in `frontends/shell/src/App.recover.test.tsx` says the stand-in is for S-15 alone. S-16 now drives it too, so this change made the sentence untrue.
   - **Old** (byte-copied from the head, part of one line, verbatim):
```
The candidate-arm session boundary, for S-15 alone (the file's `beforeEach` keeps the baseline arm).
```
   - **New:**
```
The candidate-arm session boundary, for S-15 and S-16 alone (the file's `beforeEach` keeps the baseline arm).
```
   - **Clause check against the code:**
     - "for S-15 and S-16 alone": `setResidencyArm("candidate")` is called in those two tests only. Every other test runs on the baseline arm, which never constructs the candidate session.
     - "`beforeEach` keeps the baseline arm": `beforeEach` calls `setResidencyArm("baseline")`.
   - **Placement.** Amendment 78 item 2 gives S-16's text to the worker, but it does not name this comment line. Its placement (a class 9 line, or the closing amendment) is the custodian's to settle with the advisor.
2. **Red first and the mutation run are not mine to vouch for.** The reviewer's runs under Amendment 78 item 5 carry Evidence. I confirmed only that, by reading, S-16 can fail only at the count under the named mutation.
3. **N-1 and interleavings 3 to 5 stay as named.** This change narrows 3 and 5, as section 3 says, and closes neither.

Files read:
- D:/wt-data/recov-am78/read/form-78.md: Amendments 76 to 78, whole.
- D:/wt-data/recov-am78/read/c-diff-2088f08a-377173e7.patch, whole.
- D:/wt/recov/frontends/shell/src/App.tsx:
  - `handleRecovered` with its doc comment;
  - `reportViewportOutcome`;
  - the candidate arm's binding of `issueQueryRef` and its first look in the `[admitted]` effect;
  - the baseline arm's `issueViewportQuery`;
  - grep hits for `issueQueryRef` and `activeFilterRef`.
- D:/wt/recov/frontends/shell/src/App.recover.test.tsx, whole.
- D:/wt/recov/frontends/shell/src/project/RecoveryOffer.test.tsx: S-13.
- Grep hits for the throttle in `frontends/shell/src/streaming/viewportStreamManager.ts`.
- D:/wt/read-1206ae/state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-architect.md, whole.

REPORT PATH: state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-narrow-gate-architect.md
Refusals: none
