*Filed by the custodian: the hand-back of the reviewer's build gate of the node `text-id-opens-for-the-session-by-row-position`, its run part (the form `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`, Amendment 10 item 2; Amendment 24), at 00159bd8a3234a23e029347b43d466f43594ccd0, read in D:/wt/textid with main's records at c77184b9 in D:/wt/read-1201d. Its read part is `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-read-part.md`, with no verdict. The architect's run part is `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T03:01:13Z, and its report was received before 2026-12-01T04:14:14Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T03:01:05Z to 2026-12-01T04:11:21Z, 171 on claude-opus-5-5; its calls: Bash 182, Read 16, SubagentHandback 1; 91 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 18872 bytes, sha256 4878e5d88e52d0c2b43063d2097a3b906fb02032cd06f41d32c256b72830b2a2. Its words are the reviewer's.*

---

RUN PART: text-id at 00159bd8 (reviewer): BLOCK; mutations M-15 observed (also red on item 9's new test); checks all green (verify-mutation exits 1, read as a run of the mutation set: the same 5 tests as Amendment 16, none of them a §4 row); series meets the form except E-1 (a) no candidates, (d) no declaration form and (b) "chosen, it opens" (see E-1, E-2); merge changes nothing; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 3

cut/text-id-opens-for-the-session-by-row-position @ 00159bd8a3234a23e029347b43d466f43594ccd0. I read the code by git in D:/wt/textid and the records at main c77184b9f4e31b086e87cb8e736faefe1a8de3f9 in D:/wt/read-1201d. My logs are D:/wt-data/textid/rp-1201/rp-01 to rp-11. My scratch scripts are in D:/wt-data/textid/tmp-rp.

Everything below is paraphrase unless it is marked verbatim. Line numbers are at 00159bd8 unless another commit is named.

**Start and end state.** HEAD was 00159bd8 and the branch was cut/text-id-opens-for-the-session-by-row-position. `git status --porcelain` printed nothing at the start, after the M-15 revert, and at the end. I made no edit, commit, stash or push.

## 1. The corrections, fc6d4b00..b7a3dae6

A script compared each Old and New against the ruling's bytes (tmp-rp/words-check.mjs). Every New below stands once at the head, and every Old stands 0 times.
- **ADV-2026-11-27-22 item 1 (R-ENG):** frontends/shell/src/project/reopenNotices.ts:106.
- **Item 2 (S-8):** reopenNotices.ts:108.
- **Item 3:** R-ENG's doc at :105, S-8's doc at :107, and row AH7 at frontends/shell/MANUAL-WALKTHROUGH.md:2150.
- **Item 5:**
  - The `IdentitySetAsideRefused` doc at engine/src/error.rs:177-183. With the `///` prefixes joined, it equals the ruling's paragraph once, and "Two of the three are" stands 0 times.
  - `rowPositionOffer`'s doc at frontends/shell/src/admission/AdmissionPanel.tsx:222.
- **Item 8:**
  - E-b at kernel/tests/text_id_set_aside_not_saved_or_published.rs:208.
  - D-a's ten lines: engine/tests/text_id_set_aside_session_tier.rs:65, 88, 119, 146, 168, 187, 205 and 233; engine/tests/text_id_set_aside_scan_counts.rs:46; engine/src/dataset.rs:2552. Each New stands once directly above its `#[test]` and `fn`.
  - D-b at frontends/shell/src/admission/admitDataset.test.ts:179.
  - D3 at protocol/skp/SKP-V0.md:1211.
- **The old R-ENG and S-8 sentences** stand only in the two filed records Amendment 15 item 8 names. The tests import the constants: reopenNotices.test.ts:101-104, openProject.test.ts:111, App.reopen.test.tsx:420 and AdmissionPanel.test.ts:861.
- **Item 9 (E-c):** kernel/tests/publish_identity_tier.rs:304-369 adds `open_set_aside` and a new test, `a_set_aside_open_is_refused_in_the_current_view_scope_and_at_the_boundary_in_both_scopes` (:335).
  - K-6 runs R1 in whole-dataset scope only (`publish_request` uses `ViewportQuery::all()`, text_id_set_aside_not_saved_or_published.rs:264). The new test runs R1 in current-view, which is the second scope (`scopes()[0]`, :214-232).
  - It runs R2 through `run_attempt` in both scopes, each with `no_side_effect` (no destination and no `.staging-` folder, :174-190) and an empty audit log. This meets item 9.
- **ADV-2026-11-27-31 item 2, at b7a3dae6:** e2e/admission-remediation.mjs:198-260 holds `CLOSE_ROW_TIMEOUT_MS` (30 s), `readConsoleRows` and `openAnotherAndWaitForClose`.
  - The call sits at :692, after the read of `project.spatial` (:688-690) and before the single reopen (:693).
  - The signal is a new `close_dataset` row at `ok` whose request is not in `known` (:239-245). It is the same reading as reopen.mjs's `readConsole` and R5 wait (reopen.mjs:141-177).
  - On timeout the step fails by name (:247). The reopen is not retried.
  - The diff removes and loosens no assertion. Its only `-` lines are the doc comment and the pass note.
  - The README's (d) clause (e2e/README.md:958) and the step's doc (:631-633) gain the act. `node --check` exits 0.

**Lines that are code, not comment, doc or text:**
- reopenNotices.ts:106 and :108, product string constants. They bear on T-11, S-T8 (M-26), App.reopen.test.tsx:420, openProject.test.ts:111, and rows AH6 and AH7. No §4 test text changed.
- publish_identity_tier.rs:304-369, test code. It bears on K-6's property and on M-15.
- admission-remediation.mjs:198-260, :692 and the pass note at :715, test code. They bear on E-1 (d) and on M-25.
- Everything else in the range is doc comments, test comments or markdown.

**My read part's findings:**
- C-1: settled by ADV-22 item 1.
- C-2: settled by item 2.
- E-a: sent elsewhere by item 6 (class 2; the closing amendment records it; no skeleton is built after the fact).
- E-b, D-a and D-b: settled by item 8. The closing amendment still owes the M-24b sentence.
- E-c: settled by item 9.
- None is still open.

## 2. The mutations

**M-15, at 00159bd8, by my read part's means** (the driver's M-15 text, mut-driver-1.py:90-92):
- kernel/src/publish/mod.rs had sha256 ee7160248023b43bd041dd6958f1a3a0471e1e0ef5eb9fa6cc928edd3897522e before the mutation.
- One anchored `sed -i '518s/…/…/'` applied it. Line 518 became `is_session_ordinal() && ds.identity().set_aside_column().is_none()`. `git diff` showed one line changed.
- The run, inside a hold: `cargo test --locked -p spatial-kernel --no-fail-fast --test text_id_set_aside_not_saved_or_published --test publish_identity_tier -- --exact` with the two test names. Log rp-01, exit 101.
  - K-6 failed at text_id_set_aside_not_saved_or_published.rs:321:19 with the message, verbatim: "preflight_pinless admitted a set-aside open". That is its Ok-panic arm, which its doc names.
  - Item 9's test failed at publish_identity_tier.rs:346:19 with the message, verbatim: "R1 current-view: preflight_pinless admitted a set-aside open".
- One anchored inverse `sed` reverted it. The sha256 was ee716024…522e again and the porcelain was empty.
- **Is a mutation named for item 9's test?** ADV-22 item 9 and the test's own doc (:331-332) say no new mutation is owed, and that M-15 fails at K-6's first R1 assertion. No separate mutation is named. Under M-15 the new test is red too, as shown above.

## 3. The suites that start no app (each in its own hold, cd first)

| Log | Command | rc | Summary |
|---|---|---|---|
| rp-02 | `cargo fmt --all -- --check` | 0 | empty output |
| rp-03 | `cargo test --locked -p spatial-engine -p spatial-kernel -p spatial-skp` | 0 | 127 "test result" lines; 1117 passed, 0 failed, 69 ignored; no FAILED or panicked line. Piece binaries: text_id_set_aside_scan_counts 1 passed; text_id_set_aside_session_tier 8 passed; text_id_set_aside_not_saved_or_published 4 passed; publish_identity_tier 3 passed and 2 ignored, the new test ok at log line 1549; skp_admission_remediation 12 passed; N-9 (`dataset::tests::a_set_aside_passes_cancelled_and_query_through_unchanged`) ok |
| rp-04 | `npm run typecheck`, in frontends/shell | 0 | 0 "error TS" |
| rp-05 | `npm test` | 0 | verbatim: "Test Files  132 passed (132)" and "Tests  1697 passed (1697)" |
| rp-06 | `node scripts/plan/verify-cites.mjs` | 0 | verbatim: "verify:cites PASS — every rooted (in-tree) path:line reference across 3809 file(s) resolves. (240 loose reference(s) advised above.)" |
| rp-07 | `node scripts/plan/verify-quotes.mjs` | 0 | verbatim: "verify:quotes PASS — 161 checked, 130 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 948 ruling cites resolved, 0 ruling-cite errors." |
| rp-08 | `node scripts/plan/verify-test-claims.mjs` | 0 | PASS: 971 claimed tests across 300 files |
| rp-09 | `node scripts/plan/verify.mjs` | 0 | "verify:plan PASS" |
| rp-10 | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` | 0 | tests 623, pass 623, fail 0 |
| rp-11 | `node scripts/plan/verify-mutation.mjs --base 83812fd5… --head HEAD` | 1 | 5 of 36 new tests are unnamed by a recorded mutation |

- **The shell has no format check.** Neither frontends/shell/package.json nor product-ci-shell.yml has one; CI runs `npm run verify`.
- **verify-mutation** is a run of the mutation set, not an observation. The 5 tests it names as unnamed are:
  - App.lateResult.test.tsx:877 and conditions.test.ts:285, which came in through the merge (Amendment 16);
  - skp/__tests__/fixtures.test.ts:99;
  - client.test.ts:238 (`openProject`, beside T-1, which is :228 and named);
  - manual_walkthrough_fixtures.rs:524, the `#[ignore]` generator.
  - None of them is a §4 row: W-1 is the Rust fixtures.rs:78, which is named.

## 4. The §7 count (§7's command, the form and PLAN.yaml and CUSTODIAN-QUEUE, site and state excluded)

| Range | Files | Insertions | Deletions | Lines |
|---|---|---|---|---|
| 83812fd5..ebf961d3 | 84 | 2313 | 221 | 2534 |
| fc6d4b00..b7a3dae6 | 13 | 164 | 17 | 181 |
| b7a3dae6..00159bd8 (the route's merge) | 3 | 8 | 3 | 11 |

- By ADV-22 item 7 (the two ranges added, ending at the piece's own head b7a3dae6), the count is 2715 lines.
- The files come to 85 distinct. The only file new to the second range is kernel/tests/publish_identity_tier.rs.
- If the second range runs to 00159bd8, the lines are 2726.
- Against the ceilings of 2,150 lines and 84 files (Amendments 3, 4 and 6): 565 lines over (Amendment 9 recorded 384), and 1 file over. See D-1.

## 5. The branch's CI

- `gh pr checks 364` reads another branch's checks. PR 364 is `cut/large-utf8-and-utf8-view-attribute-columns` at a30f5fe8, a base PR of this form's §8. `gh pr list --head` finds no PR for this branch.
- So the CI is read from the push runs (ADV-2026-11-28-10 item 1):
  - at 00159bd8: Product CI — shell (run 46558816309) and Ported notices (46558815998), both success;
  - at b7a3dae6: the same two, success;
  - at 2df8b4ae: Governance CI, Product CI — Rust workspace, Rust fmt, Product CI — shell and Ported notices, all success.
- `git diff 2df8b4ae 00159bd8` over `*.rs`, the manifests, scripts, governance, docs and state is empty. So the Rust and governance runs at 2df8b4ae stand for this tree.

## 6. The series (the report and ts-1201)

E-1 gave 13 of 13 PASS (ts-31, rc 0). TEXTID' passed in 16568 ms.

**The assertions of `TEXTID'`, one by one** (admission-remediation.mjs):

(a)
- :671-673 read openPath's code. It can fail.
- :674 `noCandidates()` reads `.admission-declare-identity .identity-declaration-candidate`. **It cannot fail here.**
  - That element renders only when `identityDeclarationOffer` is not null, which needs `state.kind === "admitted"` and no reopen (AdmissionPanel.tsx:187-195, :648-657).
  - At :674 the panel is refused.
  - The refused block's own form is `.identity-declaration-form` (AdmissionPanel.tsx:711-723).
- `choose` checks:
  - :652-653 whether the button is present and enabled. It can fail: M-25 failed here.
  - :654 the label. It can fail.
  - :658 the summary holding S-3. It can fail at (a), because DECLARE-SESSION's summary has no S-3.
  - :660 the Session identity row. It can fail.
  - :663-665 the canvas fraction, after a new admission. It can fail.
- :676-679 the filter's refusal code. It can fail.

(d)
- These can fail: :684-685 the save answer; :687 the file exists; :689 `"identity": null`; :690 no `set_aside`; :692 the close wait; :694 the reopen's code.
- :695 `noCandidates()` **cannot fail in the refused state, on two counts:**
  - the selector reads only the admitted-state offer;
  - File A has no candidates, so even a count over the refused block could not see a form.
  - It could only fail falsely, if the earlier no-id-column admitted offer (candidates parcel_key) were still rendered.
- `choose("(d)")` :658 can fail. The summary before it is no-id-column's, which has no S-3: the correction made this check real.

(b)
- :703-705 can fail.
- `choose("(b)")` :658 and :660 are met by (d)'s summary, which App keeps through the dupkey refusal (App.tsx:2303). :663-665 read (d)'s canvas.
- **So "chosen, it opens" cannot fail on the step's own assertions.**
- This run shows it all the same in its session log (ts-34-session-session-1796084744.log):
  - line 990, the dupkey refusal at 1796084785161;
  - line 992, the old pool closed;
  - line 994, a new dataset ds_f2c964c1… established at 1796084785294.

(c)
- :710 can fail.
- :711 can pass on the stale summary.
- :713 can fail, though if the render lags it fails falsely.
- :714 can fail.

**Against §4's rows:**
- (a), (c) and (d)'s save, read, wait and reopen meet the rows.
- (d)'s wait is ADV-31 item 2's, as section 1 shows. The session log shows the close of (a)'s pool at line 826 and no-id's establishment at line 829, before the reopen's dataset at line 863.
- §4's "(a) … no candidates" and "(d) … only S-1 offered" are not shown by E-1.
- (b) is shown by the log, not by the step.

**M-25** (ts-37, ts-39, rc 1). TEXTID' failed at (a), verbatim: "TEXTID' (a): the choice was not offered within 10s (last: null)". This is §4's "M-25: `RowPositionChoice` is not rendered" (red: no button), it fails its own step as §5 says, and it is `choose`'s own message at :653. The other 12 steps passed.

**What does not change what a run shows:**
- The warm-up: attempt 1 ended at the attach wait with no step line (ts-20). The warm start ran no step and used its own LOCALAPPDATA.
- The fixture: it was made by this piece's generator (manual_walkthrough_fixtures.rs, `IdentityMode::StringIds`, 100 features: §3's File A). No `.rs` file changed after 2df8b4ae, so it is the head's file. Its sha256 is recorded.
- The tester's departure: wait loops that ran nothing heavy and held no hold.

## 7. The merge

b7a3dae6..00159bd8 brings 3 files and 11 lines:
- a walkthrough row, AG4;
- JSDoc text in AdmissionPanel.tsx at :272-276 and :426;
- a cite inside a doc comment in types.ts:150.

None of these is executable, and none touches the step or the code the series ran. The series at b7a3dae6 stands for this head.

## 8. The posture (ADV-2026-11-29-06 item 2)

- **(a) docs/09, read whole (63 lines): changes nothing.**
  - docs/09 itself is not in the diff.
  - The diff 83812fd5..00159bd8 touches no `Cargo.toml`, `Cargo.lock` or src-tauri file.
  - The predicate change (engine/src/predicate.rs, the `identity_alias_ambiguity` arm and `by_row_position`) is an identity-name refusal after the parse. docs/09's "Predicate admission" section is about a statically linked parser that fetches nothing; the piece changes neither.
  - Publish still refuses the tier (K-6 and the new test). Nothing new is written to a project file or a history (K-4, K-5).
- **(b) ADR-019 and ADR-020: changes nothing.**
  - `git diff --stat` over protocol/data-plane, frontends/shell/src-tauri and ADR-019/020 is empty from both 83812fd5 and 912b3a2c.
  - SKP-V0's entry says data-plane has an empty diff.
- **(c) What the page may call: changes nothing.**
  - No file under `capabilities/` and no src-tauri file changes, so no command is added.
  - The page sends one more member on the existing `open_dataset` and `open_project` requests.

## 9. Findings

### Evidence (blocking)

**E-1. TEXTID' (a)'s no-candidate assertion and (d)'s no-declaration-form assertion cannot fail in the refused state they run in** (admission-remediation.mjs:667, :674, :695).
- They read the admitted-state offer `.admission-declare-identity` (AdmissionPanel.tsx:187-195, :648-657). File A also has no candidates.
- The step's pass note (:715) and the README (e2e/README.md:958) claim both checks.
- §4's E-1 rows (a) "no candidates" and (d) "only S-1 offered" stand on this step. §9 lists a declaration form on a reopen as block on sight.
- The properties hold below the app: N-1's empty candidate list (text_id_set_aside_session_tier.rs:82) and S-T4's `formFamily` null (AdmissionPanel.test.ts:849-867). Through the real DOM they are unobserved.
- **The correction changes test code only:**
  - (a): after the refusal renders, assert `.admission-panel .identity-declaration-candidate` count 0 and `.admission-panel .identity-declaration-form` present.
  - (d): after the reopen's refusal renders (the button present), assert `.admission-panel .identity-declaration-form` absent.
  - Under ADV-2026-11-27-31 item 2, an assertion that must change goes to the advisor before the commit.
  - TEXTID' and M-25 then run again at the port.
- **If the advisor rules instead that the step does not change,** the README must drop the two claims (the worker's words, not ruled; each Old stands once):
  - Old: refuses as `engine.identity_unusable` with no candidate listed;
    New: refuses as `engine.identity_unusable`;
  - Old: the reopen is refused for the same `id` with only the choice offered and no declaration form, and a click
    New: the reopen is refused for the same `id` with the choice offered, and a click
  - The pass note at :715 would need the same two cuts.

**E-2. TEXTID' (b)'s "chosen, it opens" is met by (d)'s summary and canvas, which stay on screen through the dupkey refusal** (:706 through `choose`, :658-665; App.tsx:2303).
- This run's session log shows (b) opening (ts-34, lines 990 and 994). On its own this finding would not block this head.
- It is corrected in E-1's commit, test code only, for example by waiting for (d)'s handle's `close_dataset` row after the click, as `openAnotherAndWaitForClose` does.

### Documentation (must-fix before the merge; no code change)

**D-1. The closing amendment must record the §7 overrun as class 8, with §7 not edited.**
- Files: 85 distinct against the ceiling of 84. The new file is kernel/tests/publish_identity_tier.rs, declared class 9 in Amendment 15 item 2; no record says it crosses the file ceiling.
- Lines: 2715 by ADV-22 item 7's ranges, which is 565 over 2,150.
- It must also say whether the 11 lines of the 00159bd8 merge are counted. By item 7's treatment of fc6d4b00 they are the route's and are not counted.

## My departures

1. The rp-02 call began with `df -m /c /d | tail -2;` before `cd`. That breaks "cd comes first". The hold and the release both ran, and rc was 0.
2. Early on, a read-only `du -sh` of D:/wt-targets/textid ran in the background for some minutes, outside any hold. Its output went to a temp file I did not read.
3. I issued rp-07 to rp-11 as parallel tool calls. Each holds one command, and they queued and ran one at a time through the hold.
4. I looked at rp-03.log's tail three times while it compiled, before its completion notice.

Files:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/textid/frontends/shell/src/App.tsx
- D:/wt/textid/kernel/tests/publish_identity_tier.rs
- D:/wt/textid/kernel/src/publish/mod.rs
- D:/wt-data/textid/rp-1201/rp-01.log to rp-11.log
- D:/wt-data/textid/ts-1201/ts-34-session-session-1796084744.log
- D:/wt-data/textid/tmp-rp/words-check.mjs
