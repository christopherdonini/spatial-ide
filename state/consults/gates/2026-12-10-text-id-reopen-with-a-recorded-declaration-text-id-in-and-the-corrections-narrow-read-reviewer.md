# PR 369: the reviewer's narrow read at 8fc701bd: HOLDS; the merge is both sides and one resolution, the 21 pairs true, one Documentation finding

*Filed by the custodian. The report of the reviewer (Opus) on its narrow read of PR 369's two commits at 8fc701bd under ADV-2026-12-10-32 item 9; by the facts script its first call was at 2026-12-10T21:34:33.945Z and its last at 2026-12-10T21:44:21.543Z, on claude-opus-5-5 alone, its calls Bash 96, Read 18, SubagentHandback 1; the 48 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T21:45:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16247 bytes, sha256 5aa2d28f7be6728f2fbde17f64ed5a3d0909b7ca23076cfc9720da0ba63d6ffb). Nothing is changed. The facts script counts most calls twice (ledger 1210k). One of its scripts ran past the foreground limit and the harness moved it to the background; the reviewer did not read its output file and replaced it with a second script, as its report says.*

*Gate-log row 1060, PASS WITH NOTES. The custodian built its brief and its reference folder by script; the conflicted tree it compares with is the custodian's, made by git's own merge of the two parents.*

---

NARROW READ OF 8fc701bda6c60594a32f3ae8de563b89635d6185: HOLDS; the merge both sides and one resolution: yes; pairs 21 of 21 true; E-R1 runs again: yes; verdicts carry forward: no (the Correctness verdicts carry forward; the Evidence of E-R1 and M-RD8 reopens, as Amendment 15 item 5 already declares); anything neither piece does alone: no; posture: changes nothing in (a), (b), (c); findings: 1, of which before the merge: 1. Reviewed: cut/text-id-reopen-with-a-recorded-declaration @ 8fc701bda6c60594a32f3ae8de563b89635d6185

Pre-checks held. HEAD is 8fc701bd. Its parent is dd365f32, whose parents are f7770e1a and 13ef1a77. `ls-remote` prints HEAD and the porcelain was empty. The merge base of H and T is b7a3dae6. Nothing was built, run or mutated.

## 1. The merge commit is both sides plus one resolution: yes
- `git diff --name-only 742c06dd dd365f32` names `frontends/shell/e2e/README.md` and nothing else.
- README.md at dd365f32 equals `README.resolved.md` byte for byte (cmp). Both have sha256 2ed6ea35…82cd.
- The README checks (n-06, output n-07):
  - The file at dd365f32 starts with T's whole file, byte for byte (125700 B).
  - The rest is exactly the section H appended after base's last byte (3255 B). H only appended.
  - H added 14 lines and T added 22. None of them is missing at dd365f32.
  - 16 base lines are absent at dd365f32, and T itself removed all 16.
- The other files (n-03, output n-05):
  - 29 files that only H changed and 1208 that only T changed each equal their side's blob at dd365f32.
  - Of the 10 files both sides changed, 9 come out at dd365f32 byte for byte when rebuilt by `git merge-file -p` with 0 conflicts: `engine/src/dataset.rs`, `engine/src/identity.rs`, `MANUAL-WALKTHROUGH.md`, `admission-remediation.mjs`, `AdmissionPanel.test.ts`, `AdmissionPanel.tsx`, `RefusalBlock.test.tsx`, `skp/types.ts` and `SKP-V0.md`.
  - The README is the one conflict.
- **No product line at dd365f32 is held by neither parent, and no line a parent added is gone.**

## 2. The pairs: 21 of 21 true
- **By script (n-08, output n-09):**
  - At HEAD every Old is gone (1 at dd365f32, 0 at HEAD).
  - Every New stands (0 at dd365f32, 1 at HEAD), except W1 (1 at dd365f32, 2 at HEAD).
  - Applying the 21 pairs in order to dd365f32 gives HEAD byte for byte in all four files.
  - `diff --name-only dd365f32 HEAD` names the same four files as the JSON.
  - `pairs2.json` is 8784 bytes, sha256 ad620303…6bbe6f25, as Amendment 15 item 2 says.
- **W1 stands twice:** once in `stepTextid`'s doc (T's own sentence) and once in `stepTextidC1`'s doc. This is as the ruling's item 4 says.
- **The clauses against the code at HEAD.** All hold.
  - **D1:** `stepTextidC1`'s return string. Step (2) does `cpSync(first, second)` and then edits the copy. Holds.
  - **D2:** a statement of process. Holds.
  - **W1:** `attachOrLaunch` in `e2e/lib.mjs` spawns `npx tauri dev`, and the hooks register only under `isInstrumentedBuild`. Holds.
  - **S1 to S3:** `openAnotherAndWaitForClose(…, replaced = null)` takes a new row when `replaced` is null and the row whose request equals `replaced` otherwise. The S3 message is true whenever it fires. Holds.
  - **S4, the order of the Console's rows.** Holds.
    - Each Console row is recorded with a `seq` taken when its call is sent: `consoleRecorder.record` inside `call()` in `skp/client.ts`, before `invoke`.
    - `entries()` merges the two rings by `seq`. `groupConsecutiveEntries` only groups, and never reorders.
    - `admitProject` (`project/openProject.ts`) sends `describe` through `describeOpened` only after `open_project`'s reply, so the `describe` row follows its `open_project` row.
    - At (3), the step requires `e2eOpenProjectFolder(first)` to answer `engine.identity_unusable`. That answer is an `SkpCallError`, and its row is `refused`. A `question` reply would be an `ok` row, but it fails (3) first.
    - So the first `open_project` row at `ok` with `folder === first` is the click's. `save_project` also carries `folder`, but its header differs.
    - No open happens between `choose("(3)")` and S4, so the first `describe` at ok after that row is the control's.
    - `JSON.parse` reads `renderSkpRequest`'s `JSON.stringify(request, null, 2)`. The folder reaches `openProject` unchanged (`takeSlot`, then `reopenPath`).
  - **S5:** the callers are at `TEXTID'` (d) and at `TEXTID-C1` (3) and (4), as it says. Holds.
  - **R1 to R3 and X1, the scope under `.admission-panel`.** Holds.
    - `.admission-panel` is the root div of `AdmissionPanel` alone. It renders one `RefusalBlock` and is the only renderer of `RowPositionChoice` and `IdentityDeclarationForm`.
    - `<ConsolePanel/>` sits in App's `activity.console` slot, outside the panel.
    - The Console's class-A rows render `RefusalBlock` with the same classes. `ConditionView` also writes `.admission-refusal-code`, outside the panel.
    - `shownRefusal` waits up to 10 s for `code !== null` under the panel.
    - The only whole-page refusal reads left are AXISTRAP′ and OVERBOUND′, which the ruling's item 6 leaves as they are.
  - **V1 and V2:** `SKP_VERSION` is `skp/0.17` in `types.ts` and in `protocol/skp/src/v0/mod.rs`. `RefusalBlock.test.tsx` holds `skp/0.17` 5 times and `skp/0.16` 0 times. Holds.
  - **W2:** holds as a dated observation. "what it asserts did not change": the values checked (codes, `identity_source`, `column`, the owner line, no choice) are unchanged. Only harness waits were added. The item-11 addendum judges this formally.
  - **W3:** `TEXTID-C1` (1) calls `e2eSaveProjectToFolder(first)`. Holds.
  - **W4 and W5:** match the code at (3), (4) and `shownRefusal`. Holds.
  - **W6:** a reference only. Holds.
  - **The rest of the README section,** read clause by clause against the corrected step, holds, including "after `TEXTID'` and before `DUPKEY'`" (the run list in `main`).

## 3. `admit_identity` as merged
Every product site that builds `EngineError::IdentityUnusable` carries `identity_source: source.as_envelope_value()`. The field is a non-optional `String` (`engine/src/error.rs`), so the compiler enforces it. The five sites:
- In `admit_identity` (`engine/src/dataset.rs`):
  - the "no such column" arm, which is declared-only;
  - the not-addressable arm;
  - the negative-value arm;
  - the duplicate arm.
- `identity::admit_column_type`, which takes `&source`.

The kernel passes the field on in `kernel/src/skp.rs`, in `error_of`'s `identity_unusable` arm (read by search).

T's file-only read is the scan SQL through `read_parquet_file_only`, in a separate hunk. T adds no construction site and no caller of `admit_column_type`.

The two paths, judged against the functions' own docs (I did not read either form's §2):
- **The choice's path:** declared, then refused by name; no `id`, then refused by name. Otherwise the native path runs with `None`, so a refusal carries `file:id`, and `set_aside_outcome` turns any `IdentityUnusable` into the session tier.
- **The declared path:** `IdSource::Mapped` gives `mapped:<column>`. `rowPositionOffer` offers the choice only for `file:id`.

## 4. The inference of ADV-2026-12-10-32 item 1 holds at HEAD
- **`open_project` rows** come from `openProject` in `skp/client.ts`, called only by `admitProject`.
- **`describe` rows** come from `describe` (as `describeDataset`), called through `describeOpened`, which `admitDataset` and `admitProject` call after their open replies.
- **`close_dataset` rows** come from `closeDataset`: in App's `selectClosable` effect, and in `describeOpened` on failure.
- `describe` and `closeDataset` both send `{ skp, dataset }` in that order, so one open's two rows have the same request text.
- The order is the order the calls were sent (`seq`).

## 5. Amendment 12 item 4: E-R1 runs again
From f7770e1a to HEAD, lines E-R1 executes changed: `openAnotherAndWaitForClose` (S1 to S3), `stepTextidC1` (S4, R1 to R3), `stepTextid`'s `choose`, and `stepConflict` (X1). Product files it crosses also changed: `AdmissionPanel.tsx`, `RefusalBlock.tsx` (`atOpen`), `console/ConsolePanel.tsx`, and `engine/src/dataset.rs` (the scan SQL). E-R1 and M-RD8 run again at the port, as Amendment 15 item 5 declares.

## 6. The rule of 2026-10-05 (AUTONOMY §22, the carry-forward sentence)
**The merge (dd365f32).**
- The Correctness verdicts of both C1 build gates carry forward: the architect's PASS WITH NOTES at f7770e1a (Amendment 12) and the reviewer's (Amendment 14). By semantic check, every C1 hunk is unchanged, and T's lines in the shared files are separate hunks that touch neither `rowPositionOffer` nor any identity refusal site.
- Both gates' Evidence verdicts for E-R1 and M-RD8 reopen, because source on the run's path changed (section 5).
- Text-id's own gates are not reopened: its head does not move.

**The correction (8fc701bd).**
- No product line changed, so Correctness carries forward.
- The Evidence for `TEXTID-C1` reopens, because test code changed after the last verdict. It is re-made by the item-10 run and the item-11 addendum, which also covers X1 in `CONFLICT′`.
- V1 and V2 change test data, which reopens that Evidence narrowly. By the worker's report it was re-made by the protocol tests and by `RefusalBlock.test.tsx` with its mutation; I did not run either.
- D2 and W1 to W6 are words: Documentation, with no re-gate.

## 7. Posture
| | (a) docs/09 | (b) the data plane's admission (ADR-019, ADR-020) | (c) what the page may call |
|---|---|---|---|
| The merge | changes nothing | changes nothing | changes nothing |
| The correction | changes nothing | changes nothing | changes nothing |

- **Basis for the merge:**
  - docs/09 read whole.
  - The merge adds no line that neither side holds.
  - The posture-bearing files it brings in are byte-identical to `origin/main` (9cee0acb), so they are main's: `src-tauri/src/commands.rs`, `src-tauri/src/publish.rs`, `kernel/src/permission/audit/{log,normalize,reader}.rs`, `streaming/tileViewportStreamManager.ts` and `kernel/src/bin/publish-bundle.rs`.
  - `capabilities/default.json` is unchanged from b7a3dae6 to HEAD.
  - C1's own 39 files over T include no src-tauri, capability, data-plane or streaming file.
- **Basis for the correction:** it touches e2e test code, one vitest literal set, one conformance row and README words.
- **Reading limit for (b):** I read only ADR-019's status and context, not ADR-020's body. The answer rests on the absence of any data-plane, ticket or origin change in either commit.

## 8. Does the merged code do anything neither piece does alone? No
- T's new shell behaviour stays outside C1's paths: `atOpen` withholds only the two session-ended codes, and `fromOffer` keeps the identity form for codes that start no form family.
- `refusalGuidance` has no `engine.identity_unusable` case.
- T does not touch `rowPositionOffer`.
- C1's `identity_source` gates only the offer.

No addendum is owed under the ruling's item 9, last bullet.

## 9. The wire version: yes
- `SKP_VERSION` is `skp/0.17` in both places.
- Every request literal outside `docs/`, `state/`, `governance/` and `site/` is at 0.17 (100 hits), except:
  - the made-up `skp/0.3` in `consoleViewModel.test.ts` and `recorder.test.ts`;
  - the old-version rows 0.1, 0.2 and 0.3 and the future row 0.18 in `refusals-any-layer.json`.
- All 40 remaining `skp/0.16` or `skp_0_16` hits are history: "from `skp/0.16`" notes, spec labels, SKP-V0's 0.16 entry, the conformance README's renumbering note, and the mutation notes in `fixtures.rs`.

## 10. The size
- origin/main...HEAD (merge base dd201a86; T is not on main): 88 files changed, 3210 insertions(+), 240 deletions(-).
- 13ef1a77 to HEAD: 39 files changed, 824 insertions(+), 138 deletions(-).

## Findings
**1. Documentation.** In `form.md`, Amendment 15 item 6 begins "After the run:" and then puts the reviewer's narrow read before the addendum.
- **What goes wrong:** that places the narrow read after the tester's port run. The ruling's items 9 and 10 put the narrow read first, and this read is what sends C1 to the run.
- **Input:** none. It is a record line, and the code is unaffected.
- **Fix:** before the merge, words only, not the human's wording, so the custodian applies it with no re-gate. The form is append-only, so there is no in-place pair. Append in the closing amendment:
  - New: `Amendment 15 item 6, corrected: the narrow read of both commits came before the run, as the ruling's items 9 and 10 order it; the addendum of item 11 follows the run.`

No Correctness or Evidence finding.

## Where my answers differ from the worker's report (opened after n-11 recorded my answers)
- **S4:** the worker's row rests on equal request texts and recorder order. It does not show that the first `open_project` at ok for `first` is the click's, which needs (3)'s first call to be refused. I confirmed that part.
- **D1, D2, S5, W1 to W6:** the worker calls these "nothing to check against code". I checked D1, W1, W3, W4, W5 and S5 against the code, and all hold.
- **The worker's tree 1748f7c9** is dd365f32's tree, which I confirmed. Its "742c06dd" is the conflicted merge tree, as the brief says.
- **The trailers:** both commits carry a `Signed-off-by` trailer with <user>'s email, which the worker discloses (git's `-s`). Any record that quotes the trailers should withhold the email.
- No other difference.

## End state, files read, departures
- **End state:** HEAD 8fc701bda6c60594a32f3ae8de563b89635d6185, equal to the origin branch. Porcelain empty.
- **Inputs, read:**
  - whole: `adv-32.md`, `confirming-read-f7770e1a.md`, `pairs2.json`, `autonomy-22.md`, `last/worker-report.md` (after my answers);
  - in part: `form.md` (headings by grep; from the tail of Amendment 10 through Amendment 15, whole), `arch-run-part-f7770e1a.md` (headings and section 4);
  - by script only: `README.resolved.md` (compared, not read).
- **At HEAD, read:**
  - `admission-remediation.mjs`: header; helpers through `openAnotherAndWaitForClose`; `stepTextid` from its doc; `stepTextidC1`; `stepConflict`; the run list and refusal selectors by grep.
  - The e2e README's section.
  - Shell: `skp/client.ts` (to `cancel`, then `closeDataset` and `openProject`); `recorder.ts` (ring and merge); `ConsolePanel.tsx` (row rendering); `render.ts` and `consoleViewModel.ts` by grep; `openProject.ts` (head and `admitProject`); `admitDataset.ts` (`admitDataset`, `describeOpened`); App's close effect; `AdmissionPanel.tsx` (`takeSlot`, `handleProjectPick`, the e2e hooks, the panel's JSX by grep); `RefusalBlock.tsx` whole; T's `formatRefusal.ts` diff in part.
  - Engine and kernel: `dataset.rs` (`admit_identity`, `set_aside_outcome`); `identity.rs` (`admit_column_type`); `error.rs` (the `IdentityUnusable` variant); `kernel/src/skp.rs` by grep.
  - Docs and config: docs/09 whole; ADR-019's first 40 lines; `capabilities/default.json` whole; `e2e/lib.mjs` by grep.
- **Not read:** form sections 1, 2, 4 and 9; text-id's form; ADR-020's body; the other sections of the architect's run part; T's whole diff.
- **Departures:**
  - **A script went to the background.** My first merge script, n-02, ran over its 120 s foreground limit and the harness moved it to the background. It was read-only (git rev-parse, cat-file, merge-file). I did not read its output file. It ended with exit 0. I replaced it with n-03, which ran in the foreground.
  - **Overwritten scratch files:** n-02 and n-03 overwrote their own scratch blob files h, b and t inside `n-01-blobs` and `n-04-blobs`.
  - **TMP and TEMP** were set only for n-02 and n-03; the other scripts wrote no temp file.
  - **Commands outside the brief's list, all read-only:** `git fetch --dry-run` (printed nothing), `git merge-file -p` (to stdout), and `git ls-tree`, `cat-file`, `ls-remote`, `merge-base`.
  - **Files written,** all in D:/wt-data/c1-nr-1210/rv: n-01-blobs/, n-02-merge.mjs, n-03-merge.mjs, n-04-blobs/, n-05-merge-out.txt, n-06-readme.mjs, n-07-readme-out.txt, n-08-pairs.mjs, n-09-pairs-out.txt, n-10-arm-head.mjs (a copy of the file at HEAD), and n-11-my-answers-before-worker-report.txt.

REPORT PATH: state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-text-id-in-and-the-corrections-narrow-read-reviewer.md

No call was refused.
