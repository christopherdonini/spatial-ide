C-3 ROW: PUBLISHED 92e1342d54f4e37fde2f174c72e872358cc2bb2b; base 1be903fae87f5775be081485f8916b8ec40d0531; +108/-0 over 2 files; entry 85 lines; Part AL 23 lines; rustfmt changes 1; cut check exit 0; sentence check exit 0 (4 sentences, all equal); cites exit 0; quotes exit 0

Base equals M (origin/main). The form's file exists at M (cat-file rc=0).

Append log (w-02):
```
kernel base: lines=896 bytes=48287 sha256=cf6371221d485250254be17657dcc0f071b1b89f928f11f3e816815874b3e77b
walkthrough base: lines=2320 bytes=423390 sha256=764a54eedda69c989be16fde30194780a2383fd4177e229c24dac8f4cb19310b
rust fence: lines=82 bytes=3913 sha256=0543fade944e5de484d050cf23956cffbde6d878341529856fc5feebf790d109
text fence: lines=23 bytes=3871 sha256=b514801fe8beccf1a1254259c79b574b3d3e190d3e2e17e0d688be35704831ae
kernel head: lines=978 bytes=52200 sha256=445f456f9bc9681e5d968e87015fe77d18a18b5e61ab690c06b2becda7e0b632
walkthrough head: lines=2343 bytes=427261 sha256=b9a0ff4a1a71f6b3ce45739c5a327f19e970ba88e4e6e79c3e8018403c6f9092
last part was: ## Part AK — after a paused over-budget 
rc=0
```
The fence hashes equal the form's. Part AK was the last Part and no Part AL existed.

rustfmt: the check exited 1 on one place in the entry. `cargo fmt -p spatial-kernel` then ran. `git diff --name-only` named only the two files, and the second check exited 0. The one change, from the saved output:
```
-            (encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])
+            (
+                encode_polygon(std::slice::from_ref(ring)),
+                [xmin, ymin, xmax, ymax],
+            )
```
The walkthrough was unchanged by rustfmt. The kernel file's entry is now 85 lines, the fence's 82 plus 3.

Cut check (w-09), rc 0:
```
kernel/tests/manual_walkthrough_fixtures.rs: prefix equals base: true; block lines=85
  block differs from fence; differing lines (fence | head):
   (lines 63 to 86 of the block differ: the three-line shift of rustfmt's one change above, and nothing else)
frontends/shell/MANUAL-WALKTHROUGH.md: prefix equals base: true; block lines=23
  block equals fence byte for byte
```
The kernel diff list was printed whole in w-09. It is a pure shift from line 63 on, and the first differing line is the rustfmt tuple.

Sentence check (w-10), rc 0: all four italic sentences are equal to a template in `residencyStatusText` (the `<N>` within-budget sentence, the over-budget sentence with the `<N>` count, the settled-partial sentence and the partial-failure sentence). Sentences=4, unmatched=0.

Numstat after the commit, base to head (the working-tree numstat was identical):
```
23	0	frontends/shell/MANUAL-WALKTHROUGH.md
85	0	kernel/tests/manual_walkthrough_fixtures.rs
```
108 insertions, 0 deletions, within the 120 ceiling.

verify-cites: rc=0, "verify:cites PASS ... (308 loose reference(s) advised above.)". verify-quotes: rc=0, "verify:quotes PASS — 400 checked, 368 verified, 30 baselined ...". The verify-quotes call moved to the background, and I waited for its notice.

After publish, `git status --porcelain` printed nothing. `ls-remote` printed:
```
92e1342d54f4e37fde2f174c72e872358cc2bb2b	refs/heads/cut/c3-walkthrough-row-and-its-fixture
```
No pull request was opened.

df: before step 2, D: 186584 MB free and C: 98450 MB free. At the end, D: 186389 MB and C: 98466 MB.

Files read: the form (whole), the draft (sections 1, 3 and 5), the base's tail and last Part lines of the two target files, `frontends/shell/src/residency/residencyStatus.ts` (the `residencyStatusText` function and the two constants), and my own w logs. Nothing was run in C:/dev/spatial-ide after the worktree was made.

Paths needed and not given: none.

Departures: the draft's section 3 says to append on E-1's row branch, and I appended on main, as the form and ADV-2026-12-17-50 item 3 take it. I opened the verify-quotes task output file once. It was empty, and it was a mistake against the brief's "open nothing else". The commit message body names the one rustfmt change in words and has no other body line. It carries the session line.

Files: D:/wt/c3row/kernel/tests/manual_walkthrough_fixtures.rs and D:/wt/c3row/frontends/shell/MANUAL-WALKTHROUGH.md. The scripts and logs are in D:/wt-data/c3row-1217/w, named w-01 to w-13.

REPORT PATH: state/consults/gates/2026-12-17-c3-walkthrough-row-and-its-fixture-worker-report.md

No call was refused.
