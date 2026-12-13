# The reload keys (reload-asking-first-or-off-in-the-installed-build), the e2e series at cec23ae5: the tester's report

*Filed by the custodian. The tester (Sonnet, by its agent definition) ran the piece's one series at the words head (ADV-2026-12-13-22 item 4, `state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-22-the-reload-keys-the-three-cannot-say-clauses-a-follow-up-read-then-one-words-commit-then-the-series.md`; ADV-2026-12-13-21 item 2), with F7's line in its brief: each suite log opens with `git rev-parse HEAD`. By the facts script its first call was at 2026-12-13T17:27:08.973Z and its last at 2026-12-13T19:08:37.318Z, on claude-sonnet-5-5 alone, its calls Bash 208, SubagentHandback 1; the 104 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it, and the 16 that name it are reads of the fixtures under its build folder, which the brief names. Received before 2026-12-13T19:10:51Z (date -u, the hold note). The harness kept the message in a file without the indent; the custodian copied that file byte for byte (57376 bytes, sha256 ff9a12f1493d42b0eb14a7a2da32bc14b695fed3c3cf8dc59944ac4259f1a1d4) and added one final newline here, and nothing else. The custodian checked by script that each of the 31 logs of its 29 suites and two instruments holds the head on its second line and ends `rc=0`, and that the release exe held the sha256 and size the report gives before the off read used it. Nothing is changed.*

---

KEYS E2E SERIES AT cec23ae5: 29 of 29 suites green; red none; VOID none; not run none; debug exit 0; residency-harness exit 0; measure build made; warm-up up; tree held at every boundary: yes

Model: I observed myself as Sonnet 5.5 (the environment note; I opened no file to confirm). No model override, no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: every suite drove the real app through its own dev launch (`tauri dev`, debug exe). The two release-exe suites (14, 18) used `--measure-build D:/wt-targets/keys/release/spatial-ide-shell.exe`. The page was driven over CDP port 9223 and the DOM.
- Result claims: each claim points to a log in T (D:/wt-data/keys-series-1213/t), named below.
- Operator-facing lines: each suite log carries `git rev-parse HEAD` as line 2. Every one reads X at this commit.
- Reaching the assertion: all 29 suites printed their own pass-count or PASS step lines. Console's MEASURE' step and selection's EXPORT-TODAY step printed SKIP, as described below. The two instruments (debug, residency-harness) assert nothing. I record only their exit codes and last lines.

## Conditions
- X = cec23ae57b273419b2700da8782b880a4a651f6e. The worktree HEAD and the remote branch both printed X. The porcelain was empty. node_modules existed in frontends/shell and renderer/bundle-viewer.
- Tree record: t-01-before.txt, each t-NN-pre.txt and t-NN-post.txt, and t-41-final.txt.
  - At every boundary from step 5 on, HEAD was X and the porcelain was empty.
  - Measure build file: e2e/out/tauri.measure.conf.json sha256 2bf555393821945dc6ecd4b3c603bfbbab4a24131cd7436551df7ef1955f8970, unchanged at every boundary.
  - From step 6 on: e2e/out/tauri.e2e.conf.json sha256 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094, unchanged at every boundary.
- Exes (sha256, size, full time, local +0100):
  - Debug, before: f77dc0cc12b38b9e39cca396f0db000d4f5786786b7cef4442d52f08089cbe6e, 92564992, 2026-12-13 17:20:30. The warm-up's `tauri dev` rebuilt it.
  - Debug, from the warm-up on and at the end: 4032d5b24399dbbdaf9d33dd1b33b72171b38dab1e73e5860a80ee82f7c4f47f, 92580352, 2026-12-13 19:03:24.
  - Release, from the measure build on and at the end: 7cc98843218b1a903a3e45b630d128418959ff536db46c018644a81c697ea6a4, 73256448, 2026-12-13 19:00:51.
- Step 2: `printf` to t-02-zone-counts.txt gave rc=0 and the file holds `[402, 392, 389, 421]`. MAIN's filter-zoned.parquet sha256 is 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46, as required.
- Step 1 checks:
  - MAIN's 28 top-level names and sha256s equal D:/wt-data/m5a-series2-ref/fixtures-first-part.txt (diff empty).
  - CORPUS8 (ogr2ogr-epsg4326-default.parquet) sha256 79dabf9db66acad5c3adf6c001d1be2a68ecb4ea08afd73690dfaa1519a96bb7 and 21483 bytes equal its MANIFEST entry.
  - D:/wt-targets/keys had no release folder before step 5.
  - e2e/out did not exist before.
- Step 9, at the end:
  - HEAD is X and the porcelain is empty.
  - MAIN's sorted list is identical to step 1's (diff empty).
  - CORPUS8 sha256 is unchanged.
  - The made fixture sha256 is 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84.
  - df after the last suite: C: 43710 MB free, D: 223832 MB free. Both stayed above the floors at every boundary (the lowest C: was 43701 MB).
  - No spatial-ide-shell.exe ran and nothing listened on 5180 or 9223.
- The PAUSE file never existed, so the pause loop never ran.

## Builds, fixture, measure build, warm-up (times UTC)
- Bundle-viewer build: `npm --prefix renderer/bundle-viewer run build`, rc=0, 17:27:54 to 17:28:07. Log t-04-bv-build.log. Porcelain empty.
- Shell build: `npm --prefix frontends/shell run build`, rc=0, 17:28:07 to 17:28:42. Log t-05-shell-build.log. Porcelain empty.
- Verify-bundle: `cargo build --locked -p spatial-kernel --example verify-bundle`, rc=0, 17:28:50 to 17:39:06. Log t-06-verify-bundle.log. No Downloading, Updating or Locking lines. Porcelain empty.
- Fixture: `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture`, rc=0, 17:42:02 to 17:42:50. Log t-07-fixture.log. No Downloading, Updating or Locking lines. Porcelain empty. Its line, verbatim: `wrote D:\wt\keys\kernel\../target/fixtures/manual-walkthrough\colour-refill-300k.parquet (300000 features, 1380022 vertices, 328242802 bytes)`. Size 328242802. sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84. That sha256 equals the expected 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84.
- Measure build: `npm run build:measure`, rc=0, 17:43:06 to 18:00:54. Log t-08-build-measure.log. It printed `Built application at: D:\wt-targets\keys\release\spatial-ide-shell.exe`. The release exe is in the Conditions section above. e2e/out then held only tauri.measure.conf.json (sha256 above). Porcelain empty.
- Warm-up: t-09-warm.log, 18:01:13 to 18:03:32, rc=0, line `WARM-UP ATTACHED launched=true`. Up.

## Suites (all rc=0; start and end UTC; log t-NN-<suite>.log; step lines verbatim, masked, cut at 420 characters)

1. admission (npm run e2e:admission), t-10, 18:04:21 to 18:05:42. 13 PASS.
```
ASSERT'           PASS          refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-13T18:04:32Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
PASTED'           PASS          same definition with one trailing-whitespace byte appended -> admitted with provenance "pasted" (no normalization at the UI seam)
AXISTRAP'         PASS          axis directions swapped to a real, ESTABLISHED but non-x-first order -> engine.axis_order_unsupported (refused, not reinterpreted); .crs-assertion-form still present
NODEF'            PASS          a valid definition with no coordinate_system at all -> engine.axis_order_unestablished; .crs-assertion-form still present
MAP'              PASS          (a) no-id-column.parquet admitted on the session tier, statement shown; (b) refused with exactly "parcel_key" in the candidate list; declared -> admitted; summary reads "mapped:parcel_key — verified-at-open-full-file" verbatim (never bare "unique")
DECLARE-SESSION'  PASS          no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row
TEXTID'           PASS          (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the …
TEXTID-C1         PASS          (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}, refused as engine.id…
DUPKEY'           PASS          plain open already refuses (native id, constant value, genuine uniqueness detail, not missing-column); declaring the SAME column re-refuses identically; form present both times
BOTHNEEDED'       PASS          (a) no-crs-no-id-refused.parquet: crs refusal -> assert -> admitted on the session tier; (b) crs refusal -> assert (carried) -> identity refusal with the carried-option line visible -> declare (combined request) -> admitted with BOTH caller-asserted CRS and mapped:parcel_key in the summary (MF2 regression guard)
CONFLICT'         PASS          asserting over an already-declaring file -> engine.crs_assertion_conflict with NO remediation form/control rendered (I1), guidance copy present
CANCELOPEN'       PASS          Cancel clicked while liveness read the declared-column cost line ("...checking the declared column across the whole file..."); .admission-open-cancelled-note "Open cancelled" restored idle state, Cancel button gone; underlying openPath outcome: {"kind":"refused","code":"engine.cancelled","message":"cancelled"}. NO duration recorded anywhere (ADR-018)
NOPERSIST'        PASS          reopening the ASSERT'-admitted path plain refuses again, verbatim -- nothing about the earlier assertion(s) persisted
OVERBOUND'        PASS          pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
```
2. attributes (npm run e2e:attributes), t-11, 18:06:22 to 18:08:45.
```
[PA-E1] PASS (12508ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers
[PA-E3] PASS (119384ms): unfiltered clicks showed ["[P6 placeholder] NULL","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential
[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS
```
3. colour (npm run e2e:colour), t-12, 18:09:15 to 18:10:03.
```
PB-E1  PASS    coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
PB-E5  PASS    the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
PB-E2  PASS    bundle D:\wt-data\keys-series-1213\tmp\spatial-colour-bundle-Ly9wZy\bundle; (i) the summary names zone; (ii) the section shows the summary's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
PB-E3  PASS    fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
PB-E4  PASS    9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
```
4. colour-refill (node e2e/colour-refill.mjs, the worktree's own colour-refill-300k.parquet), t-13, 18:10:25 to 18:12:40.
```
PASS  (a) the planned box after the Colour by equals the view shown before it, within a pixel's world span  ::  largest edge difference 0 against a pixel's world span 102.42159693346004
PASS  (b) the resident feature count after the plan exceeds the first look's 10000  ::  resident 300000
PASS  (c) the not-held status still stands  ::  the .attributes-not-held element is mounted
==== 3/3 PASS ====
```
5. command-bar, t-14, 18:13:00 to 18:15:00.
```
OPEN          PASS    admitted; .working-canvas node stored for the identity checks
E-CTRLK       PASS    Ctrl+K focused the bar; /lay, Tab, Enter flipped Layers' hidden; one layout.toggleLayers row; the map node is unchanged
E-SEARCH      PASS    the plain text inspector listed its option on top of the map below the top bar, and ArrowDown then Enter flipped the Inspector; a label-only, upper-case text found Zoom to layer
E-HELP        PASS    ? listed all 16 registry entries, every word and every chord label
E-BARFOCUS    PASS    focus alone opened no list; Tab and Shift+Tab left the bar in one press; Escape closed the list, then returned the focus to the map region
E-REVEAL      PASS    /export opened the Inspector and its Layer tab, expanded Export and focused .publish-open; no export started
E-SLASH       PASS    / pressed from the map focused the bar with / in it; / typed in the Filter section's input stayed there
E-FIELD       PASS    /filter @zo listed the field names (1); Tab put "zone" in double-quoted and removed the @; the list closed
E-AND         PASS    A 4.4% non-bg (unfiltered 16.5%); A and B on: 0.00%, Applied the exact AND text, card B's commit added exactly one record_step row, at ok (Console after card A's wait: "▾ Console — 256 actions (574 dropped: 545 of data requests, cancels and log lines; 29 of other entries)"; after card B's map settled: "▾ Console — 256 actions (799 dropped: 768 of data requests, cancels and log lines; 31 …
E-REFUSE      PASS    skp.filter_unknown_column shown by name in the bar; the cards and .filter-active unchanged; the map within 2 points (4.4% -> 4.4%)
E-TOOLONG     PASS    card A (2098 bytes) admitted; card B refused skp.filter_too_long by name at 4209 combined bytes; A stays
E-ADV         PASS    an expression beside a card that is on: the shell's line in the bar, nothing sent; the cards and .filter-active unchanged
E-PANEL       PASS    with two cards, the panel's Apply left exactly one card holding its text; its Clear left none
E-SEL         PASS    one feature selected with a Select click; the card switched off; the count is still 1
FIXTURES      PASS    filter-zoned.parquet sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 -> 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46
```
6. conditions (with `-- --fixture` 100k-happy-path.parquet), t-15, 18:15:22 to 18:15:40. `==== 12/12 PASS ====`
```
PASS  the strip's top is a .save-notice  ::  the strip's first element has the classes "canvas-refusal save-notice"
PASS  the top carries the alert role  ::  role "alert"
PASS  the save notices are exactly SAVED_NOTICE then MARK_WITHHELD_NOTICE, in DOM order (Amendment 26, C-E2-1)  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]
PASS  S-3 reads 1 more in Problems  ::  the strip's button reads "1 more in Problems"
PASS  the top is session ended, with the alert role through the owner's block  ::  the strip's first element has the classes "canvas-session-ended"
PASS  S-3 reads 2 more in Problems  ::  the button reads "2 more in Problems"
PASS  no viewport-refusal and no stream-terminal condition (H7)  ::  .admission-refusal-code 0, refusals that are not notices 0
PASS  S-3 opened Problems  ::  the Problems tab is selected
PASS  Problems lists the top placeholder, then the SAVED and the WITHHELD .save-notice rows (Amendment 26, C-E2-2)  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false,"saveNotices":0},{"top":false,"text":"The project was saved.","owner":false,"saveNotices":1},{"top":false,"text":"The session history holds no saved-here mark for this save.","owner":false,"saveNotices":1}]
PASS  .canvas-session-ended is once in the DOM  ::  1
PASS  each .save-notice is once in the DOM: exactly SAVED_NOTICE and MARK_WITHHELD_NOTICE  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]
PASS  a reopen empties Problems: S-4 shows, and the strip is hidden  ::  rows 0, the strip shown false, ended 0, save notices 0
```
7. conditions-baseline (with `-- --fixture` over-ceiling-refused.parquet), t-16, 18:16:02 to 18:16:33. `==== 12/12 PASS ====`
```
PASS  the refusal is the strip's top  ::  the strip's first element has the classes "canvas-refusal"
PASS  no S-3 and no S-5 line  ::  the button null, the line null
PASS  the Clear raised the same refusal again: S-5 reads exactly 2 raises  ::  the line reads "Raised 2 times in all. The latest:"
PASS  one condition: one refusal in the DOM, no S-3  ::  refusals 1, the button null
PASS  Problems shows 1 row, the top  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false}]
PASS  no .record-notice stands after the Clear  ::  .record-notice 0
PASS  the top is session ended  ::  the strip's first element has the classes "canvas-session-ended"
PASS  S-3 reads 1 (this launch's session log holds 0 stream-terminal-failure line(s) opening engine.source_changed after the write)  ::  the button reads "1 more in Problems"
PASS  both conditions stand: the refusal and session ended, each once in the DOM  ::  session ended 1, refusals 1
PASS  S-3 opened Problems, with the top and the others  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false},{"top":false,"text":"accepting this batch would carry 2012436 resident vertices, above the declared ceiling of 2000000 (MAX_RESIDENT_VERTICES) -- the stream is cancelled rather than silently evicting or tilingRaised 2 times in all. The latest:accepting this batch would carry 2012436 res…
PASS  Dismiss ends the refusal and nothing else  ::  refusals 0, session ended 1
PASS  a reopen ends the old session: S-4 shows, or the new open's refusal is the strip's top alone (no S-5 line, Problems lists only its row)  ::  S-4: the strip shown false, top null, refusals 0, session ended 0, line null, rows []
```
8. console (npm run e2e:console, env SPATIAL_E2E_* unset so MEASURE' is SKIP), t-17, 18:16:56 to 18:23:29. 11 PASS, 1 SKIP. REGRESS' ran e2e:regression and e2e:admission inside this suite, attached to the console run's own app (see Departures).
```
HEADER'     PASS    expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)
ECHO'       PASS    open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.18" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)
TWOCMD'     PASS    both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}
HEXLIM'     PASS    after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)
REFUSAL'    PASS    queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)
CLASSB'     PASS    publishExportWithDestination -> class-B entry names binding_publish_export_e2e_destination ("dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E2E s…
CLASSC'     PASS    style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner
GROUP'      PASS    3 style edits -> window items (key, rows inside): ["single a:record_step x1","single c:[P6 placeholder] no API equivalent exi x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query …
COPYTRUNC'  PASS    NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson (base catalog definition 1733 bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=65536) driven through openPath rendered UNTRUNCATED at 66142 bytes < MAX_ENTRY_RENDER_BYTES=80000 (margin 13858 bytes; the whole rendered request is only 606 bytes larger than the 65536-byte definition string alone -- NOT …
UNCLASS'    PASS    .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)
LABEL'      PASS    the label parses with D = S + O and S > 0: "▾ Console — 167 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
MEASURE'    SKIP    CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting
REGRESS'    PASS    npm run e2e:regression exited 0 (288049ms); npm run e2e:admission exited 0 (77008ms); both attached to THIS run's own already-launched app (same fresh session)
```
9. debug (instrument; npm run e2e:debug, default fixture 100k-happy-path), t-18, 18:23:58 to 18:24:16. Exit 0. Last lines:
```
Errors observed: 1
  [console] Failed to load resource: the server responded with a status of 404 (Not Found)

Full report: D:\wt\keys\frontends\shell\e2e\out\debug-session-1797186256001.json
This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.
rc=0
```
   Other lines from its log: `Admission outcome: {"kind":"admitted"}`, `Render-trace settle: settled at 329 entries`, `Pixel non-background fraction (overall): 26.83%`.
10. export-view, t-19, 18:24:42 to 18:25:13.
```
[E-CV-OPEN] PASS (4174ms): Current view is available after the first pixels, with no pan or zoom
[E-CV] PASS (8895ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
[E-CV-RESIZE] PASS (6778ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS
```
11. filter, t-20, 18:25:38 to 18:25:59.
```
OPEN      PASS    admitted; window.__SPATIAL_E2E__.queryWithFilter now registered (dataset-scoped)
FILTER'   PASS    admitted; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered); filtered stream rendered, not blank (settled=true)
REFUSED'  PASS    refused skp.filter_unknown_column; message verbatim; call resolved (no crash/hang)
```
12. filter-panel, t-21, 18:26:25 to 18:27:09.
```
OPEN          PASS    admitted; .filter-panel now mounted (keyed on the dataset handle)
PANEL'        PASS    typed + Apply via the real DOM; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered)
PANELREFUSE'  PASS    refused skp.filter_unknown_column; message verbatim; previous filtered view still rendered (4.38% non-bg, within 2 pts of PANEL''s own fraction)
CLEAR'        PASS    unfiltered fraction restored (16.5% non-bg, >= 90% of original); .filter-refusal and .filter-active both cleared
FIND'         PASS    fresh open; applied "id > 3999900" via the real DOM; scan completed on its own (liveness/Cancel both gone, no .scan-incomplete); camera landed on the matches (0.28% non-bg, > 0.08% floor for 668 x 712, settled=true)
```
13. layout (incl. E-SCALE with CORPUS8, its last step before FIXTURES), t-22, 18:27:35 to 18:28:45.
```
OPEN          PASS    admitted; .working-canvas node stored for the identity checks
E-KEYS        PASS    each chord twice flipped only its own region; map never hidden, canvas node identical, map sizes 934x712 668x712 1014x712 668x712 668x506 668x712
E-FIELD       PASS    the predicate text survived Ctrl+I twice; focus was on the map while the Inspector was hidden
E-LANDMARKS   PASS    banner, complementary Layers and Inspector, main Map, region Activity, contentinfo present; accessibility tree read over CDP
E-FOCUS       PASS    the Tab walk visited top > layers > map > inspector > activity
E-FIT         PASS    native inner 1280x800: map 668x506 (recorded; only the minimum is asserted); 1366x768 inner 1366x768: map 754x474 (recorded; only the minimum is asserted)
E-FLOOR       PASS    at 1024x640 with Activity open and both bars filled past their caps (attention strip 128px, status bar 48px): map 480x320
RESIZEQ       PASS    closing the Inspector gave 72 new viewport_query lines within 3000ms (base: 0), reopening gave 0; predicted new cells 96 (recorded beside the observed count; 480x552 -> 758x552 CSS px), the trace settled after the close
E-REOPEN      PASS    the second fixture replaced the canvas node (a new handle remounts it); the layout was unchanged
FILL          PASS    one wheel notch at the canvas centre (zoom -4.169346624228335 -> -3.2394433553937008); qualifying cells 2 before the toggle (480+312px wide) and 2 after (758x552 measured); closing the Inspector issued 5 streams carrying 3072 rows, and the trace settled
BURST         PASS    RECORDED, NOT ASSERTED: 24 moves of 4px; 0 viewport_query lines at ms after the first move [] (last move at 463 ms, release at 465 ms)
E-SCALE       PASS    Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 SHELL-SCALE-DISPLAY S-4; Z1 100 m 100.00px; W zoom 0.930 50 m (CRS) 95.25px (Z1 was 100 m (CRS)); D SHELL-SCALE-DISPLAY S-3, no bar; devicePixelRatio 1
FIXTURES      PASS    filter-zoned.parquet sha256 92ed800c…(equal before and after); 100k-happy-path.parquet sha256 fd0c74ab…(equal before and after)
```
   (The FIXTURES line is shortened here by `…`; the full line is in t-22-layout.log and shows the full hashes, which equal MAIN's.)
14. open-fills-fit-view (`-- --measure-build D:/wt-targets/keys/release/spatial-ide-shell.exe`), t-23, 18:29:12 to 18:29:22. `==== 4/4 PASS ====`
```
PASS  (b) settle: no viewport_query, stream-issued or batch line for 3 s within 180 s  ::  quiet after 4872 ms of waiting; 150 wire lines in all
PASS  (a) a further stream-issued line arrives after the first look's last batch, with no input  ::  first look sh_046e6907cbc22f79128b32f34152e4cc, last batch at line 28; 42 further stream-issued line(s), 42 viewport_query line(s) after it
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all features in view. 30443 features loaded, including any outside the view."; pattern /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/
PASS  (d) every qualifying cell of the 8x8 grid holds a pixel unlike the ring background (tolerance 8)  ::  28 qualifying cell(s) of 64; 0 blank: none; screenshot has a pixel below alpha 255: false
```
15. pan-anchor (node e2e/pan-anchor.mjs), t-24, 18:29:49 to 18:32:39. `==== 16/16 PASS ====`
```
PASS  small: pixel-spaces-coincide  ::  client==buffer (328x552 == 328x552), ratio 1.000
PASS  small: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: paint-vs-event dx=85  ::  painted 83.0 vs deck 83.0 -> 0.01 buffer px (tol 4)
PASS  small: paint-vs-event dx=-85  ::  painted -83.0 vs deck -83.0 -> -0.01 buffer px (tol 4)
PASS  small: there-and-back-net  ::  net residual 0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=-1200  ::  grab-point residual 0.00 buffer px (tol 4)
PASS  large: pixel-spaces-coincide  ::  client==buffer (788x812 == 788x812), ratio 1.000
PASS  large: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: paint-vs-event dx=250  ::  painted 243.9 vs deck 244.0 -> -0.08 buffer px (tol 4)
PASS  large: paint-vs-event dx=-250  ::  painted -244.0 vs deck -244.0 -> 0.03 buffer px (tol 4)
PASS  large: there-and-back-net  ::  net residual 1.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=-1200  ::  grab-point residual -0.00 buffer px (tol 4)
```
16. project, t-25, 18:33:06 to 18:33:48.
```
OPEN             PASS    admitted; the Save control and the first pixels are there
CLAUSES          PASS    three clauses, the second off; the Filter section reads Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL); their 4 record_step rows reached ok
STYLE            PASS    opacity 0.37 and colour #112233 committed; their record_step rows reached ok
POSE             PASS    camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
SAVE             PASS    answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/ce804aa1bf5ef34e2e9878f869fa7bbb
READBACK-FILTER  PASS    the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)
READBACK-STYLE   PASS    the file's style holds the fill colour #112233 and the applied opacity 0.37
READBACK-VIEW    PASS    the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc
SECOND-SAVE      PASS    answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back
INSIDE-OPEN      PASS    the copy under "parcels.parquet" in the third folder was admitted
INSIDE-SAVE      PASS    answered "asked"; the third folder holds project.spatial and the copy; spatial://project/c5cf878b068184b6a00709892f35113f
NOTICE-S18       PASS    the save notices hold S18's text once; the dataset entry's locators read machine-recorded
E-1              PASS    the fixture was opened and saved into the fourth folder; after a reload the reopen of that folder answered "admitted", and after a second reload it did so again
```
17. publish, t-26, 18:34:14 to 18:34:32.
```
OPEN       PASS    admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
APPROVED'  PASS    summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/keys/target/e2e-publish-out/approved-1797186866781-823071/bundle", no credential needle)
TAKEN'     PASS    name-taken; no audit line added; the existing folder holds its one file, byte for byte
CHANGED'   PASS    summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\keys\target\e2e-publish-out\changed-1797186869400-113474; audit pair intent+outcome refused, ApprovalRefused, shell-picker
FILTERED'  PASS    filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
```
18. recentre-crossing (`-- --measure-build` the release exe), t-27, 18:34:59 to 18:38:13. `==== 6/6 PASS ====`
```
PASS  case 1 (a): W is continuous across each origin change  ::  2 origin change(s), worst jump 0.00 buffer px (tol 4)
PASS  case 1 (b): |W_end - W_start| <= d per axis  ::  |E| (0.000, 0.000) vs d 3749.395
PASS  case 1 (d): the drawn data's inner edges do not move  ::  do not differ: start box [left 66, right 667, top 0, bottom 357], end box [left 66, right 667, top 0, bottom 357]; K {left, bottom}; moves left 0.00, bottom 0.00 buffer px (tol 4)
PASS  case 2 (i): no origin change from the double-click to its settle  ::  20 line(s), 0 origin change(s), settled true
PASS  case 2 (ii): the zoom after the double-click is the zoom before plus 1  ::  zoom -3.692532927362801 -> -2.692532927362801 (+1)
PASS  case 2 (iii): W is continuous across the origin change at the wheel tick  ::  1 origin change(s), worst jump 0.00 buffer px (tol 4)
```
19. recording, t-28, 18:38:38 to 18:38:52.
```
OPEN    PASS    admitted
APPLY   PASS    applied, and one record_step row reached ok
STYLE   PASS    opacity 0.37 and colour #112233 committed; three record_step rows reached ok
RESET   PASS    Reset committed; five record_step rows reached ok
RECORD  PASS    unsaved-0db835e4bd9629f871f1693d406f26fa: a header and five steps, in order and chained; the filter names the field zone; the recorded opacities 0.37 and 0.7058823529411765 equal the applied values bit for bit (H6)
```
20. refusal-contract-baseline, t-29, 18:39:17 to 18:40:07.
```
OVERCEIL'      PASS    admitted (render-side refusal, not admission-side); .canvas-refusal and .residency-status both present after settle; 78191 of 100000 features rendered (23.8% pixels non-bg); Dismiss removed the banner but .residency-status remained: "78191 of 100000 features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)"
REOPEN'        PASS    reopened 100k fixture -> admitted; .residency-status cleared immediately (dataset change, not Dismiss); canvas 48.1% non-bg after settle
SLOW'/CANCEL'  PASS    OVERCEIL' pattern observed openly (163440 of 4000000); applied "id > 3999900" (handle sh_f0d7f62134128c5826547e0d39497de6, [render-trace] stream-issued line confirmed); Cancel enabled + liveness "Filtering — scanning, no matching rows yet" shown WHILE zero batch lines existed for that handle; Cancel clicked; .scan-incomplete "Filtered view incomplete — scan cancelled at 0 rows"; zero batch …
```
21. regression, t-30, 18:40:32 to 18:45:19.
```
A1'         PASS    title/header "Spatial IDE" present; "Open GeoParquet…" button present
A3'         PASS    admitted; DescribeSummary contains the five expected substrings; no refusal panel appears
A4'         PASS    overall 26.8% non-bg; 6/9 grid cells > 5%; "Zoom to layer" present (settled=true)
A5'/A6'     PASS    pan settled=true, zoom settled=true; no refusal/banner either time; pixels 25.3% non-bg after
A7'         PASS    panned off-data (2 drag(s) of 1002px, 0.00% non-bg <= 0.5% threshold), clicked "Zoom to layer", pixels 42.5% non-bg after (settled=true)
A8'         PASS    16 alternating pan/zoom gestures, no settle waits between; settled after=true; no refusal/banner; no too_many_pending_streams
A9'         PASS    interior-verified candidate found at zoom notch 4/15 (densest-patch bisection final fraction 100.0%); hovered a verified non-background pixel (buffer 431,396, flipY=true, css 697.5,355.5) after 1 attempt(s) -> "id 21981 @ (2604354.373, 1202780.000)"; moved to emptiest cell (#0, 35.0%) -> hover-readout gone
K6          PASS    (i) continuous: hovered "id 21981 @ (2604354.373, 1202780.000)" at zoom-in notch 0, one coalesced camera change ("Zoom to layer") -> refusal text verbatim ("Features here are below pick resolution — zoom in to inspect them."); (iii) re-pick: hovered id 51188, one zoom-in notch then ONE discrete zoom-out step, pointer stationary -> the same id, named re-picked by its own confirming trace since th…
K7          PASS    15/15 discrete zoom-OUT notches from a "Zoom to layer" fit on the candidate arm (readback asserted); the page answered a fresh DOM read after every notch (no hang), no refusal/banner; render trace went quiet within its wait bound on 13/15 notches (last trace count 17534); .residency-status re-read under its own bound after the last notch and asserted verbatim = "Filling has finished for this view …
CURSOR'     PASS    hover cursor "crosshair", mid-drag cursor "grabbing"
FIND'       PASS    applied "id > 99900" via the real panel DOM, scan completed on its own; "Zoom to layer" fitted at zoom -2.884837648934929 (0.29% non-bg); 3 zoom-out notch(es) left 0.02% non-bg with 0 covering-truncated line(s) and 0 unminted tile(s) of 0 distinct tile(s) ever refused; .residency-status settled to "Showing all features in view. 99 features loaded, including any outside the view."; the second "Zoom …
MP'         PASS    admitted; DescribeSummary shows the engine's multipolygon encoding and the file's declaration; no refusal or banner after the stream (settled=true)
PT'         PASS    admitted; DescribeSummary shows the engine's point encoding and the file's declaration; no refusal or banner after the stream (settled=true)
LN'         PASS    admitted; DescribeSummary shows the engine's linestring encoding and the file's declaration; no refusal or banner after the stream (settled=true)
B2'/B3'     PASS    refused engine.crs_undeclared; message verbatim; .crs-assertion-form present; no dismiss button on the panel; no describe-summary in the Layers region
ABSENTCRS'  PASS    refused engine.format_default_contradicted; message verbatim; no button inside the refusal block; no describe-summary in the Layers region; .crs-assertion-form present, .identity-declaration-form absent; EPSG:2056 catalog entry picked and submitted by DOM clicks on the real form; admitted: CRS row "EPSG:2056 — caller-asserted by os-user <user> ...", CRS provenance "crs:asserted, axis:declared"; …
C2'/C3'     PASS    (a) admitted; Identity "session-ordinal:file_row_number — by-construction-within-generation"; Session identity row equals the engine's statement; no refusal panel; INFO: .identity-declaration-form present=true (not asserted) || (b) refused engine.identity_unusable; message verbatim; .identity-declaration-form present (candidates include parcel_key); no dismiss button on the panel; no describe-su…
NET'        INFO    no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)
```
22. reopen, t-31, 18:45:47 to 18:47:13.
```
R1         PASS    F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there
R2         PASS    two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
R3         PASS    saved into P through the hook; spatial://project/1d970c4f2825bcce6371e93aea99ce0e; locators machine-recorded,project-relative
R4         PASS    refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept
R5         PASS    another file opened; the first handle's close_dataset row is at ok (▾ Console — 149 actions (448 dropped: 448 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 14 entries after it)
R6         PASS    opened; the open_project request carries answer and relink null, outcome ok (▾ Console — 158 actions (660 dropped: 660 of data requests, cancels and log lines; 0 of other entries); the open_project row has 3 entries after it); filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit
R7         PASS    the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged
R8         PASS    P's handle closed (▾ Console — 168 actions (744 dropped: 744 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 10 entries after it); Q (a hand copy of P) gave S8 with its text; the same choice opened it (▾ Console — 183 actions (968 dropped: 968 of data requests, cancels and log lines; 0 of other entries)); folders.json lists both folders
R9         PASS    P2's handle closed (▾ Console — 193 actions (1219 dropped: 1219 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 12 entries after it); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project
R10        PASS    P3's handle closed (▾ Console — 213 actions (1676 dropped: 1676 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 10 entries after it); P3's data (locators machine-recorded,project-relative) renamed in its folder; refused as skp.project_target_unresolvable with the re-link choice shown; the re-link slot's file opened the project
E-CHANGED  PASS    F4's predecessor handle closed (▾ Console — 235 actions (2132 dropped: 2132 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 14 entries after it); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The data differs from what the project recorded when it was saved. In the file: mtime. The project was opened on the data as it is now."]
E-REFUSED  PASS    R's handle closed (▾ Console — 255 actions (2624 dropped: 2624 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 16 entries after it); "zone" = 'residential' became "zone_gone" = 'residential' in the file's two places; the reopen was admitted; the strip's code skp.filter_unknown_column; the not-applied line read "Saved with the project, not applied to the m…
```
23. residency-harness (instrument, default mode), t-32, 18:47:38 to 18:48:00. Exit 0 (rc=0). Last lines:
```
[zoom-in-3] measured wallMs=688 firstPixel=21.899999618530273ms features=61 bytes=18312 tiles=0 dup=0 evict=0 segments=byte=14.299999237060547ms decode=1.3000001907348633ms paint=6.300000190734863ms
[zoom-out-1] measured wallMs=670 firstPixel=28.200000762939453ms features=225 bytes=56904 tiles=0 dup=0 evict=0 segments=byte=10.300000190734863ms decode=4.40000057220459ms paint=13.5ms
rc=0
```
   The log has 12 measured-arm lines; none is a pass or fail verdict. It also printed `[open-drain] measured wallMs=935 firstPixel=102.20000076293945ms` and `[fit] measured wallMs=933 firstPixel=24.299999237060547ms`.
24. second-open, t-33, 18:48:27 to 18:48:45.
```
[E-SECOND] PASS: B's first try was refused as skp.project_open_elsewhere with S9's other-window place; after A opened another file B's reopen was admitted on try 1 (64ms; evidence, not a measurement)
[E-CRASH-UNLOCK] A reopened P on try 1 (209ms); killing A's process tree
[E-CRASH-UNLOCK] PASS: B's reopen of P was admitted on try 2 (394ms; evidence, not a measurement) after A's process tree was killed
```
   The log's last line before rc was a cleanup note: `second-open: could not remove D:\wt-data\keys-series-1213\tmp\spatial-second-wv2b-F7WU4P: EPERM, Permission denied …` (cut). The exit code is 0.
25. selection, t-34, 18:49:12 to 18:58:05. Step lines (hover-barrier trace lines left out; they are in the log).
```
[E-SCENE] PASS (15429ms): camera at zoom-in notch 1; features 836, 333
[E-CLICK] PASS (497ms): Navigate click inspected id 836, equal to the oracle; selection 0
[E-CLICK-FAST] PASS (896ms): a click at 333 (pressed at B with no move to B first) inspected 333; the hover readout stood on 836 through the click
[E-SELECT] PASS (590ms): Selected 1; alpha-255 pixels 129 -> 206
[E-NODRAG] PASS (1341ms): out-and-back drag kept Selected 1; 1 pan(s) moved the box (outside 1); Selected 1
[E-ZOOMSEL] PASS (1974ms): outside 1 -> 0; alpha-255 pixels 129 -> 3968 (floor 1002)
[E-SEL-PAN] PASS (1130ms): Selected 1 after the pan away and after the pan back
[E-SEL-FILTER] PASS (23648ms): Selected 6; hidden 4 under the filter and 0 after Clear
[E-REFUSED] PASS (8387ms): refused click at CSS (624, 374): the named state shown, Selected 6 -> 6
[E-GEN] PASS (17288ms): reopen: 6 dropped, a dataset was opened; source change: 1 dropped, the source file changed
[E-KINDS] PASS (58118ms): multipolygon: 3 id(s) over 7 pixels; two pixels of id 0 gave Selected 1; point: 3 clicks, 3 ids; line: 3 clicks, 3 ids
[E-EXPORT] PASS (14836ms): row scope "row scope: the whole file — every row the dataset contains" and 2000 rows with a selection and without
[E-SCOPE] PASS (4277ms): export refused after the filter changed; no bundle directory, no staging debris
[E-ASK] PASS (84548ms): the ask showed; Keep exporting left the 100k layer and the export ended success; Cancel and go on admitted filter-zoned, the old close_dataset row followed the outcome (cancelled)
[E-ASK-STATEMENT] PASS (78094ms): the statement named D:\wt\keys\target\e2e-selection-out\ask-1797188001510\bundle, whose manifest.json exists; filter-zoned was admitted
[E-ASK-TWO] PASS (149096ms): two statements, D:\wt\keys\target\e2e-selection-out\ask-1797188079681\bundle then D:\wt\keys\target\e2e-selection-out\ask-two-1797188152469\bundle, both manifests on disk; filter-zoned was admitted
[E-STATUS-HEIGHT] PASS (44204ms): the canvas stayed 388 x 712 (A, B, C) and the bar 48 px; recorded, not asserted: A's canvas height 712; in B the bar's scrollHeight 61 against its clientHeight 47; the residency item present in B: true; inner size after the resize 880 x 800; inner size after the restore 1280 x 800
[E-DBLCLICK] PASS (17575ms): a double-click zoomed (-0.8155298414577508 -> 1.1844701585422492), inspected nothing in Navigate and selecting nothing in Select; a single click inspected id 836
[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS
[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.
```
   Transcription note: in the E-DBLCLICK line I typed "selecting nothing in Select"; the log's exact wording is "selected nothing in Select". The log is authoritative.
26. source-changed (node e2e/source-changed.mjs), t-35, 18:58:37 to 18:59:06.
```
S1-open                     PASS    scratch copy admitted: D:\wt\keys\frontends\shell\e2e\out\source-changed-link\source-changed-scratch.parquet
S2-settle-and-precondition  PASS    resident before the change: 573544 vertices / 30443 features; interior-verified pixel buffer(86,547) at notch 2 -- 25-pixel neighbourhood entirely non-background; alpha 180 >= 150 (47,94,172,180); the hover there answers with the below-pick-resolution refusal; precondition: formerly occupied AND formerly hovered
S3-retarget-junction        PASS    the junction now resolves to D:\wt\keys\frontends\shell\e2e\out\source-changed-targets\b\source-changed-scratch.parquet; both copies still hash to the fixture's sha256, so they differ in mtime only
S4-issue-one-query          PASS    a viewport_query followed the "pan-beyond-viewport" gesture (43 -> 46 in the render trace); pre-check line: 1797188343921 tile-stream-mint-refused 6:14: engine.source_changed {"detail":"{mtime}"}
S5a-status                  PASS    status shown, not dismissible; code chip "engine.source_changed"; sentence carries no engine. prefix
S5b-residency-cleared       PASS    resident vertices 0, resident features 0
S5c-picks-refused           PASS    hover over the formerly-occupied pixel shows the session-ended refusal, no id
fixture-integrity           PASS    sha256 unchanged across the run: fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49
```
27. source-watch-idle (node e2e/source-watch-idle.mjs), t-36, 18:59:38 to 19:00:02.
```
E1-webview-chrome-line      PASS    one line at info: webview-chrome context_menus=on accelerator_keys=on
W1-open                     PASS    scratch copy admitted: D:\wt\keys\frontends\shell\e2e\out\source-watch-idle-scratch.parquet
W2-settle-and-precondition  PASS    resident before the change: 573544 vertices / 30443 features; interior-verified pixel buffer(86,547) at notch 2 -- 25-pixel neighbourhood entirely non-background; alpha 180 >= 150 (47,94,172,180)
W3-touch-mtime-while-idle   PASS    modification time moved forward while idle; sha256 unchanged, so no byte was edited
W4-wait-for-idle-end        PASS    .canvas-session-ended appeared
F0-no-new-viewport-query    PASS    viewport_query count unchanged at 43 -- the event route ended the session, not a re-issued query
F1-status                   PASS    status shown, not dismissible; code chip "engine.source_changed"; sentence carries no engine. prefix
F2-residency-cleared        PASS    resident vertices 0, resident features 0
F3-picks-refused            PASS    hover over the formerly-occupied pixel shows the session-ended refusal, no id
fixture-integrity           PASS    sha256 unchanged across the run: fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49
```
28. style, t-37, 19:00:30 to 19:00:47.
```
OPEN      PASS    admitted; .style-panel mounted collapsed by default
STYLE'    PASS    baseline dominant 47,94,172,180; set fill_color=#cc2200/fill_opacity=1 via the real DOM (input.style-fill-color + input.style-fill-opacity); dominant non-bg bin EXACTLY "204,34,0,255" (count 51749/475616)
OPACITY'  PASS    set fill_opacity=0.4 via the real DOM; dominant non-bg bin CHANGED 204,34,0,255 -> 82,14,0,102
OUTLINE'  PASS    outline_color=#00ccff/outline_width=8 via the real DOM -> "0,204,255,255" appeared in topColors; outline_width=0 -> it disappeared
DOC'      PASS    pre.style-document matches the current controls exactly (fill_color literal "#cc2200" among them)
RESET'    PASS    button.style-reset clicked; document returned to DEFAULT_STYLE_STATE exactly (fill_color=#4285f4, fill_opacity=0.7058823529411765, outline_width=0); dominant non-bg bin 47,94,172,180 back in the baseline family (47,94,172,180)
```
29. table (with SPATIAL_E2E_FILTER_ZONE_COUNTS="[402, 392, 389, 421]"), t-38, 19:01:16 to 19:02:29.
```
[PC-E1] PASS (11090ms): all 402 features under zone = 'residential', every row residential, 402 distinct ids (oracle [402, 392, 389, 421])
[PC-E2] PASS (22649ms): 3 selected (288, 382, 423); under id <> 423 the second scope lists 288, 382 ("[P6 placeholder] Showing 2 of 3 selected features that pass the filter; 1 could not be checked against it.") and the third still lists 3
[PC-E3] PASS (4809ms): the first scope reached the limit: "[P6 placeholder] Showing the first 1000 features returned, in no declared order; the file may hold more."; 1000 rows
[PC-E4] PASS (18448ms): the liveness line and Cancel showed; the table's stream sh_db4e1d0b5e66d695ad578709ffddeffd was cancelled through the client (class-A cancel row ok); the table issued no other query in 3000ms. The engine releasing the stream is not shown by any operator surface
[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc, 100k-happy-path.parquet fd0c74ab2d5d, slow-filter-scan.parquet 3fd819cb35aa
[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS
```
30. recover (node e2e/recover.mjs, filter-zoned), t-39, 19:02:57 to 19:03:32.
```
RUN-1    PASS    unsaved-6ab1110ad9f7fb48292cebe6f87ab90c: two steps recorded (filter.apply, style.set), the process tree killed
RECOVER  PASS    offered "[P6 placeholder] filter-zoned.parquet, last change Dec 13, 2026, 8:03 PM"; the filter and fill colour came back; the next step's parent is the last kept id
DISCARD  PASS    unsaved-6ab1110ad9f7fb48292cebe6f87ab90c is removed from the store
```
31. jobs (`-- --slow …slow-filter-scan.parquet --fixture …100k-happy-path.parquet`), t-40, 19:04:02 to 19:04:29. `==== 11/11 PASS ====`
```
PASS  J-E1: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
PASS  J-E1: the Jobs scan row shows S-8 and its Cancel  ::  row "Loading the map's featuresCancel", its Cancel true
PASS  J-E1: the row and button.filter-cancel are gone  ::  row null, filter-cancel false
PASS  J-E1: .residency-status is the owner's relinquished statement  ::  "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded."
PASS  J-E1: .scan-incomplete stays absent over the settle window  ::  3000ms window, present false
PASS  J-E2: Activity lists the Jobs tab  ::  #activity-tab-jobs stands
PASS  J-E2: the export row shows S-9 while the Export section's Cancel stands  ::  "Export interactive mapCancel"
PASS  J-E2: S-11 does not show while the export runs  ::  no S-11 over the wait
PASS  J-E2: the Console gains exactly one binding_publish_cancel row  ::  0 rows before the click, 1 after
PASS  J-E2: the export's outcome is cancelled  ::  "cancelled"
PASS  J-E2: the row leaves when the export ends  ::  S-7 reads "No map loading or export is running."
```
(Entries 6, 7, 13 and 14 above are numbered 1 to 31 in the brief's order. The brief lists 31 items: 29 suites plus the debug and residency-harness instruments.)

## E-1
Source-watch-idle, step E1-webview-chrome-line, verbatim (t-36-source-watch-idle.log): `[E1-webview-chrome-line] PASS: one line at info: webview-chrome context_menus=on accelerator_keys=on`. This equals the development build's expected line.

## Session logs
I found no session-*.log or audit file in any launch's own store under my tmp folder (a find to depth 4 found none, and a final find over all of tmp found none). The apps wrote their session logs under the profile's LOCALAPPDATA, which the brief puts off limits. So I have no lines with ` warn ` or ` error ` to give. The e2e/out files measure-app.log and second-app.log name those paths (profile masked as `<user>`) and hold 0 lines with ` warn ` or ` error `. They are copied as t-27-out-measure-app.log and t-33-out-second-app.log. One example line: `[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797187719.log`. The e2e/out app.log was 0 bytes throughout.

## Processes I stopped
Every one qualified: the name was cmd.exe at the root, it descended from a root whose command line held `D:\wt\keys\`, and it was created after the time noted before that launch. Each root was `cmd.exe /d /s /c "npx tauri dev --config D:\wt\keys\frontends\shell\e2e\out\tauri.e2e.conf.json"`. The full process tree (npx node, tauri.js, vite, cargo, the spatial-ide-shell.exe under D:/wt-targets/keys\debug, and the WebView children) was ended in one `MSYS_NO_PATHCONV=1 taskkill /T /F /PID <root>`. Each kill took 19 SUCCESS lines. The tree lists are in t-NN-left-procs.txt and the kill outputs in t-NN-kill.txt. Roots (pid, creation time +0100):
- warm-up: 73804, 19:01:13
- admission: 81948, 19:04:22
- attributes: 35040, 19:06:23
- command-bar: 82808, 19:13:01
- console: 80644, 19:16:57
- debug: 72056, 19:23:59
- export-view: 60432, 19:24:43
- filter: 27156, 19:25:39
- filter-panel: 68108, 19:26:26
- layout: 21456, 19:27:37
- publish: 82204, 19:34:16
- refusal-contract-baseline: 15292, 19:39:18
- regression: 43156, 19:40:33
- residency-harness: 54260, 19:47:39
- selection: 50912, 19:49:13
- source-changed: 16080, 19:58:40
- style: 39748, 20:00:31
- table: 84784, 20:01:17

For the other launches (colour, colour-refill, conditions, conditions-baseline, open-fills-fit-view, pan-anchor, project, recentre-crossing, recording, reopen, second-open, source-watch-idle, recover, jobs) my post-launch check found nothing of mine running, so I stopped nothing. Each log says the suite tore its app down or the launch left nothing.

## Files read
- t-*.txt and t-*.log in T
- MAIN's file names and bytes (hashed)
- CORPUS8 and a grep of its MANIFEST
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt
- In the worktree: package.json, and greps of e2e/admission-remediation.mjs, e2e/lib.mjs, e2e/debug-session.mjs and e2e/recover.mjs
- The e2e/out files, copied

## Departures
1. At the start I ran a pointless background `sleep 1; echo waiting` call, which broke "nothing runs only to let time pass". It had no effect on the work.
2. I ran `ls` on D:/wt-data/port-1130/ once, to see the directory (PAUSE did not exist). Step 3 named only the PAUSE test.
3. Step 8's wait loop was not run as a background call. Each launch either logged "left running" or, per my post-launch check (CIM list, one taskkill, tasklist and netstat), left nothing or one tree. I stopped the tree at once. So the step-8 loop (18 polls, 10 s apart) was replaced by a direct check right after the notice. Nothing ran that the loop would have caught later.
4. I put each suite's step 8 and the next suite's step 3 in one Bash call. The pre-check record for every launch is its own t-NN-pre.txt.
5. For stops, the CIM list reads Name, ProcessId, ParentProcessId, CreationDate and CommandLine (to log them and find the root). The pre-launch checks read only Name, ProcessId and ExecutablePath.
6. At each launch I copied every file in e2e/out under the t-NN-out- name, not only the ones the launch wrote or changed. This repeats large files (for example the regression traces about 9 MB) in T. Nothing was overwritten or moved.
7. The `source-changed-link` and `source-changed-targets` folders in e2e/out (written by source-changed) were copied by one `cp -r` into t-35-out-source-changed-link and t-35-out-source-changed-targets. They hold source-changed-scratch.parquet copies.
8. Console's REGRESS' step runs `npm run e2e:regression` and `npm run e2e:admission` inside the console suite, against its own app. So those two ran twice (once on their own per the brief's list, once inside console). That is the suite's design, not a second start of mine.
9. Suites wrote scratch outside T: D:/wt/keys/target/e2e-publish-out and e2e-selection-out, e2e/out scratch parquet and many spatial-* folders under my tmp. I deleted none. e2e/out gained new files, none of the two held-fixed ones changed.
10. A hold line's command carried `IFS= read -r Z < …t-02-zone-counts.txt && …` for table. It has no `$( )` or backtick.
11. The suites' own tmp folders under my tmp (spatial-store-*, others) stay in place. Second-open could not remove one folder (EPERM), printed in its log.

## REPORT PATH
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-e2e-series-at-cec23ae5-tester-report.md

No call was refused.
