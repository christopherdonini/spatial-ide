*The architect's narrow read of Amendment 1 of the form for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 2, at main `d9a27615a6ce1173441246a945f118d654ec8bdb` (node:v0-2-open-path-hive-key-and-footer-column-fix@form-gate-architect; ADV-2026-12-06-21 item 6), read only in the detached read checkouts D:/wt/read-1206e (main at d9a27615), D:/wt/read-1205r (release/v0.2 at 7402b645) and D:/wt/read-1205s (the fix at 3debf439), with no command run. Its dispatch noted at 2026-12-06T04:59:29Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T05:04:12Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T04:59:22.792Z to 2026-12-06T05:03:27.949Z, 41 on claude-opus-5-5; Glob 2, Grep 28, Read 18 only; no call naming the custodian's live checkout. Nothing in this report is applied: its words for a second amendment go to the advisor beside the other read's (ADV-2026-11-27-10 item 2), with its points for a ruling; nothing is appended to the form before the advisor's ruling.*

---

NARROW READ: HOLDS WITH NOTES — Amendment 1 of governance/forms/engine/V0-2-OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-FIX-FULL-PREREGISTRATION.md at main @ d9a27615a6ce1173441246a945f118d654ec8bdb (branch release/v0.2 @ 7402b645, fix @ 3debf439). I found no Correctness or Evidence finding, so nothing blocks the code. There are four Documentation findings. All four are words only, and the form's own text must be fixed before R6. Two points go to the advisor.

## Check 1: my words as Amendment 1 takes them
- Amendment 1 items 7, 8 and 9 are my form-gate items 1, 5 and 6. They say what I meant. Item 8's third bullet now ends with the ruling's void sentence (ADV-2026-12-06-21 item 3). That is the form that item 5 of my report asked for in its closing note.
- The ruling did not take my items 2, 3 and 4. The reviewer's items 1 and 2 cover each of them, and nothing the code needs is lost:
  - **My item 3, the attribute's layout.** Amendment 1 item 1's first layout is the same text.
  - **My item 4, "tokens bind, layout is cargo fmt".** Item 1 covers it with "no token changes" and the `cargo fmt --all` step. The toolchain is the one rust-fmt.yml pins, which is 1.100.0 on the branch. Item 1's second layout matches FIX engine/tests/lod_tier_builder.rs `identity_source`, which has the same `.map(|i| { ( i, dense_circle(...), ) })` shape.
  - **My item 2, the mutation clause.** The reviewer's words are true by the code. In FIX engine/src/dataset.rs `open_inner`, `probe_schema` runs first, then `read_file_names`, then `check_names_align`, and `admit_identity` comes later. Under M6 the probe gains the folder's `year` while the footer keeps id, bbox and geometry. `check_names_align` then returns `EngineError::InternalInconsistency`, and T-D's `Err(other)` arm panics. My words "before the identity is read" are not needed: the `Err(other)` arm already implies them. "R4 records the arm" and the ruling's follow-up sentence keep R4's record as the authority.

## Check 2: the listing is the proof
- **E-1 is closed as far as the form can close it.** The bare-start check could not tell anything apart. The listing can:
  - If `LOCALAPPDATA` reached the app, FIND''s filter creates `unsaved-<hex>` under the scratch folder.
  - If it did not, the same record lands in the app's own store and the scratch folder has none.
  - What remains open is the one exposure the advisor accepted (ADV-2026-12-06-21 item 3, second bullet). The amendment cites that item.
- **The void rule can be enforced from what the tester records.** The listing is taken after the whole suite, not just after the filter step. That is equivalent, because nothing removes a live record before the listing:
  - In kernel/src/session_history.rs, only two paths remove a live record. `StepRecorder::end_session` runs on `RunEvent::Exit` (frontends/shell/src-tauri/src/lib.rs `run`). `StepRecorder::adopt_project` runs at a save, and regression.mjs saves nothing.
  - The suite leaves the app running ("stays RUNNING", regression.mjs `main`).
  - Item 8 has the listing taken before the kill.
  - The tester's report needs three things beside the listing to show this: FIND''s step line, and the times of the listing and of the kill. That belongs in the tester's brief, not the form.
- **§6.2 and §8 item 13 are not consistent with it in words.** Amendment 1 item 11 withdraws the bare-start check by statement, but five sentences above the amendment still state it:
  - §5, the invalidator on §6.2's conditions;
  - §6.1, R6's row ("taken as §6.2's check");
  - §6.2, condition 1;
  - §8 item 13, the warm-up clause;
  - §9, the form gate's second bullet.
  The §9 bullet is historical and true: the gate did say, and its answer was nothing. The other four now name a check of an empty set, so they can never fire. They are harmless but untrue as text (D-A).
- **The WebView2 acceptance is stated, but the listing has no name to show it by.** The branch's harness passes no `WEBVIEW2_USER_DATA_FOLDER` to the regression suite's app: only lib.mjs `attachSecondApp` sets it, and second-open.mjs is its only caller. Tauri's default therefore applies, and frontends/shell/src-tauri/tauri.conf.json gives the `identifier` "dev.spatialide.shell". The amendment does not tell the tester which name marks the profile (D-B).

## Check 3: a red workspace run
- **E-3 is answered:**
  - Who reads base or piece: the reviewer's build gate, from the failing job's log, with its lines.
  - What goes to the advisor: a reading that the red is the base's, before any job is started again.
  - When the kernel's suite comes back: never because a run was red, only when product-ci-rust does not run for the PR.
  - A red that is the piece's, or that cannot be attributed, is a finding of the gate.
- **Cases still uncovered (to the advisor, no reading chosen):**
  - (i) ADV-2026-12-06-20 item 2 says an unsettled cause comes to the advisor, who rules whether one local run is made and with which bound. Amendment 1 item 12 makes an unattributable red a finding of the gate. ADV-2026-12-06-21 item 4 says the kernel's suite comes back "only" if the workflow does not run. The amendment says item 20's item 2 "stands", so the readings may agree, but the form does not say whether the advisor's one local run can be the kernel's suite (P-1).
  - (ii) Attribution of a red in the other §0.3 workflows is not covered: product-ci-shell, rust-fmt, dco, exposure-scan and ported-notices. Item 12 covers product-ci-rust, and Amendment 1 item 8 gives governance CI a mechanical rule. §9's "Suites" bullet sends a base red to the advisor but names no reader (P-1).
  - (iii) A product-ci-rust run that is cancelled or that times out is neither "red" nor "does not run at all". Also, R3k's bound was to be proposed "before the gates" (§0.3, O2), and the form gates have closed without one. Both are minor and fold into P-1.

## Check 4: coherence and the constitution
- **The class is unchanged.** The amendment adds lines to the estimate: about +8 for item 1's layouts and +2 for item 2's comment. That is against "about 649" with a ceiling of 800, so §7 stands.
- **Posture (a), (b) and (c): changes nothing.** The amendment touches no code surface. It changes T-D's comment and layout, and one sentence inside item 85's second comment, which does not render. No string, command or capability changes. The FROM and oracle reading at my form gate's check 13 stands.
- **docs/02, docs/09 and the ADRs:** no boundary moves. The piece stays engine-only, adds no wire or MCP item, and `read_parquet_file_only` stays `pub(crate)`.
- **Sentences above the amendment that it now contradicts:**
  - the four named in check 2 (D-A);
  - §1's parenthesis, which still names ADV-2026-12-05-42 item 5 as the sentence's source. Amendment 1 item 10 has §2.4 and §8 item 8 read with the new sentence, but not §1 (D-C).

## Findings

**D-A (Documentation, words only, must be fixed before R6, not the human's wording).** The withdrawn check is still stated in §5, §6.1, §6.2 condition 1 and §8 item 13. Evidence: those sections at d9a27615, against Amendment 1 item 11. The Fix is in Amendment 2 below, items 1 to 4.

**D-B (Documentation, words only, before R6).** Amendment 1 item 11 gives the tester no name by which a WebView2 profile folder under the scratch folder can be told. Evidence: tauri.conf.json `identifier` on the branch; lib.mjs `attachSecondApp` is the only setter of `WEBVIEW2_USER_DATA_FOLDER`. That Tauri places the profile under the identifier's folder (`EBWebView`) is a lead: I did not read the vendor source. The Fix is in Amendment 2 below, item 5.

**D-C (Documentation, words only, before the merge).** §1 names the replaced ruling item as the sentence's source. The Fix is in Amendment 2 below, item 6.

**D-D (Documentation, words only, before code; the worker copies it).** Amendment 1 item 2's Old is written with two backslashes (`\``). Those are escapes copied from the reviewer's report. They are not bytes of §2.3's line, so a literal search fails. The Fix is in Amendment 2 below, item 7.

**P-1 (to the advisor, no reading chosen).** Check 3 cases (i) to (iii).

**P-2 (to the advisor, no reading chosen).** In the void case, item 8's stop by "killing its process tree" leaves the run's `unsaved-` record in the app's own store. By kernel/src/session_history.rs `end_session` and lib.rs `run`'s `RunEvent::Exit` arm, a normal exit would delete exactly that run's records and touch no record another run left, with nobody listing or reading the store. Which stop applies in the void case is the advisor's ruling: it bears on what is told to the human under ADV-2026-12-06-21 item 3.

**Amendment 2, given whole.** Each Old below is byte-copied from the form at d9a27615, and each was found once by search:

```
## Amendment 2 — <date> — the architect's narrow read of Amendment 1 (node:v0-2-open-path-hive-key-and-footer-column-fix@form-gate-architect, attempt 2); made before any code, build or run

1. §6.1, R6's row. Old: `with one warm-up launch allowed on a fresh target and taken as §6.2's check,` New: `with one warm-up launch allowed on a fresh target, which checks nothing (Amendment 1 item 11),`
2. §6.2, condition 1. Old: `1. **The warm-up launch is the check.** The architect's form gate says what the app writes under the scratch folder at a bare start. If the scratch folder does not hold that after the warm-up launch, the suite is not started, and that goes to the advisor at once.` New: `1. **The listing after the run is the check** (Amendment 1 items 8 and 11). If the scratch folder holds no `unsaved-` record after the suite's filter step, the run is void, nothing is started again, and it comes to the advisor at once.`
3. §5, the invalidator on §6.2. Old: `Either the scratch folder does not hold what the architect's form gate names after the warm-up launch (the suite is not started, and the advisor is told at once), or` New: `Either the scratch folder holds no `unsaved-` record after the suite's filter step (the run is void, nothing is started again, and the advisor is told at once; Amendment 1 item 8), or`
4. §8 item 13. Old: `or with the suite started after a warm-up that did not leave in the scratch folder what the architect's form gate names.` New: `or started again after a void run (Amendment 1 item 8).`
5. Amendment 1 item 11. Old: `the tester's listing says whether a folder of it stands under the scratch folder.` New: `the tester's listing says whether a folder of it stands under the scratch folder, by the name `dev.spatialide.shell` (the `identifier` in frontends/shell/src-tauri/tauri.conf.json on the branch) or `EBWebView`; that Tauri places it there is a lead, not read.`
6. §1. Old: `The one sentence added (ADV-2026-12-05-42 item 5)` New: `The one sentence added (ADV-2026-12-05-42 item 5, replaced by ADV-2026-12-06-21 item 2; Amendment 1 item 10)`
7. Amendment 1 item 2. Its Old is the fourth line of §2.3's T-D text as §2.3 has it; the two backslashes in that Old are Markdown escapes and are not bytes of the line.
```

## Files read
- **MAIN (D:/wt/read-1206e):**
  - the form, whole;
  - state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-21-v0-2-fix-form-one-amendment-with-words-from-both-gates-a-new-item-85-sentence-the-listing-is-the-proof-both-gates-read-it.md, whole;
  - state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-20-v0-2-fix-form-only-this-projects-rebuildable-output-leaves-d-each-folder-named-first-a-red-workspace-run-is-red-ci.md, whole;
  - state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-form-gate-architect.md, whole;
  - state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-form-gate-reviewer.md, by grep only (item 2's Old).
- **BRANCH (D:/wt/read-1205r):**
  - kernel/src/session_history.rs (`record_step`, `adopt_project`, `reopened`, `mark_saved_here`, `end_session`, `create`, `copy_under`'s error arm);
  - frontends/shell/src-tauri/src/lib.rs (`run`'s exit arms), and commands.rs by grep;
  - frontends/shell/src-tauri/tauri.conf.json by grep;
  - frontends/shell/e2e/lib.mjs (`attachSecondApp`; env by grep);
  - frontends/shell/e2e/regression.mjs by grep;
  - .github/workflows/rust-fmt.yml by grep.
- **FIX (D:/wt/read-1205s):** engine/tests/lod_tier_builder.rs by grep (`identity_source` and the `.map` layouts); engine/src/dataset.rs by grep (`open_inner`'s order, `check_names_align`).
- ADV-2026-12-05-42 was not read again; I relied on my form-gate read of it.

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-amendment-1-narrow-read-architect.md

No call was refused.
