VERDICT: PASS WITH NOTES — cut/strings-ac10-wording-5-the-attributes-line-on-main @ 9feffcc3d391b14e6c70d4434d5a15f8b3b27095. The bytes, the Scope, the test and the mutation record all hold. Three Documentation findings go to the advisor before any correction; none is Correctness or Evidence. comment clauses signed 16 of 17; sentence clauses signed 25 of 27; mutation record matches; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Read at 9feffcc3d391b14e6c70d4434d5a15f8b3b27095 in D:/wt/w5main, gate range bba829bd7ddbef24096cae7ae0bf5cf544b7a7db...9feffcc3d391b14e6c70d4434d5a15f8b3b27095 (BASE...HEAD).

Disclosure: my first byte-check command began with `cd /d/wt/w5main 2>/dev/null;`, which the brief forbids. The rest of that command only read files by full path, so its output does not depend on the working directory. I ran no cd after that.

## Check 1: the diff is the form's change

**Head, numstat and stats** (`git -C D:/wt/w5main rev-parse HEAD`; `git diff --numstat BASE...HEAD`; `git show --stat` of each commit). All exit 0.
- The head is 9feffcc3d391b14e6c70d4434d5a15f8b3b27095.
- Numstat, as printed:
  - `2	2	KNOWN-LIMITATIONS.md`
  - `3	1	frontends/shell/src/App.attributes.test.tsx`
  - `2	2	frontends/shell/src/App.tsx`
- That is three files and 12 changed lines, under the 30-line ceiling.
- 2106c03 changes those three files: 3 files changed, 7 insertions, 5 deletions.
- 9feffcc3 changes `frontends/shell/src/App.attributes.test.tsx` only: 1 insertion, 1 deletion.

**The full diff** (`git diff BASE...HEAD`, and `git show 9feffcc3 --format=`). Both exit 0. They show:
- App.tsx: the doc comment's first sentence and the value of `ATTRIBUTES_NOT_HELD_TEXT` change.
- The test: two RECORDED MUTATION comment lines are added. The assertion `toContain("not held")` becomes `toBe(<wording 5>)`.
- KNOWN-LIMITATIONS.md: lines 478 and 479 change.
- The second commit changes only test line 213. The "Expected failure: …" line becomes the "Observed at 2106c03d… " line, so it changes the comment's words only.

**Byte checks on App.tsx and the test** (one `node -e` that reads files). Exit 0. Output:
- wording 5, cut from the approved draft's item 1: `w5 bytes 133 sha 181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f`. This equals the form's figures.
- `App line 859: true`: the line is exactly the constant declaration around wording 5.
- `value===w5 true non-ascii in value false`: the value carries no mark.
- `w5 count App.tsx 1`, `w5 count test 1` and `toBe line present 1`: the test's exact match holds the same bytes.
- The clause cut from ADV-2026-12-16-04 item 4: `clause bytes 161 sha 110d85339229eb001d6b6e1e62d4bd543fb8f1812412b523bb249d37605c0f33 count App.tsx 1`.
- `first sentence contains clause after prefix true`: line 853 begins " * The status item … (milestone 4 PR A, section 2.2 (d)); the line's words hold on " followed by the clause and ": ".
- The two sentences cut from ADV-2026-12-16-04 item 1: `two sentences bytes 420 sha 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e`.

**KNOWN-LIMITATIONS against the form** (`git show BASE:KNOWN-LIMITATIONS.md`, exit 0; then one `node -e` comparing the form's nine fences with the head file and the base file, exit 0). Output:
- `fences 9`
- `oldLine 1638 2cdd9ef3…5d635b`; `newLine 2059 d1c64b35…44f700`; `oldEnd 459 79f41542…683caf`; `newEnd 2735 a6a68504…990b73`; `two 420 00ced8e8…6de8e`. All equal the form's figures.
- `lines head/base 623 623`
- `head 478===newLine true base 478===oldLine true`
- `head 479 endsWith newEnd true base 479 endsWith oldEnd true`
- `newLine count 1 newEnd count 1`
- `newLine===oldLine with two inserted true`: one space and the two sentences after "were not held."
- `reverted equals base true`: the head file, with 478 put back to Old and the New end put back to the Old end, equals BASE byte for byte.
- `lines differing 2`
- `comment line prefix unchanged true`
- `item numbers base true true`: no item moves.

**The New end against lead-data's draft** (`ls` of the draft, exit 0; then a `node -e`, exit 0).
- The draft has 5 fences. Its last fence is 2733 bytes and has one placeholder.
- The one differing span is `"<the advisor's ruling>"` in the draft and `"ADV-2026-12-16-04 item 1"` in the form, as ADV-2026-12-16-04 item 1 orders.

## Check 2: each clause of the doc comment, against the code at the head, by symbol

**Sentence 1** (App.tsx, the doc comment over `ATTRIBUTES_NOT_HELD_TEXT`):
1. "the status item for batches kept without attributes": **signed**. The item is the `.attributes-not-held` div in the `status.residency` slot. It is shown while `attributesNotHeld === admitted.dataset`.
2. "(milestone 4 PR A, section 2.2 (d))": **signed**. This is a record reference, unchanged from BASE.
3. The clause on whose wording the line holds: **signed**. It is byte-equal to ADV-2026-12-16-04 item 4. The value equals the approved draft's item 1, and item 51 now tells the case (check 1).
4. "it shows when the canvas has reported a batch kept without its attribute values": **signed**.
   - The `onAttributesNotHeld` prop handler in App calls `setAttributesNotHeld(admitted.dataset)`. The render shows the item while `attributesNotHeld === admitted.dataset`.
   - A batch that keeps its match column keeps one column's values. The doc comment on `withinAttributes` says that case is reported "all the same", so the clause holds as a summary.
5. "(`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch)": **signed**. In WorkingCanvas.tsx, `withinAttributes` runs `if (kept !== decoded) onAttributesNotHeldRef.current?.()`.
6. "for the dataset admitted": **signed**. The setter is guarded by `admitted.dataset === admittedDatasetRef.current`, and the render compares with `admitted.dataset`.
7. "and it does not say whether any feature on the map has lost its values": **not signed**. See finding D1.
   - The code half is true: nothing compares with the features the map holds.
   - But the item's words are wording 5, which says the app "could not keep attribute values for some features". The stop report found that untrue in exactly this case. The human's approved item 2 (paraphrase) accepts that the line can show when no feature has lost its values.
   - So the line does say it; in the accepted case it says so untruly. "Does not say whether" misstates that, and softens a gap the human accepted as a gap.

**Sentence 2:**
8. "the baseline arm, which only the dev-gated `setResidencyArm` switch selects": **signed**.
   - `DEFAULT_RESIDENCY_ARM` is `"candidate"` in residencyArm.ts.
   - The only product caller of `setResidencyArm` is the `registerE2eHook("setResidencyArm", …)` registration in App.tsx. It sits in an effect that starts `if (!isInstrumentedBuild()) return;`, and App.tsx's own RELEASE-0.1 item 7 comment confirms it.
9. "reports before its vertex-ceiling check": **signed**. In `pushBatch`, `withinAttributes(decodeBatch(…), residentRef.current.getBatches())` runs before `residentRef.current.addBatch(batch)`.

**Sentence 3:**
10. "`pushBatch` runs `withinAttributes`, which calls `onAttributesNotHeld`": **signed**.
11. "only then `residentRef.current.addBatch`, which can refuse the batch (`ResidentVertexCeilingExceeded`)": **signed**. residentSet.ts throws `ResidentVertexCeilingExceeded`, and `pushBatch` catches it and returns 0.

**Sentence 4:**
12. "So a batch that check then refuses can still set this item.": **signed**, by the order in 9 to 11.

**Sentence 5:**
13. "The candidate arm's `pushTileBatch` has no vertex-ceiling refusal": **signed**. `ingestTileBatch` in tileIngest.ts evicts and trims and never throws the ceiling.
14. "`withinAttributes` runs on the decoded batch before `ingestTileBatch` evicts, trims or deduplicates it": **signed**. In `pushTileBatch` it runs first. Then `ingestTileBatch` runs `tileSet.evictTile`, then `trimBatchToVertexBudget`, then `tileSet.addBatch`.
15. "a batch that the vertex budget then trims to nothing … can still set this item": **signed**.
    - `trimBatchToVertexBudget` keeps nothing when `remaining` is below the first feature's vertices.
    - `addBatch` then returns `accepted: null`.
16. "or whose every feature is already resident from another tile, can still set this item": **signed**. It is true, but narrower than the code: `addBatch` also drops the same tile's earlier delivery. This is an observation only; the form's Scope keeps this sentence unchanged.
17. "a batch is judged against the bytes held before that call's evictions": **signed**. `withinAttributes(…, tileResidentRef.current.getBatches())` runs before `ingestTileBatch`.

## Check 3: the two sentences and the New end, against the code at the head

**The two sentences:**
- S1 "The status bar can say this when no feature has lost its attribute values.": **signed**. The batch that first passes the limit can be one whose every row id is in `knownIds`, for example a tile's refetch, which the self-duplicate comment in `addBatch` names.
  - `withinAttributeCeiling` changes it, so `onAttributesNotHeld` runs and `setAttributesNotHeld` is set.
  - `addBatch` drops every row and answers `accepted: null`.
  - Every earlier batch was returned unchanged and keeps its whole block.
- S2 "A batch is measured against the limit with every feature it carries": **signed**. In decodeBatch.ts, `copyAttributes` builds `bytes` from `tableToIPC(table.select([...projection]))` over every row. `withinAttributeCeiling` adds `block.bytes` before any dedupe or trim.
- S3 "including features the map already has from an earlier batch": **signed**. `residentAttributeBytes(getBatches())` counts the held blocks, and the decoded block counts the duplicate rows again.
- S4 "and the map does not take those again": **not signed in full**. It holds for every id still in `knownIds` when `addBatch` runs. It fails in one sub-case; see finding D2.
- S5 "so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same": **signed**, by S1's path.
- S6 "and every feature on the map still has its values": **not signed in full**. It is the same sub-case as S4 (D2). Without an eviction in that push it is signed: nothing is taken, and every held batch kept its block.

**The New end:**
- E1 "the dev-only baseline arm reports a batch before the resident set's ceiling checks": **signed**.
- E2 "the candidate arm reports it before it evicts, trims or deduplicates": **signed**.
- E3 "judged against the bytes held before that push's evictions": **signed**.
- E4 "so a batch that is then refused or trimmed to nothing can still set the status item": **signed**.
- E5 "(App.tsx, the comment on ATTRIBUTES_NOT_HELD_TEXT)": **signed**. That comment exists and says so.
- E6 "the two sentences are the advisor's wording … ruled in ADV-2026-12-16-04 item 1 on lead-data's draft (path)": **signed**. ADV-04 item 1 calls them the advisor's on lead-data's draft, and the draft path exists at head.
- E7 "for the case the human accepted in approving ADV-2026-12-15-11 (… item 2; the approval …)": **signed**. Both paths exist, and item 2 is the accepted case.
- E8 "placed by ADV-2026-12-16-02 item 1 …": **signed**. The ruling's part A item 1 is the only item 1 in that file.
- E9 "in the candidate arm (DEFAULT_RESIDENCY_ARM …)": **signed**.
- E10 "pushTileBatch … calls withinAttributes on the decoded batch before ingestTileBatch, for every tile batch": **signed**.
- E11 "the untiled first look's under INITIAL_TILE_KEY included (the pushTileBatch call in candidateArmSession.ts)": **signed**. `ingestAndMaybeEstablishFrame(INITIAL_TILE_KEY, …)` reaches `canvas.pushTileBatch(tileKey, …)`.
- E12 "withinAttributes judges it by withinAttributeCeiling …, which adds the decoded block's bytes, every row's, to residentAttributeBytes of the batches the tile set holds and compares the sum with RESIDENT_ATTRIBUTE_MAX_BYTES": **signed**. `withinAttributes` computes `residentAttributeBytes(held)` and passes it in. `withinAttributeCeiling` tests `heldBytes + block.bytes <= RESIDENT_ATTRIBUTE_MAX_BYTES`.
- E13 "a changed batch calls onAttributesNotHeld, which sets attributesNotHeld in App.tsx": **signed**.
- E14 "the status bar shows ATTRIBUTES_NOT_HELD_TEXT": **signed**.
- E15 "ingestTileBatch … hands the batch to TileResidentSet.addBatch": **signed**. It hands over `toAdmit`, after any eviction and trim.
- E16 "which drops every row whose id is in knownIds, the same tile's earlier delivery included": **signed**. The `knownIds.has(id)` test is unconditional, and the owner test only gates the suppressor bookkeeping.
- E17 "and answers accepted null when every row is dropped": **signed**.
- E18 "before the first batch that passes, withinAttributeCeiling has returned every batch unchanged": **signed**. A decoded block is never "not-held" or "match", so the early return or the within-limit test returns `batch`.
- E19 "keepMatchColumn in … values.ts, its only caller, has made no match block": **fact signed, words inverted**; see finding D3.
  - `git grep` shows `withinAttributeCeiling` (limits.ts) is the only caller of `keepMatchColumn`; no test calls it either.
  - As an appositive, "keepMatchColumn …, its only caller" reads as keepMatchColumn being withinAttributeCeiling's caller, which it is not.
- E20 "so every feature the map holds has its block": **signed**. Dedupe keeps the same block behind a row map, and a trim carries the block unchanged.
- E21 "The case is read from the code; it has not been observed.": **signed**. No test drives the case; the App test calls the prop directly.

**Answers to the brief's two questions:**
- **Can the line stand after a batch trimmed to nothing, or one whose every feature was already held?** Yes, both. `onAttributesNotHeld` fires in `withinAttributes` before `ingestTileBatch`, and nothing ever clears `attributesNotHeld` except a new `admitted.dataset`.
- **Do the comment's named symbols exist and do what it says?** Each exists, at the paths named, and does what it says (E10 to E20).

## Check 4: the RECORDED MUTATION against the worker's logs

**The worker's logs** (`ls -la D:/wt-data/w5main-build-1216/w`, exit 0; then `cat` of w-09-m1.log, w-09-m1-vitest.log, w-09-m1.mjs, w-10-record.mjs, w-12-tsc.log, w-13-vitest-all.log and w-06-checks-2.log, exit 0):
- w-09-m1.log: sha before = after = `4bc8b07e482521d7e34e29354783136b3984a98f0d4180c7c0061126ec0c2adc`, `vitest rc 1`.
- w-09-m1.mjs: the mutation replaces `ATTRIBUTES_NOT_HELD_TEXT = "Since this` with `…"Sinse this`. That is one character of the value, which is M-1 of the form.
- The vitest log has 1 failed and 2 passed, and points at `src/App.attributes.test.tsx:218:52`.
- w-13: `Test Files  141 passed (141)` and `Tests  1767 passed (1767)`.
- w-12-tsc.log: `rc=0`.

**The comment against the log** (`node -e` reading the log, the test and two `git show` blobs, exit 0). Output:
- `err lines 1 comment endsWith err true`: the error in comment line 213 is byte-equal to the log's single `AssertionError:` line.
- `comment names commit true`
- `log names line 218 true`
- `non-ascii in test file: U+2026,U+2026`
- `App.tsx@2106c03 sha 4bc8b07e…2adc`: this equals the sha in w-09-m1.log, so the mutation ran on 2106c03's App.tsx.
- `App.tsx same at both commits true`
- `base test ascii true`

**Order and line** (`git log --format="%H %P %cI" -3 HEAD`, exit 0, and `git show 2106c03:…test.tsx | sed -n 210,222p`, exit 0):
- 2106c03 was committed at 13:17:42+01:00, and the vitest run started at 13:17:54. Line 218 at 2106c03 is the `toBe` assertion.
- The comment names 2106c03d16945511b6ede1c39c1dbbc5d60eb672, the exact-match assertion and the error, all byte-copied from the log. It names M-1.

**The comment's shape.** It matches. This file's other RECORDED MUTATION comment (PA-R2) has the shape: RECORDED MUTATION for "<test>", then the mutation, then the failure (paraphrase). The new comment keeps that shape, with "Observed at <commit>:" in place of "Expected failure:", as Amendment 1 orders.
- App.colour.test.tsx's observed records also end "Reverted after observing."; this one does not. Amendment 1 does not ask for it, and the restore is proven by the equal sha.

**U+2026.** Not a finding.
- It is vitest's own truncation inside its error line, copied byte for byte by w-10-record.mjs. It is not an elision by the worker.
- App.colour.test.tsx already holds the same character in a copied vitest error (`git grep -F "…"` lists it among ten test files).

## Check 5: row AC12 and "Before AC1"

My reading, from MANUAL-WALKTHROUGH.md row AC12 and the "Before AC1" paragraph (grep, exit 0):
- AC12's title sentence and its step "wait until the status bar says that some features' attributes were not held" (paraphrase): **true** with wording 5. They are reported speech, not a quoted string. Wording 5 says the app could not keep attribute values for some features, which is the same fact.
  - An operator looking for the literal words "were not held" will not find them. That is a P6 or sight matter, not an untruth.
- The result "The status bar still says that some features' attributes were not held (KNOWN-LIMITATIONS item 51)": **true**, on the same reading. Nothing on the Colour by refill path clears `attributesNotHeld`.
- "Record what the status bar says besides": **true**. It is a prompt.
- "Before AC1" names only the file whose attribute data passes 268,435,456 bytes and item 51. It does not name the status bar's words: **true**.
- No sentence is untrue, so nothing goes to the advisor under ADV-2026-12-16-04 item 8.

## Check 6: the form's other lines

- **Scope:** three files, 12 of 30 lines.
- **No file outside the allowed paths** (`git diff --name-only BASE...HEAD | grep -c -E "^(state|governance|protocol|kernel|engine)/|src-tauri/|capabilities/|\.rs$|Cargo"`): prints `0`, exit 1, the code grep gives for no match.
- **Amendment 1:** the first commit made the whole change, with a RECORDED MUTATION comment naming M-1 and its predicted failure and no commit id (`git show 2106c03:…test.tsx | sed -n 210,222p`). The second commit changed that comment's words only.
- **Test:** its name and other steps are unchanged.
- **Claims the form allows:** the bytes support the status-line claim, and the test pins the words. Item 51 now carries the case in the advisor's words, subject to D2.
- **Claims the form forbids:** I found none of them in the diff. There is no run in the app (E21 says so), nothing of release/v0.2, and no figure beyond 268,435,456 and 256 MiB, which are unchanged.
- **Verify-mutation:** none. The worker applied M-1 directly and did not use verify-mutation.

## Check 7: posture

Posture (a) changes nothing: docs/09 covers grants, the loopback data-plane admission, predicate admission and telemetry, and the diff touches a status string, a test and one KNOWN-LIMITATIONS item. It touches no grant, socket, origin, CSP, log or network path.
Posture (b) changes nothing: there is no `protocol/`, `kernel/`, `engine/` or `src-tauri/` path, and no change to tickets (ADR-019) or origin admission (ADR-020).
Posture (c) changes nothing: there is no command, no `invoke` and no file under `capabilities/`.
Posture (d) reaches none: the diff has no `.rs` file and no `Cargo` file, so no crate's integration-test binary links anything it changes (ADV-2026-12-15-16 item 3).

## Findings

**Correctness:** none.

**Evidence:** none. The bytes are recomputed and match. The mutation record matches its log. The worker's whole-suite, tsc and build logs exist and read exit 0 or pass; I did not re-run them, as the brief says.

**Architecture:** none.

**Documentation (each must be fixed before the merge, and each goes to the advisor with its words before any correction, as the form says):**

**D1.** App.tsx, the doc comment on `ATTRIBUTES_NOT_HELD_TEXT`, sentence 1, clause 7: not signed (reason in check 2). These are the worker's words, not the human's, so under the wording-blocks rule the worker may apply mine without a re-gate, after the advisor has them. Proposed:
- Old, found once in App.tsx (`grep -c -F`, output 1, exit 0): `and it does not say whether any feature on the map has lost its values.`
- New: `and it can show when no feature on the map has lost its values.`
- The clause check of New: "it can show": the setter runs from `withinAttributes` whatever `addBatch` later keeps. "when no feature on the map has lost its values": S1's path, signed above. "can" claims only that the case exists.

**D2.** KNOWN-LIMITATIONS item 51, the two sentences, clauses S4 and S6. These are the advisor's words; I propose none.
- **The sub-case.** The first batch to pass the limit holds only features the map already has. But the same `pushTileBatch` call also passes `MAX_RESIDENT_VERTICES`, and `ingestTileBatch` evicts a tile outside the viewport that owns some of those features: one far from the view, holding a large feature that reaches into the incoming tile.
- **What happens.** In tileResidentSet.ts, `evictTile` deletes those ids from `knownIds`. `addBatch` then takes them from this batch, which `withinAttributeCeiling` has already marked not-held.
- **The result.** The map does take those features again (S4), now without values, so not every feature on the map has its values (S6). The status line is then true for them.
- **Grade.** Ordinary use can reach this with a large file. I grade it Documentation, not Correctness: the operator cannot observe the sentence's condition (which batch was the first to pass, and whether it held only features already held), and in this sub-case the line shown is true. The advisor may re-grade.
- **To record.** Neither "Not covered" text names this sub-case: not the item 51 comment, and not App.tsx's. It needs naming in the item's source comment at least.

**D3.** KNOWN-LIMITATIONS item 51's comment, the New end, E19. "keepMatchColumn in frontends/shell/src/attributes/values.ts, its only caller" (paraphrase of the position) reverses the relation: withinAttributeCeiling is keepMatchColumn's only caller. The fact is true and the words invert it. These are the advisor's ruled words (ADV-2026-12-16-04 item 1), so I propose none.

**Observations (no change asked):**
- Check 2, clause 16: "already resident from another tile" is narrower than `addBatch`, which also drops the same tile's earlier delivery. The form's Scope keeps that sentence, so changing it would need an amendment.
- The test comment's "line 218 of this file at that commit" is pinned to 2106c03, a commit the citing commit does not create. It is not a bare self-line.

## Files read (whole, or the part named)

- `governance/forms/frontends/AC10-WORDING-5-THE-ATTRIBUTES-LINE-ON-MAIN-PREREGISTRATION.md`, whole, Amendment 1 included.
- `state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md`, whole.
- `state/consults/2026-12-15-advisor-draft-adv-2026-12-15-11-for-the-humans-approval-ac10-wording-5-goes-in-as-typed-the-one-case-into-known-limitations.md`, whole.
- `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-04-wording-5-two-sentences-into-item-51-the-trimmed-batch-not-a-second-case-the-five-line-form-now.md`, whole.
- `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-02-wording-5-a-piece-of-its-own-after-pr-422-the-covering-value-fault-opens-now-its-probe-first.md`, whole.
- `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-16-…`: its title line and item 3 only, by grep.
- `state/drafts/2026-12-16-known-limitations-ac10-wording-5-accepted-case-on-main-lead-data-draft.md`: its fences only, by script.
- The worker report at 5ac15277b0c00c9d1f5811423a4def66fa2dd779, whole.
- `frontends/shell/src/App.tsx`: the doc comment and constant; the `attributesNotHeld` state; `admittedDatasetRef` and its doc comment; `handleAdmitted`'s start; the `setResidencyArm` hook registration; the `isInstrumentedBuild` sites and the RELEASE-0.1 item 7 comment; the `WorkingCanvas` props with `onAttributesNotHeld`; the `status.residency` render.
- `frontends/shell/src/canvas/WorkingCanvas.tsx`: the `onAttributesNotHeld` prop doc; `withinAttributes`; `pushBatch`; `pushTileBatch` up to its trace block.
- `frontends/shell/src/canvas/limits.ts`: `RESIDENT_ATTRIBUTE_MAX_BYTES` and its doc comment, `residentAttributeBytes`, `withinAttributeCeiling`.
- `frontends/shell/src/attributes/values.ts`: `readRow`, `keepMatchColumn`.
- `frontends/shell/src/canvas/decodeBatch.ts`: `copyAttributes`.
- `frontends/shell/src/canvas/tileResidentSet.ts`: `getBatches`, `addBatch`, `evictTile`.
- `frontends/shell/src/canvas/tileIngest.ts`: `ingestTileBatch`, `trimBatchToVertexBudget`.
- `frontends/shell/src/residency/residencyArm.ts`: `getResidencyArm` to `__resetResidencyArmForTests`.
- `frontends/shell/src/residency/candidateArmSession.ts`: grep lines for `INITIAL_TILE_KEY` and `pushTileBatch` only.
- `frontends/shell/src/App.attributes.test.tsx`: the RECORDED MUTATION comments and lines 210 to 222, at head and at 2106c03.
- `frontends/shell/src/App.colour.test.tsx`: its RECORDED MUTATION lines, by grep only.
- `KNOWN-LIMITATIONS.md`: lines 478 and 479 at head and at BASE, and the whole file by script for the line comparison.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: the Part's intro line, "Before AC1", rows AC6, AC10 and AC12, and the AC12 record line.
- `docs/09_Security_and_Privacy.md`, whole.
- `docs/adr/ADR-019-control-plane-admission-tickets.md`: Status to the end of Context.
- `docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md`: Status to the end of Context.
- `D:/wt-data/w5main-build-1216/w`: the listing; w-09-m1.log, w-09-m1-vitest.log, w-09-m1.mjs, w-10-record.mjs, w-12-tsc.log, w-13-vitest-all.log, w-06-checks-2.log.

REPORT PATH: state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-build-reviewer.md

No call was refused.
