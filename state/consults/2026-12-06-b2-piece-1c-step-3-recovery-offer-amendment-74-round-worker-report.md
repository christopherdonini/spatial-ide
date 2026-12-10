*The worker's report on PR 370's correction round under Amendment 74 (PLAN node `b2-piece-1c-step-3-recovery-offer`): STOPPED at S-15 before any commit, its branch at 9bb5f557, nothing built or run. Its dispatch is noted at 2026-12-06T07:47:46Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T07:52:35Z (date -u, the hold note), with the harness's two-space indent removed (10452 bytes, sha256 b36342067c9b0dc2ed3a94a019bdcee36c4cc317a676c9182c2d0aef399137be); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T07:47:35.111Z to 2026-12-06T07:51:58.097Z, the model claude-sonnet-5-5 only (76 records); tool_use items Read 36, Bash 48, Grep 6, SubagentHandback 1 as the script counts them over the records; the script lists 27 entries against the main checkout: 24 Bash calls whose working folder was the main checkout (via cwd), 2 Read entries by the path of the agent definition file `.claude/agents/worker.md`, and its final message, which names the main checkout among what it did not read. No call refused. ADV-2026-12-06-31 answers its stop. It is a report, not a gate verdict.*

---

ROUND: STOPPED — S-15's harness (`frontends/shell/src/App.recover.test.tsx`) drives the baseline arm, not the arm a plain build ships; no code written, nothing committed or pushed; red at none (no commit R)

REPORT PATH: state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-round-worker-report.md

Model I observe myself running as: Sonnet 5.5, no override, no context handoff received or produced.

**Why I stopped.** The stop is the one Amendment 74 item 3 (S-15's row) and ADV-2026-12-06-27 item 9 name: "If its harness cannot, the worker stops and reports." Paraphrase of what I read:
- A plain build ships the candidate arm. `residency/residencyArm.ts` sets `DEFAULT_RESIDENCY_ARM` to `"candidate"`, and `App.tsx`'s `[admitted]` effect chooses the arm with `shouldConstructCandidateSession()`.
- `App.recover.test.tsx` calls `setResidencyArm("baseline")` in `beforeEach`. It mocks `./streaming/viewportStreamManager` (`MockViewportStreamManager`) and does not mock `./residency/candidateArmSession`.
- Its client mock's `viewportQuery` throws a plain `Error`.
- The amendment's description of the shared mock's edit covers one member only: the reply `MockViewportStreamManager.requestViewport` gives. S-15's text says "the stream manager's mock refuses that filter's request". Both describe the baseline arm.
- `App.lateResult.test.tsx` shows the one existing way to drive the candidate arm: `vi.mock("./residency/candidateArmSession", ...)` with a stand-in `startCandidateArmSession`, plus `setResidencyArm("candidate")`. The amendment does not give that mock.
- So S-15 as written would exercise the baseline arm only. I chose nothing, wrote no S-15, and made no commit R.
- Needed from the advisor, either:
  - (a) a further amendment saying S-15 drives the baseline arm (this file's harness) and the candidate arm's route is not covered, as ADV-2026-12-06-27 item 9 provides; or
  - (b) a named second mock edit: a `./residency/candidateArmSession` stand-in whose `reissueUnrestricted` consults a reply member, with `setResidencyArm("candidate")` set inside S-15.
- I made no choice between them.

**Step 1, disk and tools.**
- HEAD 9bb5f55729408e67536bf1c8e320b0ab515e67a5, branch `cut/b2-piece-1c-step-3-recovery-offer`, porcelain empty, as the brief gave. The commit 1417cf33 was already in D:/wt/recov, so no fetch.
- `df -m /c /d` before: C: 49,741 MB free, D: 67,050 MB free. At the end: C: 49,751, D: 65,284 (D: fell by about 1.7 GB with no heavy call of mine).
- `rustup toolchain list`: `stable-x86_64-pc-windows-msvc (active, default)` and `1.100.0-x86_64-pc-windows-msvc`. `.github/workflows/rust-fmt.yml` pins `toolchain: "1.100.0"`. So `cargo +1.100.0 fmt --all` was available.
- Form exported once from 1417cf33 to D:/wt-data/recov-am74/read/form.md. The five rulings and the three sources are beside it.

**Step 2, the pairs (checked, none applied).**
- Script D:/wt-data/recov-am74/r-02-slots.mjs, 3,347 bytes by `wc`, sha256 c33a4a00cdc0120501831e1ea7f51d3840f55bc18afdeaec19cdb1a636808c07. It only reads and checks; it writes a JSON to my data folder and edits no repo file.
- It took each Old and New from the ````text fences of Amendment 74, removed the fence's indent, and compared bytes and sha256 with Amendment 75 item 3. All 17 slots MATCH: L1, L2, L3, L4 (S-13), L5 (S-14), L6, L7, L8 (K-C50), L9, L10, L11, L12, L13, P1, P2, P3, R-S10.
- Second script D:/wt-data/recov-am74/r-03-check.mjs: in the branch's files at 9bb5f557, each Old of L1, L3, L4, L5, L6, L7, L8, L9, L11, P1, P2, P3 and R-S10 occurs exactly once and its New occurs 0 times. None of these files has CRLF.
- Applied: none. The script that applies them was not run, because the brief puts it after step 3.
- L2, L10, L12 and L13 are the form's own pairs; I applied none.

**Steps 3 to 9: not done.** There was no commit R, no red run, no commit C, no green, no mutation and no push. E3's observation (step 7) was not made. The porcelain is empty, HEAD is still 9bb5f557, and `git ls-remote origin refs/heads/cut/b2-piece-1c-step-3-recovery-offer` prints 9bb5f55729408e67536bf1c8e320b0ab515e67a5. I ran no heavy command.

**The counts.** Script D:/wt-data/recov-am74/r-01-count.sh runs item 6's command per group with Amendment 2 N-8's exclusions. At 9bb5f557 it gives:
- kernel product 1,607 (four-file list; 1,605 on the three-file list);
- kernel tests 1,454;
- protocol 327;
- shell product 399;
- shell tests 503 (§2.11's list) and 521 (larger count).

These equal the "Before" column of item 6 exactly. I made no edit, so the counts at commit R, at commit C and at the head are not taken. The ranges to hold for the next worker are item 6's: 1,629 to 1,636, 1,489 to 1,504, protocol 331, 401 to 411, and 567 to 582 / 585 to 600.

**For the gates (read at 9bb5f557; no code of mine yet).**
- **The plain build's arm.** The candidate arm. It is built in `frontends/shell/src/App.tsx`, the `[admitted]` effect, by `startCandidateArmSession` (`residency/candidateArmSession.ts`), after `shouldConstructCandidateSession()`. The baseline arm is the `ViewportStreamManager` construction below it.
- **E1's route, and each arm's route (paraphrase).**
  - Both arms set `issueQueryRef.current` in that effect. The baseline sets it to the effect's local `issueViewportQuery`. The candidate sets it to `(bbox, _bboxCrs, filter, options) => session.reissueUnrestricted(bbox, filter, options)`.
  - The reopen's first look (the `next !== null` arm of `handleRecovered` goes the same way, through the effect re-run) reports a refused look through `reportViewportOutcome(issueViewportQuery(null, null, activeFilterRef.current), admitted.dataset)` in the baseline arm, and through `reportViewportOutcome(session.reissueUnrestricted(null, activeFilterRef.current), admitted.dataset)` in the candidate arm. The rejected arm of `reportViewportOutcome` raises the `viewport-refusal` condition.
  - Today `handleRecovered`'s `next === null` arm calls `void applyFilterWith(step.params.filter, commit)`. That reaches `issueQueryRef.current` through `applyFilterWith`'s `requestViewport` and `applyFilter`. A refusal comes back as `{kind:"refused"}`, which `void` drops, so no condition is raised and `commit` never runs.
  - E1's route would be: `commit(filter)` at once, then `reportViewportOutcome(issueQueryRef.current(null, null, filter), <the open's dataset>)`. That is the same function each arm's first look calls, one call into `issueQueryRef` in place of the effect-local call. Not written. One thing for the gates to look at: `reportViewportOutcome` is a per-render function declaration, and `handleRecovered` is a `useCallback([handleAdmitted, applyFilterWith])`. The effect's own comment says `reportViewportOutcome` reaches only stable things.
- **C2's code, not written. Design:** a private `at_open: bool` on `Judged` in `kernel/src/recovery.rs`, set from `judge`'s own `at_open` argument. `entry` gets one arm, `Say::Offer if judged.at_open => RecoverableData::Found {}`, before the `metadata` arm. The start arm and `kernel/src/project/mod.rs` stay as they are. `list_recoverable`'s comment "Every lock is released: only now is the data's place looked at." would become one line that says a start's entries look at the place only then and an open's do not. Estimate about +5 lines of kernel product.
- **K-C49's text:** not written. It would use K-C19's harness (`scratch(TEST, "project")`; rename `data/parcels.parquet` into `moved/`; `open_project_command` with `relink` set to the new path; `list(Some(&handle))` one entry with `RecoverableData::Found {}`; `recover(&hex, Some(&handle))` with `opened` none). At 9bb5f557 the entry would be `NotFound`, the place being gone.
- **S-15's text:** not written (the stop above).
- **Comment sentence (item 4):** the comment above the recovery cases in `refusalGuidance` (`frontends/shell/src/admission/formatRefusal.ts`) is one long `//` line. The advisor's sentence can be appended to that same line with no other word changing.

**Files read, with the part read.**
- D:/wt-data/recov-am74/read/form.md (the form at 1417cf33):
  - Amendments 74 and 75, whole;
  - §2.11's counting paragraph and table;
  - Amendment 2's N-8 block;
  - §4's last bullets;
  - Amendment 32 item 5 and Amendments 62, 63, 71 (the group definitions and "Before" figures), by search and range reads.
  - The 1c form's §2.11 counting command, read at commit 0bcf5434 by `git show`.
- The rulings ADV-2026-12-06-15, -24, -25, -27 and -28 (adv-15.md to adv-28.md in the same folder), each whole.
- The architect's recommendation (src-architect-rec.md), whole.
- The reviewer's confirming read and the architect's three pairs were exported (src-reviewer-confirm.md, src-architect-pairs.md) and not read: Amendment 74 gives every pair and test text I needed.
- In D:/wt/recov:
  - `kernel/src/recovery.rs`: module doc head, `Seen` through `entry`, `folder_names`, `held_names`, `list_recoverable`, `reserve`, and the start of `discard_recoverable`;
  - `kernel/tests/recovery_crash.rs`: whole;
  - `kernel/src/project/mod.rs`: `open_project`'s doc and body, and the head of `open_project_command`;
  - `frontends/shell/src/App.tsx`:
    - the `issueQueryRef`, `commitFilterChange`, `commitActiveFilter`, `applyFilterWith`, `handleAdmitted`, `handleReopened` and `handleRecovered` ranges;
    - `viewTargetNow`, `reportViewportOutcome`;
    - the `[admitted]` effect's arm choice, baseline and candidate constructions and first looks;
  - `frontends/shell/src/App.recover.test.tsx`: whole;
  - `frontends/shell/src/App.lateResult.test.tsx`: the candidate-session mock only;
  - `frontends/shell/src/residency/residencyArm.ts`: head to `setResidencyArm`;
  - `frontends/shell/src/admission/formatRefusal.ts`: `refusalGuidance`'s recovery cases;
  - `frontends/shell/package.json`: the scripts;
  - `.github/workflows/rust-fmt.yml`: by search.
- Not read: anything in C:/dev/spatial-ide, D:/wt/sit-v02, D:/wt/v02fix, any other D:/wt folder, any transcript, temp file or background output.

Left behind: only files in D:/wt-data/recov-am74 (read/, r-01-count.sh, r-02-slots.mjs, r-02-slots.json, r-03-check.mjs). Nothing was installed or removed. The one leftover word (item 1's "four form texts" against item 9's six) was noted and used as item 9 reads; I edit none of them.

REPORT PATH: state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-round-worker-report.md

No call was refused.
