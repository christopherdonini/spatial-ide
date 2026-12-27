COVERING BRANCH, MAIN TAKEN IN: head 855c08884341aad5e675a19b2ec540d31cfdb226, parents 050e54d8a and b88cc0939; conflicts 1 files; members added 0; lines of the branch that differ 0, each explained yes; Rust 1480/0; shell 1999 of 1999; backend 131; size 102 files, 5899 added, 281 removed; published yes

**Start.** Head 050e54d8a, status empty, merge base eed70f6ab, as briefed.

**1. Merge** (`git merge --no-ff --no-commit`, exit 1 for the conflict). The one file in conflict was frontends/shell/src/canvas/tileIngest.test.ts. No product file conflicted.

**2. Resolution** (w/resolve.mjs, exit 0). The branch's block comes first, then main's, each with its own closing lines and one blank line between them. No word of either changed. I staged the file with `git add` before the checks.

**3. Files that merged by themselves.**
- canvas/limits.ts: main extends the pick-index comment and the branch adds the unplaced rows' share and its comment. Both still say what they meant.
- residency/candidateArmSession.ts: main's mark and its comments still hold beside the branch's unplaced-rows path.
- residency/candidateArmSession.viewShown.test.tsx: main's new V21 and V22 and its header lines stand beside the branch's wrapped mocks, and the suite passes.
- kernel/tests/skp_projection.rs: main's N3 test and dated note stand beside the branch's `unplaced_rows: false` in `base_request`. N3 uses `ViewportQuery::all()`, so it needs no member.

**The three points in candidateArmSession.ts. All hold.**
- Main's term is behind the look's key: line 1240 reads `tileKey === INITIAL_TILE_KEY && (outcome.overBudget || ...)`.
- `overBudget` still means that a row not held was cut for the render budget. In canvas/tileIngest.ts, lines 139 to 201, the share is applied first and raises only `overTileLimit`. A held row costs nothing in the budget verdict or in the budget trim.
- The first look is never given a share. In canvas/WorkingCanvas.tsx, line 1809, `tileVertexLimit` is set only for `UNPLACED_ROWS_TILE_KEY`, which is a different key from `INITIAL_TILE_KEY`. It is the only product place that passes a limit.

**4. Members added: none.** `tsc --noEmit` (its scope is all of src, tests included), the Rust builds and the tests needed none.

**5. Checks before the commit.**
- w/compare.mjs, exit 0: 102 files on each side, 0 lines differ. It gave the same result again on the commit.
- Conflict marks: none from this merge. The search hits one quoted example in state/consults/2026-12-07-colour-by-refill-keeps-the-view-main-in-at-df7b24a6-worker-report.md, which is equal to main's.
- `git diff --cached --check` against main: exit 0.
- Lockfiles, Cargo.toml, workflows and capabilities: no difference from main beyond the branch's own. The one name the search matched, admission/RefusalBlock.test.tsx, matched only on the letters "lock" and is the branch's own change.
- governance/ and state/: no difference from main. KNOWN-LIMITATIONS.md has the same blob hash as main's.

**Sentences naming `skp/0.22`, outside governance/ and state/.** All are history or a recorded mutation. None says the host speaks it now, so there is no finding and nothing was changed.
- protocol/skp/SKP-V0.md: lines 495, 1370, 1426 and 1440 (dated notes), line 1299 (the 0.21 entry's mechanics), lines 1303 and 1311 (the 0.22 entry), and lines 1463, 1518, 1576, 1648, 1690 and 1737 (these say the host compares against `skp/0.23` and mention 0.22 only in a list of entries).
- protocol/skp/src/v0/mod.rs: lines 177 and 179.
- protocol/skp/tests/conformance/README.md: lines 128, 132 and 134.
- protocol/skp/tests/fixtures.rs: line 1091, the recorded mutation.
- site/data/plan.json: line 19825, a node summary.

**6. Runs.** The merge changed no lockfile, so no `npm ci` ran. Two shared holds, each released, with the floors above both times.
- Shell: `npm run build` exit 0, `npx tsc --noEmit` exit 0, `npx vitest run` exit 0, with 160 files and 1999 tests passed. The whole suite ran from 2026-12-27T12:05:10Z to 12:07:24Z.
- `cargo fmt --all -- --check`: exit 0.
- `cargo test --locked --workspace --no-fail-fast`: exit 0, 1480 passed, 0 failed, 81 ignored.
- Backend `cargo test --locked`: exit 0, 131 passed, 0 failed.

**7. Record checks.** `verify-cites.mjs` passed, with 329 loose references advised. `verify-test-claims.mjs` passed, with 1515 claimed tests in 452 files. The tool moved that call to the background and I waited for its notice. The call's reported exit 1 came from my final `grep -v`, which found no other status line. Both logs end in PASS.

**8 and 9. Commit.** One merge commit, `git commit -s` with a message file, exit 0. Status was empty afterwards. Parents are 050e54d8a8960f693b1cc304b30076ab30bfe763 and b88cc0939e7b4c249d25e55308f7b49c285687fb. Against main, added plus removed is 6180.

**10. Publish.** `git push origin cut/covering-unplaced-rows`, in its own call, moved 050e54d8a to 855c08884. I did not touch the pull request.

**Departure.** While the Rust run was going, I made one empty Bash call (an `echo` to /dev/null and `true`) that did no work. That is against the rule of no call only to pass the time. It read and changed nothing.

**Self-check.**
- No new cross-module code was written.
- Each claim above rests on a log or script in D:/wt-data/pb-mainin-1227/w, or on a git command named here.
- No user-facing message was written.
- I recorded no mutation and added no test.
- Model: Sonnet 5.6, no override, no context handoff.

REPORT PATH: state/consults/gates/2026-12-27-covering-unplaced-rows-main-taken-in-after-stage-a-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
