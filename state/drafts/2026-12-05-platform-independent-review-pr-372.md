**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/INDEPENDENT-REVIEW-PR-372-2026-12-05.md` (13550 bytes, sha256 1fc2ad9eb97c6613483b472aa2fb7ebd90887a6b3a94499ea4c8d3340f461da5; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 3: session sesn_01RDW2eQZazNr7pHqo1TRroK, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 7.17, 746 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it, and the advisor is told; the size and sha256 above are of the file as received. It is a review of an open piece: by the human's item 6 and ADV-2026-12-05-31 item 2, the advisor reads it before that piece's merge check and rules what becomes a correction or a node. It is filed under state/drafts/, not state/consults/: of its 1 rooted path:line cites, 1 do not hold on main as written (1 into files absent from main, 0 past a file's end, by my script's count), cites into a branch's files; state/drafts/ is where such cites stay advisory, as for the 2026-11-11 filing `state/drafts/2026-11-11-platform-independent-review-pr-307.md`.*

---

# Independent review of open #372 (milestone 5, PR A), 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01RDW2eQZazNr7pHqo1TRroK) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$7.17 of a US$25.00 limit, 746 active seconds. The request is in `REQUESTS.md` (run 3). The report below the rule: 12550 bytes, sha256 4bed55b2e4990105240b21dbb0337257d1da0d185b18f0df6a34fccbf07d4052. It is a reading and a lead, not a gate and not a ruling.

---

**<owner>/spatial-ide, pull request #372, reviewed at 260d81f1a44a5060122ee2f843ff383988ff0c19 (the pull request's head is this commit), against the piece's base 6bc401267d2ea4532215397b79264869b4c83570.**

The piece moves the strip's five states into one condition store with one renderer, adds the Problems tab and the strip's count button, and adds two e2e suites.
No product Correctness finding; three Evidence findings on the two new e2e suites block in my reading. Nothing was built or run here: every finding is by reading.

## Correctness

None found in product code. What I traced is listed under "What I checked".

## Evidence

**E-1. C-E2 cannot FAIL under its own named mutation; it ends VOID.**
- Where: `frontends/shell/e2e/conditions.mjs:145`.
- What: the wait for session ended is `r.sessionEnded >= 1 && r.othersText !== null`. The form names the mutation "the session-ended raise ends the other conditions; {C-E1, C-E2}" (§4; Amendment 4's test table).
- Failing case: under that mutation the save notices go, the count button is absent, and `othersText` stays null. The wait runs out at 60 s and throws `Void`, so the run exits 2 with no FAIL line for the property. The check at `:147` ("S-3 reads 2") is never reached.
- ADV-2026-11-24-14 item 4 says a step that can pass or end VOID and never fail is not evidence. That ruling fixed step 4's wait only.
- No observation of this mutation for C-E1 or C-E2 is recorded beside the suites or in the form through Amendment 48. §4 says a mutation is observed by applying it and running its named set.
- Status: confirmed by reading; the mutation was not run.

**E-2. In both suites a VOID or fatal error outranks FAILs already recorded.**
- Where: `conditions.mjs:223-226`, `conditions-baseline.mjs:258-261`.
- What: `if (voided) … process.exit(2)` runs before the failed list is read. Both headers say "1 a check failed".
- Failing case: C-E1 under the same mutation records two FAILs at `conditions-baseline.mjs:175-176`. Then `page.click("button.attention-others")` at `:179` finds no button, Playwright's click times out with a non-`Void` error, and the catch at `:243` calls it "fatal". The run exits 2 and prints "VOID … not a PASS", with no "FAILED:" line.
- Status: the exit order is confirmed by reading. That the click throws rather than returns is Playwright's standard behaviour, suspected and not run.

**E-3. C-E1's "S-3 opened Problems" passes with a count button that does nothing.**
- Where: `conditions-baseline.mjs:147-149` and `:179-181`.
- What: step 2 opens Activity with Ctrl+J and clicks the Problems tab. Nothing closes Activity or changes the tab before step 4. So at `:179` the click changes nothing in the layout (`StudioLayout.tsx:311-314`), and `:180-181` read a tab that was already selected and rows that are always mounted.
- Failing case: remove the button's `onClick`; C-E1 still records PASS at `:181`.
- The walkthrough's row AF2 does close Activity before the click, so the operator step does not have this fault.
- Related, same class as E-1: under C-R3's mutation "select Console; {C-R3, C-E1, C-E2}" both suites end VOID at the wait (`conditions-baseline.mjs:180`, `conditions.mjs:152`). The `problemsSelected` term recorded at `:181` and `:153` is always true after that wait.
- C-E2 reads only the tab's `aria-selected` (`regionParts.tsx:58`), not whether `#region-activity` is shown. The README sentence "S-3 opens Activity on the Problems tab" is therefore supported for the tab only. The unit test C-R3 does read the region.
- Status: confirmed by reading.

## Documentation

**D-1. The built `Condition` type differs from §2.2 and no amendment records it.**
- Where: `conditions.ts:75-91`.
- What: there is no `lifecycle` member and `id` is `string`. §2.2 declares `lifecycle: {state, ends}` and a `condition-${number}` id; plan §9 says each condition "keeps its … lifecycle". The ends live on the route table (`CONDITION_ROUTES`, `routeEnds`). Behaviour is the same.
- Status: confirmed by reading.

**D-2. C-U1's named set {C-U1, C-U3} is not what was observed.**
- Where: `conditions.test.ts:44-45`.
- What: the comment records that C-U3 did not fail under C-U1's mutation. Since Amendment 4, `raise` never reads `replaced-by-owner`, so Amendment 2's reason for C-U3's shape no longer holds. No amendment through 48 records this as a wrong prediction.
- Status: confirmed by reading.

**D-3. §7 overruns are owed as class 8 in a closing amendment that is not yet on main.**

By §7's command the range is 2,458 added and 140 removed, within 3,094.

| File | Lines | §7 ceiling |
|---|---|---|
| `conditionsConstants.ts` | 26 | 20 |
| `package.json` | 2 | 1 |
| `App.conditions.test.tsx` | 562 | 480 |
| `conditions-baseline.mjs` | 265 | none |
| `App.lateResult.test.tsx` | 93 | none |
| `WorkingCanvas.wiring.test.tsx` | 51 | none |
| `limits.test.ts` | 19 | none |
| `App.test.ts` | 14 | none |
| `limits.ts` | 10 | none |
| `App.table.test.tsx` | 1 | none |

**D-4. Comments still name the removed states.**
- `refusal-contract-baseline.mjs:205` and `residency-harness.mjs:707` are recorded as owed by ADV-2026-11-24-08 item 3 (b).
- `App.test.ts:1279-1281` says "must not write viewportRefusal on EITHER arm" and is not in Amendment 35 item 8's three pairs.

## Notes

- **N-1.** Re-aimed tests 2 and 3 show "the older one is still first" only by implication: the newer refusal is an owner row of Problems and two conditions stand. `querySelector(".canvas-refusal .admission-refusal-code")` would match the viewport refusal in either place. Test 1 reads DOM-first directly.
- **N-2.** `App.tsx:1208-1209` passes no-ops for `setCanvasRefusal` and `setViewportRefusal` to `admitAndResetStaleUiState`. The cases at `App.test.ts:152-290` still assert those calls. They prove the helper; the app's clear of refusals is `opened` (C-U6, C-A3).
- **N-3.** The reducer accepts a `raise` on a route that declares `replaced-by-owner`, although Amendment 4 says such a route is "never raised by `raise`". Only App's two call sites and C-A7 hold that rule.
- **N-4.** `ConditionView.tsx:56-58`: a session-ended condition with `occurrences > 1` would show the latest display only, with no S-5 line. The latch makes it unreachable, and no test covers it.
- **N-5.** The four view-target raises and the viewport owner-clear are skipped when `viewTargetNow()` is null. By reading that is only before the first open's first render, and every such site runs after it.
- **N-6.** ProblemsTab shows S-4 before any dataset is open.

## Your four points

**(a) Existing tests changed.** No skip, no lengthened timeout and no dropped case in any changed file.

| Test | Before | After | Allowed by |
|---|---|---|---|
| `App.lateResult.test.tsx:862-869` (re-aimed 1) | first `.canvas-refusal` contains "B's own ceiling refusal" | S-3 clicked; that text in exactly one `.canvas-refusal`, inside `#activity-panel-problems`; first `.canvas-refusal` contains "ProducerFailed" | ADV-2026-11-23-37 item 3 |
| `App.lateResult.test.tsx:1117-1123` and `:1188-1194` (re-aimed 2 and 3) | first `.canvas-refusal` contains "ProducerFailed" | S-3 clicked; exactly one such element, inside Problems; the refusal code read is `engine.no_covering_bbox` | same; see N-1 |
| `App.lateResult.test.tsx:831`, `:861` | `onCanvasRefusal(handle, message)` | adds `"vertex-ceiling"` | same ruling, item 4 |
| `App.lateResult.test.tsx:666` | comment | reworded | ADV-2026-11-24-03 item 3 |
| `App.table.test.tsx:206` | tab list equals three tabs | equals four, with "Problems" | Amendment 9 item 2 |
| `App.test.ts:1273` | source matches `setViewportRefusal(formatRefusal(e.skpError));` | source matches the raise's `display: { kind: "refusal", … }` line | Amendment 9 item 2; ADV-2026-11-24-03 item 4 |
| `App.test.ts:1278` | source matches `…return; setViewportRefusal(null);` | source matches `…return;` then the `ownerClear` dispatch | same |
| `App.test.ts:335-369` | comments | reworded, no code line | Amendment 35 item 8 |
| `StudioLayout.test.tsx:35-37`, `:68`, `:202`, `:257` | old slot keys | new slot keys and `attentionOthers={0}` | setup only; file is in §2.6 |
| `WorkingCanvas.wiring.test.tsx:57-74`, `:99` | no `./limits` mock | pass-through mock unless armed | Amendment 4 N-1, by name |

- Conditions (a), (b), (d), (e) and (f) of the ruling are met by reading; (c) is met directly in test 1 and by implication in tests 2 and 3. The negative lines "nothing shown on B" are byte-identical.
- Those negative lines now pass with G-1 or G-2 removed, because the store also drops the raise. The comments record this, and the new test N8-G pins both guards through the scan state.
- The first `App.test.ts` pin now matches a line inside `if (!isSessionEndedRefusal(e) && target !== null)`. Like any source pin, it would still pass if that branch were dead.

**(b) The store's rules.** All match the form as amended, by reading `conditions.ts:138-205` and App's nine dispatch sites.
- A raise under another generation is dropped first (`:140`).
- A matching key adds an occurrence and keeps `first`.
- The cap holds 63 places for urgency 2 and 3, and urgency 1 is always kept.
- `replaceBatch` ends the route's conditions once, then raises in order; an empty batch clears.
- `opened` ends other generations and resets `notKept`.
- A late terminal or canvas refusal from file A is stopped three times: App's guard, the drop in `raise`, and `visibleFor`.
- A refused reopen dispatches nothing. A project reopen dispatches `opened` and then its notices, so they stay.
- A page reload keeps nothing: the store is `useReducer` state and nothing persists it.

**(c) Messages lost, doubled or misplaced.** I found none that the form does not declare. The visible changes are all by the form:
- A viewport refusal now stays listed beside session ended (Amendment 2, C-A1).
- A repeated refusal shows its text twice in one element, around the S-5 line (§2.3).
- Notices sit behind the count button when a refusal or session ended is on top.
- A raise past 63 is counted and not shown.
- A stale record or save report is dropped instead of overwriting a hidden state.

**(d) VOID lists and exit codes.**
- The headers and README at this head list every exit 2 the code has: the fixture, an app already on the port, every `throw new Void`, and a fatal error.
- These are wider than Amendment 12 item 4's words, through the words commit 84de1443 under Amendment 30 item 7.
- Step 4's bound is a FAIL with exit 1 in both suites, as Amendment 12 says.
- The departures are E-1 to E-3.
- 4caf319d to 260d81f1 changes one comment line in each suite and no code line.

## What I would run

- `npm run verify` in `frontends/shell` at 260d81f1, for the typecheck (C-U1's `@ts-expect-error`) and the unit suite.
- C-E1 and C-E2 once each under "the session-ended raise ends the other conditions", and once under "S-3 selects Console", to settle E-1 to E-3.
- C-E1 with the count button's `onClick` removed, for E-3.
- `refusal-contract-baseline.mjs` at this head, for the status read after Dismiss that ADV-2026-11-24-08 item 3 asks for.
- The recorded mutations again, M12-2 and M12-3 first.

## What I checked

- The form whole for PR A, last amendment first. I skimmed only Amendment 1's hash list and did not read Amendments 15 to 23, which are PR B's.
- Rulings read: ADV-2026-11-23-17, -30, -37; ADV-2026-11-24-03, -04, -06, -08, -09, -14, -16.
- All 27 changed files, and the other side of each interface: `AdmissionPanel`, the layout's `apply`, the tab list, `saveProject`'s notices.
- §8 item by item: no file outside the amended scope, no lockfile change, no display text read in `conditions/`, no raise that ends an urgency 1 or 2 condition, one owner element per condition, no remedy added, every export has a product caller.
- The strings S-1, S-3 to S-6 and S-10, and the limitation items 77 to 79, against ADV-2026-11-23-30 by eye.
- §2.1's declared-unchanged list.
- Amendments 9 and 12 landed on main before their code, by commit dates.

## Gaps

- **Rulings not read:** ADV-2026-11-24-07 (its file printed empty here), and the bodies of ADV-2026-11-29-13, -18, -19, -24 and ADV-2026-11-30-03, -15. For those I relied on the amendments that carry them.
- **Not checked:**
  - span hashes and verbatim quotes;
  - the sign-off lines;
  - the eleven existing e2e suites, beyond a grep of their strip reads;
  - Part AF's clauses that rest on the fixture or the watcher.
- **Not opened:** anything under `state/consults/gates/`, as instructed.
