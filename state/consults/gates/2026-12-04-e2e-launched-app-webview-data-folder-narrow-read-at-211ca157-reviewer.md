# e2e-launched-app-webview-data-folder: the narrow read, the reviewer, at 211ca157 (PASS)

*The reviewer's narrow read of the one commit after the build gate (node:e2e-launched-app-webview-data-folder@narrow-read-reviewer), as the form's Amendment 2 item 3 and ADV-2026-12-04-06 item 3 require (`governance/forms/frontends/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION.md`; `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-06-the-webview-readme-sentence-lands-n1-and-n2-both-one-branch-commit-and-a-narrow-read-the-port-runs-go-with-their-bounds.md`), at the branch head 211ca1576c2dfc4733a8f65294b0beea34f07c82, whose parent is the build gate's head 23b3c973fbb316d7063b890edf19cc46408d69b1. Filed by the custodian from the reviewer's final message, below the rule, byte for byte with the two-space indent the harness adds removed (11464 bytes, sha256 cc101b876e53fd1e9422735353efcc46d15ada07e5294490a567de625c91edf4). The reviewer was dispatched as logged at 2026-12-04T02:32:49Z, and its message was received before 2026-12-04T02:35:41Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:32:45.092Z to 2026-12-04T02:34:54.412Z, 33 on claude-opus-5-5; its calls: Bash 32, Read 10, SubagentHandback 1. 16 of its Bash calls had the main checkout as their working folder, the harness's default for an agent; none names it in its input. Nothing is changed or masked.*

---

VERDICT: PASS — cut/e2e-launched-app-webview-data-folder @ 211ca1576c2dfc4733a8f65294b0beea34f07c82 (parent 23b3c973fbb316d7063b890edf19cc46408d69b1). The commit makes exactly Amendment 2 item 2's three changes. The README paragraph matches both fences byte for byte. The test file passes 16 of 16, and the N1 mutant fails the kept-store test at the new line. Correctness, Evidence and Documentation have no findings.

Pre-check: HEAD was 211ca157…, and its parent is 23b3c973…. The porcelain was empty at the start and again after the restore. All three ref files match the brief's sizes and sha256s: the form copy is 20426 bytes (1cdbc5dc…), the ruling 6223 bytes (f350c304…) and my build-gate report 19061 bytes (e61d8ecb…).

## 1. Scope
- `git diff --numstat 23b3c973 HEAD` lists two files. `frontends/shell/e2e/README.md` is 1 added and 1 deleted. `frontends/shell/e2e/scratchStore.test.mjs` is 2 added and 1 deleted. No other file changed.
- README: the last paragraph's one line is replaced. By h-01, the new paragraph is the old one with the one sentence inserted after the third sentence, and no other byte differs.
- Test file: N1's line is added, and N2's line is changed (both literals). No other line changed.
- HEAD's parent is 23b3c973. Met.

## 2. The README paragraph, by script (h-01-readme.mjs and h-01-readme.log)
Each text below is taken without its final line feed.
- Amendment 2 item 1 fence text (form copy at 960fe260): 951 bytes, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f.
- ADV-2026-12-04-06 item 1 fence text: 951 bytes, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f.
- README last paragraph at the head: 951 bytes, sha256 c034c2bbe3484b6ab0dee832f5e3b7ffeb8be2568aefaea3626b0ad0c1938d0f. It is byte-identical to both fences (string equality, all three pairs true), and it is one line with no LF inside.
- README last paragraph at 23b3c973: 813 bytes, sha256 30f5d03041512fd1ba4508bef43368b1da6653bd8e9293e23d653d2e7f5579fe. It stood once in that file, as its end. Inserting the one sentence after its third sentence gives the head paragraph exactly.
- File ending: the README ends with exactly one LF (not two). It has no CR, and it is 113290 bytes.
- Rest of the file: everything before `## The store of a launched app (scratch store)` is equal to 23b3c973. Within that section, everything but the last paragraph is equal too. The section occurs once and is still the file's last section. Met.

## 3. N1 and N2, by the code
- **N1.** In `a_kept_store_launch_uses_the_same_webview_folder`, the line `  assert.equal(kept[WEB], join(OUT, "webview"));` is new. It stands directly before the old `  assert.equal(kept[WEB], fresh[WEB]);`. `OUT` is `join(base, "out")`, the test's temporary out folder, so the line pins the kept store's folder to `webview` under that folder. Met.
- **N2.** `the_own_store_launch_sets_no_webview_folder` has two literals on its second assertion line. The hex of each (h-02) is `22583a5c5c6d696e6522`: a quote, X, a colon, two backslashes, mine, a quote. Each evaluates to the string X:\mine with one backslash. Only that one line in the file contains `X:`.
- **The test still covers pass-through.** The assertion still sets `[WEB]` in the environment it passes with `OWN_STORE_WORD: "1"`, and checks that the result's `[WEB]` is that same value unchanged. Met.
- **Side note on h-02.** The Bash tool collapsed `\\` in my heredoc, so the script's extra "old literal remaining" count looked for the wrong string and proves nothing. The hex dump and the one-line `X:` count are the evidence.

## 4. The test file, once (h-03-test-head.log)
- Command: `timeout 120 node --test e2e/scratchStore.test.mjs`, run from frontends/shell at the head. Exit 0.
- Result: tests 16, pass 16, fail 0, cancelled 0, skipped 0.
- `D:/wt/webview/frontends/shell/e2e/out` does not exist after the run (ls exit 2), so it holds no `webview` folder. My TMP was empty after the run, and the porcelain was empty.

## 5. The N1 mutant, observed once and reverted
- **Copy.** I copied lib.mjs to `D:/wt-data/webview-gate/h-04-lib.head.mjs`. Both files hash to sha256 ad8e90d2ccf01146b0105911a70abedc41fa174829d945abde3df7850058b5fa. The head blob is 72f9a754e20210bc5e9c793e77ebe0e870607e39, and it equals hash-object of the working file.
- **Mutant.** One anchored `node -e` command. It counts occurrences of the line `  if (web) child.WEBVIEW2_USER_DATA_FOLDER = web;` plus its LF, and exits 3 unless there is exactly one. It replaced that line with `  if (false) child.WEBVIEW2_USER_DATA_FOLDER = web;`, so the variable is set for no store. It printed "replaced 1" and exited 0. The mutant's sha256 is f542c3fb8939a6fe5dca93f029ca6e3920800cf7006aaf292b0cf121d83bd366. `git diff --stat` showed lib.mjs only, 1 line added and 1 deleted.
- **Run** (h-05-test-mutant.log): exit 1. Tests 16, pass 14, fail 2. Fourteen tests passed: the_launch_gets_a_store_of_its_own, a_suites_own_folder_is_kept, the_own_store_only_by_the_word, an_app_already_listening_is_not_attached_without_the_word, the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment, a_fresh_store_keeps_the_own_audit_log, a_set_audit_log_is_kept, a_started_suite_attaches_to_its_starters_app, without_the_name_the_refusal_stands, the_word_keeps_one_meaning, a_named_suite_with_no_app_takes_no_own_store, console_names_its_store_to_the_suites_it_starts, the_own_store_launch_sets_no_webview_folder and the_launch_leaves_process_env_unchanged. Two failed:
  - `a_fresh_store_launch_uses_the_checkouts_webview_folder` failed at its first `assert.equal`, with actual undefined and expected `<TMP>\spatial-scratch-test-…\out\webview` (stack frame line 108 of the head file).
  - `a_kept_store_launch_uses_the_same_webview_folder` failed at line 115 of the head file, which is N1's new line. Actual was undefined, and expected was the same `…\out\webview`. The old line (116) was never reached. Under this mutant, `fresh[WEB]` is also undefined, as the fresh test's failure shows, so the old line's strictEqual(undefined, undefined) would hold. So it is the new line that catches the mutant. Met.
- **Restore.** I copied h-04 back with cp. Its sha256 is ad8e90d2…b5fa again, and hash-object gives 72f9a754… again, which equals HEAD's blob. The porcelain has 0 lines, HEAD is still 211ca157…, and e2e/out is still absent.

## 6. The worker's runs (read only, not re-run)
- **x-03-test.log.** It reports tests 16, pass 16 and fail 0. It has 16 lines marked passing and 0 marked failing.
- **x-01-apply.mjs checks before it writes.** It takes the fence from the form copy's Amendment 2. Before any write it requires all of the following, and `fail()` exits 1 if any check fails:
  - the fence is one line, of 951 bytes and sha256 c034c2bb…;
  - the inserted sentence stands once in the new paragraph;
  - the old paragraph, which is the new one minus the sentence, ends the README and stands once in it;
  - N1's old line stands once;
  - N2's single-backslash literal, built with `String.fromCharCode(92)`, stands exactly twice, both times on one line.

  Only after all of these checks does it call `writeFileSync`, on the two files. It compares the paragraph by hash and length rather than by Buffer.equals, but it takes the text directly from the fence it hashed.
- **x-02-check.mjs compares byte for byte.** It compares the fence line with the README's last line using `Buffer.equals`, requires exactly one final LF, and exits 1 on a mismatch. In this file the last paragraph is one line, so the last line is the whole paragraph. It reads the form only, not the ruling; my h-01 covers the ruling.
- **Timing.** The x-01, x-02 and x-03 files are timed 03:29:11, 03:29:15 and 03:29:22 (+0100), before the commit at 03:30:45 (+0100). x-04-cites.log ends with verify:cites PASS.

## 7. The posture
The commit touches no file under frontends/shell/src-tauri, kernel, protocol or docs (diff --name-only: empty). It changes one README paragraph and two test lines, and lib.mjs is unchanged.
Posture (a): changes nothing.
Posture (b): changes nothing.
Posture (c): changes nothing.

## Findings
- **Correctness:** none.
- **Evidence:** none. The README paragraph matches both fences by script. The test file passes 16 of 16 at the head. The N1 mutant was observed once and reverted, and the kept-store test failed at N1's new line.
- **Architecture:** none.
- **Documentation:** none in this commit's three changes. N3 (the doc comment above `attachOrLaunchExe`) is still as it was, outside this commit, and goes to the S3 follow-up node as Amendment 2 item 4 says. It is not a Correctness defect.

## Files read
- D:/wt-data/webview/ref/E2E-LAUNCHED-APP-WEBVIEW-DATA-FOLDER-PREREGISTRATION-at-960fe260.md (Amendment 2 whole, and the heading list)
- D:/wt-data/webview/ref/2026-12-04-advisor-ruling-adv-2026-12-04-06-the-webview-readme-sentence-lands-n1-and-n2-both-one-branch-commit-and-a-narrow-read-the-port-runs-go-with-their-bounds.md (whole)
- D:/wt-data/webview/ref/2026-12-04-e2e-launched-app-webview-data-folder-build-gate-at-23b3c973-reviewer-at-960fe260.md (whole)
- The diff 23b3c973..HEAD (whole)
- D:/wt/webview/frontends/shell/e2e/scratchStore.test.mjs (whole)
- D:/wt/webview/frontends/shell/e2e/lib.mjs: `launchEnv` and the two comment lines above it
- D:/wt/webview/frontends/shell/e2e/README.md: the scratch-store section, by the diff and by h-01; the base copy by `git show`
- D:/wt-data/webview/x-01-apply.mjs, x-02-check.mjs, x-03-test.log (tail and grep counts), x-04-cites.log (tail), x-05-msg.txt

## Commands run (exit codes)
1. rev-parse HEAD and HEAD^; status --porcelain; diff --numstat: 0, 0, 0
2. git diff 23b3c973 HEAD; ls of the two D: folders; sha256sum and wc -c of the ref files: 0
3. grep -n of the form's headings: 0
4. grep -n of launchEnv and WEBVIEW2_USER_DATA_FOLDER in lib.mjs: 0
5. Write h-01-readme.mjs by heredoc, then node it (log h-01-readme.log): 0
6. Write h-02-literals.mjs by heredoc, then node it (log h-02-literals.log): 0. ls e2e/out: 2 (absent)
7. grep -c of `X:` in the test file: 0 (count 1). od -c of h-02's line: 0
8. timeout 120 node --test e2e/scratchStore.test.mjs at the head (log h-03-test-head.log): 0. ls e2e/out: 2 (absent). Porcelain: 0
9. tail of h-03: 0
10. cp lib.mjs to h-04-lib.head.mjs; sha256sum both; rev-parse of the HEAD blob; hash-object: 0
11. Anchored node -e mutation: 0 ("replaced 1"). sha256sum; diff --stat; diff: 0
12. timeout 120 node --test e2e/scratchStore.test.mjs on the mutant (log h-05-test-mutant.log): 1, as expected
13. grep of the stack frames in h-05: 0
14. cp h-04 back; sha256sum; hash-object; porcelain (0 lines); rev-parse HEAD; ls e2e/out (absent): 0
15. cat of x-01, x-02 and x-05; tail of x-03 and x-04; ls -l of x-*; git log -1: 0
16. grep -c of the pass and fail marks in x-03 and h-03; diff --name-only restricted to src-tauri, kernel, protocol and docs (empty): 0

Every node command ran with TMP and TEMP set to D:/wt-data/webview-gate/tmp. The new files in D:/wt-data/webview-gate are h-01-readme.mjs, h-01-readme.log, h-02-literals.mjs, h-02-literals.log, h-03-test-head.log, h-04-lib.head.mjs and h-05-test-mutant.log; no earlier file was overwritten. No npm, cargo, tauri, app, e2e suite or port was used, and there were no git writes. No hook refused a call.

REPORT PATH: state/consults/gates/2026-12-04-e2e-launched-app-webview-data-folder-narrow-read-at-211ca157-reviewer.md
