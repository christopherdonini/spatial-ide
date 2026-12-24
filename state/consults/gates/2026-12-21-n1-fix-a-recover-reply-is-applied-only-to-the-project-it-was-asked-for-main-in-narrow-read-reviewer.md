VERDICT: PASS — N-1 main-in narrow read at 512de8fc; parents as stated; piece's change unchanged; main's change unchanged; tree plain combination; KNOWN-LIMITATIONS items 89 and 31 as each side, no number twice; both sides hold together yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings 0, before the merge 0

Reviewed: cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for @ 512de8fcf1701aabfe88754dc9f0faeac56463c7 (N). H = 7ff976b46c0d6f2b2a8a6af7614f677164d9a586, MAIN = 41ae429aefae4345db0ff7578dc73db5d97c4960, BASE = d9be1ca76ab973c70daa66c7f5312f914088828f. Checkout D:/wt/n1-build was at N and clean at the start. At the end, `git status --porcelain` printed 0 lines.

Floor check at the start (exit 0):
```
/c above floor
/d above floor
```

Read before the checks: the form's Amendment 4 at N, from its heading to the end of the file (`governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md`). Paraphrase: item 89 follows fence X3 of ADV-2026-12-21-25, its comment takes the reviewer's two changes under N-D1, and no gate reads the piece again. The form is on main's side only: BASE..MAIN changes it and BASE..H does not.

## Check 1 and Check 2: the merge and the shared path

Script `D:/wt-data/n1-gate-1221/m/m-01-merge-and-shared-path.sh`, run once in the foreground. Its output went to `D:/wt-data/n1-gate-1221/m/m-01.out`. Exit code 0.

The script, whole:
```
#!/usr/bin/env bash
# m-01: checks 1 and 2 of the N-1 main-in narrow read. Read-only git; outputs under D:/wt-data/n1-gate-1221/m.
G="git -C D:/wt/n1-build"
O=D:/wt-data/n1-gate-1221/m
H=7ff976b46c0d6f2b2a8a6af7614f677164d9a586
MAIN=41ae429aefae4345db0ff7578dc73db5d97c4960
BASE=d9be1ca76ab973c70daa66c7f5312f914088828f
N=512de8fcf1701aabfe88754dc9f0faeac56463c7
fails=0
pf() { if [ "$1" = "$2" ]; then echo "PASS $3"; else echo "FAIL $3 (got [$1] want [$2])"; fails=$((fails+1)); fi; }

echo "== 1a parents"
P1=$($G rev-parse "$N^1"); P2=$($G rev-parse "$N^2"); NP=$($G rev-list --parents -n 1 $N | awk '{print NF-1}')
echo "parent count: $NP"; echo "parent 1: $P1"; echo "parent 2: $P2"
pf "$NP" "2" "N has two parents"
pf "$P1" "$H" "N^1 equals H"
pf "$P2" "$MAIN" "N^2 equals MAIN"
MB=$($G merge-base $H $MAIN); pf "$MB" "$BASE" "merge-base(H,MAIN) equals BASE"

echo "== 1b paths"
$G diff --name-only $BASE $H | sort > $O/m-01-paths-base-h.txt
$G diff --name-only $BASE $MAIN | sort > $O/m-01-paths-base-main.txt
comm -12 $O/m-01-paths-base-h.txt $O/m-01-paths-base-main.txt > $O/m-01-paths-both.txt
echo "BASE..H paths ($(wc -l < $O/m-01-paths-base-h.txt)):"; cat $O/m-01-paths-base-h.txt
echo "BASE..MAIN paths ($(wc -l < $O/m-01-paths-base-main.txt)):"; cat $O/m-01-paths-base-main.txt
echo "paths in both ($(wc -l < $O/m-01-paths-both.txt)):"; cat $O/m-01-paths-both.txt

echo "== 1c piece's change: diff MAIN N vs diff BASE H, index lines left out"
$G diff $MAIN $N | grep -v '^index ' > $O/m-01-diff-main-n.txt
$G diff $BASE $H | grep -v '^index ' > $O/m-01-diff-base-h.txt
A=$(stat -c %s $O/m-01-diff-main-n.txt); B=$(stat -c %s $O/m-01-diff-base-h.txt)
echo "bytes diff MAIN N: $A ; bytes diff BASE H: $B"
SA=$(sha256sum < $O/m-01-diff-main-n.txt | cut -d' ' -f1); SB=$(sha256sum < $O/m-01-diff-base-h.txt | cut -d' ' -f1)
echo "sha256 MAIN N: $SA"; echo "sha256 BASE H: $SB"
if cmp -s $O/m-01-diff-main-n.txt $O/m-01-diff-base-h.txt; then echo "PASS piece's change byte-equal (exact)"; else echo "FAIL piece's change not byte-equal (exact)"; fails=$((fails+1)); echo "-- first differing lines:"; diff $O/m-01-diff-base-h.txt $O/m-01-diff-main-n.txt | head -40; fi
# hunk-header-normalised variant, printed alongside (does not change the exact result above)
sed -E 's/^@@ -[0-9,]+ \+[0-9,]+ @@/@@ HUNK @@/' $O/m-01-diff-main-n.txt > $O/m-01-diff-main-n.norm.txt
sed -E 's/^@@ -[0-9,]+ \+[0-9,]+ @@/@@ HUNK @@/' $O/m-01-diff-base-h.txt > $O/m-01-diff-base-h.norm.txt
if cmp -s $O/m-01-diff-main-n.norm.txt $O/m-01-diff-base-h.norm.txt; then echo "INFO piece's change equal with hunk line numbers normalised"; else echo "INFO piece's change differs even with hunk line numbers normalised"; fi

echo "== 1d main's change: diff H N vs diff BASE MAIN, index lines left out"
$G diff $H $N | grep -v '^index ' > $O/m-01-diff-h-n.txt
$G diff $BASE $MAIN | grep -v '^index ' > $O/m-01-diff-base-main.txt
A=$(stat -c %s $O/m-01-diff-h-n.txt); B=$(stat -c %s $O/m-01-diff-base-main.txt)
echo "bytes diff H N: $A ; bytes diff BASE MAIN: $B"
SA=$(sha256sum < $O/m-01-diff-h-n.txt | cut -d' ' -f1); SB=$(sha256sum < $O/m-01-diff-base-main.txt | cut -d' ' -f1)
echo "sha256 H N: $SA"; echo "sha256 BASE MAIN: $SB"
if cmp -s $O/m-01-diff-h-n.txt $O/m-01-diff-base-main.txt; then echo "PASS main's change byte-equal (exact)"; else echo "FAIL main's change not byte-equal (exact)"; fails=$((fails+1)); echo "-- first differing lines:"; diff $O/m-01-diff-base-main.txt $O/m-01-diff-h-n.txt | head -40; fi
sed -E 's/^@@ -[0-9,]+ \+[0-9,]+ @@/@@ HUNK @@/' $O/m-01-diff-h-n.txt > $O/m-01-diff-h-n.norm.txt
sed -E 's/^@@ -[0-9,]+ \+[0-9,]+ @@/@@ HUNK @@/' $O/m-01-diff-base-main.txt > $O/m-01-diff-base-main.norm.txt
if cmp -s $O/m-01-diff-h-n.norm.txt $O/m-01-diff-base-main.norm.txt; then echo "INFO main's change equal with hunk line numbers normalised"; else echo "INFO main's change differs even with hunk line numbers normalised"; fi

echo "== 1e tree: merge-tree --write-tree H MAIN against N's tree"
MT=$($G merge-tree --write-tree $H $MAIN); MRC=$?
echo "merge-tree exit: $MRC"; echo "merge-tree output:"; echo "$MT" | head -20
MTREE=$(echo "$MT" | head -1); NTREE=$($G rev-parse "$N^{tree}")
echo "merge-tree tree: $MTREE"; echo "N tree: $NTREE"
pf "$MRC" "0" "merge-tree reports a clean merge"
pf "$MTREE" "$NTREE" "N's tree equals the plain combination"
echo "paths differing between merge-tree tree and N tree:"; $G diff --name-only $MTREE $NTREE | head -50; echo "(end)"

echo "== 2 shared path KNOWN-LIMITATIONS.md"
KL=KNOWN-LIMITATIONS.md
$G show $N:$KL > $O/m-01-kl-n.md; $G show $H:$KL > $O/m-01-kl-h.md; $G show $MAIN:$KL > $O/m-01-kl-main.md
three() { awk -v n="$2" 'f&&c<3{print;c++} !f && index($0, n". **")==1 {f=1;print;c=1}' "$1"; }
for it in 89 31; do
  for f in n h main; do three $O/m-01-kl-$f.md $it > $O/m-01-kl-$f-item$it.txt; echo "item $it at $f: $(wc -l < $O/m-01-kl-$f-item$it.txt) lines, $(stat -c %s $O/m-01-kl-$f-item$it.txt) bytes, sha256 $(sha256sum < $O/m-01-kl-$f-item$it.txt | cut -d' ' -f1)"; done
done
if cmp -s $O/m-01-kl-n-item89.txt $O/m-01-kl-h-item89.txt && [ -s $O/m-01-kl-n-item89.txt ]; then echo "PASS item 89 heading + 2 lines at N equal H"; else echo "FAIL item 89 at N differs from H"; fails=$((fails+1)); fi
if cmp -s $O/m-01-kl-n-item31.txt $O/m-01-kl-main-item31.txt && [ -s $O/m-01-kl-n-item31.txt ]; then echo "PASS item 31 heading + 2 lines at N equal MAIN"; else echo "FAIL item 31 at N differs from MAIN"; fails=$((fails+1)); fi
if cmp -s $O/m-01-kl-n-item31.txt $O/m-01-kl-h-item31.txt; then echo "INFO item 31 at N equals H (main's change absent?)"; else echo "INFO item 31 at N differs from H (main's change present)"; fi
if cmp -s $O/m-01-kl-n-item89.txt $O/m-01-kl-main-item89.txt; then echo "INFO item 89 at N equals MAIN (piece's change absent?)"; else echo "INFO item 89 at N differs from MAIN (piece's change present)"; fi
grep -oE '^[0-9]+\. ' $O/m-01-kl-n.md | sort | uniq -d > $O/m-01-kl-n-dups.txt
NUMS=$(grep -cE '^[0-9]+\. ' $O/m-01-kl-n.md); UNIQ=$(grep -oE '^[0-9]+\. ' $O/m-01-kl-n.md | sort -u | wc -l)
echo "numbered lines at N: $NUMS ; distinct numbers: $UNIQ ; duplicates: [$(tr '\n' ' ' < $O/m-01-kl-n-dups.txt)]"
pf "$(wc -l < $O/m-01-kl-n-dups.txt | tr -d ' ')" "0" "no item number stands twice at N"
echo "== failures: $fails"
exit $fails
```

Output (the 53 paths of BASE..MAIN are shortened here to their summary; the full list is in m-01.out and in `D:/wt-data/n1-gate-1221/m/m-01-paths-base-main.txt`):
```
== 1a parents
parent count: 2
parent 1: 7ff976b46c0d6f2b2a8a6af7614f677164d9a586
parent 2: 41ae429aefae4345db0ff7578dc73db5d97c4960
PASS N has two parents
PASS N^1 equals H
PASS N^2 equals MAIN
PASS merge-base(H,MAIN) equals BASE
== 1b paths
BASE..H paths (6):
KNOWN-LIMITATIONS.md
frontends/shell/src/App.recover.test.tsx
frontends/shell/src/App.tsx
frontends/shell/src/admission/AdmissionPanel.tsx
frontends/shell/src/project/RecoveryOffer.test.tsx
frontends/shell/src/project/RecoveryOffer.tsx
BASE..MAIN paths (53):   [KNOWN-LIMITATIONS.md, engine/src/geoarrow.rs, engine/tests/geometry_admission.rs, frontends/shell/MANUAL-WALKTHROUGH.md, frontends/shell/src/canvas/{WorkingCanvas.wiring.test.tsx, decodeBatch.test.ts, decodeBatch.ts, limits.test.ts, limits.ts}, kernel/tests/{manual_walkthrough_fixtures.rs, mixed_kinds_open_refusal_skp.rs}, governance/{CUSTODIAN-QUEUE.json, CUSTODIAN-QUEUE.md, PLAN.yaml}, the G-VI form, the N-1 form, site/data/plan.json, site/index.html, state/CUT-STATE.md, state/gate-log.json, state/drafts (2), and state/consults and state/directives records]
paths in both (1):
KNOWN-LIMITATIONS.md
== 1c piece's change: diff MAIN N vs diff BASE H, index lines left out
bytes diff MAIN N: 40348 ; bytes diff BASE H: 40348
sha256 MAIN N: ab043303a365f710bac1f936c09ca0c0ce25bbda0be9f2ddb64d7b3b3f4da3d2
sha256 BASE H: ab043303a365f710bac1f936c09ca0c0ce25bbda0be9f2ddb64d7b3b3f4da3d2
PASS piece's change byte-equal (exact)
INFO piece's change equal with hunk line numbers normalised
== 1d main's change: diff H N vs diff BASE MAIN, index lines left out
bytes diff H N: 1113355 ; bytes diff BASE MAIN: 1113355
sha256 H N: 12bf4a566527826518751ab1a4e7437bc54f323df7215f1bfce2ea8a1f56aa41
sha256 BASE MAIN: 12bf4a566527826518751ab1a4e7437bc54f323df7215f1bfce2ea8a1f56aa41
PASS main's change byte-equal (exact)
INFO main's change equal with hunk line numbers normalised
== 1e tree: merge-tree --write-tree H MAIN against N's tree
merge-tree exit: 0
merge-tree output:
bee437d4a5cfd4ce4fa09f651489ecf00fd84861
merge-tree tree: bee437d4a5cfd4ce4fa09f651489ecf00fd84861
N tree: bee437d4a5cfd4ce4fa09f651489ecf00fd84861
PASS merge-tree reports a clean merge
PASS N's tree equals the plain combination
paths differing between merge-tree tree and N tree:
(end)
== 2 shared path KNOWN-LIMITATIONS.md
item 89 at n: 3 lines, 5900 bytes, sha256 471e0a698b245f1c999444ad43ccdc922321892b595892f90ed82d3dba29022d
item 89 at h: 3 lines, 5900 bytes, sha256 471e0a698b245f1c999444ad43ccdc922321892b595892f90ed82d3dba29022d
item 89 at main: 0 lines, 0 bytes, sha256 e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
item 31 at n: 3 lines, 6332 bytes, sha256 2ebb7b714e396ad97175a4cfc40a215542986c6173c2f148640a065c624aaf38
item 31 at h: 3 lines, 5625 bytes, sha256 8981e861dcb39aa668cf852a39dc59f4ccebd18ac5e7cf58c9beaceb62ade1ca
item 31 at main: 3 lines, 6332 bytes, sha256 2ebb7b714e396ad97175a4cfc40a215542986c6173c2f148640a065c624aaf38
PASS item 89 heading + 2 lines at N equal H
PASS item 31 heading + 2 lines at N equal MAIN
INFO item 31 at N differs from H (main's change present)
INFO item 89 at N differs from MAIN (piece's change present)
numbered lines at N: 87 ; distinct numbers: 87 ; duplicates: []
PASS no item number stands twice at N
== failures: 0
```

What this shows:
- **Git version.** Git 2.49.0.windows.1 has the `merge-tree --write-tree` form, so the tree check is complete. N's tree is the plain combination of both sides, with no path differing.
- **Item 89 and item 31.** Item 89 is new on the piece, so it has 0 lines at MAIN. Item 31's three lines at N are main's version, which differs from H, so main's G-VI comment edit is present at N.
- **Hunk headers.** Main's only edit in the shared file changes no line count (a 1-for-1 line replacement). That is why even the hunk headers of the piece's diff are unchanged.

## Check 3: both sides together

Script `D:/wt-data/n1-gate-1221/m/m-02-both-sides.sh`, run once. Output in `D:/wt-data/n1-gate-1221/m/m-02.out`. Exit code 0.

The script, whole:
```
#!/usr/bin/env bash
# m-02: check 3 and 4 inputs. Read-only git.
G="git -C D:/wt/n1-build"
H=7ff976b46c0d6f2b2a8a6af7614f677164d9a586
MAIN=41ae429aefae4345db0ff7578dc73db5d97c4960
BASE=d9be1ca76ab973c70daa66c7f5312f914088828f
N=512de8fcf1701aabfe88754dc9f0faeac56463c7
echo "== 3a log BASE..MAIN"
$G log --oneline $BASE..$MAIN | cut -c1-200
echo "== 3b main's changes under code paths (stat)"
$G diff --stat=200 $BASE $MAIN -- frontends engine kernel protocol renderer docs
echo "== 3c imports of the piece's files at N"
for f in frontends/shell/src/App.tsx frontends/shell/src/admission/AdmissionPanel.tsx frontends/shell/src/project/RecoveryOffer.tsx frontends/shell/src/App.recover.test.tsx frontends/shell/src/project/RecoveryOffer.test.tsx; do
  echo "-- $f"; $G show $N:$f | grep -nE "^import|from '" | grep -E "canvas|limits|decodeBatch|geoarrow" || echo "(no import of canvas/limits/decodeBatch)"
done
echo "== 3d who imports the piece's changed modules, at N, among main's changed shell files"
for f in frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx frontends/shell/src/canvas/decodeBatch.test.ts frontends/shell/src/canvas/decodeBatch.ts frontends/shell/src/canvas/limits.test.ts frontends/shell/src/canvas/limits.ts; do
  echo "-- $f"; $G show $N:$f | grep -nE "App|RecoveryOffer|AdmissionPanel|admission/|project/" | head -10 || true
done
echo "== 3e main's shell src diff: exported names and host calls"
$G diff $BASE $MAIN -- frontends/shell/src | grep -E "^[+-]" | grep -E "export |invoke\(|@tauri-apps|listen\(" | cut -c1-200
echo "== 3f main's changed shell symbols referenced by the piece's files at N"
for sym in $($G diff $BASE $MAIN -- frontends/shell/src/canvas/limits.ts frontends/shell/src/canvas/decodeBatch.ts | grep -E "^[+-]export " | grep -oE "(const|function|type|interface|class) [A-Za-z_][A-Za-z0-9_]*" | awk '{print $2}' | sort -u); do
  c=0; for f in frontends/shell/src/App.tsx frontends/shell/src/admission/AdmissionPanel.tsx frontends/shell/src/project/RecoveryOffer.tsx frontends/shell/src/App.recover.test.tsx frontends/shell/src/project/RecoveryOffer.test.tsx; do n=$($G show $N:$f | grep -c "\b$sym\b"); c=$((c+n)); done
  echo "symbol $sym: occurrences in the piece's five files at N = $c"
done
echo "== 3g symbols item 89 names, occurrences at N per file"
chk() { n=$($G show $N:$2 | grep -cE "$1"); echo "$1 in $2: $n"; }
chk 'function handleRecovered|handleRecovered = |const handleRecovered' frontends/shell/src/App.tsx
chk 'askedFor' frontends/shell/src/App.tsx
chk 'admittedDatasetRef' frontends/shell/src/App.tsx
chk 'selectClosable' frontends/shell/src/App.tsx
chk 'openInFlight' frontends/shell/src/project/RecoveryOffer.tsx
chk 'admitRecovered' frontends/shell/src/project/RecoveryOffer.tsx
chk 'recover-refused|recover_refused' frontends/shell/src/project/RecoveryOffer.tsx
chk 'openInFlight' frontends/shell/src/admission/AdmissionPanel.tsx
chk 'fn adopt_bound' kernel/src/recovery.rs
chk 'fn push' kernel/src/recovery.rs
chk 'fn held_names' kernel/src/recovery.rs
chk 'fn bindable' kernel/src/recovery.rs
chk 'fn reopened' kernel/src/session_history.rs
chk 'fn end_session' kernel/src/session_history.rs
chk 'fn close_dataset' kernel/src/skp.rs
chk 'unknown_dataset' kernel/src/recovery.rs
chk 'fn a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end' kernel/tests/recovery.rs
for t in "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter" "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for" "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover" "N-1's fix: when the other open is refused, the project's Recover can be clicked again"; do
  n=$($G show $N:frontends/shell/src/App.recover.test.tsx | grep -cF "$t"); echo "test title in App.recover.test.tsx: $n :: $t"
done
echo "== 3h are the item-89-named files byte-identical at N and H"
for f in frontends/shell/src/App.tsx frontends/shell/src/admission/AdmissionPanel.tsx frontends/shell/src/project/RecoveryOffer.tsx frontends/shell/src/App.recover.test.tsx frontends/shell/src/project/RecoveryOffer.test.tsx kernel/src/recovery.rs kernel/src/session_history.rs kernel/src/skp.rs kernel/tests/recovery.rs; do
  a=$($G rev-parse $N:$f); b=$($G rev-parse $H:$f); if [ "$a" = "$b" ]; then echo "SAME $f"; else echo "DIFF $f"; fi
done
echo "== 4 posture inputs: main's changes under docs, src-tauri, capabilities"
$G diff --name-only $BASE $MAIN -- docs frontends/shell/src-tauri frontends/shell/capabilities kernel/src protocol | sed 's/^/changed: /'; echo "(end of list)"
echo "== done"
```

Output, with the BASE..MAIN log's 16 one-line subjects shortened:
```
== 3a log BASE..MAIN
[16 commits: 3e4356bd5 feat: engine, shell: the human's wordings from block (vi) ... (G-VI code); 6b1d7342e, ccd653868 (G-VI comments and doc); d459cf3ea Merge pull request #465; the other 12 are docs-only record commits]
== 3b main's changes under code paths (stat)
 engine/src/geoarrow.rs                                   |  54
 engine/tests/geometry_admission.rs                       | 142
 frontends/shell/MANUAL-WALKTHROUGH.md                    |   2
 frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx |   4
 frontends/shell/src/canvas/decodeBatch.test.ts           |  26
 frontends/shell/src/canvas/decodeBatch.ts                |  15
 frontends/shell/src/canvas/limits.test.ts                |   4
 frontends/shell/src/canvas/limits.ts                     |  17
 kernel/tests/manual_walkthrough_fixtures.rs              |   6
 kernel/tests/mixed_kinds_open_refusal_skp.rs             |  95
 10 files changed, 248 insertions(+), 117 deletions(-)
== 3c imports of the piece's files at N
-- frontends/shell/src/App.tsx
11:import type { CeilingKind } from "./canvas/limits";
20:import type { AuthoritativeBbox } from "./canvas/viewportBbox";
21:import WorkingCanvas, { WorkingCanvasHandle } from "./canvas/WorkingCanvas";
22:import { latchedHoverReadout, type HoverReadout, type SessionEndReason } from "./canvas/pick";
23:import { HoverReadoutView } from "./canvas/HoverReadoutView";
-- frontends/shell/src/admission/AdmissionPanel.tsx
(no import of canvas/limits/decodeBatch)
-- frontends/shell/src/project/RecoveryOffer.tsx
(no import of canvas/limits/decodeBatch)
-- frontends/shell/src/App.recover.test.tsx
174:import { tileBbox } from "./canvas/tileGrid";
-- frontends/shell/src/project/RecoveryOffer.test.tsx
(no import of canvas/limits/decodeBatch)
== 3d ...
-- frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx
[4 hits, all on the word "Apply" in the RK-C4 test; none names App, RecoveryOffer or AdmissionPanel]
-- decodeBatch.test.ts / decodeBatch.ts / limits.test.ts / limits.ts: no hits
== 3e main's shell src diff: exported names and host calls
[no lines]
== 3f main's changed shell symbols referenced by the piece's files at N
[no lines: main changed no exported declaration]
== 3g symbols item 89 names, occurrences at N per file
function handleRecovered|... in frontends/shell/src/App.tsx: 1
askedFor in frontends/shell/src/App.tsx: 3
admittedDatasetRef in frontends/shell/src/App.tsx: 42
selectClosable in frontends/shell/src/App.tsx: 2
openInFlight in frontends/shell/src/project/RecoveryOffer.tsx: 4
admitRecovered in frontends/shell/src/project/RecoveryOffer.tsx: 5
recover-refused|recover_refused in frontends/shell/src/project/RecoveryOffer.tsx: 3
openInFlight in frontends/shell/src/admission/AdmissionPanel.tsx: 3
fn adopt_bound in kernel/src/recovery.rs: 1
fn push in kernel/src/recovery.rs: 1
fn held_names in kernel/src/recovery.rs: 1
fn bindable in kernel/src/recovery.rs: 1
fn reopened in kernel/src/session_history.rs: 1
fn end_session in kernel/src/session_history.rs: 1
fn close_dataset in kernel/src/skp.rs: 2
unknown_dataset in kernel/src/recovery.rs: 3
fn a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end in kernel/tests/recovery.rs: 1
test title in App.recover.test.tsx: 1 :: [each of the four titles item 89 names, 1 each]
== 3h are the item-89-named files byte-identical at N and H
SAME frontends/shell/src/App.tsx
SAME frontends/shell/src/admission/AdmissionPanel.tsx
SAME frontends/shell/src/project/RecoveryOffer.tsx
SAME frontends/shell/src/App.recover.test.tsx
SAME frontends/shell/src/project/RecoveryOffer.test.tsx
SAME kernel/src/recovery.rs
SAME kernel/src/session_history.rs
SAME kernel/src/skp.rs
SAME kernel/tests/recovery.rs
== 4 posture inputs: main's changes under docs, src-tauri, capabilities
(end of list)
== done
```

Script `D:/wt-data/n1-gate-1221/m/m-03-message-strings.sh`, run once. Output in `D:/wt-data/n1-gate-1221/m/m-03.out`. Exit code 0.
```
#!/usr/bin/env bash
# m-03: do the piece's files at N depend on the two messages main reworded, or on main's engine change.
G="git -C D:/wt/n1-build"
N=512de8fcf1701aabfe88754dc9f0faeac56463c7
BASE=d9be1ca76ab973c70daa66c7f5312f914088828f
H=7ff976b46c0d6f2b2a8a6af7614f677164d9a586
for f in frontends/shell/src/App.tsx frontends/shell/src/admission/AdmissionPanel.tsx frontends/shell/src/project/RecoveryOffer.tsx frontends/shell/src/App.recover.test.tsx frontends/shell/src/project/RecoveryOffer.test.tsx; do
  n=$($G show $N:$f | grep -cE "UnexpectedEncodingError|PickCeilingExceeded|withThousandsCommas|P6 placeholder\] batch|pick ordinals|batch schema names|readable_set_phrase|geo_metadata|mixed")
  echo "$f: occurrences of main-reworded message names/strings = $n"
done
echo "-- piece's own diff BASE..H touching those names"
$G diff $BASE $H | grep -E "^[+-]" | grep -cE "UnexpectedEncodingError|PickCeilingExceeded|decodeBatch|limits\"|geoarrow|geo_metadata" 
echo "-- piece's diff BASE..H mentions of invoke( or @tauri-apps (host calls)"
$G diff $BASE $H | grep -E "^[+-]" | grep -E "invoke\(|@tauri-apps|skpCall|sendSkp|\.request\(" | cut -c1-200
echo "(end)"
```
Output:
```
frontends/shell/src/App.tsx: occurrences of main-reworded message names/strings = 1
frontends/shell/src/admission/AdmissionPanel.tsx: occurrences of main-reworded message names/strings = 0
frontends/shell/src/project/RecoveryOffer.tsx: occurrences of main-reworded message names/strings = 0
frontends/shell/src/App.recover.test.tsx: occurrences of main-reworded message names/strings = 0
frontends/shell/src/project/RecoveryOffer.test.tsx: occurrences of main-reworded message names/strings = 0
-- piece's own diff BASE..H touching those names
0
-- piece's diff BASE..H mentions of invoke( or @tauri-apps (host calls)
(end)
```

Further reads, with no script, each exit 0:
- `git diff BASE MAIN -- frontends/shell/src/canvas/limits.ts frontends/shell/src/canvas/decodeBatch.ts`. Main changed only the message text and doc comments of `PickCeilingExceeded` and `UnexpectedEncodingError`, and added a private helper `withThousandsCommas`. `CeilingKind`, the only thing `App.tsx` imports from `canvas/limits`, is unchanged.
- `git diff BASE MAIN -- engine/src/geoarrow.rs`, non-comment lines. Only the mixed-kinds refusal text changed: the kind names became plural, and the text is now built from the declared names.
- The one App.tsx match in m-03 is a doc comment above the `onCanvasRefusal` handler that names `PickCeilingExceeded`. `git log -L` at BASE shows it was last touched at d64fd3a22, before this piece. Neither side changes it.

Verdict on check 3: nothing main brought in makes a clause of item 89's text or comment, a test of the piece, or a symbol the piece names untrue at N.
- Main changed no file that item 89 names (3h: all nine are blob-identical at N and H).
- Main changed nothing under kernel/src.
- The piece's code calls into main's changed shell modules only through the type `CeilingKind`, which is unchanged.
- The piece's tests do not depend on the reworded messages (m-03).
- Every symbol and test title item 89 names exists at N (3g).

Paraphrase of an observation outside this read's scope (not a finding): main's new doc on `PickCeilingExceeded` in `frontends/shell/src/canvas/limits.ts` says that on the candidate arm the message does not reach `onCanvasRefusal`. That sits beside an older App.tsx comment over the `onCanvasRefusal` handler which says both ceiling refusals route through that one callback. Main's change describes behaviour it did not alter, and neither the piece nor the merge introduced the older comment. It belongs to G-VI's open notes, if anywhere.

## Check 4: the three posture sentences at N (ADV-2026-11-29-06)

- **docs/09 (`docs/09_Security_and_Privacy.md`): changes nothing.** Main changed no file under docs, src-tauri, capabilities, kernel/src or protocol (m-02 section 4). Its shell and engine changes are message text, comments and tests. The piece's diff is unchanged (check 1c).
- **ADR-019 and ADR-020 (control-plane admission tickets; data-plane origin admission): changes nothing.** Main touched no kernel/src or protocol path and no admission code. engine/src/geoarrow.rs changes only refusal text.
- **The page's calls to the host: changes nothing.** Main's shell src diff adds or removes no `invoke(`, `@tauri-apps` or `listen(` line (m-02 3e). The piece's diff, unchanged, has none either (m-03).

## Check 5: what carries forward, and why

These carry forward to N unchanged:
- **Every read of the piece's text.** This covers the reviewer's narrow read of H's parent, ADV-2026-12-21-25's closure, the build gates' reads of the code, and the worker's fence-X3 byte check at H. The piece's diff MAIN..N is byte-identical to BASE..H (40348 bytes, sha256 ab043303..., check 1c), and every file item 89 names is blob-identical at N and H (3h).
- **Item 89's three lines**, equal at N and H (check 2).

These runs the merge can alter. Their results at H do not carry by identity, because N's module graph and tree differ from H's:
- **The shell vitest suite.** `App.recover.test.tsx` renders `App`, which imports `WorkingCanvas` and `canvas/limits`, and main changed `limits.ts` and `decodeBatch.ts`. Main also changed `decodeBatch.test.ts`, `limits.test.ts` and `WorkingCanvas.wiring.test.tsx`.
- **Kernel and engine cargo tests.** Main changed engine/src/geoarrow.rs, which the kernel links, and added kernel/tests/mixed_kinds_open_refusal_skp.rs. `kernel/tests/recovery.rs` therefore runs against a changed engine.
- **Repository checks over the tree.** verify-cites, verify-test-claims, verify-mutation, verify-plan, verify-quotes and the plan drift check all run over the tree, which now carries main's records, PLAN.yaml and site files.

My reading of the code (I ran none of these): none of main's changes touches the Recover path. The custodian reads the pull request's checks at N.

## Check 6: against the worker's logs

I read `D:/wt-data/n1-build/w`, files w-58 to w-63.

Where the worker and I agree:
- **Parents:** the same.
- **Piece's diff unchanged:** the same, 40348 bytes each side.
- **Item 89 against H and item 31 against MAIN:** the same result. The byte counts differ by one: the worker has 5899 and 6331, I have 5900 and 6332. The worker joins the three lines with a line feed and adds none after the last; my extraction keeps the final line feed. That is a counting convention, not a disagreement.
- **Fence X3 byte check (w-60):** heading 138 bytes and text 1467 bytes, each EQUAL. 1467 bytes without its line feed matches Amendment 4's "1468 bytes with its line feed" (paraphrase).
- **Worker's repository checks at N:** w-61 verify-mutation PASS for the four tests, w-62 verify-cites PASS, w-63 verify-test-claims PASS. These are the worker's account and I re-ran none of them.

What the worker did not check that I did:
- main's change unchanged by the merge (H..N against BASE..MAIN);
- the tree against `merge-tree --write-tree` (equal, bee437d4...);
- that the merge base is BASE;
- no item number twice in KNOWN-LIMITATIONS (87 numbered items, 87 distinct numbers).

None of my answers contradicts the worker's.

The worker's logs show no verify-plan or verify-quotes run at N. That is left to the pull request's CI, which the custodian reads.

## Findings

None. Correctness 0, Evidence 0, Documentation 0. Nothing blocks, and nothing is owed before the merge.

## Files read, whole or in part

- At N, by `git show`: the form `governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md` (headings, and Amendment 4 to the end); `KNOWN-LIMITATIONS.md` (numbered-item lines, item 89 whole, item 31's three lines).
- At N, by grep only: `frontends/shell/src/App.tsx` (imports, item 89's symbols, and the comment over the `onCanvasRefusal` handler); `frontends/shell/src/admission/AdmissionPanel.tsx`; `frontends/shell/src/project/RecoveryOffer.tsx`; `frontends/shell/src/App.recover.test.tsx`; `frontends/shell/src/project/RecoveryOffer.test.tsx`; `frontends/shell/src/canvas/{WorkingCanvas.wiring.test.tsx, decodeBatch.test.ts, decodeBatch.ts, limits.test.ts, limits.ts}`; `kernel/src/recovery.rs`; `kernel/src/session_history.rs`; `kernel/src/skp.rs`; `kernel/tests/recovery.rs`.
- At H and MAIN: `KNOWN-LIMITATIONS.md`.
- Diffs: BASE..MAIN of `KNOWN-LIMITATIONS.md`, `frontends/shell/src/canvas/limits.ts`, `frontends/shell/src/canvas/decodeBatch.ts` and `engine/src/geoarrow.rs` (non-comment lines). Full-tree diffs into m-01's files.
- Tree listings: docs/ and docs/adr/ at N, for the names of docs/09, ADR-019 and ADR-020. Their contents were not opened, because main changed no file under docs.
- Leads: `D:/wt-data/n1-build/w/` files w-58-headlog.txt, w-58-merge.log (first 3000 bytes), w-59-mainin-checks.log, w-59-mainin-checks.mjs, w-60-bytecheck-x3.log, w-61-verify-mutation.log, w-62-verify-cites.log (tail and a grep), and w-63-verify-test-claims.log (tail and a grep).
- My own files: `D:/wt-data/n1-gate-1221/m/m-01-merge-and-shared-path.sh`, `m-01.out`, the m-01 item extracts, `m-02-both-sides.sh`, `m-02.out`, `m-03-message-strings.sh` and `m-03.out`. The largest is 1113355 bytes, under 20 MB.

Floor check at the end (exit 0):
```
/c above floor
/d above floor
```

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's narrow read of N-1's main-in, by the standing rule of ADV-2026-12-12-25 item 8, whole as it arrived, its lines without the two-space indent the message frame adds (30318 bytes, sha256 8bbd2a66d38323c405b222886c49550af1e00450e67b590ef6005bfb8f1b6bdb). The reviewer, claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T13:06:50Z to 2026-12-21T13:11:24Z; the main checkout appears only as the shell's working folder (22 calls). The custodian read the last line of each of its three script outputs in its folder D:/wt-data/n1-gate-1221/m, and each agrees with the report. Its verdict is PASS. Under ADV-2026-12-21-26 no merge request follows it this week.*
