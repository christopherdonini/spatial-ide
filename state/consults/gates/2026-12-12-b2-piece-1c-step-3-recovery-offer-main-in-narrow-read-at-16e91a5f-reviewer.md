# PR 370 (b2-piece-1c-step-3-recovery-offer): the reviewer's narrow read of the main-in at 16e91a5f, the second dispatch, BLOCK

*Filed by the custodian. The report of the reviewer (Opus), the second dispatch of the narrow read of PR 370's main-in at 16e91a5f (ADV-2026-12-12-09 item 5; ADV-2026-12-12-10 item 3); by the facts script its first call was at 2026-12-12T07:12:57.367Z and its last at 2026-12-12T07:25:28.791Z, on claude-opus-5-5 alone, its calls Read 95, Bash 105, SubagentHandback 1; the 49 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T07:26:59Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (26921 bytes, sha256 09f5b9a18de9975e21eb70943a9fb6df6091d1ea7aacdeb18e2b5d54b3a87089). Nothing is changed. Its F1 answers the tile-request question of ADV-2026-12-11-28 item 5 yes, and goes to the advisor under that item with F2. Gate-log row 1093. The first dispatch's stopped attempt is filed beside it (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-narrow-read-at-16e91a5f-reviewer-first-dispatch-stopped.md`).*

---

370 MAIN-IN NARROW READ AT 16e91a5f885a354e3dc1f233d30b633d4196a44f, REVIEWER: BLOCK; resolutions as items 2 and 3, both ADR texts byte for byte: yes; nine paths hold together: 9 of 9; numbers twice: 1; later tile request under the refused filter: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2; reviewed cut/b2-piece-1c-step-3-recovery-offer @ 16e91a5f885a354e3dc1f233d30b633d4196a44f

The BLOCK rests on F1 alone, a Correctness finding about behaviour. The branch had the same behaviour at H, and the merge does not cause it: neither side changed `candidateArmSession.ts` or `tileViewportStreamManager.ts` (n-28). Under ADV-2026-12-11-28 item 5 it goes to the advisor.

Commits:
- H = b4d174974c1c4641a182c85e053d4ae7c4538046
- MAIN = f21567224223d8616399c9b3a2d0548c1e33b6f6
- N = 16e91a5f885a354e3dc1f233d30b633d4196a44f, whose parents are H and MAIN
- one merge base, 2d67f8a944bd6adf2f8f97caac89aabc3a657d3e (n-08)

## Item 1: the two resolutions

Answer: **yes.**

**ADR-037**
- At N it equals ADR-037 at MAIN, plus LF, plus H's text from the "## Amendment 1" heading to the end. My script compared byte for byte; output n-04 below.
- MAIN is base with the Note appended ("M starts with base? true").
- The Note stays where main has it. Amendment 1 follows after one empty line.

**page.rs**
- At N it is exactly the `git merge-file` combination with its one conflict resolved: main's `current_page` with its two doc lines and the blank line after them, then the branch's gate doc line naming `recover_session`. cmp exit 0 (n-07).
- My first attempt (n-06) took main's lines 221 to 227, which included main's own gate line, and cmp gave rc=1. That was my error, not the worker's.
- The diff from H to N in page.rs is `current_page` plus main's test edit (`rig.publishes.insert(...)` became `assert!(rig.publishes.try_insert(...))`).
- So page.rs differs from a plain combination only in the gate's doc line, as item 2 rules.

## Item 2: the nine paths

Answer: **9 of 9 hold together.**

The nine are exactly the paths changed on both sides, and exactly those where N differs from both parents (n-10). Seven merged with no conflict, and N equals `git merge-file` output for each (n-09). None has CR.

**KNOWN-LIMITATIONS.md**
- Main changed items 5, 8 and 66 and added 87 (Save picker across a reload).
- The piece changed items 4, 10, 43 and 70 and added 76.
- No item is touched by both sides, and no number stands twice (item 3).

**ADR-037:** see item 1.

**MANUAL-WALKTHROUGH.md**
- Main changed Parts F, G, H, J, M, N, R, S, P, T, Y, AB and AC, and added G12 to G20.
- The piece changed Part AD's intro (OP6 moved to Part AI) and added Part AI, with AI1 to AI9 and a result log.
- No Part is touched by both sides.

**e2e/README.md**
- Main rewrote the publish, selection, export-view, command-bar and colour entries.
- The piece appended its "Recovery offer spec" section at the end.
- Main did not change `e2e/lib.mjs`.
- `recover.mjs` at N uses only `openPath` and `e2eReadWorkspace` from `__SPATIAL_E2E__`. Main's change to `e2e-test-surface.ts` is in the publish fields (`summaryDigest`, `typedPhrase`, `publish`, `status`), so recover.mjs's hooks are untouched.

**commands.rs**
- Main removed `CancelToken`, prepare/execute and PendingAttempts. It added `export_inputs`, `binding_publish_summary`, and `binding_publish_export`, which takes `pages.current_page()` first, calls `.set_parent(&window)`, and passes `move || pages.current_page() == page` and `crate::log_fixed_line` to `run_export`. It also added the e2e seam and the set_parent test.
- The piece's `list_recoverable`, `recover_session`, `recover_on_page`, `recover_admitted`, `discard_recoverable`, `discard_and_log` and `discarded_line` stand next to them unchanged.
- The module doc at N names both families truly:
  - `recover_session` with a null `dataset` is an open of its page;
  - `discard_recoverable` writes through `write_host_line` in lib.rs.
- No product `.append(` remains in commands.rs.
- No name removed by main appears in the piece's own text at N (n-15). The hits are main's or historical text: ADR §4 row "A publish prepare", historical walkthrough rows, KL pins.

**lib.rs**
- `write_host_line` (the piece's; pub(crate); doc says its one caller is the discard closure) and `log_fixed_line` (main's; private; doc says it is for the export commands) both stand.
- Both docs are true at N. They are two bodies of one write: duplication, not untruth (note S1).
- The handler list at N is base minus both sides' removals plus both sides' additions: 17, 20, 17 and 20 entries at B, H, M and N; "N equals …: true" (n-22).

**page.rs:** see item 1.
- The export's page check (main) compares `current_page()`, which only a reload changes.
- `recover_session` passes the page gate as an open of its page (the piece, ADR-037 Amendment 1).
- At N the gate doc line names `recover_session`. The two do not touch each other's state.

**App.tsx**
- Main changed two comments only: lateCancel ("an export the choice was made for") and stageExportScope.
- The piece's `handleRecovered`, its RecoveryOffer mounts (passing `confirmOpen`), `NotAppliedMark`, `writeMark` and `endMarkIssued` are intact. Clean textual merge.

**surfaceRegistry.ts**
- At N: 11 class-A rows; line 12 and line 28 say "eleven"; B rows are main's renamed eight plus the e2e seam.
- One stale doc, "One of the eight SKP command names" in `ClassARow.command`, is carried from H, where the piece made it untrue (F2).
- Main's test edits only rename command strings.

**Build:**
- w-08.log: the workspace test build finished in 9m 24s, with no error or warning lines.
- w-09.log: the shell crate test build finished in 3m 20s.
- w-11 and w-12, the format checks, are 0 bytes, and their exit codes are not in the files.
- Among the logs given, no TypeScript type check, vitest run or Rust test execution exists. The TS side of N is unbuilt by these logs (item 6).

## Item 3: numbers twice (my script n-18, plus n-27)

- **KNOWN-LIMITATIONS at N:** 77 items (1..87), none twice. Absent: 48, 49, 50, 63, 80 to 84, 86. Item 76 is the piece's; item 87 is main's.
- **Walkthrough:** row **P1 stands twice at N**, once under each of the two "## Part P" headings (crs-unit-fact-and-bounds, and points). The same is true at H and at MAIN (n-27: two headings and two P1 rows at each), so the merge did not bring it. It is main's, and the earlier read already noted it.
- AI1 to AI9 are unique.
- My regex also matched E4 against "E4.5". That is a false positive, not counted.

## Item 4: a later tile request under the refused filter

Answer: **yes**, on the branch's arm for a project's record. Main's own arm does not reach it by reading.

The sequence, by file and symbol:
1. **`frontends/shell/src/App.tsx`, `handleRecovered`, arm `next === null`:**
   - `commit` sets `activeFilterRef.current = F` and writes the mark `{dataset, filter: F, origin: "recovery"}`.
   - It then calls `reportViewportOutcome(issue(null, null, activeFilterRef.current), resource)`, where `issue` is `issueQueryRef.current`, which is `reissue`.
   - `reissue` calls `session.reissueUnrestricted`, and calls `endMarkIssued` only when `outcome.kind === "issued"`.
2. **`frontends/shell/src/residency/candidateArmSession.ts`, `reissueUnrestricted`:**
   - It sets `currentFilter = filter` (F) before `manager.clearAll()` and before `issueUntiledQuery(bbox, filter)`.
   - `issueUntiledQuery` propagates a refusal (`SkpCallError`) unchanged, so after a refusal `currentFilter` stays F.
   - `reportViewportOutcome` on a rejection raises the viewport-refusal condition and re-issues nothing.
3. **`frontends/shell/src/streaming/tileViewportStreamManager.ts`:**
   - `clearAll` does not reset `this.frame`. The session's own comment says the grid frame survives `reissueUnrestricted`'s clear in generation 2 and later.
   - On a project's record, the open already on the map had its first look, so the frame exists.
4. **A later pan or zoom:**
   - `onViewportChanged` leads to `debounced`, then `handleViewportChange`, then `manager.onCameraChange(bbox, currentFilter)`.
   - `onCameraChange` returns "no-frame" only when `this.frame === null`. Here it sets `this.currentFilter = F` and plans.
   - The tile mint calls `viewportQuery(this.opts.dataset, wireBbox, null, null, filter, this.opts.columns)` with that F.
5. **The mark is never checked against tile requests or ended by them.**
   - `endMarkIssued` is called only from untiled outcomes: `reissue`, and the effect site near line 2096.
   - So tile requests under F are issued while the line "Recovered, not applied to the map: F" stands.

What follows from it:
- **Filter-class refusal** (`skp.filter_rejected_by_binder`, `filter_too_long`, `filter_unparsable`): the tiles under F are refused the same way and dropped (`logMintRefused`; `isRetryableRefusal` false). The line stays true; the requests are wasted.
- **`engine.connections_exhausted` on the untiled look:** `issueUntiledQuery` does not retry it. A later tile under F can be admitted once capacity frees. The map then draws F while the panel says F is not applied, so the line is untrue.
  - KNOWN-LIMITATIONS item 56 and the comment on `RETRYABLE_ENGINE_CODE` say three tiles, the table and an export can reach this class. That is reachable in ordinary use, though narrowly, and it is not a single-round-trip timing case.

Main's line (`handleReopened`, origin "project") and the branch's `next !== null` arm:
- Each mark coincides with the generation-1 first look of a session the `[admitted]` effect starts for the new admitted value.
- A refused first look delivers no batch, so no frame is set. `onCameraChange` returns "no-frame", and `handleViewportChange` returns without issuing anything.
- A Colour-by refill or `applyFilter`'s refusal-recovery re-issues F untiled: either refused again (still no frame) or issued (and `endMarkIssued` ends the mark).
- So by reading, **no**, with one assumption: every reopen gives a new admitted value, so the effect starts a new session.
- The end rule (`endMarkIssued` from untiled outcomes only) is main's code at base, and F1 is placed against it too.
- The architect's read of the Amendment 85 round said "cannot say" on this same question for want of `candidateArmSession.ts`. With the file read, the answer is yes.

## Item 5: posture at N, measured against H's gates (n-22)

**(a) docs/09: changes nothing.**
- `docs/09_Security_and_Privacy.md`, `capabilities/` and `tauri.conf.json` are unchanged on both sides.
- The merge adds no socket, grant, credential, telemetry or stored data.
- main's `log_fixed_line` and the piece's `write_host_line` write the same log file with one body.

**(b) ADR-019 / ADR-020: changes nothing.**
- No path under `protocol/data-plane` and neither ADR changed on either side.
- Predicates and the recovery commands go through the admission route they used at H.

**(c) The page calls: changes nothing.**
- The handler list at N is H's list with main's G3 change: `binding_publish_prepare`, `binding_publish_execute` and `binding_publish_prepare_e2e_destination` are replaced by `binding_publish_summary`, `binding_publish_export` and `binding_publish_export_e2e_destination`. Main's own G3 gate gave the posture for that change, and main's ADR-024 edit carries it.
- The merge adds no command, capability or grant of its own.
- The piece's three commands are byte-identical in their handler entries.

## Item 6: what carries forward, and what the series at N must cover

**What carries:** Documentation verdicts at H carry for text that is byte-identical at N. That is every piece-only path and the piece's spans in the seven auto-merged paths.

**What does not carry:** no Correctness or Evidence run at H carries, because the merge can change what those runs showed:
- the host crate is a new composition: commands.rs, lib.rs and page.rs, the handler list, and `run_export`'s page check beside the recovery commands;
- the shell bundle now holds main's 122-file change set (+9878 −4267), including `e2e-test-surface.ts`, the export flow and surfaceRegistry's B rows, against the piece's 51 files;
- the TS side is unbuilt by the logs given;
- the Rust test binaries were built but not run.

**What the series at N must cover:** Amendment 85 item 9 makes it Amendment 84 item 7 as written, since main changed nine of the piece's paths since base. That means one series of every suite at N. It must include:
- `recover.mjs`;
- publish/export, selection, colour, export-view, command-bar, console and reload;
- the shell vitest, especially `App.recover`, `App.reopenNotApplied`, `RecoveryOffer`, `surfaceCompleteness` and `surfaceRegistry`;
- the TypeScript type check;
- the host crate's tests run, not only built: page.rs T-2/T-3/T-4/T-6, commands T-1/T-7, the set_parent test, K-4;
- Product CI's Rust workspace on the three systems;
- clippy, with `publish.rs` red as on main.

## Item 7: findings

**F1**
- **Place:**
  - `frontends/shell/src/App.tsx`, `handleRecovered`, arm `next === null`, and `endMarkIssued`;
  - `frontends/shell/src/residency/candidateArmSession.ts`, `reissueUnrestricted` (`currentFilter` set before a refusable issue) and `handleViewportChange`;
  - `frontends/shell/src/streaming/tileViewportStreamManager.ts`, `clearAll` (frame kept) and `onCameraChange`.
- **What happens:** after a refused Recover query on a project's record, later tile requests are issued under the refused filter while the "Recovered, not applied to the map" mark stands. Nothing checks the mark against them or ends it.
  - If the refusal was `engine.connections_exhausted`, a later tile can be admitted and draw F, and the line is then untrue.
  - Main's reopen line shares the end rule. By reading it does not reach tile issuance (item 4).
- **Class:** Correctness.
- **Blocks:** yes.
- **Before the merge:** yes, or as the advisor rules under ADV-2026-12-11-28 item 5.
- **Words only:** no. The fix changes what the code does, so AUTONOMY §31 does not apply. Possible routes, none ordered:
  - restore `currentFilter` to the last issued filter on a refused `reissueUnrestricted`;
  - plan no tiles in a generation whose untiled look was refused;
  - refuse to plan under a marked filter.
- Behaviour at N is the same as at H; the merge did not cause it.

**F2**
- **Place:** `frontends/shell/src/console/surfaceRegistry.ts`, `ClassARow.command` doc. It says eight while the file has eleven class-A rows; the piece made it untrue (base had eight); carried from H.
- **Class:** Documentation.
- **Blocks:** no.
- **Before the merge:** yes.
- **Words only:** yes.
- **Whose wording:** not the human's (a doc comment). The worker applies it with no re-gate, and the PR body lists it.
- **Clause check:** "eleven" equals the CLASS_A_ROWS count and the file's own line 12 and line 28 at N.

Old:
```
  /** One of the eight SKP command names, e.g. `"open_dataset"` -- the same string
```
New:
```
  /** One of the eleven SKP command names, e.g. `"open_dataset"` -- the same string
```

**Notes, not findings:**
- S1: lib.rs has two bodies of one write (`write_host_line`, `log_fixed_line`). A later piece may fold them into one; at N both docs are true.
- The duplicate walkthrough row P1 and Part P heading are main's, not this piece's.

## Item 8: where I differ from the worker's report

I wrote n-24 (my answers to items 1 and 2) before I opened the report.

**Agreed:**
- The conflicts were exactly ADR-037 and page.rs.
- page.rs is 59269 B, sha 79c5271c…, and ADR-037 is 30223 B, sha 2cc33ab8…. Both match my n-09 hashes at N.
- The two cargo `--no-run` builds passed.

**Different:**
- The report addresses only the two conflicts. It does not say that the seven auto-merged paths hold together (I find 9 of 9), that no TS check was run, or the tile question.
- It says "Paths needed but not given: none". Its own evidence lacks any TS build, test execution or exit codes for the fmt checks (w-11 and w-12 are empty; exit 0 is stated, not recorded).
- It says verify-quotes' exit code was unconfirmed. The custodian's file ends in the PASS line; I read its first 5 and last 5 lines and no exit code is printed there.
- It says ls-remote printed H. At my read, ls-remote prints N, so the push happened after its report.

## Script outputs, whole

n-03-sizes.out:
```
OK   D:/wt-data/recov-nr-mainin-1212/ref/adv-12-09.md 4219 7c4bfd5e916f67e8de911cd2b634267c999c7e9a4012f39979d727e6dd8f5ac1
OK   D:/wt-data/recov-nr-mainin-1212/ref/both-sides.txt 350 645fa75f316fb4ad655f13b04869739837f9c2ff71fcfa35fff2c7604cb73c07
OK   D:/wt-data/recov-nr-mainin-1212/ref/main-in-host.patch 248259 472c1b1b2ac060320d3566a670e67204f292dae24049a526fc8b857a22e6cfce
OK   D:/wt-data/recov-nr-mainin-1212/ref/main-in-stat.txt 7593 58ea8b9eeb16e830be95c0d9626bdb4318bf0c45d87916fbaf67a873fc58a50e
OK   D:/wt-data/recov-nr-mainin-1212/ref/mainin-worker-report.md 6014 7ec9a8b552204ba4cda8c317c964314a120fee5b0a009b1bbc0b9d6ab13eb97f
OK   D:/wt-data/recov-nr-mainin-1212/ref/merge-cc.patch 10863 3193b4eac2e346030b6fc2a299ec2d23ed52595cd4967bd9a254c70b48b9fdbb
OK   D:/wt-data/recov-nr-mainin-1212/ref/piece-against-main-stat.txt 3258 90c1490e9f5be182a28aa7ce5ac302c3a7d7c2cc52aab60179e5fdca9372489b
OK   D:/wt-data/recov-nr-mainin-1212/ref/verify-quotes-at-16e91a5f-custodian.txt 17633 3d49bf7ca6e46a1e7e96057c37bb62a397ac29e5c1ea6ef5322a7cb947fdafb4
ALL-MATCH
```
n-04-adr.out:
```
sizes B/H/M/N 22141 26743 25621 30223
H amendment1 heading offset 22142 occurrences in H 1
H prefix before Amendment1 equals base? false prefix len 22142 base len 22141
M ends with LF true H ends with LF true
N === M + LF + H[from Amendment 1 heading]: true expect len 30223
H bytes before heading: ".\n\n"
M last 3 bytes: "d.\n"
M starts with base? true
```
n-08-bases.txt:
```
2d67f8a944bd6adf2f8f97caac89aabc3a657d3e
```
n-09-nine.out:
```
1 KNOWN-LIMITATIONS.md
   base db6e9f264ac7 H d8a0080e2a01 M 4c453cf2695a N 4db3fb18aec9 | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
2 docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
   base 459ad4628564 H 0ac4e77130d0 M 4c9721e692ad N 2cc33ab892a5 | merge-file conflicts=1 merged==N false | N==H false N==M false | CRLF in N false
3 frontends/shell/MANUAL-WALKTHROUGH.md
   base d713ff73f975 H 07b930506527 M 794300b8ed6d N 21ffafb298a3 | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
4 frontends/shell/e2e/README.md
   base a7d9d84b4840 H 1ed49c717a90 M 3d878903eb97 N ed6ac4334206 | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
5 frontends/shell/src-tauri/src/commands.rs
   base 613fdbd64f74 H 968816b00f82 M 2e72d975fbfe N a4c254f9f82d | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
6 frontends/shell/src-tauri/src/lib.rs
   base b0e5203242f4 H b0c8a465d94a M 0cd67f90d340 N 731f191365eb | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
7 frontends/shell/src-tauri/src/page.rs
   base 8d75a13ff9ff H 7fe7878c581b M da6f84f36698 N 79c5271c5061 | merge-file conflicts=1 merged==N false | N==H false N==M false | CRLF in N false
8 frontends/shell/src/App.tsx
   base 8192f8a3a48b H 428e98acf685 M 1de9db9a7ece N f7715f1260e8 | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
9 frontends/shell/src/console/surfaceRegistry.ts
   base 7c51d04289af H 88c18eddf1e2 M 3906fbb7854a N 0d15c9e8cffc | merge-file conflicts=0 merged==N true | N==H false N==M false | CRLF in N false
```
n-10-both.out:
```
changed on both sides since base: 9
  KNOWN-LIMITATIONS.md
  docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
  frontends/shell/MANUAL-WALKTHROUGH.md
  frontends/shell/e2e/README.md
  frontends/shell/src-tauri/src/commands.rs
  frontends/shell/src-tauri/src/lib.rs
  frontends/shell/src-tauri/src/page.rs
  frontends/shell/src/App.tsx
  frontends/shell/src/console/surfaceRegistry.ts
N differs from both H and M: 9
  KNOWN-LIMITATIONS.md
  docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
  frontends/shell/MANUAL-WALKTHROUGH.md
  frontends/shell/e2e/README.md
  frontends/shell/src-tauri/src/commands.rs
  frontends/shell/src-tauri/src/lib.rs
  frontends/shell/src-tauri/src/page.rs
  frontends/shell/src/App.tsx
  frontends/shell/src/console/surfaceRegistry.ts
```
n-18-dups.out:
```
N: KL items 77 (1..87); duplicates: none; absent: 48,49,50,63,80,81,82,83,84,86
   walkthrough line 248: | E4 | Click **Clear**. | The input empties, the refusal region and the `Applied: …` line both disappear, and the canvas returns to the full unfiltered view — t
   walkthrough line 249: | E4.5 (new) | **[CORRECTED 2026-09-07 — RELEASE-0.1 item 7, MUST-FIX 6 (reviewer gate): E5's own item (1) below quotes the baseline-arm-only ceiling-refusal ba
   walkthrough line 1509: ## Part P — crs-unit-fact-and-bounds: the degrees tile grid, at corpus #8 (P6)
   walkthrough line 1528: | P1 | Verify the fixture's hash against `MANIFEST.json` as Part N's own "Before N1" note describes. Click **Open GeoParquet…** and select the file above. The c
   walkthrough line 1668: ## Part P — points: the P-1 fixture, the pick rule, and the wording of the new strings (geometry-points-cut)
   walkthrough line 1691: | P1 | **P-1 opens and draws as symbols.** Click **Open GeoParquet…** and select P-1. Let the first view settle (Part A's A4 shows what "settled" looks like), a
H: KL items 76 (1..85); duplicates: none; absent: 48,49,50,63,80,81,82,83,84
MAIN: KL items 76 (1..87); duplicates: none; absent: 48,49,50,63,76,80,81,82,83,84,86
```
n-27-partp.txt:
```
b4d17497 Part-P-headings=2 P1-rows=2
f2156722 Part-P-headings=2 P1-rows=2
16e91a5f Part-P-headings=2 P1-rows=2
```
n-22-handlers.out:
```
counts B/H/M/N 17 20 17 20
piece B->H added [
  'commands::list_recoverable',
  'commands::recover_session',
  'commands::discard_recoverable'
] removed []
main B->M added [
  'commands::binding_publish_summary',
  'commands::binding_publish_export',
  'commands::binding_publish_export_e2e_destination'
] removed [
  'commands::binding_publish_prepare',
  'commands::binding_publish_execute',
  'commands::binding_publish_prepare_e2e_destination'
]
N equals base minus both removals plus both additions: true
B..H capabilities/tauri.conf/docs09/adr/data-plane changed: docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md | docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
B..M capabilities/tauri.conf/docs09/adr/data-plane changed: docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md | docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
H..N capabilities/tauri.conf/docs09/adr/data-plane changed: docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md | docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
MAIN..N capabilities/tauri.conf/docs09/adr/data-plane changed: docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md | docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
```
n-28-tilefiles.txt:
```
== 2d67f8a944bd6adf2f8f97caac89aabc3a657d3e b4d174974c1c4641a182c85e053d4ae7c4538046
 frontends/shell/src/filter/FilterPanel.tsx | 18 ++++++++++++------
 1 file changed, 12 insertions(+), 6 deletions(-)
rc=0
== 2d67f8a944bd6adf2f8f97caac89aabc3a657d3e f21567224223d8616399c9b3a2d0548c1e33b6f6
rc=0
```

## Commands that matter, with exit codes

- n-03 sizes script: rc=0.
- n-04 ADR script: rc=0.
- n-07 `cmp` of page.rs: rc=0. The earlier n-06 cmp gave rc=1 (my wrong combination).
- n-09, n-10, n-18 and n-22 scripts: rc=0.
- `git show` of N's recover.mjs, commands.rs and surfaceRegistry.ts: rc=0.
- `git show N:frontends/shell/src/residency/tileViewportStreamManager.ts`: rc=128, wrong guessed path. The correct path, `src/streaming/`, came from the import line.
- n-25 `git log -1` of N: rc=0. The trailers are Co-Authored-By and Signed-off-by; 19 of main's last 20 commits carry Signed-off-by, so this is the repo's norm.
- n-26 end check: rc=0.

## End state (n-26)

- HEAD: 16e91a5f885a354e3dc1f233d30b633d4196a44f, rc=0
- ls-remote: 16e91a5f885a354e3dc1f233d30b633d4196a44f refs/heads/cut/b2-piece-1c-step-3-recovery-offer, rc=0
- porcelain: empty, rc=0

## Files read, with the part read

**Ref files (D:/wt-data/recov-nr-mainin-1212/ref):**
- SIZES.txt: whole.
- adv-12-09.md, both-sides.txt, merge-cc.patch: whole.
- main-in-stat.txt, piece-against-main-stat.txt: totals and the path list.
- mainin-worker-report.md: whole, after n-24.
- verify-quotes-at-16e91a5f-custodian.txt: first 5 and last 5 lines, and a FAIL/mismatch count of 2, both in advisory or baseline lines.
- main-in-host.patch: not read; the host files were read by `git show` at B, H, M and N instead.

**Directives and gate reads (D:/wt/recov/state):**
- directives, ADV-2026-12-11-28 file: lines 36 to 42.
- directives, ADV-2026-11-29-06 file: whole.
- consults/gates: the merge-d6e35f56 reviewer narrow read, read.
- consults/gates: the Amendment 85 round reviewer, by grep and its section 8.
- consults/gates: the Amendment 85 round architect, by grep.

**The form:** governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md, Amendments 84 and 85 whole.

**Worker logs (D:/wt-data/recov-mainin-1212/w):** w-03, w-06, w-08.log, w-09.log, w-11, w-12, w-14. w-17 was not read.

**Copies by `git show` in rv:**
- the nine paths at B, H, M and N (n-09), and the diffs from base to H and from base to MAIN (n-11);
- App.tsx at N: around `activeFilterRef`, `writeMark` and `endMarkIssued`; `handleRecovered`; `reportViewportOutcome` and the `[admitted]` effect; `reissue`;
- candidateArmSession.ts at N: `reissueUnrestricted`, `issueUntiledQuery`, `handleViewportChange`, the returned `onViewportChanged`;
- tileViewportStreamManager.ts at N: `onCameraChange`, `clearAll`, the tile mint, the retryable-code section;
- surfaceRegistry.ts, by grep;
- commands.rs: module doc and both sides' functions;
- lib.rs; page.rs whole as copies; recover.mjs by grep.

## Paths needed and not given

- No TypeScript build or test log at N. That leaves unsaid whether N type-checks and whether the shell vitest passes.
- No test-execution log, only `--no-run`. That leaves the host crate's behaviour at N unshown.
- `tileViewportStreamManager.ts` was reached by `git show` in the permitted checkout, at the path its import names.

## Departures

- One `git show` at a guessed path (rc=128).
- My own first page.rs combination (n-06) was wrong; it was corrected in n-07.
- My first KL duplicate script (n-17) missed bold-numbered items; it was corrected in n-18.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-narrow-read-at-16e91a5f-reviewer.md

No call was refused.
