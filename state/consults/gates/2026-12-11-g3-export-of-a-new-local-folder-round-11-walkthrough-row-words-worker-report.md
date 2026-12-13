# G3 round 11: the walkthrough row made true by one pair at 1d096648 (ADV-2026-12-11-15)

*Filed by the custodian. The report of the worker (Sonnet), the one pair of ADV-2026-12-11-15 in the walkthrough row; by the facts script its first call was at 2026-12-11T09:40:22.325Z and its last at 2026-12-11T09:41:10.344Z, on claude-sonnet-5-5 alone, its calls Bash 16, Write 4, SubagentHandback 1; the 8 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T09:41:39Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3492 bytes, sha256 1dae31ab2040e27eddb6b603594d0bb4dc2a30804949cfebe508ba57f80e13ae). Nothing is changed. Its hand-back has no REPORT PATH line; it is filed at the path its brief named. One departure is the custodian's: the brief called the pair file one object, and it holds an array of one; the worker took its one element.*

---

G3 ROUND 11 WORDS: W 1d096648edbd1b1389a1f6339119990b33da3ade, pushed; one pair, one file

Model: Sonnet 5.5. df at start (MB): C: 46385 available; D: 144654 available.

Steps:
1. Checks: HEAD was H (a386b6e3...), ls-remote printed H, porcelain empty. SIZES.txt: pair.json 385 B and msg-words.txt 316 B, both sha256 matched (b4978aef..., fe1e69ce...).
2. Apply: w-01-apply.mjs exit 1 (log w-02-apply.log). It threw ENOENT on 'D:\wt\g3\undefined', so nothing was written. pair.json is a JSON array holding one object, not a bare object, so p.file was undefined. The check script w-03-check.mjs failed the same way (w-04-check.log). I made w-05-apply.mjs and w-06-check.mjs, each w-01/w-03 plus `Array.isArray(p0) ? p0[0] : p0`. w-05 exit 0 (w-07-apply.log): "before old=1 new=0", "after old=0 new=1". w-06 exit 0 (w-08-check.log): PASS name-only is the one file; PASS H file with pair equals worktree; PASS one removed, one added; PASS same first cell. Cell printed: | `FILTERED'`
3. Commit: `git add` of the one file; `diff --cached --name-only` listed only that file; porcelain showed only `M  frontends/shell/MANUAL-WALKTHROUGH.md`. `commit -s -q -F msg-words.txt` exit 0. No sign-off line typed.
4. Push (its own call) printed a386b6e3..1d096648. A new call's ls-remote printed 1d096648edbd1b1389a1f6339119990b33da3ade. HEAD is the same sha. Porcelain empty.

show --stat W: frontends/shell/MANUAL-WALKTHROUGH.md | 2 +-, 1 file changed, 1 insertion(+), 1 deletion(-).

diff -U0 H W (whole):
@@ -418 +418 @@ only what the numbered Part G step *claims* that the script cannot assert.
-| `FILTERED'` | G8 (the sentence-and-manifest half only) | the summary's `filter_scope` is `null` under the whole-file scope with a filter active; the published manifest's own `operation.filter` reads `whole-file` and the bundle's row count equals the FULL dataset, both by the manifest's own claim and by the conforming reader's independent decode — the active filter never leaks into the published rows | **G8's own filter sentence under Current view** (the suite never summarises that case) and **G8's dismissed picker**: `FILTERED'` always exports to a real success and never dismisses anything |
+| `FILTERED'` | G8 (the sentence-and-manifest half only) | the summary's `filter_scope` equals `publish.rs::WHOLE_FILE_FILTER_SENTENCE`, which the suite reads from the source at its start, under the whole-file scope with a filter active; the published manifest's own `operation.filter` reads `whole-file` and the bundle's row count equals the FULL dataset, both by the manifest's own claim and by the conforming reader's independent decode — the active filter never leaks into the published rows | **G8's own filter sentence under Current view** (the suite never summarises that case) and **G8's dismissed picker**: `FILTERED'` always exports to a real success and never dismisses anything |

Files read: D:/wt-data/g3-r11w-1211/ref/SIZES.txt (whole), pair.json (whole, through the scripts and a keys check), msg-words.txt (sha and size only, then used by commit -F), frontends/shell/MANUAL-WALKTHROUGH.md at H and in the worktree (through the scripts).

Departure: pair.json is an array of one object ({name: "FILTERED-row", file, old, new}); the brief said one object. I added the one-line array unwrap in w-05 and w-06. The first run wrote nothing.

Report path: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-walkthrough-row-words-worker-report.md

No call was refused.
