N2 ON MAIN: PUBLISHED dc0116f0ee7751a64903cac8e7d913253afe8828; base 831cac7aad31b6f204500a2d0427af76a3e23f78; +12/-4 over 4 files; pre-checks exit 0; change script exit 0; vitest exit 0; M-N2 vitest exit 1, restored yes; cites exit 0; quotes exit 0

Logs are in D:/wt-data/n2main-1217/w.

Step 2 (w-01-precheck.log), whole:
```
frontends/shell/src/feature/OpenDuringExportAsk.tsx 0959c22cbdcb5983967051118de87664b694745c
OK   blob frontends/shell/src/feature/OpenDuringExportAsk.tsx
frontends/shell/src/App.selection.test.tsx ff294e513ac2e8554a53c079c95433f69707ec50
OK   blob frontends/shell/src/App.selection.test.tsx
OK   W11 once at base
OK   W11 once at 3dc446a6
OK   rows differ
OK   differ starts after marker (prefix 606, marker end 604)
OK   no 88
OK   87 followed by 90
["    An export opens a Save picker. If th","    <!-- The advisor's wording under the",""]
OK   three lines between
OK   line 1 indented text
OK   line 2 indented comment
OK   line 3 empty
PRECHECK PASSED
rc=0
```
Step 3: hash-object after checkout gave d102c108c8754caa1977777057b24e5cf8cfc467 and 3e0eee578dfba1289f5e453f710024b586c29396, equal to the consult's 3dc446a6 blobs. Log w-02-change.log, whole:
```
ok: one W11 row at 3dc446a6
ok: one W11 row at base
ok: comment fence start
ok: one placeholder
item bytes 1302 sha256 b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3
comment bytes 2619 sha256 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7
ok: item bytes and sha256 equal the consult
ok: comment bytes and sha256 equal the consult
ok: 87 then 90 at base
ok: line 87+2 is the comment line
ok: item stands once
ok: comment stands once
ok: file minus inserted lines equals base
ok: walkthrough line count unchanged
ok: differing line is the W11 line
ok: exactly one walkthrough line differs
ok: W11 equals 3dc446a6 row
ok: item 88 present
list from its start through the item after 88: 17,18,19,20,21,22,23,24,25,26,27,28,30,31,32,33,34,35,36,37,38,39,40,41,45,46,47,51,52,53,54,55,56,57,58,59,60,61,62,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,86,87,88,90
ok: item numbers of the list holding 88 ascend from its start through 88 and the next
ascend to the end of file from that list start: true
KNOWN-LIMITATIONS.md: base lines 629 bytes 336545 sha256 e3076819db916c2b95050cbbdbedf3f6df2cdfdea4a79d605054fec5816c1431; head lines 633 bytes 340469 sha256 8e799778870cf0b83504bbd3091826c2de5ba6427613eac14204f9cd88080867
frontends/shell/MANUAL-WALKTHROUGH.md: base lines 2344 bytes 427261 sha256 b9a0ff4a1a71f6b3ce45739c5a327f19e970ba88e4e6e79c3e8018403c6f9092; head lines 2344 bytes 426995 sha256 e9aca53408330f4b05f040fe4e30e72f0bc0f950ef5351069cbd26c52e8c3354
rc=0
```
Holds, each log's last line is rc=0 (hold files m-01 to m-05, each ending MACHINE_RELEASED):
- w-03-ci-bv.log (npm ci, bundle-viewer)
- w-04-ci-shell.log (npm ci, shell)
- w-05-build.log (npm run build)
- w-06-vitest.log
- w-07-mutation.log (the mutation script's own log; it ends rc=0, the script's exit)

Test summary (w-06-vitest.log):
```
 Test Files  1 passed (1)
      Tests  33 passed (33)
```
The commit was made once all four files were staged. Subject as the brief gave it, with the Co-Authored-By and Claude-Session trailers.

M-N2 (the comment at 3dc446a6 names this test and this assertion; w-07-mutation.log and w-07-mutation-vitest-full.log). Before the mutation the file's sha256 was b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e. The mutation replaced the text inside the ask's `<p className="open-during-export-text">` with the base's text ("[P6 placeholder] An export of the open dataset is still running..."). Vitest exit code was 1. After `git checkout --` the sha256 was the same, so the file is restored.
```
 FAIL  src/App.selection.test.tsx > App: tools, the click, the selection and the inspection (milestone 2, phase B), through the real App > RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome
AssertionError: the ask's line is the sitting script's words: expected '[P6 placeholder] An export of the ope…' to be 'An export of the open dataset was run…' // Object.is equality
```
This is the test and assertion M-N2 names.

Numstat, base to HEAD (w-08):
```
4	0	KNOWN-LIMITATIONS.md
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
2	0	frontends/shell/src/App.selection.test.tsx
5	3	frontends/shell/src/feature/OpenDuringExportAsk.tsx
```
That is 12 changed lines, within the 40 ceiling, with 0 deletions in KNOWN-LIMITATIONS.md. `git status --porcelain` was empty (w-09, rc=0).

Verifiers:
- verify-cites exited 0 (w-10-cites.log; "5752 file(s) resolves", 308 loose references advised).
- verify-quotes exited 0 (w-11-quotes.log; 423 checked, 0 errors).
- verify-quotes moved to the background after 180 s; I waited for its notice and read the log it wrote.

Remote: `dc0116f0ee7751a64903cac8e7d913253afe8828	refs/heads/cut/strings-n2-the-ask-while-an-export-runs`. No pull request was opened.

df -m (D: / C: free, MB), at the start and at the end:
- Start: 168368 / 98237.
- End: 168062 / 100020.

Files read:
- The form.
- The consult.
- `git show 3dc446a6:frontends/shell/src/App.selection.test.tsx`, through grep for M-N2.
- Inside the scripts: the ruling file, the draft file, KNOWN-LIMITATIONS.md and the walkthrough.

Paths needed and not given: none.

Departures from the brief and the form:
- The mutation script also writes the full vitest output to w-07-mutation-vitest-full.log. It runs vitest through spawnSync with shell:true, which prints a Node DEP0190 deprecation warning in its log.
- The change script finds item 88's insertion line as item 87's line plus 3. The brief's wording was "right after item 87's comment line".
- I ran the base-commit fetch and the rev-parse in C:/dev/spatial-ide before the worktree existed, as the brief ordered, and nothing there afterwards.

REPORT PATH: state/consults/gates/2026-12-17-strings-n2-the-ask-while-an-export-runs-build-worker-report.md

No call was refused.
