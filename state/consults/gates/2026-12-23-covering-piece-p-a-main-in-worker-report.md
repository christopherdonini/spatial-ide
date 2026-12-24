COVERING P-A MAIN-IN: PUBLISHED 40683dbe30d4801222e4fde617a8766f5116cd5f; main 01998015ea3e686a9807ab581f9bb39f8eb6ba09 in; conflicts engine/README.md; files against main 66 of 66; engine 0, kernel 0, data plane 0, protocol 0, shell 0, fmt 0, clippy 0; cites 0, test-claims 0; corrections 0

**The merge.** One merge commit, `git merge --no-ff --no-commit`, then a script resolution, then `git commit -s -q -F`. Parents: 8e5e6abafbd142dbfc79f4622a821dcfee20099f and 01998015ea3e686a9807ab581f9bb39f8eb6ba09. Subject: `merge: main at 01998015e into piece P-A of the covering fix`. The trailers are those of the first brief. No rebase, no stash, no fast-forward. HEAD and porcelain were as ordered before the merge, and both drives were above their floors.

Conflicts: only `engine/README.md`, one hunk. `frontends/shell/e2e/README.md` merged by itself. Against main it differs only by my earlier `skp/0.20` key-set line: `skp, dataset, bbox, bbox_crs, filter, limit, columns, unplaced_rows`.

**Resolved lines of `engine/README.md`.**
- Proposed ADRs: `- **Proposed ADRs, binding nothing:** ADR-023, ADR-036, ADR-038`
- Declared limits: `- **Declared limits:** KNOWN-LIMITATIONS 2, 3, 9, 11, 19, 20, 22, 23, 24, 25, 26, 27, 31, 33, 53, 108` (main's line, with 108, unchanged).
- Preregistrations: main's line whole, 34 entries, ending in `governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md`. After it I appended `, governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`, which makes 35 entries. A script check found every main entry kept, every entry of mine kept and none extra. The names are as printed in the file, without the code-quote marks. The two lines "measurement passes…" and "engine halves…" are equal on both sides and unchanged.
- The "Last verified at" clause and the row of the open are main's, untouched. My own row for the unplaced rows stays: the stream entry "Unplaced rows of a file, one statement, counted → …".
- No conflict marker is left. `git diff 01998015… -- engine/README.md` shows only my three additions: the stream entry, my form in the list, and ADR-038 in the proposed line.

**Step 3 comparisons.**
- Literal: main at 01998015, `protocol/skp/src/v0/mod.rs`: `pub const SKP_VERSION: &str = "skp/0.19";`. Branch, same file: `pub const SKP_VERSION: &str = "skp/0.20";`. Main's tree, excluding `state/` and `governance/`, mentions `skp/0.20` only as the unsupported-future-version row. That row sits in `protocol/skp/tests/conformance/README.md`, `fixtures/refusals-any-layer.json` and `protocol/skp/tests/fixtures.rs`, and my branch renumbers it to `skp/0.21`. So `skp/0.20` is still the next literal free.
- `git diff --name-only 01998015ea3e686a9807ab581f9bb39f8eb6ba09...HEAD`: 66 files. Compared by `comm` with my 66 files (`b47de7625..8e5e6abaf`): only in the diff, none; only in mine, none. So 66 of 66.
- Main changed 77 files since the merge base. Those in code and tests are `KNOWN-LIMITATIONS.md`, `engine/README.md`, `engine/src/error.rs`, `engine/src/geoparquet.rs`, `engine/tests/geo_metadata_declared_twice.rs`, `frontends/shell/e2e/README.md`, `frontends/shell/e2e/broken-row.mjs`, `frontends/shell/package.json`, `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`, `candidateArmSession.ts`, `streaming/tileViewportStreamManager.ts`, `kernel/tests/geo_metadata_declared_twice_skp.rs` and `kernel/tests/manual_walkthrough_fixtures.rs`. Only the two READMEs overlap my 66 files. `git diff 01998015… HEAD` over the other 75 changed paths is 0 bytes. The same command on each of the four test files is also 0 bytes: `engine/tests/geo_metadata_declared_twice.rs`, `kernel/tests/geo_metadata_declared_twice_skp.rs`, `candidateArmSession.failedTile.test.tsx` and `kernel/tests/manual_walkthrough_fixtures.rs`.
- Main's new test files hold 0 `ViewportQueryRequest {` literals and 0 `StreamPlan {` literals, so no literal lacked the member and none was corrected. No lockfile changed on main (0 files), so there was no `npm ci`.

**Runs.** All at the merge head 40683dbe3, each once, each in a shared hold. The floor line printed "/c above floor" and "/d above floor" first and last in each hold. Holds m-21, m-22 and m-23 each ended rc=0 and were released. Logs are in `D:/wt-data/pa-build-1222/w/`.

| command | exit | log | summary |
|---|---|---|---|
| `cargo test --locked -p spatial-engine` (m-21, r-97) | 0 | w-98-engine.log | 71 "test result: ok", 0 failed |
| `cargo test --locked -p spatial-kernel` | 0 | w-99-kernel.log | 80 ok, 0 failed |
| `cargo test --locked -p spatial-data-plane` | 0 | w-100-dp.log | 7 ok |
| `cargo test --locked -p spatial-skp` | 0 | w-101-skp.log | 4 ok |
| `npm run build` (shell; m-22, r-102) | 0 | w-103-shell-build.log | built |
| `npm run typecheck` | 0 | w-104-shell-typecheck.log | clean |
| `npm test` | 0 | w-105-shell-test.log | 146 files passed; 1,817 tests passed, 1 expected fail |
| `cargo fmt --all --manifest-path D:/wt/pa-build-1222/Cargo.toml -- --check` (m-23, r-106) | 0 | w-107-fmt.log | clean |
| `cargo clippy --locked -p spatial-engine -p spatial-kernel --all-targets` | 0 | w-108-clippy-ek.log | 25 warning lines at the same 15 locations as in my third report; none on my lines |
| `cargo clippy --locked -p spatial-data-plane -p spatial-skp --all-targets` | 0 | w-109-clippy-pp.log | 0 warnings |
| `node scripts/plan/verify-cites.mjs` (foreground, timeout 600000; the tool moved it to the background after 180 s and its completion notice came) | 0 | w-110-cites.log | last line: `verify:cites PASS — every rooted (in-tree) path:line reference across 6457 file(s) resolves. (339 loose reference(s) advised above.)` |
| `node scripts/plan/verify-test-claims.mjs` (foreground, timeout 600000) | 0 | w-111-testclaims.log | last line: `verify:test-claims PASS — all 1456 claimed test(s) across 411 file(s) exist or are planned, superseded or withdrawn (36 planned, 67 superseded, 17 withdrawn, advisory).` |

The exit codes of the two verify scripts were printed by the chain (`tc-rc=0` for test-claims) and read from each log's PASS line.

**Lines against the stops, at the new head against main 01998015.** Counted by my script `w-46-count.mjs`, with its base changed to main's commit (`w-112-count-main.mjs`). Its last line, as printed: `{ files: 66, tests: 3280, inline: 286, product: 545, docs: 124 }`.
- Product: 545 of 750.
- Tests with JSON fixtures counted in: 3,280 of 3,500. The figure I gave in my third report was 3,272. The same script at the pre-merge head (`w-113-count-old.mjs`, HEAD replaced by 8e5e6abaf) also prints 3,280, so the merge did not move it. I did not trace the 8-line difference from my earlier figure.
- A second count by `git diff --numstat 01998015… HEAD` gives 66 files, +3,765 and -184, 3,949 lines in all. Of these, 29 Rust and shell test files make 2,765 lines and 15 JSON fixtures make 221 lines.
- Files: 66 of 72.

**Publish.** `git -C D:/wt/pa-build-1222 push -q origin cut/covering-unplaced-rows` ran in its own call, with no output. `ls-remote origin refs/heads/cut/covering-unplaced-rows` printed `40683dbe30d4801222e4fde617a8766f5116cd5f`, the same as `git rev-parse HEAD`. Porcelain was empty (0 lines) and the floor line printed "/c above floor" and "/d above floor" at the end. No pull request was opened, and nothing of mine still runs.

**Departures.**
- I used `--no-ff --no-commit`, a script resolution and `git commit -s -q -F` (message file `w/c-09-msg.txt`, resolution script `w/w-93-resolve.mjs`), which gives one merge commit.
- My form went after main's new form at the end of the preregistrations list, since both sides had appended there.
- Corrections 0, and no `npm ci`.
- The clippy warnings are the same pre-existing set as before the merge.
- `verify-cites` was run in the foreground as ordered, but the tool moved it to the background after 180 s. Its notice reported the chain's exit, and I read the script's own PASS line from the log.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-main-in-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the report of the merge of main into the branch of piece P-A, whole, as it arrived (8148 bytes, sha256 81e77695291f61ed8ab022d3085e6aa02f4f7e06c485e467bd8edc54d98c9be3). The custodian checked by command: the head equals the remote's, the tree is clean, 66 files against main and none under capabilities/, the engine, kernel, data-plane and protocol logs hold no failed result, and the resolved lines of engine/README.md keep main's lines. After it the custodian found that the timed test takes the far quarter of the file S where the form's section 6 names the near quarter; the worker corrects that line before the timed series runs. The two build gates read the merged head whole, the resolved lines included, so no separate narrow read of this merge is made.
