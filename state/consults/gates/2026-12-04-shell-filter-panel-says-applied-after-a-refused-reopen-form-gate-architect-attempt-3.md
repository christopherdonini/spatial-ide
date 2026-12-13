# shell-filter-panel-says-applied-after-a-refused-reopen: the form gate, the architect, attempt 3 (PASS WITH NOTES)

*The architect's form gate on the full form (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), attempt 3, alone, on the places of the form's Amendment 4 (ADV-2026-12-04-07 items 5 and 6), read at main f216732a in a detached read checkout. Filed by the custodian from the architect's final message, below the rule, byte for byte with the two-space indent the harness adds removed (13642 bytes, sha256 5f8c060b2fd768fb488d7e5fee5dec5496c5f5836edf09eb73b4fdaec2f763d8). It was dispatched as logged at 2026-12-04T02:41:04Z, and its message was received before 2026-12-04T02:45:32Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:40:58.050Z to 2026-12-04T02:44:44.804Z, 42 on claude-opus-5-5; its calls: Read 26, Glob 4, Grep 20, SubagentHandback 1. The one call the script lists as naming the main checkout is its hand-back, whose text says it read nothing there; no read or search names it. ADV-2026-12-04-08 was ruled on its finding as the custodian quoted it, before this filing, and rules it. Nothing is changed or masked.*

---

PASS WITH NOTES, attempt 3. main @ f216732a0d8eef1d1b34c2545380fc71d1bef867, read in the detached read checkout D:/wt/read-1204a. The form's b1b9c9ce cites were read at this HEAD, as the brief allows.

No finding is Correctness or Evidence. I have one Documentation finding, F1-3. It is in ruled text (the fence of ADV-2026-12-04-07 item 2, carried as 9f), so I propose no words for it. It must be settled before the merge. Under ADV-2026-12-04-07 item 6, a place this attempt names goes to the advisor. Every pair 9a to 9e checks out, the 9f fence matches its ruling, and the bound is consistent. The design does not change.

## Check 1: the pairs 9a to 9e

Each pair is the place ADV-2026-12-04-07 item 1 names. I matched each Old and each New against its report with an anchored or fixed-text Grep: one hit in the report and one in Amendment 4.
- **9a:** the architect attempt-2 F1-2. Old and New are whole, quotes included. The reviewer's D-8 Old is a substring of it, so the ruling's "the architect's Old … holds the reviewer's" is true.
- **9b:** F2-2, whole. D-7's Old is a substring of it.
- **9c:** the reviewer's D-6 (a), whole.
- **9d:** the reviewer's D-6 (b), whole. The report wraps it in double backticks, and the inner text is identical.
- **9e:** the reviewer's D-9, whole.

Each Old stands once in the form before Amendment 4: in the header's Drafted-by line, §2.3's first bullet, §2.6's first bullet, §4's T-R6 row and §5's falsification first bullet. No Old appears in Amendments 1 to 3, so each one's second hit is Amendment 4's own copy.

Each New with its clauses checked against the code:
- **9a.** All three T-R6 cases are map requests in §1's sense: the first look (B1 or C1), an Apply's own request, and a card change's own request through `changeClauses` → `applyFilterWith`. Each clears the mark at its issued outcome (§2.5 (a) and (b)). True.
- **9b.** This is the exact negation of §1's claim (Amendment 3, 2a). The witnesses T-R1 to T-R3, T-R5 and E-REFUSED drive map requests only. True.
- **9c and 9d.** The §2.3 fence (Amendment 3, pair 3 New) equals ADV-2026-12-04-05 item 3's fence. Verbatim from that fence: "Saved with the project, not applied to the map: {predicate}". The ruling's own item 3 says it replaces ADV-2026-12-04-01 item 4's fence, so 9d's "which replaces" clause is true. Both are cited by id and item, with no line. True.
- **9e.** `FilterPanel.tsx`'s `appliedFilter` prop is the view's filter: App's `activeFilter = view.filter`, passed as `appliedFilter={activeFilter}`. The new prop is true while a mark stands (§2.2). By the code, every map request either:
  - carries `activeFilterRef.current`, which while the mark stands is the marked object (B1 to B5 and C1 to C4: `issueViewportQuery(null, null, activeFilterRef.current)`; `makeDebouncedViewportQuery` reads the ref at fire time; the recovery's `deps.getActiveFilter()`; the refill; `session.reissueUnrestricted(null, activeFilterRef.current)`). Its issued outcome clears the mark at the seam or the wrapper. Or
  - is an Apply's, Clear's or card change's own request, whose issued outcome reaches `applyFilter`'s `deps.commitActiveFilter`, then `commitFilterChange`, which clears the mark (§2.5 (b)).
  `handleAdmitted` clears the mark at each admission. So "no map request (§1) carrying it has been issued in this admission" holds while the prop is true. True.

None of 9a to 9e contradicts:
- the body (§1's claim and its second bullet, §2.2, §2.5, §4's asserts, §5's witnesses);
- a ruling (ADV-2026-12-04-01 item 4 as replaced by ADV-2026-12-04-05 item 3; ADV-2026-12-04-07 item 1);
- another New;
- Amendments 1 to 3. Amendment 3 item 3 already moved the string's source, and 9c and 9d now bring the in-place lines into line with it. Amendment 1 item 2's P6 row follows through Amendment 3 item 3.

No place fails check 1.

## Check 2: the bullet 9f

- **Byte match.** The form's 9f fence line and line 23 of the ADV-2026-12-04-07 file each match one anchored whole-line regex, with every metacharacter escaped: one hit in each file. Verbatim, as the ruling's fence: "- The comment above `activeFilterRef`'s declaration in `App.tsx` (that the ref is what every issue site reads, kept in sync by `commitActiveFilter`) is reworded, in comment lines alone, to what holds by the code: the map's issue sites (§2.4) read the ref; the Table tab's first scope and Colour by's wait for it read the view's filter; and the ref's writers are the three that the bullet above names."
- **Placement.** Amendment 4 item 2 and 9f's heading put it after the §2.6 bullet on the doc of `ApplyFilterDeps.getActiveFilter` (Amendment 3, 4b's second New bullet). That matches ADV-2026-12-04-07 item 2.

By the code at this HEAD:
- **Do the map's issue sites read `activeFilterRef`?** In App, yes:
  - B1: the `[admitted]` effect's first look;
  - B2: `makeDebouncedViewportQuery`, which reads `activeFilterRef.current` inside its closure;
  - B3, B4, C2 and C3: through `getActiveFilter: () => activeFilterRef.current` in `applyFilterWith` and in both `queryWithFilter` hooks' deps;
  - B5 and C4: the Colour by refill's `attempt`;
  - C1: the candidate first look.
  C5 does not read the ref. `candidateArmSession.ts`'s `handleViewportChange` calls `manager.onCameraChange(bbox, currentFilter)`. `currentFilter` is the session's own variable, written only in `reissueUnrestricted` (`currentFilter = filter`) from its latest call's argument, and that argument can be an Apply's new filter that never commits. C6 reads its caller's argument inside `issueUntiledQuery`. See F1-3.
- **Do the Table tab's first scope and Colour by's wait read the view's filter?** Yes.
  - `TableTab`'s effect calls `void source.start(viewFilter)`, and App passes `viewFilter={activeFilter}`.
  - `StylePanel`'s `applyColourBy` calls `waitForFirstScope(source, filter)`, App passes `filter={activeFilter}`, and `categoryCases.waitForFirstScope` calls `source.start(filter)`.
  - `activeFilter` is `view.filter`.
  True.
- **Are the ref's writers the three the bullet above names?** Yes. The bullet above (Amendment 3, 4b's New) names `handleAdmitted`, `commitFilterChange` and `handleReopened`. By the code, the assignments are:
  - `commitFilterChange`'s `activeFilterRef.current = filter`, which `commitActiveFilter` calls;
  - `handleAdmitted`'s `setActiveFilter` setter;
  - `handleReopened`'s two branches.
  There are no others. True.
- **Is the comment a comment-lines-alone region, and is anything declared beside it that the change would touch?** Yes, it is such a region. Above `const activeFilterRef = useRef<Filter | null>(null);` stands a block of `//` lines only. Before it is the `residencyStatus` `useState`. After it is `lastViewportBboxRef`'s own `//` comment and declaration. Rewording the block touches no code line. Nothing named as the mark is declared there yet. The ruling's "the mark is declared beside it" describes the build to come. If the worker declares the mark adjacent, that is new code in the same region. That is ADV-2026-12-04-02 item 1's "unless the build changes code there too" case, and the build gate reads both together (note N1).

## Check 3: the `reopen` bound

- **Amendment 2 item 1** gives `reopen` 20 minutes twice: @@BOUND-reopen, and the M1 run. It cites ADV-2026-12-04-03 as "its item 2". Amendment 4 item 3 says it replaces "ADV-2026-12-04-03 item 2 for `reopen` alone", which is the source that place carries, by the same id and item. So the replacement is stated, though Amendment 2 item 1 is not named as a form place. No contradiction stands, and I raise no finding.
- **Amendment 3 item 6** (the M1 run at 20 minutes) is named and replaced explicitly.
- **§10 item 4's @@BOUND-reopen** and **6d's "under @@BOUND-reopen"** resolve to 30 minutes through Amendment 4 item 3.
- **The default deadline.** `reopen.mjs`'s fail-loud deadline defaults to 1200000 ms (`SPATIAL_E2E_DEADLINE_MS`), which is 20 minutes. So Amendment 4 item 3's stated reason is true.
- **The focused run's bound is unchanged:** 6e's "the bound the advisor names" is 10 minutes (Amendment 3 item 6), and §10 item 2 and Amendment 2 item 2 give each mutation's focused vitest 10 minutes. Amendment 4 touches neither.

## Check 4: the claim, once more

With 9a and 9b in place, every line on the panel's "Applied" state agrees with "a map request (§1)" as the claim's unit:
- **§1:** the claim (2a) and its second bullet ("until such an outcome").
- **§4:**
  - T-R1 to T-R5 name only the first look, the recovery and the commits, all of them map requests.
  - T-R6's name (9a) now says "map request".
  - T-R6's asserts (Amendment 3, 6c) are map requests only.
- **§5:**
  - the prediction ("until the first look is issued") is about a map request;
  - the mirror (2b);
  - the falsification (9b).
- **§2.6** (9e).

No place that Amendment 4 touches or leaves standing contradicts the claim.

## Check 5: the constitution

Amendment 4's places are words, one comment-line region in `App.tsx`, and a run bound.
- docs/01: "never block the canvas" holds, since §9 still bars a timer and no request changes. Plain text holds, since the project file is untouched. Nothing touches CRS or the hot path.
- ADR-006: the change is still pure presentation, and nothing is recorded or saved.
- No new path is added (App.tsx is already in §7), so there is no class 9.
- No ADR, amendment, or decision for the human is needed.

## Check 6: the posture

Posture (a): changes nothing. Amendment 4 adds no network access, grant, export or publish capability, socket or origin handling, predicate-admission change or telemetry. Its places are test-name and form words, a comment-line rewording and a run bound. By the brief, nothing under docs/ differs since my attempt-2 read of docs/09.
Posture (b): changes nothing. No consumer is admitted, no ticket is minted, and no attach or origin path changes (ADR-019, ADR-020). Every request, its filter and its order stay as §2.8 and §9 declare.
Posture (c): changes nothing. Amendment 4 adds no `invoke`, no app command, and nothing under `src-tauri/` or `capabilities/`.

None of the three brings the piece to the human.

## Findings

**F1-3: Documentation; in ruled text (ADV-2026-12-04-07 item 2's fence, carried as 9f); words only; no words proposed.**
- **The clause.** "the map's issue sites (§2.4) read the ref" is inexact for C5 and C6, which §2.4 lists.
- **Evidence:**
  - In `candidateArmSession.ts`, `handleViewportChange` passes the session's own `currentFilter` to `onCameraChange`, not App's ref.
  - `currentFilter` is written only in `reissueUnrestricted`, from that call's filter argument. For an Apply's own primary request, that argument is the new filter before any commit.
  - So after the latest reissue carries a filter that never commits, tile requests carry a filter the ref does not hold. That is §1's left-out 7, "the candidate session's `currentFilter` divergence".
  - C6, inside `issueUntiledQuery`, reads its caller's argument.
  - B1 to B5 and C1 to C4 do read the ref, as check 2 shows.
- **Effect on the piece.** None on the design or the claim. C5 and C6 cannot run while a mark stands (§2.4), and the bullet's other two clauses are true.
- **Note for the build gate (not ruled words).** The comment's words are the worker's. To stay true by the code, they must not say that the candidate session's tile requests read the ref. One way is to say App's own issue sites read the ref, and the session's tile requests carry the filter of its latest reissue. Otherwise the build gate reads the comment as an untrue claim.

**N1 (note, not a finding).** The comment block above `activeFilterRef`'s declaration opens with a quoted design sentence from NEXT-CUT.md. Any rewording keeps that quotation byte for byte, or drops it; it never edits inside the quotation. If the mark's declaration lands in the same region, the build gate reads the comment and the declaration together (ADV-2026-12-04-02 item 1).

## Files read (all under D:/wt/read-1204a)

- governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md, whole.
- state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-07-…, whole; …-adv-2026-12-04-05-…, whole; …-adv-2026-12-04-03-…, whole.
- state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-architect-attempt-2.md and …-form-gate-reviewer-attempt-2.md, whole.
- state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md and state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-class-and-form-architect-proposal.md, Grep only (`currentFilter`).
- frontends/shell/src/App.tsx: `ApplyFilterDeps`, `applyFilter`, `makeDebouncedViewportQuery`, the `activeFilterRef` declaration and its comment, `commitFilterChange`, `commitActiveFilter`, `applyFilterWith`, `handleApplyFilter`, `handleAdmitted`, `handleReopened`, `issueViewportQuery`; Greps for `activeFilterRef`, `getActiveFilter`, `commitActiveFilter`, `activeFilter` and `filter={`.
- frontends/shell/src/filter/FilterPanel.tsx: `FilterPanelProps`' head.
- frontends/shell/src/style/StylePanel.tsx: `applyColourBy`.
- frontends/shell/src/residency/candidateArmSession.ts: `reissueUnrestricted`'s head; Grep for `currentFilter`.
- Grep only: frontends/shell/src (non-test) for `viewFilter`, `source.start` and `waitForFirstScope`; frontends/shell/e2e/reopen.mjs for its deadline.

No tool call was refused. I ran nothing, wrote no file, sent no message and used no git command. I read nothing under C:/dev/spatial-ide.
