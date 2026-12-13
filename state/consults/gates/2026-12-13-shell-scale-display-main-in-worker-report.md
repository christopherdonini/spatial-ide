# The scale display (shell-scale-display), its main-in at 8e5dbb73: the worker's report, in two hand-backs

*Filed by the custodian. The report of the worker (Sonnet, by its agent definition) that made the scale display's main-in at 8e5dbb73 (ADV-2026-12-13-06 item 1; ADV-2026-12-13-07; ADV-2026-12-13-08), in two hand-backs, each below as received: the first stopped at its step 6, and ADV-2026-12-13-08 answered it; the second published the head fe0bfeed. By the facts script its first call was at 2026-12-13T02:34:56.120Z and its last at 2026-12-13T02:59:11.771Z, on claude-sonnet-5-5 alone, its calls Bash 46, Read 6, Write 14, SubagentHandback 3; the 23 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script counts three hand-back calls; the custodian received the two reports filed here. The first was received before 2026-12-13T02:38:37Z and the second before 2026-12-13T02:59:25Z (date -u, the hold note), each saved by the Write tool with the harness indent removed (3073 bytes, sha256 71efbabdd5c124a0f5d3457f44bfa1a4dc6bdc00e190c93657daa0c1c7a25bb9; 1885 bytes, sha256 a454d86131e67970df1f535d1c1535a9b08efbad30d5ca78f4a628cf71ea8cc7). Its brief named this path and asked for a REPORT PATH line; neither hand-back carries one. Nothing is changed.*

---

## The first hand-back

SCALE MAIN-IN AT 56897cb4: STOPPED at step 6: `npm run verify` exited 2 on a typecheck error. Nothing was pushed.

- **Step 1:** HEAD was 56897cb477be31fed65a898a38dde8a3b3936de1. Porcelain was empty. Branch was cut/shell-scale-display. ls-remote printed 56897cb4... refs/heads/cut/shell-scale-display. M was a commit and T was a tree. Disk Available was C: 44287 MB, D: 212116 MB. The ruling and ref sizes/sha256 checks were all OK (rc 0).
- **Merge conflict list:** exactly KNOWN-LIMITATIONS.md and frontends/shell/MANUAL-WALKTHROUGH.md.
- **Index check (verbatim):**
  - names KNOWN-LIMITATIONS.md,frontends/shell/MANUAL-WALKTHROUGH.md OK
  - KNOWN-LIMITATIONS.md 8a3cdd68f68c39cca937c4933ed231c9089531f1bc78b06d4ddc8238c68c6d8e OK
  - frontends/shell/MANUAL-WALKTHROUGH.md c1097478152d004b6472e73cf2ef67cd7a414d928b63e18a35a50f0a36076e4d OK
  - unmerged "" OK
- **Merge commit heads (HEAD, ^1, ^2):** H = 49e424d5de905310eb7415f066ecefad81a365a6, then S 56897cb4..., then M 8e5dbb73....
- **Words commit:** W = e0c1f5ea5db1ec32382dff1d0e2ac043305f5766, with parent H. The script output was "frontends/shell/src/layout/scaleBar.ts new 1 old 0 newlines 70 70" and "frontends/shell/e2e/README.md new 1 old 0 newlines 987 987". The numstat was `1 1` for each of the two paths.
- **Cite check:** exit 0. The last line was "verify:cites PASS — every rooted (in-tree) path:line reference across 5214 file(s) resolves. (321 loose reference(s) advised above.)"
- **Verify run:** exit 2, with the log's last line "rc=2". The failure is in the typecheck step (quoted verbatim from w-08-verify.log):
  - `src/layout/StudioLayout.words.test.tsx(19,7): error TS2322: Type '{ "topBar.tools": null; ... }' is not assignable to type 'Slots'.`
  - `Property '"status.scale"' is missing in type '{ ... }' but required in type 'Record<"region.map" | ... | "topBar.tools", ReactNode>'.`
  - Paraphrase: main's StudioLayout.words.test.tsx builds a Slots object without the `status.scale` slot that the scale branch's Slots type now requires. The merge's textual result does not compile. This is a needed fix outside the brief, so it goes to the advisor.
  - The test and build parts did not run, so there are no test counts.
- **Porcelain after the run:** empty.
- **ls-remote after publishing:** not run. The push was not made, so origin still has S.
- **Files written (all in D:/wt-data/scale-mainin-1213/w/):**
  - w-00-sizes.mjs, w-00-sizes.txt
  - w-01-entry.txt, w-01b-disk.txt
  - w-02-merge.txt
  - w-03-check.mjs, w-04-check.txt
  - f-msg-merge.txt, f-msg-words.txt
  - w-05-words.mjs, w-06-words.txt
  - w-07-cites.txt
  - m-01-hold.txt, w-08-verify.log
  - The local branch holds the two unpublished commits H and W.
- **Departures from the brief:**
  - I started a one-line `echo waiting` background call to have something to wait on. Its notice arrived first; I did not read any task output file.
  - I read the first-line ruling files via the Read tool.
  - No sizes line was stated for the ref folder's words JSON beyond the SIZES check, which was OK.

No call was refused.

## The second hand-back

SCALE MAIN-IN AT 56897cb4: PUBLISHED fe0bfeed171815437cdf604fdc140b5bb767a9f5; merge 49e424d5; words e0c1f5ea; fix fe0bfeed; verify exit 0; build exit 0; cite check exit 0

- **Ruling check:** ruling-08.md is 2224 bytes with sha256 a64e312d5513f0961ac175ec65e20740d983b0ecdc6ed66133e350e76d2bbd4b. Both match.
- **Fix script (w-10-fix.txt):**
  - HEAD was e0c1f5ea... and the porcelain was empty.
  - The `"status.sourceWatch": null,` line occurs once in StudioLayout.test.tsx at HEAD and once in the words test.
  - The new `"status.scale": null,` line occurs once, and the newline count went from 71 to 72.
  - Numstat: `1	0	frontends/shell/src/layout/StudioLayout.words.test.tsx`.
- **Fix commit heads:** HEAD is fe0bfeed171815437cdf604fdc140b5bb767a9f5 and HEAD^ is e0c1f5ea5db1ec32382dff1d0e2ac043305f5766.
- **Cite check:** exit 0. The last line was "verify:cites PASS — every rooted (in-tree) path:line reference across 5214 file(s) resolves. (321 loose reference(s) advised above.)"
- **Verify:**
  - Exit 0; the log's last line is "rc=0".
  - Summary lines: " Test Files  138 passed (138)", "     Tests  1741 passed (1741)".
  - Two further summary lines: "== 76 passed, 0 failed ==" and "== 30 passed, 0 failed ==".
  - No typecheck error.
- **Build:** exit 0 ("rc=0"); the last build line is "✓ built in 5.51s". The only warning was the chunks-over-500-kB notice.
- **Porcelain after the runs:** empty.
- **ls-remote after the push:** `fe0bfeed171815437cdf604fdc140b5bb767a9f5	refs/heads/cut/shell-scale-display`. The push moved the branch from 56897cb4 to fe0bfeed.
- **Files written since w-09 (all in D:/wt-data/scale-mainin-1213/w/):** w-09-fix.mjs, w-10-fix.txt, f-msg-fix.txt, w-11-cites.txt, m-02-hold.txt, w-12-verify.log, m-03-hold.txt, w-13-build.log.
- **Departures:** none. The fix script also did the ruling check, as the brief asked.

No call was refused.
