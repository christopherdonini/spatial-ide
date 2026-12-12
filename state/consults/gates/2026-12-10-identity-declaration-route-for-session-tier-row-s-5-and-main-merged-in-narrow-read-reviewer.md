# The identity route: the narrow read of the commit of Amendment 22 and of main merged in, at abd8fd4d, by the reviewer: it holds, two findings on comment words, no gate verdict

*Filed by the custodian. The narrow read by the reviewer (Opus) that Amendment 22 item 7 asks for; it is no gate verdict; by the facts script its first call was at 2026-12-10T10:35:20.858Z and its last at 2026-12-10T10:44:57.437Z, on claude-opus-5-5 alone, its calls Bash 130, SubagentHandback 1; the 65 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T10:45:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18724 bytes, sha256 ca62411b320baa14b73973a04b084541d9db3d84c1f8df2bb08f181c14a06031). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: the three mutation logs hold the failing lines that the report gives, and each Old of the two findings stands once at abd8fd4d. The advisor ruled on the findings (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-19-identity-route-two-comment-pairs-a-45th-file-and-the-order-to-the-merge.md`).*

---

NARROW READ OF abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29: HOLDS; mutations as predicted: 3 of 3; posture: changes nothing in (a), (b), (c); findings: 2, of which before the merge: 2

Reviewed: `cut/identity-declaration-route-for-session-tier @ abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29`

By verdict: Correctness 0, Evidence 0, Documentation 2. Both findings are comment words. Neither fails this read or needs a re-gate.

"By reading" below means I read the code and did not see it happen in the app.

## 1. The commit 05da6e57 against Amendment 22, items 3 to 5: HOLDS

**Clause by clause**

| Clause | Symbol | Answer |
|---|---|---|
| The condition is `resume` held plus a declaration in the options, and no other | `fromOffer` and `priorFamily`, refused arm of `runAdmitPath` | HOLDS |
| `formFamilyForCode` and `nextFormFamily` unchanged | same hash at 50a6b0f5 and HEAD | HOLDS |
| The reopen line unchanged | the `options.reopen !== undefined ? null : nextFormFamily(...)` expression | HOLDS |
| The four pairs, byte for byte | `KNOWN-LIMITATIONS.md` (2), `AdmissionPanel.tsx` (2) | HOLDS: each Old goes from 1 to 0, each New from 0 to 1 |
| Nothing else | numstat | HOLDS: three files. `AdmissionPanel.tsx` 5/3, `AdmissionPanel.test.ts` 41/0, `KNOWN-LIMITATIONS.md` 2/2, all within item 5's figures |

`KNOWN-LIMITATIONS.md` at 50a6b0f5 plus its two pairs equals the commit's file. `AdmissionPanel.tsx` differs from base plus pairs by three new lines (comment, `fromOffer`, `priorFamily`) and one removed line.

**Ways into `runAdmitPath`**
- the offer's submit
- `handlePick`, with empty options
- the two forms of a refused state, which stays `refused`
- `reopenPath`, which never carries an identity
- the dev-only `openPath` hook

**Can the condition be true for a run that is not a declaration from the offer?** Two cases, neither blocking:
- The dev-only hook opens the same path with an identity while the offer stands.
- Opens overlap, and a late refusal of another run that carries an identity lands on an `opening` that holds `resume`. The refused arm has no `cancelKey` check, and had none before this piece. The form then shown is for the refused run's own path and options, so it is harmless.

**Can a declaration from the offer miss the condition?** Only when a second open overtakes it.
- The native pickers set no parent window in the code. By reading, a picker left open before the declaration could return a file while the declaration runs.
- The late refusal then shows no form. I name the case; it does not block.

**Does the form work afterwards?** Yes, by reading:
- Its submit sends the same path with the run's options and the new identity, so a CRS assertion is kept.
- A second `engine.query` keeps the form, and the typed text then survives.
- A later `engine.identity_unusable` brings the column list back.

**What the user loses against the offer**
- the candidate list, as ruled
- on the first refusal, what they had picked or typed, because another form instance mounts blank
- the offer's own first line

The free-text field stays. Its hint still speaks of columns "listed above" with no list there, as it does for any empty list.

## 2. Row S-5: HOLDS

- **The three cases** assert what the table says, all with `engine.query` through stub deps:
  - (i) refused, identity family, and options that hold the assertion and the declaration
  - (ii) `opening` with `resume` while in flight, then refused with a null family
  - (iii) from idle, refused with a null family
- There is no sleep, retry, longer timeout or skip.
- **S-4 is unchanged.** The commit removes no line from the test file.

**Mutations.** Each was applied alone and run against the one test by exact name. Each run gave exit 1, with 1 failed and 40 skipped.

| Mutation | Failing line, verbatim | Reached and passed | Not reached |
|---|---|---|---|
| M-S5a, condition removed | `AssertionError: (i) family: expected null to be 'identity' // Object.is equality` | (i)'s state kind | (i)'s options, (ii), (iii) |
| M-S5b, declaration clause removed | `AssertionError: (ii) family: expected 'identity' to be null` | (i) | (iii) |
| M-S5c, `resume` clause removed | `AssertionError: (iii) family: expected 'identity' to be null` | (i), (ii) | nothing after it |

My M-S5a removed the arm that uses `fromOffer` and left the const unused, which behaves the same as removing the whole condition. No run of the real app shows such a refusal; the stub does.

## 3. The new sentences of KNOWN-LIMITATIONS item 3: HOLD

| The next open | File stays on the map | Offer gone | Opening the file again brings the offer back |
|---|---|---|---|
| Another file, refused | yes | yes | yes |
| Another file, cancelled | yes | yes | yes |
| Another file, reopen's question | cannot occur | | |
| Another file, data not found | cannot occur | | |
| Project, refused | yes | yes | yes |
| Project, cancelled | yes | yes | yes |
| Project, question | yes | yes | yes |
| Project, data not found | yes | yes | yes |

All by reading.
- **Cannot occur:** `admitDataset` returns only admitted or refused.
- **The file stays** because `App.tsx` changes its admitted dataset, and closes the old one, only after an admission. The kernel's `open_project` and `open_under` touch no other dataset.
- **The offer goes** because `resume` is held only for the same path.
- **"Brings the offer back"** assumes the file still opens on the session tier. A file opened under a CRS assertion must be asserted again first.
- **"The offer stands until the next open" holds.** A dismissed picker leaves the offer. A cancelled open of the same file gives it back.

**One case outside the eight, for the advisor; not reworded.**
- If an export run stands and the user chooses Keep exporting, `confirmOpen` is false and `runAdmitPath` returns before its first `setState`. The file stays, and so does the offer.
- I read the sentence as holding, because that open never starts. If a dropped open counts as an open that ends without opening a file, "without the offer" is not true there.
- The window is small. A session-tier file cannot be published, so the run must be at its destination dialog, in its short prepare, or left over from an earlier dataset.

## 4. The three comments

- **Doc of `resume` in `State`:** HOLDS, every clause.
- **Comment in the cancelled arm:** HOLDS. The arm is guarded by `cancelKey`.
- **Comment of the condition:** it names `engine.query` and does not say anybody has seen such a refusal. One clause is too wide; see F-1.

## 5. The merge

- **Tree:** `git merge-tree --write-tree` of the two parents gives 9ddf6ad2914248690cbd1d0791f16e0fe27d28d1, exit 0, equal to HEAD's tree. Nothing was added by hand.
- **Per-file diffs:** the piece's patch is the same before and after the merge, apart from index lines and hunk positions: 44 files. Git gives four merge bases, so I compared against a merged base of e9bd2483 and d6c2daf6.
- **Files that both sides changed, against that base: six.** All are sound.

| File | The piece | Main |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | item 3 and its comment | item 85 new, item 67 rewritten; no item number stands twice |
| `MANUAL-WALKTHROUGH.md` | Part AG, rows I4 and I8 | rows AF2 and AF3a; one Part AG |
| `e2e/README.md` | the `DECLARE-SESSION'` entry | the store section and others |
| `App.tsx` | the `datasetOnMap` prop | the not-applied mark; a declaration's admission goes through `handleAdmitted`, which ends it |
| `AdmissionPanel.tsx` | the route | the `atOpen` prop, which is right for a refused declaration too |
| `RefusalBlock.test.tsx` | 0.15 on two lines | three new tests |

- **Admission code from main:** `kernel/src/skp.rs` is unchanged by main since 50a6b0f5. `engine/src/dataset.rs` now reads a file with hive partitioning off, so the candidate list no longer holds a `k=v` folder's column. The piece still does what its form says.
- **The comment in `refusalGuidance`** (`formatRefusal.ts`, the partitioned case): it holds only in the sense that this code starts no form.
  - With `fromOffer`, a declaration from the offer refused with this code now keeps the identity form. On main, a form's submit after a refusal already did the same through `nextFormFamily`.
  - **Reach, by reading:** a session-tier file whose name holds `[`, `]`, `{` or `}` is moved or deleted after it opened, or a folder now stands at the file's path. The user then declares from the offer. Any time can pass between the two, so the comment's "timing inside one open" does not cover it.
  - **The user sees** the code, the engine's message, guidance that declaring a column does not help, and the declaration form under it.
  - **I would change the words, not the code.** The guidance stays true, the form does no harm, and `nextFormFamily` is ruled unchanged. See F-2.
- **Wire version:** every place that must name 0.15 does, and the future-version fixture names 0.16. The three lines from main in `RefusalBlock.test.tsx` that write `skp/0.14` are harmless: they feed a recorder that compares no version.
- **E-1 suite file (`e2e/admission-remediation.mjs`) unchanged since 50a6b0f5: YES.**
- **The offer's code unchanged since 50a6b0f5: YES.** That covers `identityDeclarationOffer`, `declarationOptions`, the offer's render block and submit, `IdentityDeclarationForm.tsx`, `candidateColumns.ts`, `identityDeclarationState.ts` and `admitDataset.ts`. The M-E1 anchor stands.
- **Changed around them:** `runAdmitPath`'s refused arm, and main's `e2e/lib.mjs`, which the suite imports. A launch now gets a scratch store. Attaching to a running app is refused unless its own-store switch or a starter store is given.

## 6. The runs at HEAD

Each ran once, with the porcelain empty.

| Run | Exit | Result | Log |
|---|---|---|---|
| Host tests, `cargo test` on `frontends/shell/src-tauri/Cargo.toml`, target D:/wt-targets/idr | 0 | 82 and 2 passed, 0 failed, 0 ignored | n-01-host.log |
| `tsc --noEmit` | 0 | empty log | n-09-tsc.log |
| `vitest run`, whole suite | 0 | 1707 of 1707 passed | n-11-vitest.log |

I did not run the engine, kernel and SKP suites. The worker's log w-15-cargo-a.log shows 127 result lines, 1127 passed, 0 failed, 68 ignored, RC=0. I summed these from the log and they match its report.

## 7. The posture at HEAD against 7214196d

- (a) The security model of docs/09: the piece changes nothing.
- (b) ADR-019 and ADR-020: the piece changes nothing. It touches no file under `protocol/data-plane` or `kernel/src/permission`, and no ticket, token or origin rule.
- (c) What the page may call: the piece changes nothing. It touches no file under `frontends/shell/src-tauri`; the route uses the existing `open_dataset`.

These answers agree with the two build gates at 7fa66a68 and with the narrow read of 50a6b0f5 (the form's Amendment 20 and the reports it cites).

## 8. Section 7's count

`7214196d...HEAD`: **912 added, 181 removed, 1093 lines, 44 files.** Against 1048 (868 and 180) that is 44 more added and 1 more removed: 41 test lines, 3 new product lines and 1 removed product line. The four word pairs replace lines the piece had already changed, so they add nothing.

## Findings

**F-1. Documentation, words only, before the merge.**
- **Place:** `frontends/shell/src/admission/AdmissionPanel.tsx`, the condition's comment in the refused arm of `runAdmitPath`. It is a worker's comment, not the human's wording.
- **What is wrong:** it says a code that starts no family of its own keeps the identity form. `engine.crs_assertion_conflict` starts no family, and `nextFormFamily` always returns null for it.
- **Input:** a file opened under a CRS assertion is replaced by one that declares a CRS, and is then declared from the offer.
- **Old** (stands once at HEAD):
```
keeps the identity form: it is how the user declares again.
```
- **New:**
```
keeps the identity form: it is how the user declares again. One such code does not: `engine.crs_assertion_conflict` gives no form, whatever came before (`nextFormFamily`).
```
- **Checked against the code:** the first line of `nextFormFamily` returns null for that code before it looks at the prior family.

**F-2. Documentation, words only, before the merge.**
- **Place:** `frontends/shell/src/admission/formatRefusal.ts`, `refusalGuidance`, the comment of case `engine.identity_ordinal_partitioned_unsupported`. It is not the human's wording. This file is not among the piece's 44, so the pair makes it 45; the custodian decides how the form records that.
- **What is wrong:** it says the panel opens no form for this code, and does not say that a form already offered stays. Item 5 gives the input.
- **Old** (one line, stands once at HEAD):
```
      // sends the same path and is refused again. A single file whose name holds `*` or `?` is
```
- **New:**
```
      // sends the same path and is refused again. A form already offered stays (`fromOffer` in
      // `runAdmitPath`, `nextFormFamily`): when a file whose name holds one of those four characters is
      // gone, or a folder is at the file's path, by the time a declaration from the session-tier offer
      // or a form's submit runs, this text shows with the identity form, or with the form that was
      // submitted, and that form helps only once the file is back at its path.
      // A single file whose name holds `*` or `?` is
```
- **Checked against the code:** `fromOffer` gives "identity" for the offer. `prev.formFamily` carries the submitted form's family. `formFamilyForCode` gives null for this code, so `nextFormFamily` returns the prior family. The two file cases follow `partitioned_source_detail` in `engine/src/dataset.rs`.

**Notes, not findings**
- the Keep exporting case (item 3)
- the overlapping opens (item 1)
- some conformance fixtures' "spec" labels still say skp/0.11, which is older than this piece

## Where I differ from the worker's report

- **Files both sides changed:** the worker counts 19, and 17 of the piece's 55 files with differing diffs, from the single base d6c2daf6. With four merge bases that counts work already on main as the piece's. Against the merged base I get six files, and the piece's 44-file patch does not change. The merged tree is the same for both of us.
- **The partitioned code:** the worker calls it a timing case, with the file moved to a bracket-named path between the offer and the click. I read it otherwise. The file already has the bracket in its name and goes away, or a folder takes its path, at any time after the first open. The worker proposed no change; I propose F-2.
- **The condition's comment:** the worker reports it without F-1's exception.
- The condition, the pairs, the mutation messages, the 912/181/44 count, and the host and vitest totals all agree.

## Runs, mutations and end state

**My files** are in D:/wt-data/idr-nr-1210/rv.
- **Holds:** one shared hold for each heavy command, all released: m-01 host, m-02 tsc, m-03 vitest, m-04 to m-06 the mutations.
- **Mutation runs:** `vitest run src/admission/AdmissionPanel.test.ts -t` with the test's exact name, anchored at both ends.

| Mutation | Patch | Log | Exit |
|---|---|---|---|
| M-S5a | n-12-ms5a.patch | n-13-ms5a.log | 1 |
| M-S5b | n-14-ms5b.patch | n-15-ms5b.log | 1 |
| M-S5c | n-16-ms5c.patch | n-17-ms5c.log | 1 |

Each was applied by n-10-mut.mjs, which refuses unless its Old stands exactly once. Each was reverted with `git apply -R` of its patch, and the porcelain was empty after each.

**End:** HEAD abd8fd4d6a4e9188a3bd1b7b259cd4b528591b29, porcelain empty.

**Free space from `df -m /c /d`:** C: 47136 MB at the start and 47125 at the end; D: 46954 and 65548. I removed nothing; the gain on D: is not mine.

## What I read

- **Reference folder:** `adv-16.md`, `read.md` and `s5.patch` whole. `form.md`: sections 1, 2 and 7, Amendments 20 (long lines cut), 21 and 22, and lines found by search. The three earlier gate reports by search for the posture. The worker's report whole, after my own answers were written. In the worker's log folder: the file list, the totals and end of w-15-cargo-a.log, the end of w-22-vitest.log, and the assertion lines of the red and mutation logs.
- **Shell, whole or nearly:** `AdmissionPanel.tsx`, `IdentityDeclarationForm.tsx`, `candidateColumns.ts`, `identityDeclarationState.ts`, `admitDataset.ts`, `formatRefusal.ts`, `skp/dialog.ts`, `project/openProject.ts`.
- **Shell, in part:**
  - `AdmissionPanel.test.ts`: the harness and S-1 to S-5
  - `formatRefusal.test.ts`, `PublishPanel.tsx` and `console/recorder.ts`
  - `App.tsx`: the admission, reopen, confirm and close parts, and main's diff
  - `skp/client.ts`: `call` and `openDataset`
  - `e2e/admission-remediation.mjs`: the head and `stepDeclareSession`
- **Shell, by diff:** `RefusalBlock.tsx`, `RefusalBlock.test.tsx`, `e2e/lib.mjs`, `e2e/README.md` and `MANUAL-WALKTHROUGH.md` (also its Part AG).
- **Host:** `commands.rs` (open to close, the pickers, publish prepare), `lib.rs` (`generate_handler!`), one test in `publish.rs`, `capabilities/default.json`.
- **Engine and kernel, in part:** `engine/src/dataset.rs`, `kernel/src/project/mod.rs`, `kernel/src/skp.rs`, `kernel/src/publish/mod.rs`.
- **Documents:** docs/09 whole. ADR-019 from its Decision to near its end. ADR-020's Decision and Consequences. The piece's ADR-016 diff. `KNOWN-LIMITATIONS.md` items 3 and 20 and its diff. The partitioned piece's form by search.
- **Not read:** most of main's other changes (1247 files differ between 05da6e57 and HEAD), the fixtures beyond their version strings, the component that asks about an open during an export, and the rest of the worker's logs.

## Departures from the brief

- I read my own hold file and host log once while the host run was still going, before its notice.
- Several light git calls, and the M-S5c revert, ran as `cd D:/wt/idr` and then `git`, not as `git -C D:/wt/idr`.
- `git merge-tree --write-tree` ran twice. It writes unreferenced objects to the object store, which is outside my data folder. No ref changed.
- I wrote my own answers (n-18-own-answers.txt) in the same call that first printed the M-S5c log, and before I had read that log. The file's "3 of 3" was therefore written ahead of my reading; the log bears it out. The worker's report was opened after that file, in the same call.
- Two outputs were too long, and the tool saved copies under <profile>. I did not open them.
- My context was compacted once during the work. Items 1 to 5 and 7 rest on notes made before that. The host run's exact flags are not in its log, so I describe that command and do not quote it.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-row-s-5-and-main-merged-in-narrow-read-reviewer.md

No call was refused.
