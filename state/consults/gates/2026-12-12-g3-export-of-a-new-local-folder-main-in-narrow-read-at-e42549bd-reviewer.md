# G3 (cut/g3-export-of-a-new-local-folder): the reviewer's narrow read at e42549bd after the main-in, BLOCK

*Filed by the custodian. The report of the reviewer (Opus), G3's narrow read after the main-in and the cites commit, under ADV-2026-12-11-30 item 4 and ADV-2026-12-11-31 item 3; by the facts script its first call was at 2026-12-12T00:30:27.859Z and its last at 2026-12-12T00:49:18.644Z, on claude-opus-5-5 alone, its calls Bash 173, Read 48, SubagentHandback 1; the 80 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T00:53:08Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (48159 bytes, sha256 4f07275c36ef349e458a426eaaf633001ba7b34f4a189fe54fe9f2ece2de5d7a). Nothing is changed. Its findings 1 and 2 went to the advisor as a ruling question, with the architect's F1 on the same case.*

---

G3 MAIN-IN NARROW READ AT e42549bd056d4179c0435b47256a460435ec203f, REVIEWER: BLOCK; merge keeps both sides: yes; three lines as ruled and no more: yes; cites entries hold: 56 of 56; set-aside refused on every route before pin, picker or write: no; an export outlives its page: yes; posture in those points and effects alone: yes; findings: 3, of which before the merge: 3; reviewed cut/g3-export-of-a-new-local-folder @ e42549bd056d4179c0435b47256a460435ec203f

The block comes from findings 1 and 2: an export can outlive its page. The brief sends that case to the advisor. If the advisor accepts the case as it stands, both findings fall to record work (ADR-037's row and the form), and the verdict becomes PASS WITH NOTES with finding 3 to fix. If the advisor orders a code change, that change takes a verdict and a row from both gates under ADV-2026-12-10-23 item 5.

Commits: H 3b53a1b518a77c335199c3743eee6821e6529a46, MAIN 6ae28e782e09bcb0b73f4a0a3f9ef7b7458c0d6a, merge base 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65, M cc93270f592eab151203c6ccf207c097c8f35964, N e42549bd056d4179c0435b47256a460435ec203f.

## Item 1: the merge

My answers to items 1 to 3 were written down before I opened any worker's report. The file is D:/wt-data/g3-nr-mainin-1212/rv/n-12-answers-1-to-3.txt, sha256 4945e6b3cb1c59281ac5a9f8aaab782bd5b045a647478e9a5a0c64beeee1cce3.

**How the files divide.** My script n-01-sides.sh sorted the files from base to H and from base to MAIN:
- G3 changed 50 files and main changed 357; 15 are on both sides, 392 in all. My list of 15 matches ref both-sides.txt.
- All 35 files only G3 changed are equal at M to H.
- All 342 files only main changed are equal at M to MAIN, except two. Those two hold the ruled lines.
- No path outside the 392 changed, and no path went back to base.
- Classes: BOTH 15, G3ONLY 35, MAINONLY 342.

The lines of n-01-class.txt that are not plain "OK" lines (output whole):
```
BOTH COMBINED KNOWN-LIMITATIONS.md
BOTH COMBINED frontends/shell/MANUAL-WALKTHROUGH.md
BOTH COMBINED frontends/shell/e2e/README.md
BOTH COMBINED frontends/shell/e2e/console.mjs
BOTH COMBINED frontends/shell/package.json
BOTH COMBINED frontends/shell/src-tauri/src/commands.rs
BOTH COMBINED frontends/shell/src-tauri/src/lib.rs
MAINONLY DIFF frontends/shell/src-tauri/src/page.rs
BOTH COMBINED frontends/shell/src/App.table.test.tsx
BOTH COMBINED frontends/shell/src/App.tsx
BOTH COMBINED frontends/shell/src/admission/formatRefusal.test.ts
BOTH COMBINED frontends/shell/src/console/surfaceRegistry.ts
BOTH COMBINED frontends/shell/src/e2e-test-surface.ts
BOTH COMBINED frontends/shell/src/styles.css
BOTH COMBINED kernel/tests/publish_identity_tier.rs
MAINONLY DIFF kernel/tests/text_id_set_aside_not_saved_or_published.rs
BOTH COMBINED kernel/tests/typed_terminal_codes.rs
```

**The re-merge.** My script n-02-remerge.sh ran `git merge-file` on copies of base, H and MAIN for each of the 15 files. There were 0 conflicts. Output:
```
01 KNOWN-LIMITATIONS.md equal
02 frontends/shell/MANUAL-WALKTHROUGH.md equal
03 frontends/shell/e2e/README.md equal
04 frontends/shell/e2e/console.mjs equal
05 frontends/shell/package.json equal
06 frontends/shell/src-tauri/src/commands.rs equal
07 frontends/shell/src-tauri/src/lib.rs equal
08 frontends/shell/src/App.table.test.tsx equal
09 frontends/shell/src/App.tsx equal
10 frontends/shell/src/admission/formatRefusal.test.ts equal
11 frontends/shell/src/console/surfaceRegistry.ts equal
12 frontends/shell/src/e2e-test-surface.ts equal
13 frontends/shell/src/styles.css equal
14 kernel/tests/publish_identity_tier.rs differs: 2 lines
15 kernel/tests/typed_terminal_codes.rs equal
```
In file 14 the two differing lines are the ruled `Ok(())` to `Ok(_)` change in main's set-aside test, `a_set_aside_open_is_refused_in_the_current_view_scope_and_at_the_boundary_in_both_scopes`. The file has a second `Ok(_)` arm in the session-tier test. That arm was already G3's at H, as ADV-2026-12-11-33 item 3 says.

**What each side kept, per both-sides file.** Every file was merged from both sides, and every change of each side is kept. Per-file numstats agree: H to M equals main's side, and MAIN to M equals G3's side. The one exception is publish_identity_tier.rs, where MAIN to M is 2/2: G3's own arm plus the ruled arm.
- package.json: main's e2e scripts, and G3's removal of `test:export-elapsed`.
- commands.rs: main's `use crate::page::Pages`, Pages parameters and changes to open, cancel and close, plus G3's publish commands and import.
- lib.rs: main's `mod page`, `start_page_end`, the `on_page_load` arm and `app.manage(Pages)`, plus G3's state comment and its handler changes.
- KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md and e2e/README.md: separate hunks from each side.
- console.mjs: G3's class-B step and `freshDestination`, and main's echo and header steps.
- App.tsx: G3's two doc lines, and main's 23 hunks.
- App.table.test.tsx: G3's picker-cancelled case, and main's "Problems" tab case.
- formatRefusal.test.ts, surfaceRegistry.ts, e2e-test-surface.ts and styles.css: separate hunks.
- typed_terminal_codes.rs: G3's doc line, and main's `set_aside_file_id: false`.

**Main against M.** My script n-03-main-vs-M.sh ran `git diff MAIN M` over the files G3 did not change. Output whole, with the path-and-line pairs in the hunk headers rewritten without a colon:
```
diff --git a/frontends/shell/src-tauri/src/page.rs b/frontends/shell/src-tauri/src/page.rs
index e1f4c26d..8790c07d 100644
--- a/frontends/shell/src-tauri/src/page.rs
+++ b/frontends/shell/src-tauri/src/page.rs
@@ -1051,7 +1051,9 @@ mod tests {
     fn a_page_end_cancels_registered_publishes() {
         let rig = rig("u5");
         let token = CancelToken::new();
-        rig.publishes.insert("attempt-1".to_string(), token.clone());
+        assert!(rig
+            .publishes
+            .try_insert("attempt-1".to_string(), token.clone()));
         rig.page();
         assert!(
             token.is_cancelled(),
diff --git a/kernel/tests/text_id_set_aside_not_saved_or_published.rs b/kernel/tests/text_id_set_aside_not_saved_or_published.rs
index c3d1f747..9433b6f1 100644
--- a/kernel/tests/text_id_set_aside_not_saved_or_published.rs
+++ b/kernel/tests/text_id_set_aside_not_saved_or_published.rs
@@ -318,7 +318,7 @@ fn publish_refuses_a_set_aside_open_as_session_tier() {
     let req = publish_request(&ds, &v, destination.clone());
     match publish::preflight_pinless(&req) {
         Err(e) => assert_eq!(e.code(), "publish.session_identity_not_publishable", "{e}"),
-        Ok(()) => panic!("preflight_pinless admitted a set-aside open"),
+        Ok(_) => panic!("preflight_pinless admitted a set-aside open"),
     }
     assert!(ds.content_pin().is_none(), "no pin was taken");
     assert!(!destination.exists(), "nothing is created");
```
These are the three ruled lines and nothing more:
- two `Ok(())` to `Ok(_)` arms: text_id's arm above, and publish_identity_tier.rs's arm in the set-aside test;
- page.rs's `insert` made an asserted `try_insert`, in rustfmt's three-line layout.

**Command lists.** The generate_handler list (n-13 files) has 17 commands at base, H, MAIN and N. Base to MAIN: no change. Base to H: three prepare and execute commands become the three export and summary commands. H to N: the same.

**Patches.** I recomputed main-in-host.patch, main-in-stat.txt and cites.patch, and each is byte-equal to its ref (cmp 0). merge-cc.patch differs only in its header line, which uses another format. Its body, from the first `diff` line on, is equal.

## Item 2: the cites commit

**What N changes.** N changes two files and nothing else: 2 files, 58 insertions and 2 deletions.
- KNOWN-LIMITATIONS.md: one comment line, error.rs lines 450-456 changed to 453-459.
- scripts/plan/verify-cites-shortened-target.json: 56 entries added and none removed, so 10 entries at M become 66 at N. The last old entry gets a comma.

At N the two files hash to:
- the list file: 72c894a4…, equal to the worker's expected-sha.json;
- KNOWN-LIMITATIONS.md: cf43e5b7…, also equal.

**The 56 entries.** My script n-05-entries.mjs ran four checks on each entry:
- the commit that filed the citing line, by blame at N, is the entry's commit;
- the cite holds in that commit;
- that commit is an ancestor of N;
- the cite does not resolve at N.

The SHORTENED TARGET rule admits each entry: every path is under state/ or governance/forms/, and every commit is 40 hex digits. Output whole, as the colon-free copy n-14-entries-nocolon.out, sha256 2c1a0afe…:
```
entries at M: 10; at N: 66; added: 56; removed: 0
 1 OK   governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 244-263 | entry f14e1bc8c90f | citing lines at N [73] | blame f14e1bc8c90f filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
 2 OK   governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.test.ts lines 39-54 | entry f14e1bc8c90f | citing lines at N [145] | blame f14e1bc8c90f filer=true | at entry: 227 lines holds=true | ancestor=true | at N: no file resolves=false
 3 OK   governance/forms/frontends/PUBLISH-APPROVAL-COLUMNS-LINE-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.test.ts lines 157-227 | entry f14e1bc8c90f | citing lines at N [145] | blame f14e1bc8c90f filer=true | at entry: 227 lines holds=true | ancestor=true | at N: no file resolves=false
 4 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 16-17 | entry 54ee3522bfd2 | citing lines at N [21] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
 5 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 285 | entry 54ee3522bfd2 | citing lines at N [21] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
 6 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 257-259 | entry 54ee3522bfd2 | citing lines at N [22] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
 7 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 168-171 | entry 54ee3522bfd2 | citing lines at N [27] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
 8 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 180 | entry 54ee3522bfd2 | citing lines at N [28] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
 9 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 234-331 | entry 54ee3522bfd2 | citing lines at N [28] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
10 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 249-250 | entry 54ee3522bfd2 | citing lines at N [33,82] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
11 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 264 | entry 54ee3522bfd2 | citing lines at N [39] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
12 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 237 | entry 54ee3522bfd2 | citing lines at N [62] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
13 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 244-265 | entry 54ee3522bfd2 | citing lines at N [62] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
14 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 266-270 | entry 54ee3522bfd2 | citing lines at N [62] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
15 OK   governance/forms/frontends/PUBLISH-APPROVAL-CONSULT-GATE-FINDINGS-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 276-328 | entry 54ee3522bfd2 | citing lines at N [83] | blame 54ee3522bfd2 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
16 OK   governance/forms/frontends/SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 261-264 | entry 08ce993532d4 | citing lines at N [1899] | blame 08ce993532d4 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
17 OK   governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 228-231 | entry 96f56d28206e | citing lines at N [80,649] | blame 96f56d28206e filer=true | at entry: 333 lines holds=true | ancestor=true | at N: no file resolves=false
18 OK   governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md | frontends/shell/src/publish/PublishDialog.tsx lines 236 | entry 96f56d28206e | citing lines at N [650] | blame 96f56d28206e filer=true | at entry: 333 lines holds=true | ancestor=true | at N: no file resolves=false
19 OK   state/consults/2026-10-10-drift-sweep-area-e-custodian-check.md | frontends/shell/src/publish/PublishDialog.tsx lines 254 | entry a7935e18cd6f | citing lines at N [72,153] | blame a7935e18cd6f filer=true | at entry: 319 lines holds=true | ancestor=true | at N: no file resolves=false
20 OK   state/consults/2026-10-11-export-current-view-after-unreported-fit-read.md | frontends/shell/src/publish/types.ts lines 127-129 | entry 32268e9c3ddf | citing lines at N [46] pinned:[46] | blame 32268e9c3ddf filer=true | at entry: 129 lines holds=true | ancestor=true | at N: 103 lines resolves=false
21 OK   state/consults/2026-10-11-export-current-view-after-unreported-fit-read.md | frontends/shell/src/publish/PublishDialog.tsx lines 251-258 | entry 32268e9c3ddf | citing lines at N [99] pinned:[99] | blame 32268e9c3ddf filer=true | at entry: 319 lines holds=true | ancestor=true | at N: no file resolves=false
22 OK   state/consults/2026-10-11-export-current-view-after-unreported-fit-read.md | frontends/shell/src/publish/PublishDialog.tsx lines 233 | entry 32268e9c3ddf | citing lines at N [105] pinned:[105] | blame 32268e9c3ddf filer=true | at entry: 319 lines holds=true | ancestor=true | at N: no file resolves=false
23 OK   state/consults/2026-10-20-publish-approval-unknown-attempt-f4-diagnosis-architect.md | frontends/shell/e2e/exportElapsed.mjs lines 51-52 | entry 93914ae4f43a | citing lines at N [23] | blame 93914ae4f43a filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
24 OK   state/consults/2026-10-20-publish-approval-unknown-attempt-f4-diagnosis-architect.md | frontends/shell/e2e/exportElapsed.mjs lines 49-51 | entry 93914ae4f43a | citing lines at N [23] | blame 93914ae4f43a filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
25 OK   state/consults/2026-10-20-publish-approval-unknown-attempt-f4-diagnosis-architect.md | frontends/shell/e2e/exportElapsed.mjs lines 34-36 | entry 93914ae4f43a | citing lines at N [37] | blame 93914ae4f43a filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
26 OK   state/consults/2026-10-20-publish-approval-unknown-attempt-f4-diagnosis-architect.md | frontends/shell/src/publish/PublishDialog.tsx lines 187-201 | entry 93914ae4f43a | citing lines at N [52] | blame 93914ae4f43a filer=true | at entry: 319 lines holds=true | ancestor=true | at N: no file resolves=false
27 OK   state/consults/2026-10-20-publish-approval-unknown-attempt-f4-diagnosis-architect.md | frontends/shell/e2e/exportElapsed.mjs lines 27-29 | entry 93914ae4f43a | citing lines at N [62] | blame 93914ae4f43a filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
28 OK   state/consults/2026-10-21-bundle-redaction-scan-not-in-product-publish-impact-read.md | frontends/shell/src/publish/PublishDialog.tsx lines 148-165 | entry 2b4d805f1e4f | citing lines at N [222] | blame 2b4d805f1e4f filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
29 OK   state/consults/2026-10-21-bundle-redaction-scan-not-in-product-publish-impact-read.md | frontends/shell/src/publish/client.test.ts lines 184 | entry 2b4d805f1e4f | citing lines at N [226] | blame 2b4d805f1e4f filer=true | at entry: 211 lines holds=true | ancestor=true | at N: 170 lines resolves=false
30 OK   state/consults/2026-10-21-bundle-redaction-scan-not-in-product-publish-impact-read.md | frontends/shell/e2e/exportElapsed.mjs lines 17-29 | entry 2b4d805f1e4f | citing lines at N [235] | blame 2b4d805f1e4f filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
31 OK   state/consults/2026-10-23-publish-sort-window-cancel-not-exercised-on-ci-lead-data-draft.md | frontends/shell/e2e/exportElapsed.mjs lines 14 | entry ba9440e05573 | citing lines at N [33] | blame ba9440e05573 filer=true | at entry: 54 lines holds=true | ancestor=true | at N: no file resolves=false
32 OK   state/consults/2026-10-29-governance-f-tidy-repository-in-place-readme-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 281 | entry 0034bc412dcd | citing lines at N [181] | blame 0034bc412dcd filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
33 OK   state/consults/2026-10-29-governance-f-tidy-repository-in-place-readme-clause-table-worker-report.md | frontends/shell/src/publish/PublishDialog.tsx lines 271 | entry 72771a336bf0 | citing lines at N [21] | blame 72771a336bf0 filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
34 OK   state/consults/2026-11-12-b1-shell-half-pr-b-publish-approval-colour-by-column-architect-consult.md | frontends/shell/src/publish/PublishDialog.tsx lines 235-276 | entry 8200029b93b1 | citing lines at N [24] | blame 8200029b93b1 filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
35 OK   state/consults/2026-11-12-b1-shell-half-pr-b-publish-approval-colour-by-column-architect-consult.md | frontends/shell/src/publish/PublishDialog.tsx lines 274-276 | entry 8200029b93b1 | citing lines at N [29] | blame 8200029b93b1 filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
36 OK   state/consults/2026-11-12-b1-shell-half-pr-b-publish-approval-colour-by-column-architect-consult.md | frontends/shell/src/publish/PublishDialog.tsx lines 278-310 | entry 8200029b93b1 | citing lines at N [30] | blame 8200029b93b1 filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
37 OK   state/consults/2026-11-12-b1-shell-half-pr-b-publish-approval-colour-by-column-architect-consult.md | frontends/shell/src/publish/PublishDialog.tsx lines 168-171 | entry 8200029b93b1 | citing lines at N [143] | blame 8200029b93b1 filer=true | at entry: 330 lines holds=true | ancestor=true | at N: no file resolves=false
38 OK   state/consults/2026-11-14-b1-shell-half-pr-b-amendment-14-finding-4-class-9-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 261-264 | entry 57451bb3ea64 | citing lines at N [26] | blame 57451bb3ea64 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
39 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 16-17 | entry 8a102e663171 | citing lines at N [28] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
40 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 285 | entry 8a102e663171 | citing lines at N [28] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
41 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 257-259 | entry 8a102e663171 | citing lines at N [29] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
42 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 168-171 | entry 8a102e663171 | citing lines at N [34] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
43 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 180 | entry 8a102e663171 | citing lines at N [35] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
44 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 234-331 | entry 8a102e663171 | citing lines at N [35] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
45 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 249-250 | entry 8a102e663171 | citing lines at N [40,89] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
46 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 264 | entry 8a102e663171 | citing lines at N [46] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
47 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 237 | entry 8a102e663171 | citing lines at N [69] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
48 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 244-265 | entry 8a102e663171 | citing lines at N [69] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
49 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 266-270 | entry 8a102e663171 | citing lines at N [69] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
50 OK   state/consults/2026-11-14-publish-approval-consult-gate-findings-form-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 276-328 | entry 8a102e663171 | citing lines at N [90] | blame 8a102e663171 filer=true | at entry: 332 lines holds=true | ancestor=true | at N: no file resolves=false
51 OK   state/consults/2026-11-23-shell-migration-milestone-5-architect-draft.md | frontends/shell/src/publish/PublishDialog.tsx lines 228-231 | entry 96f56d28206e | citing lines at N [82] | blame 96f56d28206e filer=true | at entry: 333 lines holds=true | ancestor=true | at N: no file resolves=false
52 OK   state/consults/2026-11-29-one-shared-build-folder-for-dependencies-architect-consult.md | frontends/shell/src-tauri/Cargo.toml lines 105-107 | entry c7fa75016701 | citing lines at N [33] | blame c7fa75016701 filer=true | at entry: 107 lines holds=true | ancestor=true | at N: 102 lines resolves=false
53 OK   state/consults/2026-11-29-one-shared-build-folder-for-dependencies-architect-consult.md | frontends/shell/src-tauri/Cargo.toml lines 99-104 | entry c7fa75016701 | citing lines at N [95] | blame c7fa75016701 filer=true | at entry: 107 lines holds=true | ancestor=true | at N: 102 lines resolves=false
54 OK   state/consults/2026-12-05-platform-audit-release-v0-2.md | frontends/shell/src/publish/types.ts lines 132-134 | entry 7d3aba87d8dc | citing lines at N [105] | blame 7d3aba87d8dc filer=true | at entry: 134 lines holds=true | ancestor=true | at N: 103 lines resolves=false
55 OK   state/consults/2026-12-06-platform-drafts-v0-2-documents.md | frontends/shell/src/publish/PublishDialog.tsx lines 244 | entry 4316ca78968b | citing lines at N [154] | blame 4316ca78968b filer=true | at entry: 333 lines holds=true | ancestor=true | at N: no file resolves=false
56 OK   state/consults/2026-12-06-platform-drafts-v0-2-documents.md | frontends/shell/src/publish/PublishDialog.tsx lines 267-271 | entry 4316ca78968b | citing lines at N [156] | blame 4316ca78968b filer=true | at entry: 333 lines holds=true | ancestor=true | at N: no file resolves=false
summary: 56 of 56 entries pass all four checks; citing-line rows 60; failing entries: []
```
- The "pinned" flag on entries 20 to 22 is a loose false positive of my script. Their citing lines carry `@ M sha256:`, and "M" is not hex, so the cite check treats them as unpinned. That does not change any check.
- Entries 10, 17, 19 and 45 have two citing lines each, so the 56 entries cover 60 rows.

**The cite check at M and at N.**
- At M, ref verify-cites-at-cc93270f.txt reads `verify:cites FAIL — 60 unresolved in-tree reference(s)`. By my awk count, those 60 rows are the 60 citing-line rows above, file by file.
- At N, the ref reads PASS. The cites worker's w-03-verify-cites.txt is byte-equal to the ref (cmp 0).
- Both outputs carry the same 375 advisory lines.

**Item 5's new cite.** At N, error.rs lines 453-459 are the `Self::ReaderCeilingExceeded` arm of `impl std::fmt::Display for PublishError`, from the arm's pattern line to its closing `),`. The cite is true. The old range, 450-456, was already off by three at the base and on MAIN.

**The 61 against the 60.** The script counts 60 at M. ADV-2026-12-11-30 item 3 asks, where the count is not 61, that the record say which cites went and why. Neither the cites worker's report nor commit N says it.
- Item 5's cite is not one of the 60. It was out of place but still resolved, because the lines exist.
- My probe n-07-sixty-one.mjs is below, as n-15-sixty-one-nocolon.out. It lists the cites that end between H's and M's length of each both-sides file. Main's growth could have let any of those resolve.
- I cannot name the 61st from what I was given; see finding 3. Output whole:
```
frontends/shell/src-tauri/src/commands.rs: H 767 lines, M 815 lines; cites ending in (H, M]: 0
frontends/shell/src-tauri/src/lib.rs: H 608 lines, M 674 lines; cites ending in (H, M]: 8
   governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md 315 frontends/shell/src-tauri/src/lib.rs lines 607-612
   governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md 346 frontends/shell/src-tauri/src/lib.rs lines 607-612
   governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md 347 frontends/shell/src-tauri/src/lib.rs lines 612
   governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md 348 frontends/shell/src-tauri/src/lib.rs lines 616-639
   governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md 2786 frontends/shell/src-tauri/src/lib.rs lines 616-639
   state/consults/gates/2026-11-28-reload-asking-first-or-off-in-the-installed-build-form-gate-architect-attempt-2.md 113 frontends/shell/src-tauri/src/lib.rs lines 380-649
   state/drafts/2026-11-27-reload-asking-first-or-off-in-the-installed-build-form-architect-draft.md 111 frontends/shell/src-tauri/src/lib.rs lines 607-612
   state/drafts/2026-12-06-platform-independent-review-reload-and-reload-keys.md 79 frontends/shell/src-tauri/src/lib.rs lines 616
frontends/shell/src/App.tsx: H 2720 lines, M 2729 lines; cites ending in (H, M]: 0
frontends/shell/src/App.table.test.tsx: H 276 lines, M 276 lines; cites ending in (H, M]: 0
frontends/shell/src/e2e-test-surface.ts: H 388 lines, M 388 lines; cites ending in (H, M]: 0
frontends/shell/src/console/surfaceRegistry.ts: H 447 lines, M 447 lines; cites ending in (H, M]: 0
frontends/shell/src/styles.css: H 1434 lines, M 1460 lines; cites ending in (H, M]: 0
frontends/shell/src/admission/formatRefusal.test.ts: H 224 lines, M 245 lines; cites ending in (H, M]: 0
frontends/shell/e2e/console.mjs: H 1320 lines, M 1321 lines; cites ending in (H, M]: 0
frontends/shell/e2e/README.md: H 916 lines, M 975 lines; cites ending in (H, M]: 2
   state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part-2.md 58 frontends/shell/e2e/README.md lines 963
   state/drafts/2026-11-29-a-second-save-is-announced-adv-2026-11-29-27-amendment-9-architect-draft.md 68 frontends/shell/e2e/README.md lines 929
frontends/shell/MANUAL-WALKTHROUGH.md: H 2117 lines, M 2214 lines; cites ending in (H, M]: 2
   state/consults/gates/2026-11-27-shell-scale-display-build-gate-architect-read-part.md 52 frontends/shell/MANUAL-WALKTHROUGH.md lines 2144
   state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part.md 18 frontends/shell/MANUAL-WALKTHROUGH.md lines 2150
frontends/shell/package.json: H 79 lines, M 81 lines; cites ending in (H, M]: 0
KNOWN-LIMITATIONS.md: H 567 lines, M 581 lines; cites ending in (H, M]: 7
   state/consults/gates/2026-11-27-shell-scale-display-build-gate-architect-read-part.md 42 KNOWN-LIMITATIONS.md lines 576
   state/consults/gates/2026-11-30-shell-migration-milestone-5-pr-b-build-gate-architect-run-part.md 22 KNOWN-LIMITATIONS.md lines 577
   state/consults/gates/2026-11-30-shell-scale-display-build-gate-architect-run-part.md 30 KNOWN-LIMITATIONS.md lines 576
   state/consults/gates/2026-11-30-shell-scale-display-build-gate-architect-run-part.md 123 KNOWN-LIMITATIONS.md lines 576
   state/consults/gates/2026-11-30-shell-scale-display-build-gate-reviewer-run-part.md 36 KNOWN-LIMITATIONS.md lines 576
   state/drafts/2026-11-27-shell-migration-milestone-5-second-part-pr-b-form-on-pr-a-head-architect-draft.md 78 KNOWN-LIMITATIONS.md lines 560-571
   state/drafts/2026-11-27-shell-migration-milestone-5-second-part-pr-b-form-on-pr-a-head-architect-draft.md 213 KNOWN-LIMITATIONS.md lines 560-571
```
The B2-1C form's lib.rs cite (lines 616-639, at its lines 2586 and 2786) is already in the form at both base and H, while lib.rs has only 610 lines at base. So it was never gated as rooted; it is a basename cite, and the cite check treats those as advisory. It is not the 61st.

## Item 3: the set-aside open

Main's set-aside opens get `IdSource::SessionOrdinal`, from `DatasetIdentity::new_session_ordinal_set_aside` in engine/src/identity.rs. In kernel/src/publish/mod.rs, `preflight_pinless_parts` refuses `ds.identity().source().is_session_ordinal()` with `PublishError::SessionIdentityNotPublishable` (code `publish.session_identity_not_publishable`). It is the fourth check, it reads no query, and so both scopes are refused alike. The G3 routes, all in frontends/shell/src-tauri/src:

- **commands.rs `binding_publish_summary`.** It calls publish.rs `summary`, which calls `compose_summary`, which calls `preflight_pinless`. The route has no picker, pin or write, so the refusal comes first.
  - The page holds Export disabled while `summary === null`: PublishPanel.tsx, the Export button's `disabled`.
  - `handleExportClick` returns unless `answer.outcome.status === "summary"`.
  - So on the page's own path, a set-aside dataset is refused before any picker, pin or write.
- **commands.rs `binding_publish_export`.** This route's order:
  1. `export_inputs`;
  2. the native Save picker opens;
  3. `run_export`, then `run_exclusive`, then `export_with_progress`. The refusal comes inside `compose_summary`, after the picker answer, `resolve_destination` and the name-taken check.
  - So it is refused before pin, grant, audit record and write, but after the picker.
  - A page script that calls this command directly gets a picker first. Main's own `binding_publish_prepare` at base had the same picker-first order.
- **commands.rs `binding_publish_export_e2e_destination`** (debug only). It has no picker, uses the same `run_export`, and is refused before pin and write.
- **The kernel boundary.** It refuses as well, in both scopes, pinned: R2 in publish_identity_tier.rs.

Hence "no" in the first line: the direct call on `binding_publish_export` opens the picker before the refusal. This is no finding. The page path refuses first, the order is main's own, and nothing is pinned or written.

Tests:
- kernel `publish_refuses_a_set_aside_open_as_session_tier` (text_id_set_aside_not_saved_or_published.rs);
- kernel `a_set_aside_open_is_refused_in_the_current_view_scope_and_at_the_boundary_in_both_scopes` (publish_identity_tier.rs: R1 `preflight_pinless`, current view; R2 at the boundary, both scopes);
- shell `a_session_tier_dataset_reaches_prepare_refused_with_its_typed_code_before_any_pin_is_taken_in_both_scopes` (publish.rs). It uses an FX-S session-tier dataset through the same `is_session_ordinal` branch, not a set-aside open. It asserts the code, no pin, no grant and no destination in both scopes.
- PublishPanel P1: Export is disabled before a summary.

No shell test opens a set-aside dataset. The predicate is one branch, so this is an observation, not a finding.

## Against the workers' reports (item 9; opened after n-12)

- **mainin-1** (stopped at the shell build): E0599 on page.rs `insert`. That is the line my item 1 finds ruled as `try_insert`. It agrees.
- **mainin-2** (stopped at fmt): the arm-count difference is G3's own arm in publish_identity_tier.rs. My re-merge agrees: only the set-aside test's arm differs from a plain merge.
- **mainin-3:** HEAD cc93270f with parents H and MAIN, which I confirm.
  - Its w-23-shellbuild.log is a shell `--no-run` build that finished in 1m 32s. No test ran.
  - w-25.txt and w-26.txt are 0 bytes, which matches fmt clean. The exit codes are in the report only.
- **cites worker:** 66 entries, the two hashes, and rc 0. I confirm all three. Its report says nothing of the 61 (finding 3).
- Commits M and N each carry a `Signed-off-by` trailer with an email, added by `git commit -s`, as do 22 of G3's earlier commits. This is not my item and not a finding. I do not reproduce the address.

## Item 4: PR 403 (reload-ends-the-old-pages-opens, merged at 06fd9313) in the host files

What PR 403 brought:
- **page.rs (new):** `Pages` with `admit`, `settle`, `cancel` and `forget`, plus `EndParts`, `page_started` and `run_end`.
  - `run_end`, in order: cancels in-flight open keys, calls `RunningPublishes::cancel_all`, closes the page's dataset names, calls `release_ended`, and writes one log line with three counts.
- **commands.rs:**
  - `open_dataset` and `open_project` take `Pages` (`admit` before, `settle` after);
  - `cancel` goes through `Pages::cancel`;
  - `close_dataset` calls `pages.forget`;
  - plus `projects_of`.
- **lib.rs:** `mod page`, `start_page_end` (it reads Pages, SkpHost, Projects and `RunningPublishes`), the `on_page_load` Started arm, and `app.manage(Pages)`.
- state.rs is unchanged.

How each part meets G3's export commands:
- G3's `binding_publish_summary`, `binding_publish_export`, `binding_publish_cancel` and `binding_publish_export_e2e_destination` take no `Pages`.
- They meet the page end only through `RunningPublishes::cancel_all`, which reaches a token only after `run_exclusive`'s `try_insert`.
- The page end's close of the page's names removes the dataset from the catalog, but an export already holding `Arc<Dataset>` keeps it.
- `binding_publish_cancel` uses `RunningPublishes::cancel` by dataset handle, not `Pages::cancel`.
- The merge's only contact in code is page.rs's test `a_page_end_cancels_registered_publishes`, now on G3's `try_insert` (the ruled line).

## Item 5: the page end, by phase

- **Before the picker** (from the click, through `export_inputs`, to the dialog's dispatch in commands.rs `binding_publish_export`):
  - nothing is registered, so `run_end` cancels nothing of the export and its line counts `publishes_cancelled=0`;
  - the command goes on holding its inputs, and the picker opens over the new page;
  - if the operator accepts, `run_export` registers and `export_with_progress` writes the bundle and its audit record.
  - Reach: F5 or Ctrl+R pressed between the click and the moment the owned picker disables the window. The reload keys are on at N: the node reload-asking-first-or-off-in-the-installed-build has status proposed, and the code at N has no accelerator switch. This is ordinary use, timing-dependent, and the interval is unmeasured.
  - No test.
- **While the picker is open:** also unregistered, with the same outcome on accept.
  - Ordinary input cannot reload, because the picker is owned by the window and the window is disabled (the human's 2026-12-11 approval of ADV-2026-12-10-42, item 4, paraphrase).
  - A dev reload, a CDP `page.reload()` or a page script can.
  - No test.
- **Between the picker's answer and `try_insert`:** a timing case inside one round trip. Named; it does not block.
- **During the write** (registered by `try_insert`): `cancel_all` cancels the token, the outcome is `publish.cancelled`, staging is removed, and no destination is made. Tests:
  - page.rs `a_page_end_cancels_registered_publishes`;
  - publish.rs `exit_requested_cancels_a_running_publish_and_its_staging_directory_is_removed`, the same `cancel_all` path;
  - `cancel_during_the_pin_phase_produces_a_typed_cancelled_outcome_with_no_side_effect`.
- **Compared with main and with H:**
  - On MAIN, a prepare still in its picker was not reached either. ADR-037 §4's "A publish prepare" row says so, as a pin at its base, and leaves to the form whether a prepare writes (paraphrase). The page held the typed phrase, so nothing was written.
  - At N, the picker's accept is the approval, so an export started on the old page writes after that page has ended.
  - G3's form has no reload or page-end text (grep of form.md).
  - **An export outlives its page: yes.** To the advisor (findings 1 and 2).

## Item 6: the posture sentence

The sentence is the human's 2026-12-11 approval of ADV-2026-12-10-42, item 6 (paraphrase). My answer: yes, the security posture at N changes in the points of the human's message of 2026-12-06 and in the effects of ADV-2026-12-10-42 items 2 and 3, and in no other.

The merge brings in main's page lifecycle, but that adds no call a page can make and no effect a script can cause on G3's surface. G3's handler list is unchanged from H to N (n-13).

The case in finding 1 still holds all four conditions of point 1:
- the summary was shown on the old page before the click;
- one click makes one export;
- the destination comes only from the host's picker;
- the digest check refuses an export that differs.

No script gains anything from it. It is a lifecycle defect against ADR-037, not a posture effect. If the advisor reads it as a posture effect, it goes to the human under that item 6.

## Item 7: what carries forward, what runs again

From H:
- The gates' reads of G3's own code carry forward: publish.rs, `export_inputs`, the three export and summary commands, PublishPanel and the kernel. The merge left those lines as at H, by item 1.
- So do G3's words and records that M did not touch.
- My H read's posture answer carries, re-said above at N.

Not carried, because main changed commands.rs, lib.rs and page.rs and brought ADR-037:
- every suite's result at H;
- the e2e series.

To run again at N:
- `cargo test --workspace`;
- the shell's lib tests, now compiled against G3's `RunningPublishes` (M had only `--no-run`);
- vitest;
- the e2e series once;
- both gates' posture sentence at the final head.

Already at N: verify-cites PASS (w-03). fmt was clean at M, and N touches no code.

## Item 8: findings

**1. An export can outlive its page.**
- Place: frontends/shell/src-tauri/src/commands.rs `binding_publish_export`, with publish.rs `run_export` and `run_exclusive`, against page.rs `run_end`.
- Class: Correctness. It blocks, pending the advisor, and must be settled before the merge. It is not words only.
- The export is not registered in `RunningPublishes` until after the picker answers. A page end before the picker, or while it is open, does not reach it, and the accept writes the bundle and its audit record for a page that has ended.
- The page-end line then reports `publishes_cancelled=0`, and the new page can neither see the outcome nor cancel it.
- It is reachable in ordinary use before the picker shows (item 5). On MAIN the like case wrote nothing.
- ADR-037 §4 has no row for it. Its "A publish prepare" row is a pin at its base, and the current tree, which has no prepare, no pending attempt and no 600 s limit, is the authority on behaviour.
- One possible fix: register the token under `prepare_cancel_key` before the picker opens, and check it once after the answer. That fix would be a change to what the code does, so it would take both gates' verdict and row (ADV-2026-12-10-23 item 5).
- If the advisor accepts the case, it needs a row in G3's form and an amendment to ADR-037's table (red-line, the architect's draft).

**2. No test pins the unregistered phase.**
- Place: page.rs tests and publish.rs tests.
- Class: Evidence. It blocks together with finding 1 and must be fixed before the merge. It is not words only.
- `a_page_end_cancels_registered_publishes` starts from a directly registered token. No test starts from a page end that comes while an export has not yet been registered.
- Whichever way the advisor rules, the outcome needs a test from that real shape, or the acceptance needs a named record.

**3. The record does not say why the count is 60, not 61.**
- Place: the cites commit's record, meaning the cites worker report or the PR body.
- Class: Documentation. It does not block, and it must be fixed before the merge. It is words only.
- ADV-2026-12-11-30 item 3 asks, where the count is not 61, that the record say which cites went and why. The record does not.
- Old:
```
(no sentence)
```
- New (the bracketed parts must come from the count of 61's source, which I was not given; this is not the human's wording):
```
The cite check at cc93270f592eab151203c6ccf207c097c8f35964 counts 60 unresolved cites, not 61; the 56 entries cover all 60 (entries 10, 17, 19 and 45 carry two citing lines each). The 61 was counted at [commit]; the cite that went is [path and cite], because [main's merge lengthened its target / it was item 5's cite, fixed in place].
```
- Clause check:
  - "60" is ref verify-cites-at-cc93270f.txt's FAIL line.
  - "56 entries cover all 60" and the two-line entries are from n-14.
  - The rest cannot be checked from what I was given.

## Commands that matter (exit codes)

- `git -C D:/wt/g3 rev-parse HEAD`: e42549bd056d4179c0435b47256a460435ec203f, rc 0.
- `git -C D:/wt/g3 ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder`: e42549bd056d4179c0435b47256a460435ec203f, rc 0.
- `git -C D:/wt/g3 status --porcelain`: 0 lines.
- n-01-sides.sh: the harness moved it to the background (see departures). Its outputs are complete in the data folder (counts 50, 357, 15, 392).
- n-02-remerge.sh: 0 conflicts, 14 of 15 files equal.
- n-03-main-vs-M.sh: the diff above, 4 insertions and 2 deletions.
- `node n-05-entries.mjs`: rc 0, 56 of 56.
- `node n-07-sixty-one.mjs`: rc 0.
- cmp of the recomputed patches against the refs: 0 for each, except the merge-cc header noted in item 1.
- sha256 of the two files at N: both equal the worker's expected values.

## Script hashes (sha256)

- n-01-sides.sh: 1104f0cf…
- n-02-remerge.sh: 492af8d0…
- n-03-main-vs-M.sh: 31b39be8…
- n-05-entries.mjs: 0eadc779…
- n-06-entries.out: e38e7f67…
- n-07-sixty-one.mjs: 6f41e0f5…
- n-08-sixty-one.out: fd120d50…
- n-14: 2c1a0afe…
- n-15: 124ac8a1…

Every file is in D:/wt-data/g3-nr-mainin-1212/rv. rvtmp is empty.

## Files read, with the part read

- **Refs:**
  - adv-11-30.md, adv-11-31.md and adv-11-33.md, whole;
  - adv-10-23-filed.md, item 5;
  - both-sides.txt, main-in-stat.txt, main-in-host.patch, merge-cc.patch and cites.patch, whole;
  - verify-cites-at-cc93270f.txt and verify-cites-at-e42549bd.txt: FAIL/PASS lines and the gated rows;
  - narrow-read-3b53a1b5-reviewer.md, whole;
  - addendum-3b53a1b5-architect.md: grep for reload and page end;
  - the four workers' reports, whole, after n-12.
- **g3-r11g-1211 refs:**
  - human-2026-12-06.md and human-2026-12-11.md;
  - adv-10-42-draft.md, items 1 to 6;
  - form.md, by grep only. I did not open adv-06-11-draft.md.
- **Logs:**
  - w-23-shellbuild.log, whole;
  - w-25.txt and w-26.txt, both 0 bytes;
  - w-02.txt, whole;
  - w-03-verify-cites.txt: head, tail and cmp.
- **Tree, through git show at N** (and at base, H and MAIN where compared):
  - page.rs: module doc, `EndParts`, `page_started`, `Pages::cancel`, `close_one`, `run_end`, the test `a_page_end_cancels_registered_publishes`;
  - publish.rs: `ExportInputs`, `compose_summary`, `summary`, `export_with_progress`, `run_export`, `prepare_cancel_key`, `RunningPublishes`, `run_exclusive`, `ensure_pinned_with_progress`, and the two tests named in item 3 and item 5;
  - commands.rs: the export and summary commands, `binding_publish_cancel`, and base's `binding_publish_prepare`;
  - lib.rs: the generate_handler list, `start_page_end`, `on_page_load`;
  - PublishPanel.tsx and its P1 test;
  - kernel/src/publish/mod.rs: `preflight_pinless` and `preflight_pinless_parts`;
  - kernel/src/publish/error.rs: Display, around ReaderCeilingExceeded;
  - kernel/src/skp.rs: `close_dataset`;
  - engine/src/identity.rs: `new_session_ordinal_set_aside`, `is_session_ordinal`;
  - ADR-037: status, preamble, §3, §4 table and consequences;
  - ADR-016 Amendment 3, Decision 6;
  - the two kernel test files;
  - governance/PLAN.yaml: the reload-asking node;
  - the B2-1C form: grep;
  - e2e: grep for `reload` and `page-end`.

## Paths needed and not given

- The cite check output, or the record, in which 61 was counted. Without it, item 2's 61 against 60 stays open: I cannot say which cite went or why.

## Departures

- n-01-sides.sh ran past 120 s and the harness moved it to the background. I did not read its output file. I took its results from my data folder's files and re-ran the last two comm checks in the foreground.
- While it ran I made one stray `echo noop` call.
- n-05's "pinned" flag is loose (item 2). It changes no check.
- I wrote the colon-free copies n-14 and n-15 so this report carries no path-colon-digit text.
- I ran node only on my own scripts in the data folder.
- No build, test, npm, cargo, app or hold.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-narrow-read-at-e42549bd-reviewer.md

No call was refused.
