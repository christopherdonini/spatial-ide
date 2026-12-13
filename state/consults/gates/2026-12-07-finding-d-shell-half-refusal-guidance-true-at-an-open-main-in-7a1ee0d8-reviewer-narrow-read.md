# Finding D's shell half: the reviewer's narrow read of the merge-in at 7a1ee0d8, PR 397 (HOLDS, no finding)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for the read of the merge-in before PR 397's merge request, as the advisor's message of PR 363's merge asks; by the facts script its first call was at 2026-12-07T06:33:03.342Z and its last at 2026-12-07T06:34:51.429Z, on claude-opus-5-5 alone, its calls Bash 24, SubagentHandback 1; the 12 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T06:36:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8815 bytes, sha256 20aa31cf36025ca44b4c8320d9f6523c461710124613b14d705b138c6cfff24d). Nothing is changed. Gate-log row 1044.*

---

397 MAIN-IN READ (REVIEWER): HOLDS

Reviewed: cut/finding-d-shell-half-refusal-guidance-true-at-an-open @ 7a1ee0d8b14ec0ab4c5e9c9e1bd5e5a4821fc22a

FINDINGS

None. No Correctness, Evidence or Documentation finding comes from the merge-in.

- Not a finding: the merge commit's message has a Signed-off-by trailer carrying `<user>`'s name and email address. The branch's earlier commits 4e422392, c503455e, 8e90e4cd and 3e94e668 all have the same trailer, so the merge does not introduce it. I do not reproduce the address here.

POINTS 1 TO 5

1. The parents (holds).
   - `git -C D:/wt/read-397m rev-parse HEAD` printed 7a1ee0d8b14ec0ab4c5e9c9e1bd5e5a4821fc22a (rc=0).
   - `git -C D:/wt/read-397m cat-file -p 7a1ee0d8…` lists two parents: 3e94e6686c4288d7a35c3a1e59ec5e7d5398e26c first, then 844811e7c34d32065303fbdbbb7c5515d92250ab (rc=0).
   - `git merge-base 3e94e668… 844811e7…` printed 4e422392454b1c1129dddf8401797b3597d759d8 (rc=0). That commit is PR 363's head, from which PR 397 branched (per `git log --first-parent` of 3e94e668, rc=0).
   - The merge message reads "chore: merge main at 844811e7 (PR 363 merged) into finding D's shell half (PR 397)".

2. The merge brings main's changes and nothing else (holds).
   - `git diff --binary 3e94e668… 7a1ee0d8… > d_merge.patch` (rc=0).
   - `git diff --binary 3e94e668…...844811e7… > d_main.patch` (rc=0).
   - Byte comparison:
     - `sha256sum`: both files are a2de3e76cf95d7dd6f25033c4466804499e78c4c59671a8aa115b7c7b2d12be0.
     - `stat -c %s`: both are 3459324 bytes.
     - `cmp d_merge.patch d_main.patch`: rc=0, no output.
   - File counts: `git diff --name-only 3e94e668 7a1ee0d8 | wc -l` gives 225, and `git diff --name-only 4e422392 844811e7 | wc -l` gives 225. This matches the worker's count.
   - Cross-check: `git diff --name-only 844811e7 7a1ee0d8` (rc=0) lists exactly the piece's five files. The merged tree is therefore main's tree plus the piece's five files.

3. The piece's own changes are kept whole (holds).
   - `git diff --name-only 4e422392 3e94e668` (rc=0) lists five files:
     - frontends/shell/src/App.reopen.test.tsx
     - frontends/shell/src/admission/AdmissionPanel.tsx
     - frontends/shell/src/admission/RefusalBlock.test.tsx
     - frontends/shell/src/admission/RefusalBlock.tsx
     - frontends/shell/src/console/ConsolePanel.tsx
   - For each file, `git rev-parse 3e94e668:<f>` equals `git rev-parse 7a1ee0d8:<f>`: differing=0.
   - The overlap between the piece's files and main's files since the base (`comm -12`) is empty (overlap=0).

4. Main's code against the piece's code (no conflict of assumption).
   - Main's non-record changes since the base (`git diff --name-only 4e422392 844811e7 | grep -v '^state/\|^governance/'`, rc=0) are six files:
     - frontends/shell/src/App.selection.test.tsx
     - frontends/shell/src/feature/FeatureTab.test.tsx
     - frontends/shell/src/feature/FeatureTab.tsx
     - frontends/shell/src/feature/ToolSwitch.tsx
     - site/data/plan.json
     - site/index.html
   - What main changes (`git diff 4e422392 844811e7 -- frontends/`, rc=0): it removes the `[P6 placeholder]` prefix from FeatureTab's strings and updates its module comment, its two tests and ToolSwitch's two aria-labels. The FeatureTab strings are STATUS_TEXT, lastClickLine's "nothing" case, noticeText, the section aria-labels, feature-empty, feature-outside-view, feature-in-view-not-drawn and feature-scope. The ToolSwitch labels are "Map tool" and "Selection mode". Main changes no prop, export or behaviour.
   - What the piece changes (`git diff 4e422392 3e94e668`, rc=0):
     - RefusalBlock gains the optional `atOpen` prop and `SESSION_ENDED_GUIDANCE_CODES`.
     - AdmissionPanel's `RefusalBlock` render passes `atOpen`.
     - ConsolePanel's `ConsoleRow` passes `atOpen` for `open_dataset` and `open_project`.
     - Tests S-1, S-1b, S-2, S-3 and S-4 are added, with `mocks.openRefusals` in App.reopen.test.tsx.
   - The piece's five files at 7a1ee0d8 do not reference P6, FeatureTab or ToolSwitch. `git grep -e P6 -e feature -e FeatureTab -e ToolSwitch` (rc=0) has one hit only, an unrelated pre-existing comment word in AdmissionPanel.tsx's module comment ("the refusal UX *is* the feature").
   - Each string main changed was grepped across frontends at 7a1ee0d8 (rc=0 each). Every hit is in main's own files: FeatureTab.tsx, FeatureTab.test.tsx and App.selection.test.tsx. App.selection.test.tsx and App.lateResult.test.tsx also have recorded-mutation comments that quote earlier output; main did not change these, and they assert nothing.
   - No live assertion in the merged tree still expects a string main changed.
   - App.test.ts's `buildSessionEndedOwnerDetail` assertion on `[P6 placeholder]` is untouched by either side.
   - Main does not touch any file the piece depends on: RefusalBlock's call sites, `formatRefusal`, `refusalGuidance`, `testUtils/terminalShapes` (`REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL`), the `skp/client` mock surface, or the fixture protocol/skp/tests/data/v0-error-source_changed.json. Main's changed paths are only those listed above plus state/ and governance/. Both dependency files are present at 7a1ee0d8 (`git ls-tree`, rc=0).
   - `git grep "<RefusalBlock"` at 7a1ee0d8 (rc=0): the only call sites passing `atOpen` are AdmissionPanel and ConsolePanel. App.tsx's session-ended block, CommandBar, ClauseCards, FilterPanel, PublishPanel and TableTab leave it unset. This matches RefusalBlock's doc comment ("App's session-ended block and every other surface leave it unset"), and main adds no call site.

5. Anything else stopping the merge request at this head (none found).
   - Main deleted no files (`git diff --name-only --diff-filter=D 4e422392 844811e7`, rc=0, empty).
   - The merged governance/PLAN.yaml has no CR bytes (`git show 7a1ee0d8:governance/PLAN.yaml | grep -c $'\r'` printed 0, rc=1, meaning no match).
   - PLAN.yaml, site/data/plan.json and site/index.html come from main unchanged (point 2's cross-check).
   - Per the brief, the CI checks at 7a1ee0d8 are the custodian's to read. I ran no build or test.

COMMANDS (all read-only; scratch in D:/wt-data/fd-mainin-read only)

- `test -e D:/wt-data/fd-mainin-read` showed the folder absent, then `mkdir -p` made it.
- rev-parse HEAD (0); cat-file -p 7a1ee0d8 (0); merge-base (0).
- diff --binary twice to d_merge.patch and d_main.patch (0, 0); sha256sum, stat, cmp (cmp 0); diff --name-only counts (0).
- diff --name-only base..3e94e668 (0); per-file rev-parse loop (differing=0); comm overlap (empty).
- diff --stat base..3e94e668 (0); log --first-parent of 3e94e668 (0); log of 4e422392 (0); main's non-record file list (0).
- log base..844811e7 -- frontends/ site/ (0); diff base..844811e7 -- frontends/ (0); diff base..3e94e668 (0).
- grep over frontends, renderer and e2e at 7a1ee0d8 for each changed string (0 each).
- grep over the piece's files for P6, feature, FeatureTab and ToolSwitch (0); placeholder-count grep (0); log of App.test.ts over base..844811e7 (0, empty); names of scripts, .github and package files changed (0, empty).
- grep "<RefusalBlock" (0); diff --stat of site and PLAN.yaml (0); deletions (0, empty); ls-tree of the two dependency files (0).
- diff --name-only 844811e7 7a1ee0d8 (0); PLAN.yaml CR count (printed 0); show -s of the merge message (0).
- show -s trailers of 3e94e668, 8e90e4cd, c503455e and 4e422392 (0).

FILES READ (all as git objects in D:/wt/read-397m; no working-tree file was opened)

- The merge commit object 7a1ee0d8 (header and message), and the messages and trailers of the four branch commits above.
- The full diffs base..3e94e668 (the piece's five files) and base..844811e7 limited to frontends/ (the four shell files).
- Grep-hit lines only, at 7a1ee0d8, in:
  - frontends/shell/src/App.selection.test.tsx
  - frontends/shell/src/App.lateResult.test.tsx
  - frontends/shell/src/App.test.ts
  - frontends/shell/src/feature/FeatureTab.tsx
  - frontends/shell/src/feature/FeatureTab.test.tsx
  - frontends/shell/src/feature/ToolSwitch.tsx
  - frontends/shell/src/App.tsx
  - frontends/shell/src/command/CommandBar.tsx
  - frontends/shell/src/filter/ClauseCards.tsx
  - frontends/shell/src/filter/FilterPanel.tsx
  - frontends/shell/src/publish/PublishPanel.tsx
  - frontends/shell/src/table/TableTab.tsx
  - frontends/shell/src/admission/AdmissionPanel.tsx
  - frontends/shell/src/admission/RefusalBlock.test.tsx
  - frontends/shell/src/console/ConsolePanel.tsx
- governance/PLAN.yaml at 7a1ee0d8, for its CR count only.
- Scratch files written: D:/wt-data/fd-mainin-read/d_merge.patch, d_main.patch, piece_files.txt and overlap.txt.

REPORT PATH: state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-main-in-7a1ee0d8-reviewer-narrow-read.md

No call was refused.
