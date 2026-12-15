# G-N1's twin on release/v0.2 (PR 413): the reviewer's narrow read of the release-in at 803a5f6e: PASS

*Filed by the custodian. The reviewer's report (Opus; ADV-2026-12-15-02 item 3, the way of ADV-2026-12-12-25 items 4 and 8), read in a detached worktree at 803a5f6e641c535d71e6deb4d5c4af00179acb22. By the facts script its first call was at 2026-12-15T11:47:26.853Z and its last at 2026-12-15T11:51:52.714Z, on claude-opus-5-5 alone, its calls Bash 34, Read 16, SubagentHandback 1; the 17 calls the script lists under the main checkout are listed by the working folder alone, and it lists none that names it. Received before 2026-12-15T11:52:43Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14554 bytes, sha256 652e0485f9362a6a0ee716c639ab1b5ce7ec21106f6ab5fa509662b3b6a07b21).*

---

PR 413 RELEASE-IN READ AT 803a5f6e, REVIEWER: PASS; git's own merge yes; lines by hand none; no other commit yes; brings release paths only yes; the piece's five paths unchanged yes; walkthrough holds together yes; test file holds together yes; ids twice by the merge none; N1 as at A yes; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/strings-g-n1-twin-on-release-v0-2 @ 803a5f6e641c535d71e6deb4d5c4af00179acb22

All my files are in D:/wt-data/gn1twin-nr-1215/rv.

## Start checks
- **Ref files.** All seven files in SIZES.txt match it in size and sha256. Script f-01-sizes.js, exit 0, every line OK.
- **`rev-parse HEAD`** prints 803a5f6e641c535d71e6deb4d5c4af00179acb22 (H).
- **`status --porcelain`** printed nothing (rc 0).
- **`ls-remote origin refs/heads/cut/strings-g-n1-twin-on-release-v0-2`** prints H.

## 1. Git's own merge (f-02-q1.txt)
- **`rev-parse H^1 H^2 H^{tree}`** prints:
  - 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (A)
  - 53067778973c9ea0cf23896239be59f558d0e6ec (R)
  - be1d684cd2133e2bceb2302929c6a03b6eeef59f
- **`merge-tree --write-tree A R`** printed one tree id and nothing else: be1d684cd2133e2bceb2302929c6a03b6eeef59f. It equals H's tree, so H is git's own merge.
  - `merge-base --all A R` gives B (4c7f9dd5…) alone.
- **No line that neither parent has.** Two checks:
  - The trees are equal.
  - For both shared paths, f-05 checked every line of the file at H against A and R. Lines in neither parent: walkthrough 0 of 2049; test file 0 of 518.
- **`rev-list H ^A ^R`** prints H alone. The merge brings in no commit that is on neither the piece nor release/v0.2.
- **No commit merges main (§8 item 12):**
  - H's parents are A and R.
  - The commits from release/v0.2 are B..R, and there are four:
    - e76f4d73 (G-AD's twin);
    - 072ca75f (merge of PR 414, parents B and e76f4d73);
    - 092dbd63 (G-Y4's twin);
    - 53067778 (merge of PR 418, parents 072ca75f and 092dbd63).
  - The two merges bring in PR branches. Their second parents each have a single parent on release/v0.2.
  - B..A is 80df6cc4 then A, with no merge.
  - Neither H nor any commit it brings in merges main.

## 2. What the merge brings in (f-03-q2-lists.txt, f-04-shared-diffs.txt, f-05, f-06)
- **`git diff --numstat A H`**, whole:
```
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
2	2	frontends/shell/e2e/reopen.mjs
1	1	frontends/shell/src/App.selection.test.tsx
1	1	frontends/shell/src/project/reopenNotices.test.ts
21	18	frontends/shell/src/project/reopenNotices.ts
6	4	frontends/shell/src/project/saveProject.ts
1	1	frontends/shell/src/publish/PublishPanel.test.ts
2	2	frontends/shell/src/publish/PublishPanel.tsx
```
- **Every path is in `git diff --name-only B R`.** The two lists are the same 8 paths, and `numstat B R` is identical.
- **Non-shared paths: blob at H equals blob at R for all six.** f-05-blobs-diffs.js, output f-05-blobs-diffs.out:
```
EQUAL inBR=true frontends/shell/e2e/reopen.mjs H=f43c329c… R=f43c329c…
EQUAL inBR=true frontends/shell/src/App.selection.test.tsx H=e5d1ac60… R=e5d1ac60…
EQUAL inBR=true frontends/shell/src/project/reopenNotices.test.ts H=530a2466… R=530a2466…
EQUAL inBR=true frontends/shell/src/project/reopenNotices.ts H=2f950bb0… R=2f950bb0…
EQUAL inBR=true frontends/shell/src/project/saveProject.ts H=fb958388… R=fb958388…
EQUAL inBR=true frontends/shell/src/publish/PublishPanel.tsx H=bab87d96… R=bab87d96…
```
  - Full ids are in the .out file.
  - That script exits 1 for a reason that is its own fault, not the merge's. It compared the test file's `diff B R` with `diff A H` after dropping only the `index` line. The hunk header moves from `@@ -426` to `@@ -431` because A added 5 lines above it.
  - f-06-hunkcmp.js (exit 0) shows that the two diffs differ only in the index line and the hunk header's line numbers.
- **The walkthrough.**
  - `diff A H` is exactly release/v0.2's change: row G1's Expected cell. The reason paragraph's quoted text and its source parenthesis become R's words.
  - `diff R H` is exactly the piece's change: row G8's span, from the "[P6 placeholder]" sentence to N1.
  - Each of A's lines is kept at H as A has it: `diff B A` equals `diff R H` once the index line is dropped.
  - Each of release/v0.2's lines is kept at H as R has it: `diff B R` equals `diff A H` once the index line is dropped.
- **The test file.**
  - `diff A H` is release/v0.2's one changed line. It is the UPP1 test's `expect(CURRENT_VIEW_DISABLED_REASON).toBe(…)`, changed to R's literal.
  - `diff R H` is the piece's 5 added lines, at the end of the pin block: a blank line, the RECORDED MUTATION comment, and the 3-line `it`.
  - A's lines are kept as A has them, and R's as R has them (f-05, f-06).
- **The walkthrough holds together as words.**
  - Release/v0.2 changed only G1 since B; PR 414 and PR 418 together change only that one line.
  - Part G's rows run G1 to G9, then G11, in the file's order. Each row is one whole table line, and the two changed rows are each one line.
  - G1 at H names the reason as `CURRENT_VIEW_DISABLED_REASON`. The literal it quotes equals that constant in PublishPanel.tsx at H, whose blob is R's.
  - G1 now points to "the sitting's row Y4". Row Y4 exists at H.
  - G1's "No filter-scope sentence appears yet (none is active — that is G8)" agrees with G8 at H.
  - The old reason text "Not available yet" stands nowhere in the file at H (count 0, f-08).
  - G8 at H is A's row byte for byte. No sentence reads one side's text against the other's.
  - The file's other "[P6 placeholder]" hits at H (rows A3, N6, W11 and AB11) are unchanged by both sides since B.
- **The test file holds together as code.** Read only; no test was run. f-12 and f-13-parse.js (exit 0).
  - At A, at R and at H, the file parses as an ES module after Node's own TypeScript type stripping (`vm.SourceTextModule` parses it and does not run it).
  - There are 34 imported names. None is imported twice and none is unused. No top-level name is declared twice.
  - The pin describe block, `FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy`, is byte-equal at A and at H (2192 bytes). It ends with the §4.2 test as at A.
  - PR 418's line is present as at R.
  - The merge's only change to A's file is one string literal whose new text holds no ASCII quote.
  - What reading alone cannot settle: that vitest passes at H. The CI check `typecheck · build · vitest · cargo test` passed at H, on both push and pull_request (question 7).

## 3. The piece's own diff, unchanged (f-03, f-05)
- **`git diff --name-only R H`**, whole:
  - KNOWN-LIMITATIONS.md
  - frontends/shell/MANUAL-WALKTHROUGH.md
  - frontends/shell/src-tauri/src/publish.rs
  - frontends/shell/src/publish/PublishPanel.test.ts
  - frontends/shell/src/publish/types.ts

  These are exactly the five paths of `diff --name-only B A`, in the same order.
- **Blob at H equals blob at A:**
  - KNOWN-LIMITATIONS.md: 0e67f04a…
  - publish.rs: 8531c838…
  - types.ts: 7d8eb65d…
- **`diff B A` against `diff R H`, per path (f-05):**
  - KNOWN-LIMITATIONS.md, publish.rs and types.ts: raw byte-equal (8747, 1742 and 1707 bytes).
  - The walkthrough (11212 bytes each) and the test file (1207 bytes each): not raw byte-equal, but equal once the `index` line is dropped. That line differs only because the blob ids differ. The hunk header and every hunk line are the same, so A's own hunks are the same lines in both.

## 4. Ids that stand twice (f-07-dups.js, f-07-dups.out, f-08)
Output:
```
== walkthrough (frontends/shell/MANUAL-WALKTHROUGH.md) entries A=216 R=216 H=216
  "E4" H=2 A=2 R=2 same in both parents
  "P1" H=2 A=2 R=2 same in both parents
== kl (KNOWN-LIMITATIONS.md) entries A=72 R=72 H=72
  none twice at H
== tests (frontends/shell/src/publish/PublishPanel.test.ts) entries A=46 R=45 H=46
  none twice at H
== describes (frontends/shell/src/publish/PublishPanel.test.ts) entries A=13 R=13 H=13
  none twice at H
```
- **"E4"** is my pattern's false hit. It matched both row E4 and row "E4.5 (new)", which f-08 shows are separate rows.
- **"P1"** stands twice: in Part N and in Part P. It stands twice at A, at R and at B alike, so the doubling is not the merge's. It is the P1 that ADV-2026-12-12-25 item 4 names as main's.
- **No KNOWN-LIMITATIONS number and no test name stands twice.**

## 5. N1 at the merged head (f-11-n1-spans-fixed2.js, f-11-n1-spans-fixed2.out, exit 0)
- **Blob at H equals A's for three paths, which is enough for them:**
  - publish.rs (the host copy, §0.1, and the doc comment, §2.2);
  - types.ts (the echo copy and its comment);
  - KNOWN-LIMITATIONS.md (item 8, §2.3).
  - Each holds N1 once.
- **Walkthrough row G8 (§2.4):**
  - the form's G8 New span stands once at A and once at H;
  - the G8 Old span stands at neither;
  - the row is byte-equal at A and at H;
  - at H, the New follows "below **Row scope**: ".
- **The pin and the new test (§4):**
  - the pin describe block is byte-equal at A and at H;
  - the §4.2 test's name stands once and its `it` block with N1 ends the pin block, at both A and H;
  - the RECORDED MUTATION comment's Amendment 1 item 4 words stand once;
  - all three §4.1 test names stand once at both A and H;
  - the pin block at H, less the added lines, equals the block at B.
- **f-09 and f-10 were earlier runs of the same check. Both failed only because of slicing bugs in my own script:**
  - one trailing newline;
  - the blank line before the comment.

  I re-ran it under new names and overwrote nothing.
- **N1 stands at H as at A at every place the form names.**

## 6. The posture
- **`git diff --name-only R...H`**: the same five paths as question 3. merge-base(R, H) is R, so R...H is R..H, and its numstat is 2/2, 1/1, 4/6, 5/0, 4/6. That equals the build gate's B..A numstat.
- **No dependency manifest, lockfile or workflow file is in it:** no package.json, package-lock.json, Cargo.toml, Cargo.lock, or anything under .github/.
- **(a) docs/09: changes nothing.** The difference is the piece's own diff, unchanged: a constant's display text, two doc comments, one test, item 8 and row G8. `ShellApproval`, the typed-phrase check, the grant and the audit are not in it.
- **(b) ADR-019/020, how the data plane admits a consumer: changes nothing.** No engine, kernel, protocol or other data-plane path is in it.
- **(c) the app's commands and `capabilities/`: changes nothing.** Neither commands.rs, nor lib.rs, nor any `capabilities/` file is in it.
- **It adds none of these:** network access, a listening socket, a change to how the data plane admits a consumer, a file under `capabilities/`, a dependency.
- **My three answers equal the build gate's** (build-reviewer.md item 13).

## 7. CI (f-16-pr-checks-masked.txt, read at 2026-12-15T11:50:33Z; f-17-run-heads.txt)
`gh pr checks 413` (exit 0):
```
cargo fmt --check (workspace and src-tauri)	pass	19s	https://github.com/<owner>/spatial-ide/actions/runs/49532220821/job/152499213758
cfg boundary (PORTABILITY R2)	pass	13s	https://github.com/<owner>/spatial-ide/actions/runs/49532220701/job/152499214377
every commit is signed off	pass	14s	https://github.com/<owner>/spatial-ide/actions/runs/49532220879/job/152499214913
no profile path in the range	pass	20s	https://github.com/<owner>/spatial-ide/actions/runs/49532220867/job/152499213678
ported-notices	pass	8s	https://github.com/<owner>/spatial-ide/actions/runs/49532211668/job/152499180978
ported-notices	pass	15s	https://github.com/<owner>/spatial-ide/actions/runs/49532220637/job/152499212837
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	3m39s	https://github.com/<owner>/spatial-ide/actions/runs/49532211617/job/152499181894
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	4m26s	https://github.com/<owner>/spatial-ide/actions/runs/49532220714/job/152499214481
test · verify:plan · queue/site drift	pass	3m47s	https://github.com/<owner>/spatial-ide/actions/runs/49532220701/job/152499215002
typecheck · build · vitest · cargo test	pass	3m35s	https://github.com/<owner>/spatial-ide/actions/runs/49532211617/job/152499181494
typecheck · build · vitest · cargo test	pass	4m36s	https://github.com/<owner>/spatial-ide/actions/runs/49532220714/job/152499213969
```
- **None is running.** All eight runs have head 803a5f6e641c535d71e6deb4d5c4af00179acb22, and each is completed with success (f-17).
- **The pull_request runs:**
  - Rust fmt 49532220821
  - Governance CI 49532220701
  - DCO 49532220879
  - Exposure scan 49532220867
  - Ported notices 49532220637
  - Product CI 49532220714
- **The push runs:** Ported notices 49532211668 and Product CI 49532211617.
- **Observation, not a finding.** At H, Governance CI and Rust fmt ran on the pull_request event only. At A they also ran on push. The pull_request runs cover both.

## Findings
None in Correctness, Evidence or Documentation.

## Files read
- **ref:** SIZES.txt and all seven files. ruling-25 items 3, 4, 5 and 8, ruling-02 item 3 and ruling-10 item 4 were read whole (each file was read whole). form.md and build-reviewer.md whole; relin-report.md and check-output.txt whole.
- **Through git in D:/wt/read-gn1twin-relin-1215, at A, R, B and H:**
  - the diffs and blob ids above;
  - the whole walkthrough and test-file texts (by script);
  - KNOWN-LIMITATIONS.md, publish.rs and types.ts (by script);
  - PublishPanel.tsx at H: the constant only;
  - the walkthrough rows G1 to G11, E4, P1, Y4 and W11 (by grep or sed).
- **GitHub, read only:** `gh pr checks 413`, and `gh run view` for the eight runs.

## Paths needed and not given
None.

## Departures
- **The tool-results copy.** The harness saved f-04's long output to its own tool-results file under <profile>/.claude/projects/…/tool-results/, and I opened that copy with Read. Its content is the same as rv/f-04-shared-diffs.txt. It is outside the folders the brief allows, but it is not a transcript and not a background task's output.
- **Calls beyond `gh pr checks 413`.** I ran `gh run view` on the eight runs to read their head commits. `-R` was taken from the worktree's origin URL.
- **The parse check.** f-13 ran under `node --experimental-vm-modules` so that the module could be parsed without being run. This is not a test or a build.
- **The first call** made the folder and ran the start checks together.
- **Files that are not for filing as they stand.** f-02 holds commit author lines with the name (emails masked), and f-12 holds the source file's copyright line.

No call was refused.
