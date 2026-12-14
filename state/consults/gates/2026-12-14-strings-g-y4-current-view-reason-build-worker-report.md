# The strings piece G-Y4 (strings-g-y4-current-view-reason), the build worker's report: published 09f24d16

*Filed by the custodian. The report of the worker (Sonnet), the build of G-Y4 under its full form (`governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`). By the facts script its first call was at 2026-12-14T23:01:18.922Z and its last at 2026-12-14T23:35:31.433Z, on claude-sonnet-5-5 alone, its calls Bash 44, Read 2, SubagentHandback 1. The 22 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script lists 4 Bash commands that name the main checkout, at call numbers 1, 2, 3, 5 of the run. Its brief named the main checkout for the fetch, the check of origin/main and the making of the worktree only. Received before 2026-12-14T23:37:22Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9032 bytes, sha256 3411f56e47f062ca0ef67feecd09276c9d47f0ed9901385364d78f6ca787178d). Nothing is changed. The draft pull request into main is #416, opened by the custodian at the head above. The two build gates read the commit and the logs it names.*

---

G-Y4 BUILD: PUBLISHED 09f24d167a905616c803a175efb158ce2a7b718f; +5/-5 over 4 files; byte check exit 0; M-Y4-1 as predicted yes; M-Y4-2 as predicted yes; M-Y4-3 as predicted yes (one extra failure, RB17, recorded below); verify exit 0; cites exit 0

Base: 79b17242b2cfaab4f07cd07d8b7e96b7851a6ef1 (origin/main matched). Branch cut/strings-g-y4-current-view-reason, worktree D:/wt/gy4. Model: Sonnet 5.5 (by my definition; nothing opened to confirm); no override; no handoff received or produced.

Numstat (step 5, working tree against base, total 10 lines, 4 files):
- MANUAL-WALKTHROUGH.md 1/1
- src/App.selection.test.tsx 1/1
- src/publish/PublishPanel.test.ts 1/1
- src/publish/PublishPanel.tsx 2/2

Step 1 (each in its own shared hold): npm ci in renderer/bundle-viewer, rc=0 (w-01-ci-bv.log). npm ci in frontends/shell, rc=0 (w-02-ci-shell.log). npm run build in frontends/shell, rc=0 (w-03-build-shell.log). Porcelain empty after each.

Step 2 texts, from w-04-texts.mjs (log w-04-texts.log, rc=0). The New was cut from the Y4 line of state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md (one such line, line 27): 92 bytes, 88 code points, only U+2019 twice above U+007F, no quote or backslash, no third sentence. Doc comment: the one `/** Why "Current view" is disabled` line of the item-5 fence in state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-14-g-y4-...md. Row G1's New span: the form's New-span line, split at its one occurrence of the New and rebuilt (rebuilt equals form line).
- w/t-new.txt: 92 B, sha256 3d1e0d150aa10e9960da7fde9e0674b8851130bb7e8145cec734fd7b13e48d8e
- w/t-doc.txt: 573 B, sha256 c5fdc51901b646336f29130918f50400ff9f3be0231d19776b2eb6fb12087b52
- w/t-span.txt: 310 B, sha256 f751d1c8dd4a3644bd97a9e4845d9c9103c105840f6f2b5ba29ad952e6031cbd
- w/t-spanold.txt (the form's Old span, 322 B, sha256 a681e1363a8f71f258dfeec6a4be549c672e0fc73158a6f5b2927887e65c2b71) was written as the Old for the replace.
- All under D:/wt-data/gy4-build-1214/w/. The change script (w-05-change.mjs) required each Old exactly once; it printed ok.

Step 4 byte check, final run w-07-bytecheck2.log, exit 0: all 19 checks PASS.
- Step 1: one Y4 line; 92 bytes, 88 cps, high 2019,2019; no quote, backslash or third sentence.
- Step 2: the declaration occurs once, the next line has the required shape, and the literal equals the New.
- Step 3: both test lines occur once, have the shape, and equal the New.
- Step 4: the doc comment equals the ruling's line.
- Step 5: row G1 once, holds the New span exactly once, has the New between *" and "*, and holds neither "Not available yet" nor the old data phrase.

Departure: the first run (w-06-bytecheck.log, exit 1) failed only because my G1 row finder was too loose (it matched 10 rows). I tightened it to the line prefix `| G1 |` in w-07 and changed nothing in the tree. The failing log is kept.

Step 5 checks, w-08-checks.log, exit 0, all PASS:
- Only the four files, 10 changed lines (at most 40).
- None of "Not available yet", the old data phrase, "Not seen during my run", "wording reviewed here" or the old doc comment tail remains in the four files.
- Rows Y1 and Y4 are equal at the base and in the tree.

Step 6: npm run verify (shell, hold), rc=0, w-09-verify.log: Test Files 141 passed (141), Tests 1763 passed (1763). Porcelain showed only the four files.

Step 7: commit 09f24d167a905616c803a175efb158ce2a7b718f, `git commit -s`, message file w/msg.txt. Departure: the trailer carries the Co-Authored-By line and also the Claude-Session line the harness attribution reminder asks for. The brief named only the first.

Step 8: node scripts/plan/verify-cites.mjs, w-10-cites.log, last lines: "verify:cites PASS — every rooted (in-tree) path:line reference across 5356 file(s) resolves. (308 loose reference(s) advised above.)" and rc=0.

Step 9 mutations at head 09f24d167a905616c803a175efb158ce2a7b718f, script w-11-mut.mjs (run rc=0, one hold). Each run: npx vitest run src/publish/PublishPanel.test.ts src/App.selection.test.tsx, each vitest exit 1, "2 failed | 87 passed (89)" in all three. Each file was restored and its sha256 was the same before and after.

| id | log | failures (test, assertion) | sha256 before = after |
|---|---|---|---|
| M-Y4-1 | w-11-M-Y4-1.log | UPP1 `a disabled Current view shows the reason, and an available one shows none (UPP1)`, `expected 'The map hasn\'t drawn this file\'s da…' to be 'The map hasn’t drawn this file’s data…'` at PublishPanel.test.ts line 428 (toBe). RCV3 `RCV3: Current view is available once the map has drawn the data, with no pan or zoom reported, and Export carries that box`, same AssertionError at App.selection.test.tsx line 784 | PublishPanel.tsx e54ba99f43cc6c937fbbb47111c7569366d398690481f5e1b27a95f2d9bbc0d6 |
| M-Y4-2 | w-11-M-Y4-2.log | UPP1: `expected '<div class="publish-controls"><p clas…' not to contain 'publish-scope-disabled-reason'` at PublishPanel.test.ts line 430. RCV3: `no reason: expected <p …(1)></p> to be null` at App.selection.test.tsx line 788 | PublishPanel.tsx e54ba99f… (as above) |
| M-Y4-3 | w-11-M-Y4-3.log | RCV2 `RCV2: a reopen empties the view box: Current view is disabled again, and a summary is refused with no call`: `A has reported a box: expected true to be false` at App.selection.test.tsx line 766. Other failure, recorded and not a falsification (form §4.4): `RB17: the split is shown only from a reported box, and the within-report counts as a report`, `expected '(no element matches .feature-outside-…' to contain ': 0'` at App.selection.test.tsx line 710 | App.tsx 0cd443bbbc3b618b91ce3769a4da8635fef656c854ab793ec7b2aae0fe1b40fc |

Stay-green tests: UPP1 and RCV3 passed under M-Y4-3. RCV2 passed under M-Y4-1 and M-Y4-2. They are not among the listed failures. The count is the same, "2 failed", in all three runs. Under M-Y4-3 the one match for the line removed (`showBox(bbox);` followed by the `// Debounced to settle` comment) was exactly one, at App.tsx line 2626. Porcelain was empty after the mutations (checked before the push). I did not run any `verify-mutation`.

Hunks of `git diff 79b17242b HEAD`: the five Old/New pairs are exactly as the form's §0.1, §2.2, §2.3 and §2.4 state them (the diff itself was printed in full during the run). Walkthrough row G1: the Old span `*"Not available yet — the map has not drawn this file's data. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words; Part Y's Y4 is their sight)` became the New span `*"The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset."* (`CURRENT_VIEW_DISABLED_REASON` in `frontends/shell/src/publish/PublishPanel.tsx`, the human's words, given at the sitting's row Y4)`; the rest of the line is unchanged. PublishPanel.tsx: the doc comment line became the advisor's line (573 B, t-doc.txt) and the literal line became two spaces, the New in double quotes, and `;`. The two test lines changed only their toBe literal to the New.

Cross-module note (brief §0 rule): no cross-module seam; the four files are the shell's TypeScript and Markdown. Caller grep: no new pub item, callback or code path.

Pre-gate self-check:
- Cross-module use of the real interface: not applicable.
- Completion claims point to evidence: the logs named above, and the byte check log w-07.
- User-facing message describes behaviour at this commit: the reason text states only what the form's §2.1 checked, and no code of the condition changed.
- Required tests reach their intended assertions: the mutation logs show each failing test at its named assertion line.

Push: `git push -q -u origin cut/strings-g-y4-current-view-reason` ok, no PR opened. Porcelain after the publish: empty. `git ls-remote origin refs/heads/cut/strings-g-y4-current-view-reason` prints 09f24d167a905616c803a175efb158ce2a7b718f refs/heads/cut/strings-g-y4-current-view-reason.

df -m (D: / C: free MB): before step 1 231471 / 43587; after step 1 231109 / 43581; at the end 231017 / 43566. All above the 30,720 and 40,960 floors.

Files read: the form; the filed Y4 source line; the item-5 fence of the ruling; the install, build, test and mutation logs in w; and for editing, PublishPanel.tsx, PublishPanel.test.ts, App.selection.test.tsx, MANUAL-WALKTHROUGH.md and App.tsx only by grep and script. Nothing else was opened. No transcript was read. All my files are in D:/wt-data/gy4-build-1214/w/ (scripts w-04, w-05, w-06, w-07, w-08, w-11; hold logs m-NN-hold.txt).

Paths needed and not given: none. Other departures: the loose row finder in the first byte check (above) and the extra Claude-Session trailer line (above). The brief and form agree otherwise. Off-scope noticed and not done: the cite check advises 308 loose references to the moved ZOOM-ANCHOR form in state/drafts (pre-existing, rc=0).

REPORT PATH: state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-worker-report.md

No call was refused.
