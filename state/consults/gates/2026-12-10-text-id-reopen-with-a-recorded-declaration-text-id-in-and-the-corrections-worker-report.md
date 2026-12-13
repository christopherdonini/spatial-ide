# PR 369: the worker's report: text-id's head merged in at dd365f32, the 21 ruled pairs at 8fc701bd, its runs green

*Filed by the custodian. The report of the worker (Sonnet) that merged text-id's head 13ef1a77 into PR 369 and applied the 21 ruled pairs, under ADV-2026-12-10-32 item 7 and Amendment 15 of the form; by the facts script its first call was at 2026-12-10T20:17:23.055Z and its last at 2026-12-10T21:31:41.935Z, on claude-sonnet-5-5 alone, its calls Bash 76, Write 4, SubagentHandback 1; the 38 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T21:32:21Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8428 bytes, sha256 bf05710a019180d6facea5890bc64f5f7ffe690cb779595ea3827e652b6fcc53). Nothing is changed. The facts script counts most calls twice (ledger 1210k). Both commits carry a sign-off trailer that `git commit -s` wrote; this record does not quote it.*

---

C1 TEXT-ID IN: PUSHED 8fc701bda6c60594a32f3ae8de563b89635d6185, the merge commit dd365f325658a76f31d68ed5b8685746dd820501; pairs 21 of 21; runs green 5 of 5; S-4 as predicted yes

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. Pre-gate self-check: the cross-module reads were made (below); every claim here points to a log in D:/wt-data/c1-mainin-1210/w; the pairs add no user-facing message beyond the ruled words; the S-4 and RefusalBlock runs reached their assertions.

Pre-checks passed: HEAD and origin both at f7770e1a, porcelain empty, T is a commit, both node_modules present, both sha256 match. Disk before: C 46673 MB, D 60706 MB. After: C 47246 MB, D 39047 MB, so D is above the 30720 floor.

STEPS
1. w-01: merge-tree printed 742c06dd... and the one conflict, frontends/shell/e2e/README.md.
2. w-02: merge --no-commit left that one conflict. README.resolved.md was copied over it and that one file was added.
3. w-03 (verbatim):
```
tree 1748f7c9b210ebd9ab7f4037a8c52cf1d33d6d7c
(a) ["frontends/shell/e2e/README.md"]
(b) 2ed6ea359fec8770a5a6a7c29f2277700d23c4548d702474f19a98bd2ad782cd
(c) added marker lines vs T: 0
(c) tree count 3 T count 3
```
4. Merge commit dd365f32, parents f7770e1a and 13ef1a77. Message is w-04-msg.txt. The commit holds git's merge plus the README resolution only.
5. w-05: pairs2.json sha256 matched. Each old text stood exactly once before its turn, and all 21 were applied.
   - Undoing the new texts gives the merge commit's bytes back for all 4 files. The first admission-remediation.mjs undo came out false (w-05) because W1's new text already stood once in the merge's bytes (two occurrences in the final file). Undoing at the second occurrence gives true (w-07, choice 1). The four files were already written when w-05 reported this. The write is all-or-nothing per file and the old texts matched exactly once, so nothing was lost.
   - Changed files are exactly the 4 named in pairs2.json: e2e/README.md, e2e/admission-remediation.mjs, src/admission/RefusalBlock.test.tsx, and protocol/skp/tests/conformance/fixtures/refusals-any-layer.json.
   - `node --check` exited 0 and the fixture parses as JSON. RefusalBlock.test.tsx has `skp: "skp/0.17"` 5 times and `skp: "skp/0.16"` 0 times.

PAIRS READ AGAINST THE CODE AT THE MERGE COMMIT
All 21 are true there. None is stopped. Pairs not in the table are wording or test text with nothing to check against code (D1, D2, S5, W1 to W6 are comment, README or step-text wording).
| id | true | symbol |
|---|---|---|
| S1, S2, S3 | true | `replaced` parameter, and the close wait matches `row.request === replaced` |
| S4 | true | `describe` is called as `call("describe", { skp, dataset })` and `closeDataset` as `call("close_dataset", { skp, dataset })` (frontends/shell/src/skp/client.ts, lines 103 and 142), so one open's two rows share request text. The Console shows rows in recorder order (`groupConsecutiveEntries`, console/consoleViewModel.ts, groups consecutive entries and does not reorder), so "first describe after the open_project row" is right. `first` is in scope (admission-remediation.mjs, line 806). `waitForCondition` returns `.last`, as `shownRefusal` also uses it. |
| R1, R2, R3, X1 | true | `.admission-panel` is the div at AdmissionPanel.tsx line 615. `<ConsolePanel/>` is a separate component in App.tsx, not inside it. The Console renders `RefusalBlock` too (ConsolePanel.tsx line 179), and RefusalBlock.tsx line 52 writes the `admission-refusal-guidance` line. So the guidance line stands in each refused Console row as well, and the scope under `.admission-panel` is needed. |
| V1, V2-s4a/b/c | true | `skp/0.17` is the current literal (SKP-V0.md section 8 and protocol/skp/src/v0/mod.rs) |

WHERE `skp/0.16` STILL STANDS (git grep over frontends, protocol, engine, kernel, renderer)
Only as the origin of a feature (comments and doc text in the shell's skp client.ts, types.ts, admitDataset.ts, describeSummaryText.ts, kernel/src/skp.rs line 2070, protocol/skp/src/v0/commands.rs and mod.rs), fixture and test comments, spec labels in three conformance fixtures, SKP-V0.md's own 0.16 amendment section, and the conformance README, which records the 0.16 to 0.17 renumbering. Each names the version that added a field, which is history and still right. No live `"skp/0.16"` literal appears in code.

RUNS (hold shared each; logs in D:/wt-data/c1-mainin-1210/w; times UTC, 2026-12-10)
| run | start to end | rc | log | counts |
|---|---|---|---|---|
| (a) npm run build | 20:52:58 to 20:53:39 | 0 | w-12-build.log | built; NOTICE.txt exists; porcelain empty |
| (b) typecheck | 20:53:48 to 20:54:05 | 0 | w-13-typecheck.log | clean |
| (c) npm test | 20:54:12 to 20:56:16 | 0 | w-14-test.log | 1725 passed, 0 failed |
| (d) RefusalBlock.test.tsx | 20:56:24 to 20:56:29 | 0 | w-15-refusal.log | 6 passed |
| (e) S-4 mutation | 20:56:42 to 20:56:46 | 1, as predicted | w-17-s4.log | 5 passed, 1 failed |
| (f) cargo test, 4 crates | 20:56:55 to 21:30:57 | 0 | w-18-cargo.log | 139 test binaries, 1208 passed, 0 failed |

(e), verbatim from w-17-s4.log: the failing test is "RefusalBlock at an open (finding D's shell half; S-1, S-1b, S-4) > the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's". The assertion line is `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null`, at src/admission/RefusalBlock.test.tsx:184:128. That test stands under the comment `RECORDED MUTATION for S-4`. The mutation was applied and restored by w-16-mut.mjs, which refuses unless the old text stands exactly once. After the restore, ConsolePanel.tsx sha256 is b01d5a4f97954f586f3f2a795b0f71e544609134e84cd95d7f38f84d49f3f0b2, the same as the blob at HEAD, and the porcelain was empty.

(f) per-binary result lines are in w-18-cargo.log, and every one is `ok ... 0 failed`. The conformance binaries read `conformance` 1 passed, `fixtures` 31 passed, `spatial_skp` lib 33 passed, `spatial_engine` lib 227 passed, `spatial_kernel` lib 201 passed. The longest binary was lod_tier_builder at 631 s.

VERIFY SCRIPTS (run from D:/wt/c1rd after `git add` of the 4 files by name)
- verify-cites: rc 0, PASS, 4941 files, 332 loose references advised (state/drafts, none mine), log w-08-cites.log.
- verify-quotes: rc 0, PASS, 268 checked, log w-09-quotes.log.
- verify-test-claims: rc 0, PASS, 1186 claimed tests, log w-10-claims.log.
The advisories were already present and no failure was named, so my change caused none. Two checks shared one call (the quotes tail ran inside the call that launched test-claims). The quotes run had already finished.

Corrections commit 8fc701bd (message in w-11-msg.txt): `git show --numstat` gives 3/3 README.md, 34/15 admission-remediation.mjs, 3/3 RefusalBlock.test.tsx, 1/1 refusals-any-layer.json. The merge commit dd365f32 is git's merge plus the README resolution; its tree equals step 1's tree except for README.md (check (a)).

END STATE (step 10)
HEAD = origin/cut/text-id-reopen-with-a-recorded-declaration = 8fc701bda6c60594a32f3ae8de563b89635d6185. Porcelain empty. The push was normal, f7770e1a..8fc701bd. The PR was not touched.
```
8fc701bda6c60594a32f3ae8de563b89635d6185 dd365f325658a76f31d68ed5b8685746dd820501
dd365f325658a76f31d68ed5b8685746dd820501 f7770e1aa225b7902ea56a77c0d0dbd8321fb942 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb
13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb 515431e8d9d4586a9ad0604e65ddc12c4f51313e
```

DEPARTURES AND OFFSCOPE
- `git commit -s` appends a Signed-off-by line with the configured git user's email to both commits. You required -s and I typed none. The brief also said put no email anywhere else, and the trailer is git's own.
- My first merge commit attempt used a relative -F path and failed with rc 128 before anything was written. The retry used an absolute path.
- w-01 to w-04 (the merge tree and merge outputs) have no extension.
- The fixture's `"skp": "skp/0.16 "` in V1 was applied as given.
- Files read: ref/README.resolved.md and ref/pairs2.json; client.ts, ConsolePanel.tsx, consoleViewModel.ts, AdmissionPanel.tsx, App.tsx (grep), RefusalBlock.tsx, RefusalBlock.test.tsx and admission-remediation.mjs in D:/wt/c1rd/frontends/shell.
- Nothing off-scope was changed.

REPORT PATH: state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-text-id-in-and-the-corrections-worker-report.md

No call was refused.
