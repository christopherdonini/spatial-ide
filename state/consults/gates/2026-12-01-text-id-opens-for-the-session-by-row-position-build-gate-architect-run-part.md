*Filed by the custodian: the hand-back of the architect's build gate of the node `text-id-opens-for-the-session-by-row-position`, its run part (the form `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`, Amendment 10 item 2; Amendment 23), at 00159bd8a3234a23e029347b43d466f43594ccd0, read in D:/wt/textid with main's records at c77184b9 in D:/wt/read-1201d. Its read part is `state/consults/gates/2026-11-27-text-id-opens-for-the-session-by-row-position-build-gate-architect-read-part.md`, with no verdict. The architect (claude-opus-5-5) was dispatched as logged at 2026-12-01T02:40:58Z, and its report was received before 2026-12-01T02:53:33Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T02:40:49Z to 2026-12-01T02:50:21Z, 125 on claude-opus-5-5; its calls: Grep 74, Read 66, Glob 14, SubagentHandback 1; none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 17880 bytes, sha256 691e9353e00b53e7daf9d6178db75e04440741bd1f0070faef6c28a6962321d2. Its words are the architect's.*

---

RUN PART: text-id at 00159bd8 (architect): BLOCK; corrections settle; series does not bear out: TEXTID' (a)'s no-candidate check and (d)'s no-declaration-form check cannot fail (E-R1); merge changes nothing; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 4 — cut/text-id-opens-for-the-session-by-row-position @ 00159bd8a3234a23e029347b43d466f43594ccd0

Where I read: the code in D:/wt/textid at 00159bd8 (no mutation was present in any file I read). The form, the rulings, the constitution and the reports were read at main c77184b9 in D:/wt/read-1201d. The series logs were read in D:/wt-data/textid/ts-1201. I ran nothing, and I had no shell, so I made no git diff of my own. Line numbers point into 00159bd8. Everything is paraphrase unless it is marked verbatim. Rulings are cited by id and item.

## 1. The corrections

**Each place against its ruling.** Every place carries its ruled words or its ruled change.
- **ADV-2026-11-27-22 item 1 (R-ENG):** the new second sentence is at `frontends/shell/src/project/reopenNotices.ts:106` (product string). Clause check: the kernel's reopen request carries the recorded `crs_assertion` and `identity` with the caller's `set_aside_file_id` (`kernel/src/project/mod.rs:822-831`, :918). R-ENG holds.
- **Item 2 (S-8):** at `reopenNotices.ts:108` (product string).
- **Item 3:** R-ENG's doc span is at `reopenNotices.ts:105` and S-8's doc span at :107 (comments). The AH7 span is at `MANUAL-WALKTHROUGH.md:2150` (walkthrough). Each New stands once.
- **Item 5:**
  - D1 is at `engine/src/error.rs:177-183` (doc), wrapped, with the ruled words.
  - The added sentence of `rowPositionOffer`'s doc is at `AdmissionPanel.tsx:222` (doc).
  - Clause check of D1: the offer condition is at `AdmissionPanel.tsx:224-231`; the kernel sends the declaration with the choice at `project/mod.rs:827-830`; a retry drops the choice at `AdmissionPanel.tsx:247-251`. Each clause holds.
- **Item 8:**
  - E-b is at `kernel/tests/text_id_set_aside_not_saved_or_published.rs:208` (test doc).
  - D-a, the nine fn docs, are at `engine/tests/text_id_set_aside_session_tier.rs:65,88,119,146,168,187,205,233` and `engine/tests/text_id_set_aside_scan_counts.rs:46`, with `engine/src/dataset.rs:2552` (test docs).
  - D-b is at `admitDataset.test.ts:179` (test comment).
  - D3 is in `SKP-V0.md`'s skp/0.16 entry (doc).
  - All are byte-equal to the reviewer's filed pairs and the ruled span.
- **Item 9 (E-c), test code:** `kernel/tests/publish_identity_tier.rs:304-369`.
  - The helper `open_set_aside` calls the real `Catalog::open_cancellable_setting_aside_file_id` (`kernel/src/lib.rs:242-249`, same signature).
  - The test covers R1 in the current-view scope (`scopes()[0]`), and R2 in both scopes with no destination, no staging folder and no audit record, as K-U1 at :246-302 does.
  - Together with K-6, which covers the whole-dataset scope, R1 now stands in both scopes.
- **ADV-2026-11-27-31 item 2 (`TEXTID'` (d)), test code:**
  - `openAnotherAndWaitForClose` is at `e2e/admission-remediation.mjs:220-259` and is called once at :692.
  - Its signal is a new `close_dataset` row at `ok` whose request is not among those read before the open. That is the signal `reopen.mjs:171-177` uses.
  - Its bound is `CLOSE_ROW_TIMEOUT_MS` (:199), and it fails by name at :249. The reopen at :693 is made once, with no retry.
  - Every assertion of §4's (d) row is still at :685-696.
  - README clause (d) is at `e2e/README.md:959`.
- **ADV-2026-11-27-32 item 5:** no correction range touches `e2e-test-surface.ts`, as the ruling's item 2 requires.

**The findings of my read part:**
- C1: sent elsewhere by ADV-2026-11-27-22 item 4 (class 2; PLAN node `text-id-reopen-with-a-recorded-declaration`). Its two ruled words landed (error.rs:177-183; AdmissionPanel.tsx:222). The condition left for the merge check is that the C1 piece is ready directly behind this one, or that a KNOWN-LIMITATIONS sentence is ruled first.
- R-ENG: settled (items 1 to 3, above).
- D1: settled (item 5).
- D2: ruled by item 7, two ranges added together. It is carried by the closing amendment, which is not written yet. Still owed there; see D-R3.
- D3: settled.
- E1: see §3 below.

## 2. §9 and §10 at 00159bd8

**§9, item by item:**
1. Code before the approval: holds (Amendments 7 and 8).
2. A path outside §7: `kernel/tests/publish_identity_tier.rs` is class 9 in Amendment 15, which by its title comes before 01206b20 and 2df8b4ae. I cannot check the commit order without a shell; the custodian's `git log` can. The merge's three files are inside §7. Holds, on the record.
3. A default of true: holds.
   - The defaults are `false` at `client.ts:90` and :176.
   - The only caller of `rowPositionOptions` is the click (`AdmissionPanel.tsx:729-733`).
   - E-1 (d)'s reopen with no choice was answered `engine.identity_unusable` in the real app (ts-34 session log line 849), which an `openProject` that defaulted to true would not give.
4. A byte of the choice in a project file, history or bundle: holds, and is now stronger.
   - K-4, K-5 and K-6 stand.
   - The new test at publish_identity_tier.rs:334-369 adds R1 and R2.
   - E-1 (d) read `project.spatial` from disk: `"identity": null` and no `set_aside` (admission-remediation.mjs:689-690; ts-31 line 15).
5. A declaration form on a reopen: holds by the code and by S-T4.
   - The form renders only when `formFamily === "identity"` (`AdmissionPanel.tsx:712-726`).
   - S-T4 asserts `formFamily` null at a reopen (`AdmissionPanel.test.ts:849-867`).
   - **E-1 does not observe it** (E-R1).
6. `identity` and the choice sent together by the shell: holds (`AdmissionPanel.tsx:200-210`, :234-237). The kernel's path is C1, as ruled.
7. A base holding the recovery offer's head: holds. 50a6b0f5 is the identity route's head (narrow read §1).
8. A red that is a compile error: ADV-2026-11-27-22 item 6 rules that it did not fire, class 2. That supersedes my read part's "not shown either way". M-25's red is an assertion failure in an app that ran every other step green (ts-39 line 15).
9. Lab-folder content: none. The fixture was made by the piece's generator (ts-15).
10. A number from the human's item 1: none is stated.
    - I read every added line of fc6d4b00..2df8b4ae and 2df8b4ae..b7a3dae6 at its place, and the merge's AdmissionPanel lines 272-276.
    - The merge's other two lines I read through the narrow read.
    - None states a count from that item. I state none here.

**§10 seams, each against its actual interface:**
- **Engine to kernel:** `Catalog::open_cancellable_setting_aside_file_id` (lib.rs:242-250) calls the engine function with its real shape. It is proven by K-1, K-2 and K-7, and now through the app: E-1 (a) shows S-3 and the engine's session statement after the choice (admission-remediation.mjs:658-662).
- **Kernel to wire:** the members and the code are unchanged since the read part. E-1 (a) observed `skp.filter_identity_alias_ambiguous` through the wire (:676-679).
- **Wire to shell:** `client.ts:85-100` and :171-186 always send the member. It is proven end to end by E-1 (a), (b) and (d).
- **Kernel project to engine (C2):** `project/mod.rs:822-831` and :918. Proven end to end by E-1 (d): the reopen with the choice opened with S-3 (`choose("(d)")`, :696).
- Every answer of my read part on the seams and guarantees still stands. The corrections changed no product code path: only reopenNotices.ts' two strings and comments.

## 3. The series

Read: the tester report; ts-31 (E-1), ts-39 (M-25), ts-37 (the diff), ts-34 (the session log) and ts-36 (the stop).

**E-1:** 13 of 13 PASS. `TEXTID'` ran to its end (ts-31 lines 15 and 32). The app was launched by the run, not attached (ts-31 line 40).

**`TEXTID'` against §4's E-1 rows:**
- **(a):**
  - The refusal is observed: `engine.identity_unusable` (:670-673; ts-34 line 673).
  - S-1 is offered with its label and clicked (:651-657).
  - The file opens, and the summary shows S-3 and the statement (:658-662).
  - Features draw (:663-665).
  - The filter is refused as `skp.filter_identity_alias_ambiguous` (:676-679).
  - **"No candidates" is not observed** (E-R1).
- **(b):** borne out (:702-706; ts-34 line 990).
- **(c):** borne out (:709-714).
- **(d):**
  - The save answered `asked`, and `project.spatial` holds identity null and no `set_aside` (:684-690).
  - The wait is the ADV-2026-11-27-31 item 2 wait (§1 above). It passed, and the reopen then reached the engine and was refused for `id` (:693-694; ts-34 line 849 `reopen-refused engine.identity_unusable`). It was not refused as open elsewhere.
  - The choice was offered and clicked, and the file opened with S-3 (:696).
  - **"Only S-1 offered", meaning no declaration form, is not observed** (E-R1).
- **ADV-2026-11-27-31 item 8:** its condition is met. The reopen was refused for `id` and offered the choice.

**§5:**
- The first prediction (red at a skeleton) is ruled class 2 by ADV-2026-11-27-22 item 6.
- The second prediction is borne out for M-25. ts-37 is the one-line mutation `{false && rowOffer !== null && (`. `TEXTID'` failed at (a), the choice not offered (ts-39 line 15), and every other step passed.
- That is where §4 (form line 211: no button) and the README's M-25 sentence put it. Strictly, the step's own doc comment (:627-636) names no mutation. Its (a) offer is simply the first thing that needs the button. This is a record nicety in Amendment 21 item 1, not a finding.

**What the series settles of my read part's E1:**
- (i) TEXTID' written, not run: settled, apart from E-R1.
- (ii) No test drives the C(c) owner line: settled by ruling. ADV-2026-11-27-22 item 10 has T-11 drive the code. The series does not read the owner line, and it was not asked to.
- (iii) The red at a skeleton: settled by ruling, ADV-2026-11-27-22 item 6.

**Things that change nothing in what the runs show:**
- **The warm-up:** attempt 1 ended at the attach wait with no step line, and the warm start ran no step. The retry launched its own app from the same clean tree at b7a3dae6 (tester report Step 1 and Step 11: HEAD and an empty porcelain).
- **The fixture:** it is the piece's own generator at the head (ts-15). Source and copy have the same sha256, and it is the file §3 names as File A. No other fixture in the folder changed (ts-46).
- **The tester's departure** (poll loops) ran nothing heavy and touched no run.
- **The M-25 run** launched a fresh app after E-1's app was stopped (ts-36; ts-39 line 40). E-1's own pass shows the mutation was not live during E-1.

**`verify-mutation` exit 1** (Amendment 16 item 3), read as a run of the mutation set, never an observation. This piece's three unnamed tests are:
- `client.test.ts:238`, the openProject half of T-1. Its property is also shown in the real app by E-1 (d), see §9 item 3.
- `fixtures.test.ts:99`, which reads the committed fixture files.
- The `#[ignore]`d generator.
None is a §4 row. No finding.

## 4. The merge

It changes nothing that the series shows for this head.
- By the narrow read, b7a3dae6..00159bd8 is the route's 50a6b0f5 only: three files and eleven comment, doc and walkthrough lines.
- I read `AdmissionPanel.tsx:267-279` myself. It is a JSDoc paragraph inside `openLivenessText`'s doc, with no code beside it changed.
- M-25's anchor line stands once, at :729.
- No Rust, fixture, generator or e2e file differs. E-1 and M-25 at b7a3dae6 stand for 00159bd8, and so does E-R1.

## 5. The posture (ADV-2026-11-29-06 item 2), for the whole piece

**(a) docs/09, read whole: changes nothing.**
- The piece adds no network access, grant or capability (docs/09:5, :21).
- The publish refusal is unchanged and now proven for the set-aside open in both scopes (publish_identity_tier.rs:334-369; K-6). `kernel/src/publish` is not in §7.
- It touches no credential path.
- The offer reads only the refusal's code and a column field equal to the literal `id`. Only a click sets the choice (AdmissionPanel.tsx:224-231, :729-733), so nothing derived from data acts by itself (docs/09:25).
- In predicate.rs the new arm (:1146-1213) is a refusal after parse. The statically linked `json_serialize_sql` admission (:490-504; docs/09:45-53) is not altered.
- On attribution and logging (docs/09:5): the open request carries the member (client.ts:92-99), and the Console shows the request text (ConsolePanel.tsx:147). The session history records no choice. That is ADR-016 Amendment 3 Decision 6, the human's accepted text, and opens were never audit-logged.

**(b) ADR-019 and ADR-020: changes nothing.**
- The wire change is control-plane SKP only (`commands.rs` members, by §2 item 8).
- No data-plane file, ticket, token or Origin path is in §7, the correction ranges or the merge.

**(c) What the page may call: changes nothing.**
- `capabilities/default.json` is in no range.
- No file under `src-tauri` names the choice (search: none).
- The shell sends the choice through the existing `open_dataset` and `open_project` calls (client.ts:92, :178). No command is added.

## 6. Verdict: BLOCK, on Evidence (E-R1). D-R1 to D-R3 are Documentation and must be fixed before the merge.

**E-R1. Evidence; changes test code, no product code; blocks.**
- **The defect:** `TEXTID'`'s two checks read a container that exists only in the admitted state, so they cannot fail in a refused state.
  - The selector at `admission-remediation.mjs:667` counts candidates under `.admission-declare-identity`.
  - That element renders only when `identityDeclarationOffer` is non-null, and that function returns null unless `state.kind === "admitted"` (`AdmissionPanel.tsx:187-195`, :648-658).
  - The refused-state form is `.identity-declaration-form`, rendered at `AdmissionPanel.tsx:712-726` (`IdentityDeclarationForm.tsx:40-41`, :55-75).
  - So the check at (a) (:674) and the check at (d) (:695) count zero in a refused state, whatever is rendered.
  - Verbatim, :667: `  const noCandidates = () => page.evaluate(() => document.querySelectorAll(".admission-declare-identity .identity-declaration-candidate").length);`
  - The suite's own DUPKEY' and BOTHNEEDED' detect the refused form with `.identity-declaration-form` (:732, :802).
- **Consequences:**
  - §4's E-1 (a) "no candidates" and (d) "only S-1 offered" were not observed.
  - README :959's "(a) … with no candidate listed" and "(d) … only the choice offered and no declaration form" claim more than the step checks. So does the tester's pass note.
  - The product property (§9 item 5) stands on S-T4 and the code, so this is not a Correctness defect.
- **The correction (test code):**
  - (a): after the refusal's form is shown, count `.identity-declaration-candidate` inside `.identity-declaration-form`.
  - (d): after the offer is shown, assert that no `.identity-declaration-form` is present.
  - Then one re-run of E-1 at the port.
  - Recommended, for the advisor to rule whether it is owed: one mutation run in which a reopen's refusal gets `formFamily` `"identity"`, showing the new (d) check red.
  - The README's (a) and (d) clauses are then true as written.
- The advisor may instead rule the claims reduced to what the step checks. That is not a wording block under AUTONOMY §31, because the assertions themselves are what is in fault.

**D-R1. Documentation; test comment, the worker's words; must fix; no code.** `admission-remediation.mjs:635`.
- The suite launches `npx tauri dev` (`e2e/lib.mjs:193`), and the step has no 180 s bound.
- Old (verbatim, once in the file): `This step is written to be run on the packaged build; the 180 s bounds are harness bounds, not durations.`
- New: `The suite launches the app through \`tauri dev\` unless it attaches to a running one, so the step runs on a dev build; the packaged build is the operator's Part. Its bounds are harness bounds, not durations.`
- Clause check:
  - lib.mjs:193 spawns `tauri dev`; `attachOrLaunch` attaches first.
  - The packaged build is in the form's §10 Operator Part.
  - The bounds in the step are harness bounds (:199, :652, :658, :684, :693).

**D-R2. Documentation; README, the worker's words; must fix; no code.** `e2e/README.md:963`.
- Old (verbatim, once in the file): `The unrun step is not an observation: M-25, the choice not rendered, is the step's own mutation and was not observed by the build.`
- New: `M-25, the choice not rendered, is the step's own mutation. The build did not run the step; the tester's series at b7a3dae6 ran it, and under M-25 the step failed at (a), the choice not offered (\`state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-at-b7a3dae6-tester-report.md\`).`
- Clause check: ts-39 line 15, and the tester report's M-25 section. If E-R1's re-run is made, the cite names that run's report instead.

**D-R3. Documentation (record); must fix before the merge; no code.**
- The class-9 path `kernel/tests/publish_identity_tier.rs` puts the closing count's files over §7's file ceiling of 84. By the records' file lists: 84 at ebf961d3, plus that new path.
- Amendment 9's class 8 covered lines only ("the files meet the ceiling"). The closing amendment records the file overrun as class 8, with §7 not edited (the Round 25 rule on full-form §7 overruns; ADV-2026-11-27-22 items 7 and 10). It also carries D2's two ranges.

No ADR is missing.

Files:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/e2e/README.md
- D:/wt/textid/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/textid/frontends/shell/src/admission/IdentityDeclarationForm.tsx
- D:/wt/textid/frontends/shell/src/project/reopenNotices.ts
- D:/wt/textid/engine/src/error.rs
- D:/wt/textid/kernel/tests/publish_identity_tier.rs
- D:/wt-data/textid/ts-1201/ts-31-admission-E1.log
- D:/wt-data/textid/ts-1201/ts-39-admission-M25.log
- D:/wt-data/textid/ts-1201/ts-34-session-session-1796084744.log
