WIRE D1: PUSHED 53e454b6fd8165a74c01754b3bbc1ef0e84411d6; parent 1e9180f1b05d569bbd6eedba19684741fbc5f07c; numstat 1/1 kernel/tests/skp_projection.rs; script exit 0

Step 2 log (w-01.log):
```
NEW=(X9, above, compares the code and the key set of `fields` only)
bytes=63 sha256=a7f9e04728aa00431cbc581ab982d25b005a71af30c0968ec912a49e784fc524
BEFORE: /// case, written out here (X9, above, compares the key sets only). The `column_unknown` case
AFTER: /// case, written out here (X9, above, compares the code and the key set of `fields` only). The `column_unknown` case
rc=0
```
Checks, before the commit (w-02.log, w-03.log):
```
1	1	kernel/tests/skp_projection.rs
rc=0
diff --git a/kernel/tests/skp_projection.rs b/kernel/tests/skp_projection.rs
index fecd41968..7f968e06a 100644
--- a/kernel/tests/skp_projection.rs
+++ b/kernel/tests/skp_projection.rs
@@ -716 +716 @@ fn every_projection_refusal_matches_its_committed_error_fixture_shape() {
-/// case, written out here (X9, above, compares the key sets only). The `column_unknown` case
+/// case, written out here (X9, above, compares the code and the key set of `fields` only). The `column_unknown` case
rc=0
```
After the commit: `git status --porcelain` printed nothing. `git diff --numstat 1e9180f1b05d569bbd6eedba19684741fbc5f07c HEAD` printed:
```
1	1	kernel/tests/skp_projection.rs
```
ls-remote:
```
53e454b6fd8165a74c01754b3bbc1ef0e84411d6	refs/heads/cut/strings-g-ac10-wire-refusals-13-to-20
```
Before the change: fetch ok, HEAD was 1e9180f1b05d569bbd6eedba19684741fbc5f07c, porcelain empty.
Files read: the reviewer's report at commit 2d8377379e (through git show, by the script), and kernel/tests/skp_projection.rs (by the script). The script is w-01.mjs and the message file is w-msg.txt, both in D:/wt-data/gac10wire-d1-1218/w.
Departures: the session line I added to the commit message is the one in my system reminder. The NEW text contains inner backticks around `fields`, and the first-to-last-backtick rule took it whole. No build or test was run, as ordered.
REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-d1-worker-report.md
No call was refused.
