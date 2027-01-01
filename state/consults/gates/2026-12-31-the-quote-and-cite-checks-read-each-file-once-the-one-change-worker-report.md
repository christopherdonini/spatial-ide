CHANGED. Head 2e7688885f839c9bc27c9cea65e1206c400a08b1: readBlobs gives an empty map when git's first call fails; 7 + 19 lines in two files
REPORT PATH: state/consults/gates/2026-12-31-the-quote-and-cite-checks-read-each-file-once-the-one-change-worker-report.md

Already there and used: gitShowFile in verify-quotes.mjs already asks `git show` for any key the map lacks and reports a failure as `unresolvable rev`; runVerifyQuotes is exported. No library or dependency does more here.

Change (gitBlobs.mjs; the `--batch` call and its check untouched):
```
+// When git's first call fails as a whole, the map is empty and the caller asks for every file one by one.
-  const heads = git(['--batch-check=...'], asked).toString('utf8').split('\n');
+  let heads;
+  try {
+    heads = git(['--batch-check=...'], asked).toString('utf8').split('\n');
+  } catch {
+    return texts;
+  }
```
(`...` stands for the unchanged format string.)

Test, gitBlobs.test.mjs: "a hash reference at a reflog revision that does not exist is reported by name, beside another finding" (+19 lines, with the `crypto` and `runVerifyQuotes` imports). It asserts two hashFindings: `sha256 mismatch ... @ HEAD:` and `unresolvable rev "HEAD@{999}" for "T.md"`.
- Red before the change: `Error: Command failed: git cat-file --batch-check=%(objectname) %(objecttype) %(objectsize)` (thrown out of readBlobs, via readAhead and runVerifyQuotes).
- Green after. Under the mutation (guard removed): 137 tests, 136 pass, 1 fail, only this test, same message. Guard put back; the diff showed only this change.

Counts after the change: gitBlobs 2/2, verify-quotes 71/71, verify-cites 64/64; together 137/137, 0 skipped. The two checks over the whole tree were not run.

Numstat origin/main...HEAD without the form (added/deleted): gitBlobs.mjs 60/0, gitBlobs.test.mjs 50/0, movedMap.mjs 13/3, verify-cites.mjs 15/2, verify-quotes.mjs 31/4; 169 added + 9 deleted = 178, over the form's 160 as ordered. Form unchanged.

Dependency: none added; the test uses only Node's own modules and the repository's own.

Open: `git commit -s` put the Signed-off-by line after the Co-Authored-By line, so Co-Authored-By is not the last line of the message. Not amended. Branch not published; tree clean. Logs are in D:/wt-data/checks-1231/change/logs. Model: Sonnet 5.6 (claude-sonnet-5-6); no override, no context handoff.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
