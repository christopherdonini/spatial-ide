**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/INDEPENDENT-REVIEW-MILESTONE-5-PR-B-2026-12-06.md` (12956 bytes, sha256 2e4270decfd4bbfd7c0f655c977f960096c9c1a2a2a86d965684d9a491fdd93b; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 5: session sesn_015TZrpqQmYtahZpsNPFVbLq, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 5.50, 623 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it; the size and sha256 above are of the file as received. It is a review of open pieces. The advisor has read it whole (ADV-2026-12-06-09, item 4): each finding becomes a correction only after one confirming read by this project's reviewer, reading only, and the advisor's ruling on that read. It is filed under state/drafts/, not state/consults/: of its 4 rooted path:line cites, 4 do not hold on main as written (3 into files absent from main, 1 past a file's end, by my script's count), cites into a branch's or the release's files; state/drafts/ is where such cites stay advisory.*

---

# Independent review of milestone 5 PR B, 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_015TZrpqQmYtahZpsNPFVbLq) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$5.50 of a US$9.00 limit, 623 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 5). The report below the rule: 11927 bytes, sha256 31174ffe25f31a361f8b5fd18a711d933ec2c98c8ca69bd0948b6b48978113f4. It is a reading and a lead, not a gate and not a ruling.

---

<owner>/spatial-ide — no pull request; branch `cut/shell-migration-milestone-5-pr-b` @ c903e6b359c9877d22825530daf95a15ab8babc3 (merge of 2aa41daf and 260d81f1); piece base d6c2daf6, the form's count base after the merge 260d81f1.

The piece adds a Jobs tab (scan row and export rows, each with a Cancel) and orders urgency-3 notices by route. No Correctness finding; the findings are five Evidence (four in `jobs.mjs` and `App.jobs.test.tsx`, one in `conditions.test.ts`), then Documentation and Notes.

Everything below is by reading. Nothing was built or run; the only commands were git, grep and one byte-compare script.

## Correctness

None found.

## Evidence

**E-1. `frontends/shell/e2e/jobs.mjs:117`, `:140-141`, `:102` with `:179` — a Jobs row or tab that never appears ends the run VOID (exit 2), never FAIL.** Confirmed by reading.
- This is the first of the three shapes, in residual form. The named mutations are not masked (Amendment 48 item 5 records that each fails its member); what cannot fail is the "row stands" property of J-E1 and J-E2.
- `:117` waits on `scanRow !== null && filterCancel` in one predicate and throws `Void` on timeout. Failing case: `jobsFrom` never lists the scan while `button.filter-cancel` stands. The run exits 2, and the last reading will usually show both gone, so it reads as "the scan ended first".
- `:140-141`: a missing export row becomes `Void("…the prepare was too quick to cancel")`. The script holds `settled` but never checks whether the prepare had ended. Failing case: the `setExportJobs` line at `App.tsx:1306` is dropped; the prepare is still pending, no row shows, exit 2.
- `:102`: with no `#activity-tab-jobs`, `page.click` throws a Playwright timeout, which is not a `Void`; `:179` turns any such error into `voided`, exit 2. Amendment 2 gives "the Jobs tab is absent" as J-E1's red-before reason; against that tree the suite is VOID, not red.
- `:119-121` and `:143-145` turn any click failure into "the row was gone before the click". A button rendered disabled from the start would land there too.
- Independent witnesses exist: wait for `filterCancel` alone, then assert `scanRow` in the same read; and when the row is missing, check whether `settled` has resolved before choosing VOID.

**E-2. `jobs.mjs:122-123` — "the row and button.filter-cancel are gone" passes when the Cancel does nothing.** Confirmed by reading, and by the form's own record.
- This is the third shape. The 20 s wait is satisfied when the scan ends on its own.
- Amendment 48 item 5, M1 (Jobs Cancel not wired) records exactly this: the step passed, and the scan had ended by itself.
- Under J-E1's own mutation, only the status check at `:124-125` discriminates. `e2e/README.md:945` lists the row check as a check of the Cancel without that limit.

**E-3. `jobs.mjs:146-147` — J-E2's Cancel check passes if `run.cancel()` is never called.** Confirmed by reading.
- The check reads only S-11 and the re-offered Cancel. Failing case: `App.tsx:1306` mirrors `cancel: async () => false`, or `ExportRow` sets "not-cancelled" without calling anything; J-E2 is green.
- The suite attaches the Console (`:174`) but never reads a `binding_publish_cancel` row.
- Amendment 48 item 4 discloses the narrower point (a `false` answer is not told from a rejection). It does not disclose that "no call sent" also passes.
- §2.5 item 5 names J-E2 as the real-app proof of the `ExportRunReport` seam. For `cancel`, only J-A2 proves it, against a stand-in panel.

**E-4. `frontends/shell/src/App.jobs.test.tsx:314-328` (J-A2, second case) — the title says "in report order, and each leaves when its own run ends"; the body asserts only row counts 2, 1, 0.** Confirmed by reading.
- It still passes if `App.tsx:1316` removes the wrong job (`jobs.slice(0, -1)` in place of the filter by id). The surviving row would then hold the ended run's `cancel`, which is the "cancel sent for a job that has ended" case.
- It also passes if `:1306` prepends instead of appends.
- No other App-level test pins either. J-U1 pins order only inside `jobsFrom`.
- Clicking the surviving row's Cancel and asserting `two.cancels() === 1` and `one.cancels() === 0` would close both.

**E-5. `frontends/shell/src/conditions/conditions.test.ts:85` (C-U2b) — "urgency 2 is unchanged" is not pinned across routes.** Confirmed by reading.
- C-U2 (`:70`), C-U2b and C-U3 (`:108`) each put all their refusals on `stream-terminal`. C-U6 reads unordered.
- An `ordered` that applied "route raised most recently first" to every urgency (drop the two `urgency === 3` guards at `conditions.ts:223` and `:227`) would pass all three. In the product, a later `stream-terminal` refusal would then displace an older `canvas-ceiling` one from the strip, against ADV-2026-11-27-42 item 1.
- The code at this commit is right. The form's two named mutations are met; this third one is the nearest wrong implementation and is not covered.

## Documentation

**D-1. Amendment 48 does not carry what Amendment 20 item 3 sent to the closing amendment.** Confirmed in the form on origin/main. Missing:
- `jobsFrom`'s third parameter (`jobs.ts:41`; §2.4 shows two);
- 12f326aa's edit of J-A2's second test;
- C-U2b's second mutation also failing C-U3 and C-U7, against the named set {C-U2, C-U2b};
- how §4's first text check is read: `grep -E '%|ETA|remaining' src/jobs/` hits `JobsTab.test.tsx:122`, the test's own regex;
- §2.2's `ordered` sentence.

Each is named in Amendments 19 and 20, but none is classed or closed.

**D-2. 12f326aa removed `expect(q("#activity-panel-jobs .jobs-empty")).not.toBeNull()` from J-A2's second case.** The removal is confirmed; the reason is suspected.
- The test was written red at 0d38b74c and lost this assertion in the code commit.
- Likely reason: the first look is never ended in that case, so the scan row stands and S-7 cannot show (`hasOutstandingWork`, `candidateArmSession.ts:614`).
- No amendment says what was removed or why. S-7 returning after the last export leaves is now asserted only at component level (`JobsTab.test.tsx:91-93`).

**D-3. `frontends/shell/MANUAL-WALKTHROUGH.md:2073` and `:2093`** — the Part's heading and the result log's first sentence still say "PR A", while the Part now holds AF4, AF5 and PR B's strings.

**D-4. `conditions.ts:217`** — "the reopen notices of an earlier open": a notice of an earlier open cannot be in the list, because `opened` ends it. The notices meant are the current open's, raised before the save.

## Notes

- **N-1. Second shape (VOID outranking FAILs): not present.** `jobs.mjs:185` exits 2 only when every recorded check passed, else falls through to exit 1. The two early `process.exit(2)` calls come before any check. Amendment 48 item 1 says no run has reached the VOID-after-FAIL path.
- **N-2. `jobs.mjs:148`** — `await settled` has no bound, so a prepare that never ends hangs the suite. `:138` discards the prepare's outcome, so a hook that rejects at once reads as "too quick to cancel".
- **N-3. File A's job after file B is open.**
  - Scan: `admitAndResetStaleUiState` resets it, and `handleCancelScan` reads only refs, so a click acts on the scan now in flight or does nothing.
  - Export: after "Cancel the export and go on", A's row stands under B's map until A's `ended`. It reads "Export interactive map" and "Cancel", not "Cancelling" (item 82's source comment names this), with no file name.
  - Its Cancel still calls `publishCancel` with A's key or attempt id, so it cannot reach a run of B.
  - No test covers a row across an open.
- **N-4. Jobs Cancel against the existing controls: same calls.**
  - Scan: FilterPanel and Jobs both get `handleCancelScan` (`App.tsx:2409`, `:2690`). The moved block is identical to d6c2daf6 lines 2327-2396 apart from indentation.
  - Export: `report.cancel` is `publishCancel(prepareCancelKey(dataset))` for a prepare and `publishCancel(attemptId)` for an execute, the same calls as PublishPanel's and PublishDialog's buttons, with separate latches.
- **N-5. Cancel for an ended job.**
  - Scan: guarded by `isScanInFlight(scanStateRef.current)`.
  - Export: the row leaves at `ended`; a click in the gap before the re-render sends a cancel the host should answer `false`. I did not read the host.
  - The prepare key is per dataset, not per run. I found no UI path with two prepares standing on one dataset, but did not trace the Publish button's disabling.
  - Activity panels stay mounted (`StudioLayout.tsx:457-465`), so the row's latch survives a tab switch.
- **N-6. Urgency 3 by route** (`conditions.ts:220-227`) agrees with Amendment 16 item 3 and D-3's fixture.
  - Urgency 1 and 2 are untouched.
  - The three urgency-3 routes are those of §2.2's table.
  - A route's "raised most recently" is its largest `seq`. That holds because save and record notices re-mint through `replaceBatch` and reopen notices are raised once per open.
  - The strip and Problems both sort the same `visibleConditions`.
  - Items 77 to 79 make no ordering claim that the new order breaks.
- **N-7. Changed existing tests, before and after.**
  - `StudioLayout.test.tsx:371` (C-R3): the tab list was Console, Notices, Table, Problems; it now ends with Jobs. `NO_SLOTS` gains `activity.jobs`. Allowed by name, Amendment 15 item 5.
  - `App.table.test.tsx:204`: the same list gains Jobs. Same item.
  - `conditions.test.ts` and `App.conditions.test.tsx`: C-U2b and C-A8 added; no existing assertion changed.
  - Inside the piece: 5dbb45f7 turned J-A1's `toBeTruthy` into the relinquished-statement regex, a strengthening; D-2 above is the one removal.
- **N-8. The merge.**
  - Tip against 2aa41daf differs in exactly the five files 260d81f1 brings.
  - `conditions.mjs`, `conditions-baseline.mjs` and `App.test.ts` are identical to 260d81f1.
  - The README is 260d81f1's plus the 12-line Jobs section.
  - Walkthrough rows by hash: AF0, AF0a, AF1 and AF3 equal both sides; AF2 and AF3a equal 260d81f1; AF4, AF5 and AF6 equal 2aa41daf.
  - Tip against 260d81f1 names only PR B's 19 files. No hand-made line found.
- **N-9. Block-on-sight and declared-unchanged, item by item.**
  - Item 1: no file outside §2.6 as amended by 15 and 16.
  - Item 2: `package.json` gains one script line; no lockfile change.
  - Item 3: no display text is read in `conditions/`.
  - Item 7: the Jobs Cancels call only `handleCancelScan` and the report's `cancel`.
  - Item 8: no figure is shown beyond the owner's liveness text.
  - Item 9: every new export has a product caller.
  - Item 13: §7's command with base 260d81f1 gives 1,108, and `App.tsx` is 155 against 150, as recorded.
  - Item 14: items 81 to 83 and S-2, S-7, S-8, S-9 and S-11 are byte-equal to their rulings.
  - Declared unchanged: `handleExportRunning` and `answerOpenAsk` gain lines only; `FilterPanel.tsx`, `PublishPanel.tsx` and `PublishDialog.tsx` are untouched.
  - Items 4 to 6, 10 to 12 and 15 were not checked one by one; the diff showed nothing against them.

## What I would run, and why

- `npm run verify` at c903e6b3: the typed fixtures and every unchanged test under the new `ordered`.
- Vitest under three mutations, each expected green if E-4 and E-5 are right: the wrong-row removal at `App.tsx:1316`, a prepend at `:1306`, and route order for all urgencies in `ordered`.
- `jobs.mjs` under three mutations: Jobs removed from `ACTIVITY_TABS` (E-1 predicts exit 2), a scan never listed (exit 2), and a stub `cancel` in the mirror (E-3 predicts exit 0).
- One `jobs.mjs` run forced into a FAIL followed by a VOID, to see exit 1 on the path N-1 describes.

## Gaps

Not read:
- anything under `state/consults/gates/`;
- PR A's own changes;
- the Rust host (`binding_publish_cancel`, the destination hook's missing token, so H4's basis);
- `AUTONOMY.md` and `docs/`;
- ADV-2026-11-28-06 (superseded by -07) and ADV-2026-11-28-10;
- the form's Amendments 3 to 14 and 24 to 42 beyond their headings.
