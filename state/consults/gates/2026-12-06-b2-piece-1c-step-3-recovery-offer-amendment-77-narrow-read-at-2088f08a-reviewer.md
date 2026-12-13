*The reviewer's narrow read of that commit (node:b2-piece-1c-step-3-recovery-offer@narrow-read-reviewer, attempt 3 of the reviewer in the gate log), as Amendment 77 item 2 and ADV-2026-12-06-38 item 2 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-38-pr-370s-round-the-architects-pair-for-the-doc-comment-of-handlerecovered-taken-byte-for-byte.md`) ask: DOES NOT HOLD. The line landed is the architect's New byte for byte, and the four clauses hold against the code; its C-1 is the line's earlier clause, in a case the New does not name (a project record with two or more filter steps), not introduced by the commit. Whether AUTONOMY section 31 covers C-1, and so whether the fix is words or code, goes to the advisor before any further amendment; the reviewer does not choose. Its C-2, a note: the commits carry a Signed-off-by trailer, which `git commit -s` adds on this project's commits, as on the branch's earlier ones. By its report it read the head in the detached checkout D:/wt/recov-read and the records exported from main `32bb9120`. Filed by the custodian from the agent's final message, received before 2026-12-06T10:40:49Z (date -u, the hold note), with the harness's two-space indent removed (12071 bytes, sha256 5f97b49b77412897cb4110390a5d0a3ebb30effe494b10ed77efae64f9573aff); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T10:34:12.169Z to 2026-12-06T10:40:07.496Z, the model claude-opus-5-5 only (64 records); tool_use items Bash 80, SubagentHandback 1 as the script counts them over the records; the script lists 40 entries against the main checkout, all 40 Bash calls whose working folder was the main checkout (via cwd). No call refused.*

---

NARROW READ: DOES NOT HOLD — commit 2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5 (detached in D:/wt/recov-read, PR 370, the `b2-piece-1c-step-3-recovery-offer` branch). The commit lands Amendment 77's New byte for byte, and all four of its clauses hold against the code. But the earlier clause on the same line, "so a refused filter stands as the `viewport-refusal` condition", fails in an ordinary-use case the New does not name: a project record with two or more filter steps, on the default arm (C-1). Whether AUTONOMY §31's round-trip exemption covers that case is for the advisor.

## Check 1. The commit

Commands, each under `timeout 120`, with exit codes:
- `git -C D:/wt/recov-read diff --numstat d8bde50c… 2088f08a…` gave `1	1	frontends/shell/src/App.tsx`. rc 0.
- `git rev-parse 2088f08a…^@` gave d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe, which is the only parent. rc 0.
- `git show <rev>:frontends/shell/src/App.tsx` exported the file at both revisions. rc 0 each. `cmp` against `cat-file -p` gave rc 0, so the exported bytes are raw.
- `node check1.mjs` gave rc 0. It took Old and New from Amendment 77's two fences by script. Its output:
  - The pair equals the architect's D-1 pair: `old==D1old true new==D1new true`.
  - The New's sha256 with no newline is `3c17f628fd2a21e3edaada6963c8d81ebf4254f5548dd2c98b0cef523de8f8a1`, the hash the amendment gives.
  - At d8bde50c the Old stands once and the New nowhere. At 2088f08a the New stands once and the Old nowhere.
  - `2088f08a == d8bde50c with one replacement: true`. The sizes are 178126, 178423 and 178423.
  - Neither revision has a CR, and neither fence holds a CR or LF.
- The line that landed differs from the architect's New in no byte. Under ADV-2026-12-06-36 item 2, the architect does not read it again.

## Check 2. The four clauses, against the code at 2088f08a

What the words refer to:
- "these steps" are the project record's steps. The line's own earlier words are "`null` is a project's record, whose steps apply to the open on the map" (paraphrase of the antecedent). They cover both the filter and the style transitions in `handleRecovered`.
- "this query" is the recovered filter's query, issued by `handleRecovered` through `issueQueryRef.current(null, null, activeFilterRef.current)`.
- "the refusal" is that query's refusal, and "it" is the `viewport-refusal` condition.

**(i) Holds**, when an open is admitted inside Recover's round trip.
- `RecoveryOffer.recover` (`frontends/shell/src/project/RecoveryOffer.tsx`), in the project arm, awaits `admitRecovered` and then calls `onRecovered(null, …)`. It does not check that the offer is still mounted.
- The offer's `idle` reads only its own `busy` and `state`. `AdmissionPanel` in `App.tsx` is rendered with no reference to the offer, so a second open can be started or admitted meanwhile.
- On the host (`frontends/shell/src-tauri/src/commands.rs`, `recover_on_page`), a recover with a handle runs on `spawn_blocking` and does not take the page gate. The kernel's `GATE` (`kernel/src/recovery.rs`) is not held across opens.
- `handleRecovered` then reads `admittedDatasetRef.current` and `workspaceRef.current` (set on every render) at call time. The filter, the style and the query therefore go to the new open's view, not to the record's open.
- On the shell's side, nothing beyond that window is needed.

**(ii) Holds**, when the record's open's first look is still unanswered as the refusal lands.
- `reportViewportOutcome`'s resolved arm sends `ownerClear` for `viewport-refusal` on any resolved outcome for the same dataset. It does not do so after the session has ended. `conditionsReducer` handles `ownerClear` with `without(...)`, which removes the condition.
- On the candidate arm, the first look is `session.reissueUnrestricted(null, …)` and is reported with `admitted.dataset`. The recovery's reissue raises `untiledLookGeneration`. The first look then resolves `{kind:"superseded"}` after its own mint (`issueUntiledQuery`), which can come after the refusal.
- On the baseline arm, `issueViewportQuery` goes through `requestViewport`, and the superseded look resolves the same way.
- On the nearest antecedent, "the open's" is the record's open, the architect's interleaving 3. The clause is also true if "the open" is read as the open in (i).

**(iii) Holds.**
- `DEFAULT_RESIDENCY_ARM` is `"candidate"` (`frontends/shell/src/residency/residencyArm.ts`).
- The only product caller of `setResidencyArm` is the E2E hook registered in `App.tsx`, inside the effect that returns at once on `if (!isInstrumentedBuild()) return;`.
- `isInstrumentedBuild` returns `import.meta.env.DEV || import.meta.env.VITE_MEASURE_BUILD === "1"`. So "dev-only" also covers the measure build. Both are outside the shipped plain build, and §31 names both kinds, so this is a precision point, not a finding.

**(iv) Holds.**
- `VIEWPORT_QUERY_MIN_INTERVAL_MS = 120` (`frontends/shell/src/streaming/viewportStreamManager.ts`).
- `ViewportStreamManager.requestViewport` returns `{ kind: "throttled" }` before issuing when `nowMs - this.lastIssuedAtMs < VIEWPORT_QUERY_MIN_INTERVAL_MS`. `issueViewportQuery` passes `nowMs` undefined, so `Date.now()` is used.
- `handleRecovered` issues once and does not retry. It does not use `requestViewportWithSingleRetry`, so the query stays unissued.
- The candidate arm's `reissueUnrestricted` and `issueUntiledQuery` have no throttle: `throttled` does not occur in `candidateArmSession.ts`. So limiting this clause to the baseline arm is correct.

**The line's other clauses**, beside the new sentence:
- "the filter becomes the view's active filter", "issued through `issueQueryRef`", "reported by `reportViewportOutcome`, the route the open's first look takes" and "nothing is recorded" are true.
- "so a refused filter stands as the `viewport-refusal` condition" is not true in all ordinary use. See C-1.

## Check 3. "AUTONOMY section 31"

AUTONOMY was not read. The comment uses the section only as the label for the four cases it lists. It claims nothing more, such as that the list is complete or that any further case is exempt. Holds.

## Check 4. Nothing else in the commit

`git log -1 --format=%B 2088f08a…` gave rc 0, and `node check4.mjs` gave rc 0:
- `subject equal: true`.
- No path-and-line cite, and no "line" followed by a number. The only digits are from the node name, "Amendment 77" and the model name.
- The trailers are Co-Authored-By and Signed-off-by.
- Holds.

## Findings

**C-1. Correctness on my reading; whether §31 covers it goes to the advisor. It must be settled before the merge. Not introduced by 2088f08a: the code is d8bde50c's.**
- **The case.** `handleRecovered` issues a query inside its `for (const step of recovery.steps)` loop, once for each `filter.apply` step. Records are not collapsed: `kernel/src/session_history.rs` has `REGISTRY`'s doc, "compaction is piece 2's" (paraphrase).
- **On the default candidate arm**, with steps F1 then F2:
  - P1 is issued for F1, and P2 for F2. P2's `reissueUnrestricted` raises `untiledLookGeneration` before P1's mint returns, so P1 resolves `superseded`.
  - If F2 is refused, for example `skp.filter_unknown_column` after a relink (S-15's own refusal), P2 rejects at mint. In the kernel (`kernel/src/skp.rs`, `viewport_query_mint`), filter admission refuses before any connection lease or ticket mint.
  - The accepted P1 still builds the statement and leases an engine stream. Both run concurrently on `spawn_blocking` (`commands.rs`, `viewport_query`), and `dataPlaneAttach` is cached.
  - So P1's resolution can, and by that structure will usually, arrive after P2's rejection. `reportViewportOutcome`'s resolved arm then sends `ownerClear`, which removes F2's `viewport-refusal` condition.
  - The view keeps F2 as its active filter, with no condition shown.
- **Reach.** The operator needs no timing: a project record with two Applies, the last refused at recovery, is enough. The only race is between the reply order of two requests the app sends at once.
- **For the advisor.** Does that count as "timing inside one request round trip" under §31?
  - If it does, the fix is words only. Proposed New (mine, not the human's words), to replace the whole of Amendment 77's New, which stands as the Old:
    ```
    so a refused filter stands as the `viewport-refusal` condition; nothing is recorded. Not covered, AUTONOMY section 31: an open admitted while Recover's call is in flight can get these steps in place of the record's open, and the open's first look answered after the refusal can clear it, as can an earlier filter step's query answered after the last step's refusal; nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued).
    ```
    Clause check for the added clause: the loop issues once per step (`handleRecovered`). An earlier look resolves `superseded` (`issueUntiledQuery`, the generation check). Any resolution sends `ownerClear` (`reportViewportOutcome`).
  - If it does not, the fix changes code, so the wording rule does not apply. The fix would be to issue the query once after the loop, under the last filter. That needs its own amendment and gate. On the baseline arm it also removes the near-certain throttle of a second step's issue.
  - I do not choose between the readings.

**C-2, a note, not a finding.** The commit message carries a Signed-off-by trailer with an email address. d8bde50c and b8f62d43 carry the same trailer, so it looks like an existing pattern on the branch rather than something this commit added. I did not establish whether it was typed. Removing it would mean rewriting history, so it goes to the advisor if anything is to be done.

There are no Evidence findings and no further Documentation findings: the four clauses and check 3 hold.

## Files and scripts

My folder is D:/wt-data/recov-am77-nr, with its read and tmp folders. TMP and TEMP were set to D:/wt-data/recov-am77-nr/tmp for each node command.

Files read:
- Exported from main 32bb9120 into read/:
  - `form.md` (`governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`), Amendment 77 only.
  - `adv38.md` (the ADV-2026-12-06-38 ruling), whole.
  - `archgate.md` (the architect's Amendment 76 round gate report): section 1's "E1's route, by arm", section 2's interleavings, and D-1.
- Exported from 2088f08a into read/, by symbol:
  - `App.d8bde50c.tsx` and `App.2088f08a.tsx`: the `handleRecovered` doc comment and body, `handleAdmitted`, `reportViewportOutcome`, `issueViewportQuery`, both first looks, the `setResidencyArm` registration and its gate, `workspaceRef`, and the `RecoveryOffer` mounts.
  - `RecoveryOffer.tsx`: `recover`, `admitRecovered` and `idle`.
  - `residencyArm.ts`, whole.
  - `isInstrumentedBuild.ts`.
  - `viewportStreamManager.ts`: `VIEWPORT_QUERY_MIN_INTERVAL_MS` and `requestViewport`.
  - `candidateArmSession.ts`: the `reissueUnrestricted` type doc and body, and `issueUntiledQuery`.
- Read by `git show` at 2088f08a, not saved:
  - `frontends/shell/src/streaming/dataPlaneClient.ts`: `dataPlaneAttach`.
  - `frontends/shell/src-tauri/src/commands.rs`: `viewport_query`, `recover_session`, `recover_on_page` and `recover_admitted`.
  - `kernel/src/recovery.rs`: `GATE` and its doc.
  - `kernel/src/skp.rs`: `viewport_query`, `viewport_query_resolve` and the head of `viewport_query_mint`.
  - `kernel/src/session_history.rs`: the `REGISTRY` doc.
  - `frontends/shell/src/conditions/conditions.ts`: `conditionsReducer`.
  - `frontends/shell/src/App.recover.test.tsx`: S-15's setup.

Scripts:
- D:/wt-data/recov-am77-nr/check1.mjs
- D:/wt-data/recov-am77-nr/check4.mjs, with D:/wt-data/recov-am77-nr/tmp/msg.txt as its input.

`df -m` at the start:
- /c: 486679 blocks, 437381 used, 49299 available (90%).
- /d: 476923 blocks, 399378 used, 77546 available (84%).

No git command that writes was run, and nothing in the checkout was changed.

REPORT PATH: state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-77-narrow-read-at-2088f08a-reviewer.md

No call was refused.
