PR 424 RELEASE-IN READ AT 093f9ea1, REVIEWER: PASS WITH NOTES; git's own merge yes; lines by hand none; no other commit yes; brings release paths only yes; shared paths none; the piece's ten paths as at A yes; F1 words only as finding 1 yes; KL beside the piece true yes; ids twice by the merge none; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/strings-g-n2-twin-on-release-v0-2 @ 093f9ea191dbce7d1dc2c7bddd2da22727f5fc39

The verdict is PASS WITH NOTES because of one Evidence note: CI at H is still pending (see question 8 and finding 1). Nothing blocks. All my files are in D:/wt-data/gn2twin-nr-1216/rv.

## Start checks
- **Ref files:** f-01-sizes.js, exit 0. All 8 files in the ref folder match SIZES.txt in size and sha256 ("ALL MATCH"). SIZES.txt's own line was skipped.
- **Read worktree:**
  - `rev-parse HEAD` prints 093f9ea191dbce7d1dc2c7bddd2da22727f5fc39 (H).
  - `status --porcelain` prints nothing.
  - `ls-remote origin refs/heads/cut/strings-g-n2-twin-on-release-v0-2` prints H.
- Every check passed.

## 1. Git's own merge (f-02-q1.txt, f-03-q1b.txt)
- **`rev-parse H^1 H^2 H^{tree}`:** 0e0d1057008f6d683ea502442eadf7534f0678d3 (A), fd2ab1206420206236942a978255b9dd59438134 (R), bb1ddf2a542725d3fae1cd7f38b0fa39aebaaa88.
- **`merge-tree --write-tree A R`:** prints one tree id alone, bb1ddf2a542725d3fae1cd7f38b0fa39aebaaa88, exit 0. That equals H's tree.
- **Lines by hand:** none. The tree is git's own result, and `git show --cc H` prints an empty combined diff, so the merge holds no line that neither parent has.
- **`rev-list H ^A ^R`:** prints 093f9ea1… alone.
- **No commit merges main.** B..H holds five commits:
  - two of them are merges: H (parents A and R), and fd2ab120 (parents B and 6a28b42a, PR 423's merge into release/v0.2);
  - `rev-list --count B..H` is 5, and `rev-list --count B..H ^origin/main` is also 5, so none of the five is on origin/main (d56fb181);
  - neither 6a28b42a nor B is an ancestor of origin/main (`merge-base --is-ancestor` rc 1 for both).
- Form section 8 item 14 is not met.

## 2. What the merge brings in (f-04-q2.txt, f-05-blobeq.js, f-06-q2-HvsR.txt)
- **`git diff --numstat A H`, whole:** `2	1	KNOWN-LIMITATIONS.md`
- **`git diff --name-only B R`:** `KNOWN-LIMITATIONS.md`
- **Same path in both:** yes, the one path.
- **Among the piece's ten files?** No. It is not in `git diff --name-only B A`, which gives the ten paths listed under question 3.
- **Blob check, by node script, exit 0:** `EQUAL  KNOWN-LIMITATIONS.md 093f9ea1=8785e3b1… fd2ab120=8785e3b1…`. H's blob equals R's.
- **Whose change it is:** release/v0.2's own. Commit 6a28b42a (PR 423, ADV-2026-12-15-17) adds item 8's new line and extends its comment; `git diff B R` shows that whole change. The piece's own diff (R...H) holds no KNOWN-LIMITATIONS path.
- **Section 8:**
  - item 15 (KNOWN-LIMITATIONS or an e2e file touched by the piece): not met;
  - item 14 (a commit that merges main): not met.
- **Section 7 count at H:** `git diff --numstat R H` sums to 10 files, +47 −19, 66 lines. The ceiling is 130 lines over 10 files, so the piece is within it.
  - The custodian's script (check-output.txt) gives the same 10 files +47 −19.
  - The build gate's 65 at G plus F1's net one line makes 66.
  - Section 7 counts from the merge base with origin/release/v0.2, which at H is R, so this is the form's own count.

## 3. The piece's own diff, unchanged (f-04-q2.txt, f-07-q3-HvsA.txt)
`git diff --name-only R H`, whole:
```
engine/src/wkb.rs
frontends/shell/MANUAL-WALKTHROUGH.md
frontends/shell/src/App.command.test.tsx
frontends/shell/src/admission/DescribeSummary.test.tsx
frontends/shell/src/admission/DescribeSummary.tsx
frontends/shell/src/command/CommandBar.tsx
frontends/shell/src/feature/ToolSwitch.test.tsx
frontends/shell/src/feature/ToolSwitch.tsx
frontends/shell/src/workspace/stepRecorder.test.ts
frontends/shell/src/workspace/stepRecorder.ts
```
- These are exactly the ten paths of `git diff --name-only B A`. The numstat R H and the numstat B A are also identical, line for line.
- **Blob check H against A, by node script, exit 0:** each line printed EQUAL, with these blobs:
  - wkb.rs a67aeac5
  - MANUAL-WALKTHROUGH.md 7d5a884e
  - App.command.test.tsx 5bc1e107
  - DescribeSummary.test.tsx 0459a4d7
  - DescribeSummary.tsx 124b9f8c
  - CommandBar.tsx f372f89d
  - ToolSwitch.test.tsx bce838de
  - ToolSwitch.tsx 683abd8b
  - stepRecorder.test.ts 780c7094
  - stepRecorder.ts 478de6f8
  - The script ended with "ALL EQUAL 10". Full ids are in f-07.

## 4. The F1 commit (f-08-q4-diff.txt, f-09-q4-comment.js, f-10-q4-comment.txt)
- **`git diff G A`:** numstat `4	3	frontends/shell/src/admission/DescribeSummary.tsx`. It is one hunk at the end of the JSX comment that sits directly before `<dt>Extent</dt>`. It removes the three lines from "camera where it stands. Not covered: …" to "… which was not checked. */}" and adds four rewrapped lines. Those lines now read "…which only a dev build or a measure / build can select, …". No other line changes, and nothing outside the comment changes; the full text is in f-08.
- **Node script, exit 0.** It takes the comment, reads its line breaks and their indent as one space, and takes finding 1's Old and New from build-reviewer.md section 14 by script:
  - at A: New (267 bytes) appears 1 time and Old (248 bytes) 0 times;
  - at G: New 0 times and Old 1 time;
  - the comment at A equals the comment at G with Old replaced by New once, so no other text of the comment changed;
  - the comment at G equals form section 2.3's twin text, and the comment at A equals that text with the one replacement.
- **Section 8 item 16:** not met at A. The words differ from section 2.3's text only by a gate's AUTONOMY §31 words, which are build-reviewer.md finding 1's New. Item 16 allows that, as build-reviewer.md section 12 also says.

## 5. KNOWN-LIMITATIONS beside the piece (f-11-q5-klgrep.txt, f-12-q5-klgrep2.txt, f-13-q5-klgrep3.txt)
- **Narrow grep.** `git grep -c -F -i` at H over KNOWN-LIMITATIONS.md, for each of the piece's Old and New fragments:
  - **0 hits (rc 1):** "a click inspects the feature", "a click changes the selection, by the mode", "a click on a feature inspects it", "a click on a feature applies the mode", "No command has that name", "No command matches that", "Type ? for the list", "earlier changes are still waiting", "still waiting to be sent", "not sent to the session history", "WKB's empty Point", "a Point with a NaN coordinate", "not established at open", "the canvas fits to features", "dataset-extent operation".
  - **Hits:** "NaN coordinate" 1 line, and "the map fits itself" 2 lines.
  - The broad case-insensitive grep in f-11 found 46 lines. All of them are comments or prose about other matters, or the lines below.
- **The hits, read:**
  - **Item 31 (the NaN line):** "An empty Point (WKB's NaN coordinates) is such a row … each stops the stream by name and is never drawn". This is prose, not a quote of N6. It stays true with N6's New: the refusal still names the row, and is still an `engine.wkb` refusal.
  - **Item 42's note and item 39 ("the map fits itself to the data"):** prose about export and resize, quoting no Extent string. They stay true.
- **Other lines read:**
  - **Items 36 and 38 (the click lines):** paraphrase, "which in Navigate it inspects (unless a pinned feature is kept) and in Select it changes the selection by the chosen mode". They quote neither N3 Old nor New, and they agree with the New.
  - **Item 61:** "the camera fits once, to the first batch that carries geometry … After an Apply or a Clear the fit is armed again". It agrees with the Extent New and does not say "only".
- **Item 8's line from PR 423:** it is about Row scope, the approval dialog and the filter. It names none of the strings the piece changes.

## 6. Ids that stand twice (f-14-q6-dups.js, f-15-q6-dups.txt, exit 0)
- **KNOWN-LIMITATIONS item numbers** (lines starting "<n>. "): 72 distinct at H, none twice.
- **Walkthrough row ids:** the script printed two.
  - **P1:** twice at H, twice at A, twice at R. It is doubled in both parents, so it is not the merge's; it is the known P1 doubling.
  - **E4:** a false positive of my regex. It matched "E4" and "E4.5 (new)", which are two different ids, and it is the same at A and at R.
- None is doubled by the merge.

## 7. Posture (f-16-q7-posture.txt, f-17-q7-productdiff.txt)
- **`git diff --name-only R...H`:** the same ten paths as question 3. The merge base of R and H is R.
- **No manifest, lockfile or workflow file is in it.** A grep for Cargo.toml, Cargo.lock, package.json, package-lock, .github/, workflows, capabilities/, src-tauri/, commands.rs, kernel/, protocol/, tauri.conf, .yml and .yaml found none (rc 1).
- **Added lines:** the only import is in App.command.test.tsx, an existing module's constant (`COMMAND_UNKNOWN_NOTE`).
- **What the product diff changes:** display literals, one template mark, the wkb.rs refusal text and its comment, and comments. Nothing else.
- **(a) What docs/09 covers:** changes nothing. No command, grant, approval, audit or network path is touched.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. No kernel, protocol or admission file is touched, and N6's text rides the existing String detail.
- **(c) What the page is allowed to call:** changes nothing. No `commands.rs`, no src-tauri file and no file under `capabilities/`.
- **In so many words,** the difference adds:
  - no network access;
  - no listening socket;
  - no change to how the data plane admits a consumer;
  - no file under `capabilities/`;
  - no dependency.
- **Against the build gate:** my answers equal build-reviewer.md section 13 (all three "changes nothing").

## 8. CI (f-18-q8-checks-raw.txt, f-19-q8-prview.txt, f-20-q8-checks-masked.txt)
- **PR state:** `gh pr view 424` gives head 093f9ea1…, base release/v0.2, a draft, OPEN.
- **`gh pr checks 424`:** exit 8 (pending). Its output, owner masked:
```
L1 portable correctness · cargo test --workspace (macos-latest)	pending	0	https://github.com/<owner>/spatial-ide/actions/runs/49758123784/job/153286145067	
L1 portable correctness · cargo test --workspace (ubuntu-24.04)	pending	0	https://github.com/<owner>/spatial-ide/actions/runs/49758123784/job/153286146034	
cargo test --workspace (windows-latest)	pending	0	https://github.com/<owner>/spatial-ide/actions/runs/49758123784/job/153286145878	
cargo fmt --check (workspace and src-tauri)	pass	18s	https://github.com/<owner>/spatial-ide/actions/runs/49758123736/job/153285959888	
cfg boundary (PORTABILITY R2)	pass	19s	https://github.com/<owner>/spatial-ide/actions/runs/49758123714/job/153286107189	
every commit is signed off	pass	17s	https://github.com/<owner>/spatial-ide/actions/runs/49758123749/job/153285960579	
no profile path in the range	pass	21s	https://github.com/<owner>/spatial-ide/actions/runs/49758123971/job/153285960338	
ported-notices	pass	8s	https://github.com/<owner>/spatial-ide/actions/runs/49758115152/job/153285929762	
ported-notices	pass	10s	https://github.com/<owner>/spatial-ide/actions/runs/49758123883/job/153285983254	
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	3m34s	https://github.com/<owner>/spatial-ide/actions/runs/49758124085/job/153286005494	
test · verify:plan · queue/site drift	pass	3m54s	https://github.com/<owner>/spatial-ide/actions/runs/49758123714/job/153286107701	
typecheck · build · vitest · cargo test	pass	3m49s	https://github.com/<owner>/spatial-ide/actions/runs/49758124085/job/153286004964	
```
- Three Rust workspace jobs (macOS, Ubuntu, Windows) are still running. Every other check passes, and none is red.

## Findings
1. **CI on PR 424 at H.** Class: Evidence. Must be met before the merge request; no change is asked of the code.
   - The three `cargo test --workspace` jobs (macOS, Ubuntu, Windows) are pending at H.
   - ADV-2026-12-15-02 item 3 requires CI read at the merged head, and form section 5 predicts it green. Until those jobs finish, it is not yet observed.

No Correctness or Documentation finding.

## Files read
- **In ref:** SIZES.txt, ruling-25.md, ruling-02.md, ruling-15.md, f1-report.md, relin-report.md, check-output.txt, build-reviewer.md (whole), form.md (whole).
- **In the worktree, by git:**
  - rev-parse, merge-tree, rev-list and log over B..H;
  - `show --cc H`;
  - diffs B R, B A, A H, R H, R...H and G A;
  - DescribeSummary.tsx at G and A;
  - KNOWN-LIMITATIONS.md at H, by grep and awk lines;
  - MANUAL-WALKTHROUGH.md at H, A and R by script, plus a format grep;
  - `remote get-url origin`.
- **gh:** `pr checks 424` and `pr view 424`.

## Paths needed and not given
None.

## Departures from the brief
- **A cd.** My first Bash call that read the rulings began with `cd /d/wt-data/gn2twin-nr-1216/ref 2>/dev/null;`. The brief says no cd. The cd went into the ref folder, which I was given, and the call only ran cat on full paths and wrote nothing.
- **Start-check output went to the console.** The worktree's three start checks ran in the same call as f-01, and their output was not saved to a file.
- **Code reads went to the console.** The walkthrough row-format grep and the awk of the four doubled rows wrote no file.
- **Extra read-only calls:**
  - `git remote get-url origin`, to give gh the repository;
  - `gh pr view 424`, for the head, base and draft state.
- **An unmasked file.** f-18-q8-checks-raw.txt and f-19-q8-prview.txt hold gh's raw output, and f-18 names the owner. The masked copy is f-20. None of the three is for filing.
- **The E4 false positive.** My row-id regex in f-14 reported E4 as doubled because it matched E4.5. I did not re-run it; question 6 states this.
- **The first line** adds `— <branch> @ <commit>`, as my standing instructions require.

No call was refused.
