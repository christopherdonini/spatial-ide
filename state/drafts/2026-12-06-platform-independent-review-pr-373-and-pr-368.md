**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/INDEPENDENT-REVIEW-PR-373-AND-PR-368-2026-12-06.md` (11858 bytes, sha256 f4356e7aa6a92cada8cd62910802f18d4da249526eaa6d1a2c3fd671e4f37ff7; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 6: session sesn_01BPM7P3BLgt6b7CnJgVHxFv, agent spatial-ide-indipendent-reviewer-agent (claude-fable-5-2, effort high), US$ 7.41, 807 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 7 the repository owner's account name is written `<owner>`, as this repository's records mask it; the size and sha256 above are of the file as received. It is a review of open pieces. The advisor has read it whole (ADV-2026-12-06-09, item 4): each finding becomes a correction only after one confirming read by this project's reviewer, reading only, and the advisor's ruling on that read. It is filed under state/drafts/, not state/consults/: of its 1 rooted path:line cites, 1 do not hold on main as written (1 into files absent from main, 0 past a file's end, by my script's count), cites into a branch's or the release's files; state/drafts/ is where such cites stay advisory.*

---

# Independent review of #373 (second save) and #368 (scale display), 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-indipendent-reviewer-agent` version 3, the agent's own system prompt) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01BPM7P3BLgt6b7CnJgVHxFv) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$7.41 of a US$10.00 limit, 807 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 6). The report below the rule: 10801 bytes, sha256 1cdb9a6f0baed663d4338a30af82d07e7f5c06ffdd27ef023bdb483dd4991a77. It is a reading and a lead, not a gate and not a ruling.

---

**<owner>/spatial-ide — PR #373 reviewed at 478d2222b947a9d73a23de238bc3d785ec96ce89 (the PR's head), base f64fac32f3c75da5b4ea57e5b38eee89b92ec22a; PR #368 reviewed at 56897cb477be31fed65a898a38dde8a3b3936de1 (the PR's head), base 530d7b0eff587cce7c71da26295c5dfa2602b63c.**

Nothing was built or run; every statement is from reading at those commits. #373 has one small Evidence finding and no Correctness finding; #368 has neither, and nothing else blocks.

## 1. PR #373 — a second save is announced

### Correctness
None found.

### Evidence
**E1. The session-ended root's key has no test.** `frontends/shell/src/conditions/ConditionView.tsx:13` says each returned root is keyed "on every route", and `:60` keys the session-ended root.
- CV-K1 (`ConditionView.test.tsx:183`) uses only stream-terminal and save-notice, both on the `:63` root. M-A1 as preregistered removes only that root's key.
- Failing case: delete `key={condition.id}` at `:60` alone, and CV-K1, A-A1 and E-A1 stay green.
- Confirmed by reading: `isConnected` appears in only those two tests, and the `.canvas-session-ended` assertions I found (by grep) are presence or text checks, none on element identity. The mutation was not run.
- Small: one session-ended pair in CV-K1, or narrowing the comment to what is tested, closes it. §1 of the form claims only the save's line, so I would not hold the piece for this alone.

### Documentation
None.

### Notes
- **The fault is still reachable when the save's line is not the strip's top.** `conditions.ts:216-218` sorts by urgency first, so any standing refusal or ended session of any age, or an earlier notice, holds the strip.
  - Case: open an over-ceiling file (the walkthrough's AF1), leave the refusal, and save twice. The second save changes nothing visible unless Problems is open: the count on the strip's "more in Problems" button is the same, and no alert-role element is inserted.
  - This is ruled out of scope (ADV-2026-11-26-25 item 6) and recorded in §9c. §1 and §9c say "older"; a newer refusal does the same, and so does a notice raised between two saves, which takes the top from the second save's line.
- **Second and third save, when the line is the top.** A new element (new condition id, key at `:63`) whose text differs only by `(HH:MM:SS)`. The batch's other lines are new elements with the same text.
- **Save clicked while a save is in flight.** Unchanged: `saveProject.ts:105` answers `null` and `App.tsx:2250` dispatches nothing. I found no test of that drop in `saveProject.test.ts` or `App.save.test.tsx`.
- **Failed save after a successful one.** By reading, the batch is replaced by "The project was not saved: … (time)" in a new element, and the earlier saved line and its time are gone. No test makes that sequence; SP-T2 is refused, refused, then a picker that throws.
- **Screen reader.** Only the strip's top carries `role="alert"`. At this tip a plain save answers two lines, and the second is a Problems row with no role. No test reads the accessibility tree, and the README says so.
- **Time.** `new Date()` at `saveProject.ts:49`, read at each return, local getters, fixed format. The test helper `lineAt` builds its expectation with the product's `saveTimeText`, so the format rests on `expectTimeOf` in SP-T1 and SP-T2 alone. On a UTC machine those cannot tell local getters from UTC ones, which the form states.
- **Condition store.** `replaceBatch` ends the route's conditions and raises each line with a new id and `occurrences` 1. Identity never reads the text, so the time creates no S-5 line.

### Changed tests

| Test | Before | After | Allowed by |
|---|---|---|---|
| `saveProject.test.ts:82-83, 112-113, 129-139, 150, 156, 168` | the answer equals the bare notice | equals notice + ` (` + `saveTimeText(AT)` + `)` at a set clock | §4's list |
| `App.save.test.tsx:205, 219` | bare notice | the same with the time | §4's list |
| C-A6, `App.conditions.test.tsx:490-518` | both saves show `[SAVED_NOTICE, MARK_WITHHELD_NOTICE]`, no occurrence line | the same with the timed line, both saves at one clock; the no-occurrence assertion at `:518` is kept | §4 |
| `e2e/conditions.mjs:137, 140` (step 1) | exact `SAVED_NOTICE` | prefix plus the pattern ` (dd:dd:dd)`, then the withheld notice | §4; Amendment 9 item 4 |
| `e2e/conditions.mjs:191` (step 3) | one notice equal to `SAVED_NOTICE` | two: the first equals step 1b's line and is a saved line, the second is the withheld notice | ADV-2026-11-27-20 item 1; Amendment 9 item 4 |

- No assertion is removed.
- C-A6 would still pass if the second save dispatched nothing. That was true before this change, and A-A1 now covers it.
- Step 1's pattern accepts any two-digit fields, such as `99:99:99` or a UTC time.
- E-A1's differs check passes on a refused second save; step 3's saved-line predicate catches it.
- The merge: I read the six hand-joined places against both parents and found no check dropped. E-A1's block hashes the same at 6ccd00d0, 38e9209d and 478d2222 (sha256 begins `bafadedc8a3576d7`).

### Block-on-sight and declared unchanged
The own diff touches nine files, all in §7's list or its records. `App.tsx`, `conditions.ts`, `ProblemsTab.tsx` and `StudioLayout.tsx` are untouched. The four first lines match ADV-2026-11-26-25 item 1 as built, and I found item 3's seven spans in AD1, AE2 and AF3a. No literal clock string is asserted, and no duration appears.

### What I would run
- vitest on the four changed test files at the tip, under `TZ=UTC` and under a non-UTC zone.
- M-A1 to M-A7 again, plus the `:60` mutation from E1.
- `node e2e/conditions.mjs` at the tip.
- By hand: two saves with a refusal standing, and Narrator on a second save.

## 2. PR #368 — the scale display

### Correctness
None found.

### Evidence
None new. The limits below are already recorded on main.

### Documentation
None.

### Notes
- **Units by CRS.** A bar shows only when the unit is `"metre"` (`scaleBar.ts:68`). Degree, other and unestablished show S-3 and no bar, so a degree file (EPSG:4326, or CRS84 if the engine classes it as degree or unestablished — the classifier was not read) shows no length. Covered by R-SC1 case (iv) and E-SCALE's D row on corpus file #8.
- **At which point of the view.** None: the bar depends on zoom alone, under an orthographic view, so it is uniform across the map. For a metre CRS it is projection metres, not ground distance. The label's "(CRS)", the title and limitation 80 say so (ruled, OPEN-2 (a)).
- **After a zoom.** The camera is written in three places (`WorkingCanvas.tsx:1448, 2176, 2414`). Each is followed in the same call by a report (`:1459`/`:1464`, `:2207`, `:2418`) that reaches the store through `showBox` (`App.tsx:2430-2431`), and the store notifies on every write. Confirmed by reading.
- **After a resize.** `onResize` (`:2124-2133`) writes no zoom, so the bar is unchanged, which is right for this view. No test resizes while the item shows.
- **After a device pixel ratio change.** The DOM does not change. Nothing automated compares the bar with the map at any ratio.
  - E-SCALE's zoom rows assert against the zoom the test set, and its wheel row against `scaleReading` at the zoom `currentView` returns, which is the value the item itself reads (`App.tsx:1010`).
  - The `devicePixelRatio` it records is read after E-FIT and E-FLOOR called `page.setViewportSize` (`layout.mjs:248, 283`). Their clear is sent on another CDP session with errors swallowed (`:264, :324`).
  - Amendment 20 item 2 already records that the recorded 1 may be emulated. Row AI5 is the only real check and its log is blank.
- **Rounding and the maximum.** The label is built from digits (`scaleBar.ts:43-46`). The width is the unrounded product, set inline, in a border-box so the end ticks lie inside it (`styles.css:190-196`). The maximum is by construction under 2.5 × 60. U-SB2 sweeps zoom −19 to 16; the two ends beyond that are checked for kind only.
- **Before any dataset and before the first fit.** The slot is null without a dataset (`App.tsx:2638`). Until the canvas reports, the store is null and the item renders nothing, for a degree file too (`regionParts.tsx:247-249`). A second open nulls the store (`App.tsx:1203`); the canvas is keyed by dataset, and a late report from the old one is dropped by the guard at `:2431`.
- **Suspected, not run: the S-3 line may not be visible.** It is a long sentence, shown for every degree dataset, last in a fixed-height wrapping status bar (`styles.css:159-171`). E-SCALE checks the item's rect only on bar rows (`layout.mjs:558-563`), not on the D or Z6 rows.
- **E-SCALE's side effects.** It leaves corpus file #8 open at the end of the suite, and the FIXTURES check hashes only the two original fixtures (`layout.mjs:612`).
- **Mutation records.** The RECORDED MUTATION comments (`scaleBar.test.ts:24, 45, 62, 78`; `App.scale.test.tsx:153`) carry the expected failure only. The observed failures and their commits are in main's Amendments 11, 17, 19 and 20, by reference to reports I did not read.

### Changed tests
- `StudioLayout.test.tsx:42` gains one `NO_SLOTS` key. That is setup; no assertion changes.
- `e2e/layout.mjs`: no existing step is edited; E-SCALE is added before FIXTURES.
- Weak spots in the new tests:
  - U-SB2 does not assert "smallest"; U-SB1 does, at seven points.
  - R-SC1's canvas is a stand-in whose `currentView` the test answers.
  - E-SCALE does not measure the map (see the pixel-ratio note).

### Block-on-sight and declared unchanged
- Under `canvas/` only the comment changed.
- App holds no subscription or zoom state.
- `ScaleItem` has no timer, await or `role="status"`.
- "ground" appears in a shown string only in S-2's negation.
- `e2e-test-surface.ts` and the eleventh file are recorded in Amendment 17.
- S-1 to S-4, item 80 and Part AI read as ADV-2026-11-27-28 and -29 give them.

### What I would run
- vitest on `scaleBar.test.ts`, `App.scale.test.tsx`, `StudioLayout.test.tsx` and `layoutBoundary.test.ts`, plus the typecheck.
- M1 to M6 again.
- `node e2e/layout.mjs` on a 125% or 150% display, reading `devicePixelRatio` before E-FIT as well as in E-SCALE.
- Row AI5 by hand.
- Corpus file #8 at 1366 × 768, comparing `.status-scale`'s rect with `.status-bar`'s.

## Gaps
I stopped near the cost guide. Not read:
- `governance/AUTONOMY.md` whole, and `docs/`.
- ADV-2026-11-23-19 from its item 3 on; and these rulings, taken only through the forms' amendments: ADV-2026-11-23-15, -23-24, -26-24, -27-08, -27-09, -27-18, -27-21, -27-23, -29-27, -29-28, -30-09, -30-10.
- The engine's unit classifier beyond a search.
- `layout.mjs`'s earlier steps beyond the lines cited.
- `App.lateResult.test.tsx`.
- Anything under `state/consults/gates/`, and the PRs' review comments, as instructed.
