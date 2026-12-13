# PR 366, the partitioned refusal: the reviewer's narrow read of the merge of main at 8cc3f984 (Amendment 6 of its form): HOLDS WITH NOTES

*Filed by the custodian. The final message of the reviewer (Opus) on the merge of main into the branch of PR 366; by the facts script its first call was at 2026-12-10T03:04:25.505Z and its last at 2026-12-10T03:08:19.118Z, on claude-opus-5-5 alone, its calls Bash 58, Read 4, SubagentHandback 1; the 29 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T03:09:03Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12770 bytes, sha256 d947a75e107830e8727f6fb20cdbd3fcaeba611816cd38091c46b8a3070d4d83). Nothing is changed. The merge holds. Its finding M-1, an untrue source comment, stops the merge request until its words land; both went to the advisor, who ruled them in ADV-2026-12-10-06. The custodian read the steps of M-1 in the code at 8cc3f984 from the place of the data to the refusal; nobody ran them.*

---

366 MAIN-IN READ (REVIEWER): HOLDS WITH NOTES. cut/partitioned-ordinal-refusal-opens-the-identity-form @ 8cc3f984febb7d562eca5c1a1f108da5f0ad1b63

The merge itself holds: it is git's own merge, the piece is whole, and KNOWN-LIMITATIONS item 20 is unchanged. **One finding, M-1, stops the merge request at this head until its words land.** It is in a source comment, the merge did not cause it, and it needs no re-gate. It also contradicts the reason the advisor gave for OPEN-3 (a), so M-2 goes to the advisor. Everything here is from reading; no build, no test, and the route in M-1 was not run.

## Findings

**M-1. Correctness, words only. Blocks the merge request until the words land; no re-gate.**
Place: `frontends/shell/src/admission/formatRefusal.ts`, the comment in `refusalGuidance`'s case for `engine.identity_ordinal_partitioned_unsupported`. These are the architect's and worker's words, not the human's.

The comment says the shell on Windows reaches this refusal "only" through the dev-only `openPath` hook, from another client, or when a bracket-named file is removed during one open. There is another route, with no timing, no dev switch and no instrumented build:
1. A project is saved with its data outside the project folder. `judge` in `kernel/src/project/resolver.rs` then gives `MachineRecordedOnly`, and this machine records the data's path.
2. A folder later stands at that path, for example because a tool rewrote `parcels.parquet` as a folder of parts.
3. The user opens the project. `data_at` in `kernel/src/project/mod.rs` takes the recorded path and replies `not_found` only when the path is missing. It does not ask whether a file is there.
4. `Projects::open_project` hands the path to `SkpHost::open_under`, and the gate in `Dataset::open_inner` refuses it with this code. `open_error_of` passes the refusal on unchanged.

- The regular-file check the form's §0 (Reach) relies on is `check_inside`. It runs only for a project-relative locator. KNOWN-LIMITATIONS item 69 already says the recorded path is opened with no check of the names on the way (paraphrase).
- The dev-only `e2eRelinkFile` hook also reaches the refusal, because a `relink` skips the resolver's check.
- `data_at` is byte-identical at 2095a7ac, 4b9fd558, 79f4380b and H, so the gap predates this merge. Both earlier build gates missed it, the reviewer's included.
- What the user is shown on this route is true (point 4).

Old (two whole lines, stand once):
```
      // The gap the operator can see: in the shell on Windows this refusal is reached only through
      // the dev-only `openPath` hook, from another client (section 0, Reach, of
```
New:
```
      // The gap the operator can see: in the shell on Windows this refusal is reached when a project is
      // opened whose data is found by the path this machine recorded and a folder is now at that path
      // (`data_at` in kernel/src/project/mod.rs does not ask what is there; this text fits), through the
      // dev-only `openPath` and `e2eRelinkFile` hooks, from another client (section 0, Reach, of
```
Clause check:
- "found by the path this machine recorded": `data_at`, after the project-relative branch.
- "does not ask what is there": its `std::fs::metadata` match separates only the `NotFound` error; every other result goes on to the open.
- "this text fits": `partitioned_source_detail` refuses a directory first, and the guidance names a folder.
- The two hooks: registered in `AdmissionPanel.tsx` only when `isInstrumentedBuild()` is true.
- The rest of the comment follows on unchanged.

Size, tried on a scratch copy: the file goes from 21 added and 9 removed to 23 and 9. The piece goes from 192 to 194 lines, under 200.

**M-2. Documentation (record). For the advisor, with M-1.**
Places: the form's §0 (Reach) and OPEN-3; ADV-2026-11-23-27 items 3 and 7.
- The form says a reopen refuses a data path that is not a regular file before any open. That holds only for a project-relative locator.
- The ruling gives two reasons for no e2e step and no operator Part: no ordinary route reaches the refusal, and K1 tests the seam (paraphrase). The first does not hold. The second does: `open_dataset` and the reopen share `open_under`, so K1 covers the engine-to-wire message for both.
- I ask for no new test. Whether OPEN-3 (a) stands, and whether the human is told, is the advisor's decision. The correction goes in the next amendment; nothing above it is edited.

## 1. The parents and the tree
Holds.
- `git rev-parse HEAD`, `git branch --show-current` and `git status --porcelain` (exit 0): H, the named branch, porcelain empty. HEAD and porcelain were the same at the end.
- `git log -1 --format=...` (exit 0): first parent 79f4380badd71679a0d28318b2f8514c7ab59bae, second 8d9a91634e0df6961277854239663838f47fc20b.
- `git merge-tree --write-tree 79f4380b 8d9a9163` (exit 0): 2bc41f5af3f57da30eaabe3e85344cf8366651d8, equal to H's tree. No conflict and no hand edit.
- `git merge-base 79f4380b 8d9a9163`: 4b9fd558d0437b3249e1bba58334a6d55074c199.

## 2. The piece is kept whole
Holds. `git diff --numstat 8d9a9163 HEAD` (exit 0) gives exactly the five files:

| File | Added | Removed |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | 8 | 7 |
| `engine/src/error.rs` | 9 | 4 |
| `frontends/shell/src/admission/formatRefusal.test.ts` | 28 | 7 |
| `frontends/shell/src/admission/formatRefusal.ts` | 21 | 9 |
| `kernel/tests/partitioned_refusal_offers_no_declaration.rs` | 99 | 0 |
| Total | 165 | 27 |

- That is 192 lines, against the ceiling of 200.
- `git diff 2095a7ac...e4116cad` against `git diff 8d9a9163 HEAD` over the five files (both exit 0): the 192 added and removed lines are identical, sha256 3e84499f32b0d185cdd884b93bca547f962c0473ccdf5c9febe1602ca6f85c46 on both sides.
- The two patches differ only in KNOWN-LIMITATIONS' blob ids and one hunk header, which moved by nine lines (`diff`, exit 1, those lines only).
- The other four files have the same blobs at e4116cad, 79f4380b and H.
- `git merge-base --is-ancestor` (exit 0 each): 2b90ed51 and 8d1fe83a, which the RECORDED MUTATION lines name, are in H. 2095a7ac is in main.
- `git diff --check 8d9a9163 HEAD`: exit 0.

## 3. KNOWN-LIMITATIONS item 20
**Item 20 is unchanged by the merge.** It is byte for byte as at 79f4380b: 2335 bytes, sha256 4b07270f1cbddde0454d3b2763cd43511985e59393796ca4c2a3bf799046c065 at both. The rest of the file is byte for byte as on main 8d9a9163. Checked with awk and sha256sum, and again by a node Buffer comparison (exit 0).

## 4. Main's code since 4b9fd558, against the piece
No conflict of assumption found.

**The shell**
- `RefusalBlock.tsx` gains `atOpen`. It withholds guidance for `engine.source_changed` and `engine.source_coverage_lost` only, so this code keeps its guidance in the panel and in the Console's `open_dataset` and `open_project` rows.
- Main's S-1b test lists this code among those that keep their guidance. It asserts only that guidance is shown, not its words, so the piece's text satisfies it.
- `AdmissionPanel.tsx`: `formFamilyForCode` and `nextFormFamily` still exist and still give no form for this code, as S2 asserts. The new `relinkOffer` gives nothing for it, because an `engine.*` refusal at a reopen takes `ENGINE_REFUSAL_NOTICE`.
- `admitDataset.ts`: the new `describeOpened` acts only after an open has returned a handle. This refusal comes before that.

**Every sentence shown for this code**
- The engine's message is true: the gate in `open_inner` is unchanged and runs before any read and before `admit_identity`.
- The guidance is true on every route but one: a bracket-named file removed during one open, which the comment already names.
- At a reopen, `ENGINE_REFUSAL_NOTICE` is added. It is not made untrue, though this refusal names no claim.
- No sentence appears twice. The message and the guidance both say "single file" and that a declaration does not help, one as the engine's fact and one as the app's. Those are the advisor's words (ADV-2026-11-23-27) and the merge does not change them.

**Engine and kernel**
- `read_parquet_file_only` and the stricter `check_names_align` both run after the gate. `hive_partitioning = 0` concerns a folder's name on a single file's path; it admits no folder.
- `kernel/src/skp.rs`, `kernel/src/lib.rs`, `engine/src/fixture.rs`, `kernel/tests/watch_support` and `protocol/skp/tests` do not change between 79f4380b and H, so K1's interfaces are what it was written against.
- `kernel/src/project/mod.rs` gains a guard for a panic while a reply is built. It does not touch this refusal.

**The old offer's words.** `git grep -n -F "or declare an identity column" HEAD` (exit 0), outside `state/`, `governance/` and `spikes/`:
- the piece's two test files, as mutation records and negative assertions;
- the wire fixture `protocol/skp/tests/data/v0-error-identity_ordinal_partitioned_unsupported.json`, left to the identity route under OPEN-2 (a).

`SKP-V0.md`'s entry for the code also still has its old text, for the same reason. No new caller, test or fixture from main holds the old message or expects a declaration to be offered.

**Invalidators**
- I1: not set off by reading. The gate is unchanged; K1 is the proof, and CI runs it.
- I2: not set off. No test outside Scope pins the old message.
- I3: not set off. `error.rs`, `formatRefusal.ts` and item 20 are identical at 4b9fd558 and 8d9a9163.
- I4: not set off. The message does not contain `generation`.

**Block-on-sight (§8), judged on the piece against main:** none of the seven is set off. `AdmissionPanel.tsx`, `RefusalBlock.tsx` and `protocol/` changed on main through other pieces, not through this one.

## 5. The posture, for the merge alone
- (a) docs/09: changes nothing. The merge adds only the piece's refusal text, guidance, tests and item 20 to main; no permission, approval or data-exposure path.
- (b) ADR-019 and ADR-020: changes nothing. No ADR file and no code they govern is in the five files.
- (c) The app's commands and capabilities: changes nothing. Against main, no file under `frontends/shell/src-tauri` and no SKP command differs.

## 6. Anything else before the merge request
- M-1's words must land, which moves the head. The checks are then read at the new head.
- M-2 goes to the advisor.
- The amendment that records this merge, this read and the checks is still owed (Amendment 6 item 2). The form's last amendment at H is Amendment 7.
- The merge must be a merge commit, not a squash (Amendment 3 item 8).
- I did not read the PR body or GitHub's checks.

## Files read (in D:/wt/partref at H unless a commit is named)
- The form: §0 to §10's heading, and Amendments 3 to 7. Amendments 1 and 2 were not read.
- Whole: the diff of the five files against main; main's diff (4b9fd558 to 8d9a9163) of `frontends/shell/src/admission`, `kernel/src/project/mod.rs` and `protocol/skp`.
- Main's diff, also: `engine/src/dataset.rs`, `index.rs` and `layout.rs`; `engine/tests/session_identity.rs` and `read_parquet_file_only_scan.rs`; `ConsolePanel.tsx`, `CommandBar.tsx`, `frontends/shell/src-tauri`, `frontends/shell/package.json` and `protocol/data-plane/Cargo.toml`.
- Main's diff, in part (long lines or output cut): `App.tsx`, `engine/README.md`, `KNOWN-LIMITATIONS.md`.
- Main's other code changes under `engine`, `kernel`, `frontends` and `protocol`: searched for this code's name, the old words, the guidance and form functions and directory checks; not read line by line.
- `engine/src/dataset.rs`: the constructors, the start of `open_inner`, `partitioned_source_detail`.
- `kernel/src/project/mod.rs`: `open_project`, `open_error_of`, `data_at`. `kernel/src/project/resolver.rs`: `Carried`, `Why`, the start of `judge`, `check_inside`.
- `kernel/src/skp.rs`: `open_dataset`, `begin_open`, part of `open_under`. `kernel/src/lib.rs`: `open_cancellable`.
- `AdmissionPanel.tsx`: the form-family functions and the component. `formatRefusal.ts`: to the axis-order case. `formatRefusal.test.ts`: the P3 and coverage-lost blocks.
- `reopenNotices.ts`: whole, long lines cut. `openProject.ts`: to the start of `reopenApply`. `commands.rs` in src-tauri: `binding_pick_file`.
- `KNOWN-LIMITATIONS.md`: items 20, 69, 70 and 73. `SKP-V0.md`: the code's entry. ADR-016: Amendment 1 item 5. `governance/PLAN.yaml`: this node.
- By search, matching lines only: ADV-2026-11-23-27, the piece's gate reports, and `state/consults/merge-checks/PR-366-79f4380badd7.md`.

Scratch, made by me and not there before: D:/wt-data/partref-nr-1210 (patches, line lists, copies of item 20, two copies of `formatRefusal.ts`). Nothing in the repository was changed.

REPORT PATH: state/consults/gates/2026-12-10-partitioned-ordinal-refusal-opens-the-identity-form-main-in-at-8cc3f984-narrow-read-reviewer.md

No call was refused.
