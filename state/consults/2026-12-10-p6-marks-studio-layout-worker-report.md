# The six marks of StudioLayout.tsx: the worker's report: pushed as 54e788e2, six mutations as predicted

*Filed by the custodian. The report of the worker (Sonnet) on the five-line form of the piece; by the facts script its first call was at 2026-12-10T11:38:25.021Z and its last at 2026-12-10T12:02:22.933Z, on claude-sonnet-5-5 alone, its calls Bash 64, Write 2, SubagentHandback 1; the 32 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the other calls that name the main checkout are the fetch and the worktree command its brief gives. Received before 2026-12-10T12:02:44Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5062 bytes, sha256 b1e0105ffa3987afb507f5876c3a74ccafd6db327ef6784a633cefaad9654a4e). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: at 54e788e2 the source file equals its text at the base with the mark and its space taken out six times, and the commit changes no other file but the new test. By git the commit adds 77 lines and removes 6, 83 changed lines: the first line of the report writes them as +83/-6.*

---

SIX MARKS: PUSHED 54e788e2b65e8377da7c194246bd7c6972202657; +83/-6 over 2 files; mutations as predicted: 6 of 6

Base: d05e51dd4809f3932bbbd119a6b2a4f40949359e. The numstat is StudioLayout.tsx 6/6 and StudioLayout.words.test.tsx 71/0. That is 83 changed lines against the budget of 90, and 12 of them are in the source file.

New lines in StudioLayout.tsx, byte-copied from the head (verbatim):
    <p className="inspector-empty">Nothing to show until a dataset is on the map.</p>
                {`${entry.label} (${shortcutLabel(entry.chord, platform)})`}
      {splitter("layers", "x", 1, sizes.layersWidth, "Resize Layers")}
      <section className="attention-strip" aria-label="Attention" hidden={!attentionHasItems && attentionOthers === 0}>
      {splitter("inspector", "x", -1, sizes.inspectorWidth, "Resize Inspector")}
      {splitter("activity", "y", -1, sizes.activityHeight, "Resize Activity")}

New test file: I did not paste it whole. At 71 lines, with 8 very long comment lines, it is on the branch at frontends/shell/src/layout/StudioLayout.words.test.tsx.
- It has an SPDX header and a doc comment that names the form and quotes nobody.
- The imports and NO_SLOTS are copied from StudioLayout.test.tsx.
- Its one `it` is titled "the six approved strings of the frame show without the draft mark". It mounts the real StudioLayout with NO_SLOTS and mocks nothing.
- The assertions are, in order:
  - Row 182 has a length check (the `.inspector-empty` list is not empty), then a loop of toBe over every `.inspector-empty`.
  - Row 183 is toEqual on the texts of `.top-bar-toggle`: `["Layers (Ctrl+B)", "Inspector (Ctrl+I)", "Activity (Ctrl+J)"]`.
  - Rows 184, 186 and 187 are toBe on the aria-label of `#splitter-layers`, `#splitter-inspector` and `#splitter-activity`.
  - Row 185 is toBe on the aria-label of `.attention-strip`.
  - Each message is "row N".
- The 8 dated comment lines sit above the `it`. They are the base-commit line, the red-first line, and one RECORDED MUTATION/OBSERVED line for each of M-182 to M-187. Each says it was observed on 2026-12-10 in the working tree over the base commit by its full hash.

Runs (logs are in D:/wt-data/marks6-1210/w/):
| run | rc | log | result |
|---|---|---|---|
| npm ci, bundle-viewer | 0 | w-01-ci-bv.log | |
| npm ci, shell | 0 | w-02-ci-shell.log | |
| npm run build, shell | 0 | w-03-build.log | |
| red first | 1 | w-04-red.log | "AssertionError: row 182: expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…' // Object.is equality" |
| green after the change | 0 | w-06-green.log | 1 file, 1 test passed |
| M-182 | 1 | w-07-M-182.log | "AssertionError: row 182: expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…' // Object.is equality" |
| M-183 | 1 | w-07-M-183.log | "AssertionError: row 183: expected [ …(3) ] to deeply equal [ 'Layers (Ctrl+B)', …(2) ]" |
| M-184 | 1 | w-07-M-184.log | "AssertionError: row 184: expected '[P6 placeholder] Resize Layers' to be 'Resize Layers' // Object.is equality" |
| M-185 | 1 | w-07-M-185.log | "AssertionError: row 185: expected '[P6 placeholder] Attention' to be 'Attention' // Object.is equality" |
| M-186 | 1 | w-07-M-186.log | "AssertionError: row 186: expected '[P6 placeholder] Resize Inspector' to be 'Resize Inspector' // Object.is equality" |
| M-187 | 1 | w-07-M-187.log | "AssertionError: row 187: expected '[P6 placeholder] Resize Activity' to be 'Resize Activity' // Object.is equality" |
| npm run verify (shell) | 0 | w-09-verify.log | 135 test files, 1702 tests passed |

The mutation script is w-07-mut.mjs, and its run log is w-07-mut.log. sha256 of StudioLayout.tsx before the mutations was 367aa40a31f1ee56ab998c8fa7acc5e0d0e530d9f39cadac526b4f3ff1ffccce. It matched after every one of the six restores, and it matches again at the head.

State:
- The porcelain after the push is empty.
- The push succeeded, and origin/cut/p6-marks-studio-layout is 54e788e2b65e8377da7c194246bd7c6972202657.
- I opened no pull request.
- Free disk at the start was D: 64612 MB and C: 47064 MB. At the end it was D: 64317 MB and C: 47034 MB.

Departures from the brief or the form:
- The first `df -m D: C:` failed in Git Bash, so I re-ran it as `df -m /d /c`. The start figures above come from that second call.
- The mutation script ran vitest through spawnSync with shell:true, so the log carries a Node DEP0190 deprecation warning. It has no other effect.
- The hold lines contain "&&" and "&gt;"-style redirects exactly as in the brief. I saw no other difference.
- The board of rows 182 to 187 in the test is in the form's order. I added a length check on `.inspector-empty` so the loop cannot pass with no element. The brief and the form do not name it.
- I ran no cargo, no app and no e2e. The custodian still has to run the plan scripts.

REPORT PATH: state/consults/2026-12-10-p6-marks-studio-layout-worker-report.md

Model observed: Sonnet 5.5. No override. No context handoff received or produced.

No call was refused.
