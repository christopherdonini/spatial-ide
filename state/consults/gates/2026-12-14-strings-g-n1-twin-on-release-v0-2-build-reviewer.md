# G-N1's twin on release/v0.2: the reviewer's full build gate at 44bbdd5c

*Filed by the custodian. The report of the reviewer's full build gate of PLAN node strings-g-n1-twin-on-release-v0-2 (node:strings-g-n1-twin-on-release-v0-2@build-gate-reviewer), reading the branch cut/strings-g-n1-twin-on-release-v0-2 at 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (tests 80df6cc47dc667da2014cf39fe7a1c35d5bb1d50) against release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1 (draft PR 413), under the form `governance/forms/frontends/G-N1-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` as committed at 820ac6ea28fc40ae005e3381eaf384773153dd27. By the facts script its first call was at 2026-12-14T19:11:20.624Z and its last at 2026-12-14T19:18:15.160Z; model claude-opus-5-5 only; calls: Bash 52, Read 22, SubagentHandback 1. 26 Bash calls started in the main checkout, the default starting folder; none named it in its command. Received before 2026-12-14T19:27:05Z. The report as handed back, 18202 bytes, sha256 7d9631ae8d7d4ec1ab45d69670b011390be6927ddd9470d4d2f58d716963e178.*

*Gate-log row 1123 (state/gate-log.json).*

---

G-N1 TWIN BUILD AT 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c, REVIEWER: PASS WITH NOTES; N1 byte-equal: 2 of 2; other News byte-equal: 6 of 6; clauses untrue: 0; 5 files, 31 lines; M-N1 as the form: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2 — cut/strings-g-n1-twin-on-release-v0-2 @ 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c

Preflight (r-01-preflight.txt, exit 0): `rev-parse HEAD` printed H. `ls-remote` printed H for refs/heads/cut/strings-g-n1-twin-on-release-v0-2. `status --porcelain` was empty. The reference files' sizes and sha256 equal SIZES.txt (r-02-ref-hashes.txt). round.diff and tests.diff equal the live `git diff` B..H and B..T byte for byte once CRLF is stripped (r-04-git.txt).

All files below are in D:/wt-data/twin-gn1-g1-1214/rv.

## Items 1 to 14

**1. N1, byte for byte.** Script r-03-bytes.mjs, output r-03-bytes.log, exit 0, ALL-OK.
- **The source.** The form's §0.1 New equals the first fence of item 2 in adv-06-14-draft.md. It also equals G-N1's §0.1 New. It is 92 bytes of ASCII.
- **The copies.** At H, each file holds N1 exactly once and holds exactly one `FILTER_SCOPE_SENTENCE` constant:
  - publish.rs: the literal captured by the pin test's regex equals N1. It sits on a line of 99 columns: four spaces, a quote, N1, quote, semicolon.
  - types.ts: one literal with no `+`, equal to N1.
  - Neither copy holds "current", "[P6" or "placeholder".
- **Clauses, by case (§2.1).** C1 is "This export uses the map extent, not your filter." C2 is "It can include features your filter hides."
  - **B1, the dialog's alert block, Current view, filter on.** C1 true:
    - `PublishPanel.tsx` `runPrepare` reads `getViewBox()` at the click.
    - `publish.rs` `prepare_with_progress` builds `scope.to_query()` (the box, `filter: None`) and passes it through `prepare_with_query` into `PendingAttempt.query`.
    - `execute_with_progress` streams `pending.query` after `store.take`.
    - `row_scope_sentence`'s `ViewportBbox` arm names that box as the map's extent when Export interactive map… was clicked.

    C2 true: `to_query` sets `filter: None` in the viewport arm and returns `ViewportQuery::all()` in the whole-file arm. `kernel/src/publish/mod.rs` `preflight_pinless_parts` refuses any `req.query.filter.is_some()` with `RowFilterNotRecordable`.
  - **B2, the map moved while the picker or dialog is open.** C1 true: the query is fixed at prepare. Separately, `workspace/scope.ts` `checkScope` reports "view" and `executeInStagedScope` refuses; C1 does not rest on that. C2 true.
  - **B3, idle, Current view enabled.** C1 true of the export a click makes. C2 true.
  - **B4, preparing, dialog, refused, cancelled or succeeded.** `PublishControls` shows the echo on `filterActive && scope === "current"` with no state condition. C1 is true of the staged attempt or the next one. C2 true.
  - **B5, Current view disabled.** C1 cannot say: there is no extent. This is declared D-1. The button is disabled by `(scope === "current" && currentDisabled)`. C2 true.
  - **B6, the filter changed while the dialog stands.** C1 true of any export that runs. `checkScope` compares `filterAsApplied` by value and pushes "filter", so the execute is refused. C2 true.
  - **B7, a map of width or height 0.** C1 not judged (D-2). The `getViewBox` doc is unchanged. C2 true.
  - **B8, the debug seam.** Not ordinary use (D-4). `commands.rs` `binding_publish_prepare_e2e_destination` is `#[cfg(debug_assertions)]`, and the panel hook needs `import.meta.env.DEV`.
  - **Untrue clauses: none.** Invalidator 3 is not met.

**2. The other News, byte for byte and clause by clause.** Same script and log.
- **Byte checks, all equal:**
  - item 8's Current view New and rows New equal Amendment 1 item 2's fences and ruling-14-10 item 1's fences. The Current view New holds N1 once.
  - the comment sentence equals the third fence of Amendment 1 item 2 and ruling-14-10, with `<date>` and `<piece>` filled. At H the comment equals the comment at B with its final ` -->` replaced by one space, the sentence and ` -->`. The comment at B ends `not as the current tree. -->`.
  - G8's New equals §2.4's New, the first fence of ruling-14-01 item 4, and G-N1's G8 New. It holds N1 once and follows "below **Row scope**: ".
  - both doc-comment News stand once at H. Their first two lines equal G-N1's §2.2 News.
- **Item 8, the Current view sentence.**
  - "the Export section … show[s]" is true: `PublishControls`, the echo on `filterActive && scope === "current"`.
  - "the approval dialog … show[s]" is true for a dialog prepared with a filter applied. `filter_scope_sentence` returns the constant only for `ViewportBbox` with `filter_active`, `prepare_with_progress` puts it in `PublishPromptData.filter_scope`, and `PublishDialog` renders `.publish-dialog-filter-scope` with role="alert".
  - The quoted sentence equals both copies.
  - A variant is noted under Leads (L1).
- **Item 8, the rows sentence.**
  - "under **Whole dataset**, all of them" is true: `ViewportQuery::all()`, with no filter.
  - "whose bounding box meets" is true. In `engine/src/stream.rs` `build_sql`, the `IndexUse::Off` arm has closed comparisons `{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?` under the comment "Intersection, not containment". `stream_for_publish` uses `StreamPlan::for_publish` with `IndexUse::Off`. This agrees with the architect's narrow read (row 1121).
  - "the extent given in the dialog's row-scope line" is true. `row_scope_sentence` and `to_query` take the same four `JsBbox` f64 fields from one `PublishScope`.
  - "Rows your filter hides are in the bundle when they fall in the chosen scope" is true: there is no filter on either path.
- **Item 8, the comment sentence.**
  - Its cites are true as the filed rulings give them: ADV-2026-12-06-14 item 2 (approved, human-approval-06-32-14-11.md) and ADV-2026-12-14-10 item 1.
  - "the Current view sentence is the human's own words" is true read as N1, the sentence shown under Current view. The item's surrounding words are the advisor's, as the sentence goes on to say.
  - OPEN-5 (a) is taken from G-N1's form. I did not read ADV-2026-12-12-08.
- **G8.**
  - The Export section's order is the Row scope fieldset, the echo, the selection sentence, then the button. So "below the Row scope options and above the button" is true.
  - The dialog's alert block follows the `<dl>` that holds Row scope. True.
  - "your own words, with no mark" is true.
  - The kept Whole dataset clause is true: `filter_scope_sentence` gives `None` for `WholeFile`, and the echo needs `scope === "current"`.
- **Host doc comment.** "reaches the approval payload only under … condition: a filter active and the current view": `filter_scope_sentence` is the only product path, and `PublishPromptData.filter_scope` is the payload. True. "the pin test … keeps the two equal" is true. The provenance clauses are true as for item 8.
- **types.ts doc comment.** Its new third line keeps the branch's tail, "shown BEFORE any host round-trip only". That is true read as "even before"; it was ruled to stay (Amendment 1 item 4) and is a docs-lane lead (L2). The rest of the comment is true.
- **Untrue: none.**

**3. The Olds and the kept text.** Same script and log.
- Every Old of §0.1 and §2.2 to §2.4 stands once at B and is gone at H.
- Whole-file reconstruction holds for each of the four changed files: the file at H equals the file at B with only the ruled spans replaced. This covers publish.rs, types.ts, KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md.
- So the host comment's kept last three lines, the types.ts comment's kept tail and item 8's other sentences are byte-equal at B and H (block-on-sight item 14 is clear).
- "[P6 placeholder] this bundle format" still occurs twice in publish.rs at H. Both are the RECORDED MUTATION comments, which are recorded observations that stay. They are unchanged.

**4. `<date>` and `<piece>`.** One place, one date: 2026-12-14. H's committer and author time is 2026-12-14T18:24:35Z, so this is its UTC date. `<piece>` reads `strings-g-n1-twin-on-release-v0-2`, once (r-03-bytes.log).

**5. The ceiling** (r-04-git.txt). Numstat B to H:
- KNOWN-LIMITATIONS.md 2/2
- MANUAL-WALKTHROUGH.md 1/1
- publish.rs 4/6
- PublishPanel.test.ts 5/0
- types.ts 4/6

These are the five named files and no other: +16 −15, 31 lines against 100. `diff --stat -- docs/` is empty, so ADR-024 is untouched.

**6. No merge of main** (r-04-git.txt).
- `merge-base origin/release/v0.2 H` is B, and origin/release/v0.2 is B.
- `rev-list --parents B..H` gives H (parent T) and T (parent B), and nothing else.
- `rev-list --merges` counts 0.

**7. Declared unchanged:** none changed. In publish.rs and types.ts only the doc lines and the literal change (whole-file reconstruction, r-03). `git diff --quiet` B..H is clean (rc 0, r-18-stream-rs.txt) over engine, kernel, protocol, renderer, `capabilities/`, commands.rs, PublishPanel.tsx, PublishDialog.tsx, workspace/ and docs. So `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `PublishPromptData`, `prepare_with_progress`, `prepare_with_query`, `execute_with_progress`, `ShellApproval`, `PublishDialog`, the echo's condition and `executeInStagedScope` are all unchanged.

**8. The places.** Every hunk in round.diff is a §2 place: the two literals, the two doc comments' first lines, item 8 and its comment, the G8 span, and the new test. The §2.5 recorded observations are unchanged:
- the two RECORDED MUTATION comments in publish.rs;
- export-view.mjs's Observed lines at 5b191110; the e2e folder is unchanged B..H.

**9. The tests and the mutation.**
- **The new test.** tests.diff adds only the new test, after the pin test, with B to T touching PublishPanel.test.ts alone. T..H leaves the test file unchanged (r-04).
  - Its comment, name and body equal main's PR 411 block, with the one replacement "as on main" to "as on release/v0.2 before this piece" (r-05-pr411-test.txt, r-06-comment-cmp.txt).
  - The §4.1 tests exist at H (r-23-test-names.txt).
- **Red first.** w-06-vitest-red.log, rc=1: 1 failed and 45 passed. The failure is the new test at PublishPanel.test.ts line 244 col 35, the `toBe`. The received value is the Old.
  - The run is at 19:17:56 local, before T was committed (18:24:34Z). The tree it ran was T's content: T adds only the test, and the received value is the base literal. See L4.
- **Green.** w-08-vitest-green.log, rc=0: 46 passed.
- **M-N1.**
  - w-13-mn1.mjs restores both literals only, and w-13-mn1.log has rc=0. Its before and after sha256 are identical.
  - w-14-mn1-vitest.log, rc=1: only the new test fails, at line 244 col 35. The other 45 pass, the pin test, U12 and the Current view test among them.
  - w-15 and w-16, rc=0: each host test of §4.1 has 1 passed.
  - M-N1 is as the form predicts. The worker report and PR body name the head commit id.
- **verify.** w-10-verify.log, rc=0: 123 files and 1571 tests passed.
- **Cargo.** w-11-cargo-test.log, rc=0: 80+0+2+0 = 82 passed, 0 failed.
- **Cite check.** w-12-verify-cites.log ends with the PASS line and holds no FAIL line, but has no rc line (finding 2). Its advisory split (r-21-advisory-split.txt) contradicts the worker report (finding 1).
- **verify-mutation.** No record calls a `verify-mutation` run an observation: grep finds no hit in the worker report, the commit messages or the PR body (r-22-pr-body.txt).

**10. The e2e README is out.** r-16-e2e-readme.txt and r-17-readme-lines.txt:
- The export-view entry's "each prompt's sentence is matched whole against the human's wording" is made more true.
- FILTERED' says `filter_scope` is null under the whole file, and that the sentence is carried only under the current view with a filter active. Both stay true.
- No sentence of the README is made untrue.

**11. CI.** r-19-pr-checks.txt, exit 0; run heads in r-20-run-heads.txt. Every run is on H, completed and success. Each check name ran twice, once on push and once on pull_request, unless noted:
- cargo fmt --check: pass, twice (push 49362960636, pull_request 49365953107)
- cfg boundary (PORTABILITY R2): pass, twice
- every commit is signed off: pass, pull_request only
- no profile path in the range: pass, pull_request only
- ported-notices: pass, twice
- tauri build (NSIS, build-only, no signing): pass, twice
- test · verify:plan · queue/site drift: pass, twice. Governance CI ran on the PR, run 49365953129, and its workflow has a verify:cites step (r-26-ci-cites.txt).
- typecheck · build · vitest · cargo test: pass, twice

None is running.

**12. Block-on-sight: none seen.** This covers items 1 to 14 as §8 amends them, with 13 read as any change to ADR-024. The order held by the filed times: the form at 820ac6ea, then the span check at 17:19:22Z, then the narrow read at 17:20 to 17:22Z, then T at 18:24:34Z.

**13. Posture.**
- (a) docs/09: changes nothing. Only the constant's display text and comments change. `ShellApproval`, the typed-phrase check, the grant and the audit are byte-unchanged in publish.rs.
- (b) ADR-019 and ADR-020: changes nothing. No data-plane code is touched (engine, kernel and protocol are unchanged).
- (c) the app's commands and `capabilities/`: changes nothing. commands.rs, lib.rs's command list and `capabilities/` are unchanged.

**14. Findings.**
1. **The worker report's cite-check sentence is untrue.**
   - **Place:** the worker report (`state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-worker-report.md`), the "Other heavy runs" list, its verify-cites bullet.
   - **What is wrong:** it says, in paraphrase, that the advice lines are about files under state/drafts and that none is in the five files. In fact, 50 of the 268 are under state/drafts. One names frontends/shell/MANUAL-WALKTHROUGH.md line 898, which is one of the five files; the line is unchanged since B, and the piece's G8 is line 340.
   - **Class:** Documentation. Must be fixed before the merge. Words only. Not the human's wording.
   - **Fix:** the filed report is append-only, so the correction goes into the PR body or the closing amendment.
   - **Replacement words:** "verify-cites: w-12-verify-cites.log, the PASS line, with 268 advisory loose references: 50 under state/drafts, 191 elsewhere under state, 21 under governance, 3 under docs and 3 under frontends; one names frontends/shell/MANUAL-WALKTHROUGH.md at line 898, unchanged from the base; none names a line the piece changes."
   - **Clause check:** 50, 191 (182+6+2+1), 21, 3 and 3 are from r-21. Line 898 has the same sha256 at B and H (r-10-verify-detail.txt). The piece's only walkthrough change is G8 (r-03 reconstruction).
2. **The cite check's exit code is not in its log.**
   - **Place:** the same report and the PR body, which say verify-cites "rc=0" or "exit 0".
   - **What is wrong:** w-12-verify-cites.log carries no rc line. Exit 0 is consistent with the log: at H, scripts/plan/verify-cites.mjs sets a failing exit only beside a FAIL line, and the log has none. It is not recorded, though, and form §9 asks for the exit code.
   - **Class:** Documentation. Must be fixed before the merge. Words only.
   - **Fix:** the closing amendment names Governance CI run 49365953129 (pull_request, at H, success; its workflow runs verify:cites) as the proof, beside the log's PASS line.

**Answered gap, not a finding.** ADR-024's "discharged verbatim" no longer describes the constant on the branch. Amendment 1 item 3 answers this, and it does not hold the piece.

**Leads (not findings):**
- **L1.** Item 8's Current view sentence and N1's B6 case have a variant. If a filter is applied after a dialog was prepared without one, the Export section shows N1 and that dialog does not. The execute is then refused by `checkScope` ("filter"), so no export runs. The dialog is a `div` with role="dialog" aria-modal="true", not an inert modal. I did not read App.tsx, so I cannot say whether the filter controls can be reached while it stands. The Old said "both show" as well. This goes to the docs lane.
- **L2.** The types.ts tail "shown BEFORE any host round-trip only", as ruled.
- **L3.** r-04-git.txt holds the commits' git-added sign-off lines verbatim, so it is not for filing as is.
- **L4.** The red-first run predates commit T by about 6.5 minutes. It ran on T's content, as item 9 shows.

## Files read
- **ref:** all twelve files and SIZES.txt.
- **w (worker's folder):** the folder listing; w-03-redtest.mjs, w-06, w-07-change.mjs, w-08, w-09-check.log, w-13-mn1.mjs, w-13-mn1.log, w-14, w-15, w-16, tests-commit.txt, m-05-hold.txt and m-09-hold.txt; parts of w-05, w-10, w-11 and w-12. Not read: texts/, w-02, w-09-check.mjs, commit-1.txt, commit-2.txt, the other m-* files.
- **At H, through git in D:/wt/twin-gn1:**
  - whole: publish.rs, types.ts, PublishPanel.test.ts, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md;
  - ranges: PublishPanel.tsx, PublishDialog.tsx, commands.rs, workspace/scope.ts, e2e/README.md;
  - grep only: lib.rs, engine/src/stream.rs, kernel/src/publish/mod.rs, e2e/export-view.mjs, scripts/plan/verify-cites.mjs, .github/workflows, package.json.
- **At B:** the same five changed files.
- **At origin/main:** PublishPanel.test.ts, its M-N1 block only.
- **GitHub, read only:** `gh pr checks 413`, `gh pr view 413`, and `gh run view` for ten runs.

## Paths needed and not given
- App.tsx, for L1. Not read.
- ADV-2026-12-12-08, for OPEN-5 (a). Taken from G-N1's form.

## Departures
- My r-02 command began with `cd /d/wt-data/twin-gn1-g1-1214/rv`, against the no-cd limit. It changed nothing.
- I made read-only calls beyond `gh pr checks 413`: `gh pr view` and `gh run view`. Their `-R` repository was taken from the worktree's origin URL. They ran from the Bash tool's default starting folder, and nothing in it was read.
- I read main's test text through `git -C D:/wt/twin-gn1 show origin/main:…`, not through the main checkout.
- The first line appends `<branch> @ <commit>` to the brief's format, as Round 25 item 2 requires.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-reviewer.md

No call was refused.
