# G-ST at 6046716c: the strings table for PR 406, the worker's report (41 places changed, all in G-ST's four strings; 0 differ from the form's New)

*Filed by the custodian. The report of the worker (Sonnet), G-ST's strings table for PR 406 at 6046716c, by ADV-2026-12-06-40 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`); by the facts script its first call was at 2026-12-12T17:23:43.275Z and its last at 2026-12-12T17:31:49.883Z, on claude-sonnet-5-5 alone, its calls Bash 56, Read 2, SubagentHandback 1; the 28 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T17:32:07Z (date -u, the hold note) and copied by a script, with one final newline added, from the copy the harness kept of it because it was too long to show in full; that copy has no harness indent (52826 bytes, sha256 af0cc29d81daaaf3900067ff9d552a382017025794c9bd61c510bb6022b403b9). Nothing is changed.*

*By ADV-2026-12-06-40 item 4: the strings as main has them and as the branch has them go to the advisor with the merge request. The custodian checked before filing that the worker's corrected build gives "check pass 32 fail 0 none 9" and 41 distinct places in its own log, and that its run named no file of the main checkout. The report is filed as it came.*

---

G-ST STRINGS TABLE AT 6046716c: places W changes 41 (W1 4, W2 3, C-1 24, C-2 12, other strings 0; L6 and M7 carry two strings each, so 43 string-place pairs); equal to the form's New 32 of 41 (the other 9 are comment lines or test names for which the form states no New; 0 are different); other user-facing lines 1

Everything is paraphrase except the texts inside code fences in table 2. Those are copied by script from the object store of D:/wt/read-1212ca, whole lines, verbatim. One script substitution only: a colon between a file name and a digit (a cite) is written [colon] (4 occurrences, all in the M16 row). Evidence folder: D:/wt-data/gst-strings-1212/w. Nothing outside it was written. No git command that writes was run.

COMMITS (by script and git). MAIN a2f7d456e036f4883ff1444659be1bd97fd01915, W 6046716c3f314d7b57c86552548af1d21ec41e54, BASE (merge base) 4ce2f3462992ca56ce3f44141eb2483444076cdd. cat-file -e exited 0 for both. W has 3 commits over BASE: 94df061e, 0d6e07c4, 6046716c. The diff BASE to W is 11 files, 62 removed and 63 added lines, in 42 hunks (w-01-diffstat.txt, w-02-diff-full.txt, w-09-hunks.out).

TABLE 1, the places at MAIN (evidence: w-03-extract.mjs wrote w-04-strings.json, 69 rows; w-05-place.mjs wrote w-06-places.json and w-06-places.txt; w-18-table1.md has the per-row table)
- Method as in the PR 370 table (its scripts copied with MAIN, W and BASE changed): git grep -n -F of fragments copied by script from the sources, at MAIN. 66 of 69 rows placed. Not placed: AC10-4, AC10-6, ST-project(extra). The place set of every one of the 69 rows is the same as PR 370's table (w-18-table1.out: "same set as PR 370: 69 of 69"); main's product files did not change in between.
- G-ST rows at MAIN, by that method: W1 4 places, W2 3, C-1 32, C-2 15 (C-1 and C-2 count generously: a fragment common to old and new).
- Places of G-ST by the form (paraphrase): residencyStatus.ts (4 strings, two constants and two returns, plus comments), the walkthrough rows K2, K3, L6, L1, M7, M15, M16 (form section 2.6), KNOWN-LIMITATIONS item 7 and its comment (section 2.5), the three suites' patterns (section 2.7: layout.mjs, regression.mjs, open-fills-fit-view.mjs), and the test files of the form's section 4.1 table. No walkthrough row quotes W1 or W2 (form).
- Every string of ADV-2026-12-06-14 other than G-ST: no place of any is changed by W (w-07-touch.out: tally {"not-touched":185,"W-touches":40}; the 40 are all of W1, W2, C-1, C-2). G-V (the 20 marked strings, on main): 0 changed.
- Source check by script (w-17, w-13-build2.out): the form's New for C-1, C-2, W1 and W2 equals the New of the approved sources (ADV-2026-12-06-08 items 2 and 3; the human's lines W1 and W2 of the block iii filing) byte for byte: all four true.

TABLE 2, the places W changes, grouped by string (evidence: w-13-table2.json, w-13-table2-verbatim.md (unsubstituted), w-13-checks.out; this listing is w-19-report2.md). "fs" means frontends/shell. Check method (by script, w-13-build2.mjs): a literal or pattern is extracted from W's line and compared with the form's New (the form's text extracted by w-10-form.mjs from the form at W): literals with a count substituted (N=3, 42, 900, FEATURES, n) compare the form's New with that substitution; a walkthrough row K2, K3 or L6 is checked by taking MAIN's row, applying the form's section 2.6 spans (L6 also K2's first span, as the form says) and inserting the form's tag with the date 2026-12-12 once at the start of the Expected cell, and requiring W's row to equal that exactly; L1, M7, M15, M16 are checked as MAIN's row with the form's dated note (date 2026-12-12) inserted once and nothing else changed (the note sits before the row's final character: note plus one space); KNOWN-LIMITATIONS is W's lines 106 to 109 against the form's New fence. Per string: W1 4 places, 4 equal; W2 3, 3 equal; C-1 24, 16 equal and 8 comment places with no form New; C-2 12, 11 equal and 1 comment place with no form New. The 9 distinct no-New places are numbered [9], [11], [22], [23], [25], [27], [28], [29], [39]. Nine places were found by my cross-check (regex over the removed lines of the diff) and not by the PR 370 fragment method: [11], [25], [27], [29], [39] are those five (found by cross-check marked in each header); the rest were found by fragment.

#### W1

[1] fs/src/App.streamFailure.test.tsx, line 160 at MAIN, line 160 at W; strings W1; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
const W1 = "The data for the map failed to load. Open the file again to retry.";
````
W:
````text
const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
````

[2] fs/src/residency/candidateArmSession.refusal.test.ts, line 52 at MAIN, line 52 at W; strings W1; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
const W1 = "The data for the map failed to load. Open the file again to retry.";
````
W:
````text
const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
````

[3] fs/src/residency/residencyStatus.test.ts, line 586 at MAIN, line 586 at W; strings W1; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
  const W1 = "The data for the map failed to load. Open the file again to retry.";
````
W:
````text
  const W1 = "The map couldn’t load data from this file. Reopen the file to try again.";
````

[4] fs/src/residency/residencyStatus.ts, line 452 at MAIN, line 452 at W; strings W1; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The data for the map failed to load. Open the file again to retry.";
````
W:
````text
const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The map couldn’t load data from this file. Reopen the file to try again.";
````

#### W2

[5] fs/src/residency/candidateArmSession.refusal.test.ts, line 53 at MAIN, line 53 at W; strings W2; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
const W2 = "The data for this view failed to load. Pan or zoom to retry.";
````
W:
````text
const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";
````

[6] fs/src/residency/residencyStatus.test.ts, line 587 at MAIN, line 587 at W; strings W2; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
  const W2 = "The data for this view failed to load. Pan or zoom to retry.";
````
W:
````text
  const W2 = "The map couldn’t load data for this view. Pan or zoom to try again.";
````

[7] fs/src/residency/residencyStatus.ts, line 459 at MAIN, line 459 at W; strings W2; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
const FIRST_LOOK_FAILED_TEXT = "The data for this view failed to load. Pan or zoom to retry.";
````
W:
````text
const FIRST_LOOK_FAILED_TEXT = "The map couldn’t load data for this view. Pan or zoom to try again.";
````

#### C-1

[8] fs/e2e/layout.mjs, line 424 at MAIN, line 424 at W; strings C-1; found by fragment; EQUAL to the form's New (pattern)
MAIN:
````text
const WITHIN_BUDGET_PATTERN = /^Showing all \d+ features in view$/;
````
W:
````text
const WITHIN_BUDGET_PATTERN = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
````

[9] fs/e2e/open-fills-fit-view.mjs, line 68 at MAIN, line 68 at W; strings C-1; found by fragment; no form New (comment)
MAIN:
````text
// The residencyStatusText `candidate-within-budget` case (src/residency/residencyStatus.ts) returns `Showing all ${n} features in view` when not settled
````
W:
````text
// The residencyStatusText `candidate-within-budget` case (src/residency/residencyStatus.ts) returns `Showing all features in view. ${n} features loaded, including any outside the view.` when not settled
````

[10] fs/e2e/open-fills-fit-view.mjs, line 70 at MAIN, line 70 at W; strings C-1; found by fragment; EQUAL to the form's New (template with ${n})
MAIN:
````text
const WITHIN_BUDGET_TEMPLATE = (n) => `Showing all ${n} features in view`;
````
W:
````text
const WITHIN_BUDGET_TEMPLATE = (n) => `Showing all features in view. ${n} features loaded, including any outside the view.`;
````

[11] fs/e2e/regression.mjs, line 2007 to 2008 at MAIN, line 2007 to 2008 at W; strings C-1; found by cross-check; no form New (comment)
MAIN:
````text
 * `residencyStatusText` ("candidate-within-budget", `settled: "complete"`): `Showing all ${count}
 * features in view`. The count is whatever the filter admitted and is not asserted here -- the
````
W:
````text
 * `residencyStatusText` ("candidate-within-budget", `settled: "complete"`): `Showing all features in view. ${count}
 * features loaded, including any outside the view.`. The count is whatever the filter admitted and is not asserted here -- the
````

[12] fs/e2e/regression.mjs, line 2011 at MAIN, line 2011 at W; strings C-1; found by fragment; EQUAL to the form's New (pattern)
MAIN:
````text
const FIND_WITHIN_BUDGET_PATTERN = /^Showing all \d+ features in view$/;
````
W:
````text
const FIND_WITHIN_BUDGET_PATTERN = /^Showing all features in view\. \d+ features loaded, including any outside the view\.$/;
````
(The layout.mjs and regression.mjs patterns at W are byte-identical to each other and to the form's pattern fence: w-17-base-main.out.)

[13] fs/MANUAL-WALKTHROUGH.md, line 766 (row K3) at MAIN, line 766 at W; strings C-1; found by fragment; EQUAL to the form's New (row: spans replaced, tag inserted, tag once, preceded by 2 " | " separators, so at the Expected cell's start)
MAIN:
````text
| K3 | **[CORRECTED 2026-09-07 — MUST-FIX 6: unaffected in substance by the flip (K2's own pin, whether a no-op re-confirmation now or a real switch before), kept unchanged; noted here for completeness of this Part's own dated pass.]** Zoom in repeatedly (several notches, any direction) until the status text itself changes. | The text switches to (verbatim): *"Showing all `<N>` features in view"* — the whole-budget-adherent case. **Look at the status line's own background color across both K2 and this step — it has not changed** (same dark red, `.residency-status`, unconditional on which of the two texts is showing). **Judge — the tone question named for this Part:** does an alarm-red background on a state that is telling you everything rendered successfully ("Showing ALL N features") read as wrong or alarming — the same visual weight as K2's genuinely-partial state — or does the wording alone carry enough distinction that the shared color doesn't mislead? This was left open at P4 (out of that phase's scope) rather than silently resolved either way. |
````
W:
````text
| K3 | **[CORRECTED 2026-09-07 — MUST-FIX 6: unaffected in substance by the flip (K2's own pin, whether a no-op re-confirmation now or a real switch before), kept unchanged; noted here for completeness of this Part's own dated pass.]** Zoom in repeatedly (several notches, any direction) until the status text itself changes. | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** The text switches to (verbatim): *"Showing all features in view. `<N>` features loaded, including any outside the view."* — the whole-budget-adherent case. **Look at the status line's own background color across both K2 and this step — it has not changed** (same dark red, `.residency-status`, unconditional on which of the two texts is showing). **Judge — the tone question named for this Part:** does an alarm-red background on a state that is telling you everything rendered successfully ("Showing all features in view") read as wrong or alarming — the same visual weight as K2's genuinely-partial state — or does the wording alone carry enough distinction that the shared color doesn't mislead? This was left open at P4 (out of that phase's scope) rather than silently resolved either way. |
````

[14] fs/MANUAL-WALKTHROUGH.md, line 837 (row L1) at MAIN, line 837 at W; strings C-1; found by fragment; EQUAL to the form's New (row: dated note inserted, all else equal)
MAIN:
````text
| L1 | **Block A reference, not itself judged. [CORRECTED 2026-09-06 after the sitting's trace — the original expected the over-budget settled suffix; on this fixture under 1b the fit view is WITHIN budget.]** Arm candidate/fine per K2 (verify the arm and the level!), open `polygons-100k.parquet`, let it settle, then click **Zoom to layer** and let the whole fill run to quiescence WITHOUT touching Cancel. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** The open now asks for the tiles of its own view when the first look completes, so tiles arrive, and that fill settles with a status sentence, before you click anything. Zoom to layer then frames the strip and the tiles the open's fill loaded, which can be more than the strip view this row was sighted on. Whether that view's covering set fits the render budget, and so which sentence speaks at its settle, is for the next sitting to record. **As sighted before the change:** The button fits the rendered strip (see the fixture note above), whose covering set fits the render budget — 1b's P6b made the truncated first look evictable, which frees ~900k vertices (the sitting's own trace: `evictedTileKeys: 1`, resident 19,082 → 9,352). So: **no status line at all during the fill** (until a within-budget fill settles it sends no status (L5 below has the account) — entry 36's own "re-earn at settle" rule), tiles arriving three at a time in row-major order over tens of seconds to minutes with only the liveness indicator as a signal, then at settle *"Showing all `<N>` features in view"* — IF the covering set was not truncated (entry 43: a truncated within-budget settle is silent by design). The over-budget sentence and string 4 do not appear here at all; they belong to a zoomed-OUT view. **Form the felt reference:** how does a long, text-less fill read? |
````
W:
````text
| L1 | **Block A reference, not itself judged. [CORRECTED 2026-09-06 after the sitting's trace — the original expected the over-budget settled suffix; on this fixture under 1b the fit view is WITHIN budget.]** Arm candidate/fine per K2 (verify the arm and the level!), open `polygons-100k.parquet`, let it settle, then click **Zoom to layer** and let the whole fill run to quiescence WITHOUT touching Cancel. | **[CHANGED 2026-11-18 by open-first-look-fills-fit-view, by reading; not sighted since.]** The open now asks for the tiles of its own view when the first look completes, so tiles arrive, and that fill settles with a status sentence, before you click anything. Zoom to layer then frames the strip and the tiles the open's fill loaded, which can be more than the strip view this row was sighted on. Whether that view's covering set fits the render budget, and so which sentence speaks at its settle, is for the next sitting to record. **As sighted before the change:** The button fits the rendered strip (see the fixture note above), whose covering set fits the render budget — 1b's P6b made the truncated first look evictable, which frees ~900k vertices (the sitting's own trace: `evictedTileKeys: 1`, resident 19,082 → 9,352). So: **no status line at all during the fill** (until a within-budget fill settles it sends no status (L5 below has the account) — entry 36's own "re-earn at settle" rule), tiles arriving three at a time in row-major order over tens of seconds to minutes with only the liveness indicator as a signal, then at settle *"Showing all `<N>` features in view"* — IF the covering set was not truncated (entry 43: a truncated within-budget settle is silent by design). The over-budget sentence and string 4 do not appear here at all; they belong to a zoomed-OUT view. **Form the felt reference:** how does a long, text-less fill read? **Dated 2026-12-12:** on the build after piece `strings-g-st-status-line-words` the complete sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."*; the sighted history above keeps the old words. |
````

[15] fs/MANUAL-WALKTHROUGH.md, line 842 (row L6) at MAIN, line 842 at W; strings C-1 + C-2; found by fragment; EQUAL to the form's New (row: spans replaced, tag inserted once, at the Expected cell's start)
MAIN:
````text
| L6 | **[CORRECTED 2026-09-06.]** From L5's settled strip view (already within budget), zoom in several notches so the covering set is small enough not to truncate, and let it settle. **Then zoom OUT past the strip toward the whole layer and watch.** | Zoomed in: *"Showing all `<N>` features in view"* at settle — structurally gated on settled-complete (Item B: never while any covering stream is in flight or queued). **Judge:** does the claim arrive at a moment that feels *earned* — the fill visibly done — rather than optimistic? Zoomed out: the over-budget sentence *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* and, at settle, string 4's suffix. **Known finding, record don't chase (entry 44):** at this zoom the sitting observed tiles appearing for a moment and disappearing, one after another, ending with a single tile standing — ADR-028 Amendment 1's own reopen condition (partial in-viewport tiles evicted by the next admission). If you see it, describe it in your own words for the log. *(String 5, the failure-partial wording — "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." — is NOT reachable on demand without fault injection and is deliberately not staged here; it is ruled and unit-pinned. If it appears naturally at any point, record the step and judge it then.)* |
````
W:
````text
| L6 | **[CORRECTED 2026-09-06.]** From L5's settled strip view (already within budget), zoom in several notches so the covering set is small enough not to truncate, and let it settle. **Then zoom OUT past the strip toward the whole layer and watch.** | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** Zoomed in: *"Showing all features in view. `<N>` features loaded, including any outside the view."* at settle — structurally gated on settled-complete (Item B: never while any covering stream is in flight or queued). **Judge:** does the claim arrive at a moment that feels *earned* — the fill visibly done — rather than optimistic? Zoomed out: the over-budget sentence *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* and, at settle, string 4's suffix. **Known finding, record don't chase (entry 44):** at this zoom the sitting observed tiles appearing for a moment and disappearing, one after another, ending with a single tile standing — ADR-028 Amendment 1's own reopen condition (partial in-viewport tiles evicted by the next admission). If you see it, describe it in your own words for the log. *(String 5, the failure-partial wording — "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." — is NOT reachable on demand without fault injection and is deliberately not staged here; it is ruled and unit-pinned. If it appears naturally at any point, record the step and judge it then.)* |
````

[16] fs/MANUAL-WALKTHROUGH.md, line 903 (row M7) at MAIN, line 903 at W; strings C-1 + C-2; found by fragment; EQUAL to the form's New (row: dated note inserted, all else equal)
MAIN:
````text
| M7 | Residency on the flipped arm, at an over-budget zoom | Reopen with **`polygons-100k.parquet`** (Part K's own fixture, `target/fixtures/slice-budgets/`, regeneration command in Part K above), let it settle at its initial fit-to-extent view, then click **Zoom to layer**. Unlike Part K2, this Part sets nothing via DevTools first — a packaged build's own shipped default (`DEFAULT_TILE_GRID_LEVEL = "medium"`, `tileGridConstants.ts`; the tile-size *switch* stays dev-only, item 7's own design, so a packaged build cannot reach K2's scored `"fine"` level at all). Record whichever of the two shapes appears: **within budget**, *"Showing all `<N>` features in view"* (`residencyStatusText`, `"candidate-within-budget"`), or **over budget** (verbatim, `"candidate-over-budget"` branch), one of *"Showing `<N>` of ~`<M>` features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them."* or *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*. **Either is a pass for this step** — what matters is that **no red-bordered ceiling-refusal banner appears at all** (that shape, Part D's own, is reachable only via the dev-only arm switch, absent from a packaged build's UI): the shipped default is the declared-partial-view contract, never the baseline refusal. If the within-budget case appears, zoom out further, in ordinary mouse-wheel steps, until the over-budget sentence appears, and record it then. |
````
W:
````text
| M7 | Residency on the flipped arm, at an over-budget zoom | Reopen with **`polygons-100k.parquet`** (Part K's own fixture, `target/fixtures/slice-budgets/`, regeneration command in Part K above), let it settle at its initial fit-to-extent view, then click **Zoom to layer**. Unlike Part K2, this Part sets nothing via DevTools first — a packaged build's own shipped default (`DEFAULT_TILE_GRID_LEVEL = "medium"`, `tileGridConstants.ts`; the tile-size *switch* stays dev-only, item 7's own design, so a packaged build cannot reach K2's scored `"fine"` level at all). Record whichever of the two shapes appears: **within budget**, *"Showing all `<N>` features in view"* (`residencyStatusText`, `"candidate-within-budget"`), or **over budget** (verbatim, `"candidate-over-budget"` branch), one of *"Showing `<N>` of ~`<M>` features — areas farthest from view are not drawn, to stay within the render budget. Pan or zoom in to see them."* or *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*. **Either is a pass for this step** — what matters is that **no red-bordered ceiling-refusal banner appears at all** (that shape, Part D's own, is reachable only via the dev-only arm switch, absent from a packaged build's UI): the shipped default is the declared-partial-view contract, never the baseline refusal. If the within-budget case appears, zoom out further, in ordinary mouse-wheel steps, until the over-budget sentence appears, and record it then. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* and the over-budget sentence with no total reads *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*; the sentence with a total is unchanged. |
````

[17] fs/MANUAL-WALKTHROUGH.md, line 911 (row M15) at MAIN, line 911 at W; strings C-1; found by fragment; EQUAL to the form's New (row: dated note inserted, all else equal)
MAIN:
````text
| M15 (added 2026-09-13 by the release/0.1.0 fixes; DECISIONS-PENDING entries 84 and 87) | The residency status under a row filter | With M14's filter still applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** Entry 84 (fixed on RC2) makes a tile that returns no rows under the filter count as loaded; entry 87 (open at this writing) is a second cause of the same sentence — filtered per-tile queries dropped before any stream is issued — so on RC2 the settled-partial sentence (*"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*) may still appear here. If it does, that is entry 87's finding, not a regression of entry 84 (whose fix is pinned at the unit level); if the within-budget sentence (*"Showing all `<N>` features in view"*) appears instead, record that. Either outcome is recorded, not judged, by this row. |
````
W:
````text
| M15 (added 2026-09-13 by the release/0.1.0 fixes; DECISIONS-PENDING entries 84 and 87) | The residency status under a row filter | With M14's filter still applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** Entry 84 (fixed on RC2) makes a tile that returns no rows under the filter count as loaded; entry 87 (open at this writing) is a second cause of the same sentence — filtered per-tile queries dropped before any stream is issued — so on RC2 the settled-partial sentence (*"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*) may still appear here. If it does, that is entry 87's finding, not a regression of entry 84 (whose fix is pinned at the unit level); if the within-budget sentence (*"Showing all `<N>` features in view"*) appears instead, record that. Either outcome is recorded, not judged, by this row. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* |
````

[18] fs/MANUAL-WALKTHROUGH.md, line 912 (row M16) at MAIN, line 912 at W; strings C-1; found by fragment; EQUAL to the form's New (row: dated note inserted, all else equal)
MAIN:
````text
| M16 (added 2026-09-14 by rule 11; DECISIONS-PENDING entry 87. The promise this row discharges, verbatim — `frontends/shell/POLISH-87-88-89-PREREGISTRATION.md[colon]63`: *"one walkthrough row per entry (87: the settled sentence under a filter; 88: the hover through a zoom gesture; 89: the refusal's onset and the cursor), committed with blank result logs and queued into the next sitting bundle (AI_DEVELOPMENT rule 11)"*. That clause names **no Part** — see the placement note below this table.) | The settled residency status under a filter, on a build carrying entry 87's fix | **This is M15's own step, re-run.** With `100k-happy-path.parquet` open, M14's filter (`id < 100`) applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** **Expected — the preregistration's §2.4 test (4), verbatim (`POLISH-87-88-89-PREREGISTRATION.md[colon]24`):** *"under the filter and after the zoom-out, no PREMISE BROKEN record, every covering tile reaches a terminal, and the status settles to the within-budget sentence"*. At this row's own level (paraphrase, since §2.4's words describe the automated assertion, not the screen): the within-budget sentence *"Showing all `<N>` features in view"* is what settles, and **not** the settled-partial sentence *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* (both quoted from M15's own row, which quotes the shipped strings). The partial sentence appearing here **is the finding** — entry 87's defect still standing — and is recorded as such, not as a new defect. **The refusal half (optional, record-only):** open the newest session log (`%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log`, M12's own path) and look for `tile-stream-mint-refused` lines. Such a line is **not by itself** a deviation: §2.3 (i) exists so that a refusal is named rather than dropped — before it, verbatim (`:15`), the shell's bare `catch` *"deletes the tile's state with no log, no trace, no status, no requeue"*. A *spurious* refusal is one that stands while the status still settles to the partial sentence; record the count and one line verbatim if any appear. |
````
W:
````text
| M16 (added 2026-09-14 by rule 11; DECISIONS-PENDING entry 87. The promise this row discharges, verbatim — `frontends/shell/POLISH-87-88-89-PREREGISTRATION.md[colon]63`: *"one walkthrough row per entry (87: the settled sentence under a filter; 88: the hover through a zoom gesture; 89: the refusal's onset and the cursor), committed with blank result logs and queued into the next sitting bundle (AI_DEVELOPMENT rule 11)"*. That clause names **no Part** — see the placement note below this table.) | The settled residency status under a filter, on a build carrying entry 87's fix | **This is M15's own step, re-run.** With `100k-happy-path.parquet` open, M14's filter (`id < 100`) applied and the view fitted, wheel out several notches and wait for the status line to settle. **Record the sentence verbatim.** **Expected — the preregistration's §2.4 test (4), verbatim (`POLISH-87-88-89-PREREGISTRATION.md[colon]24`):** *"under the filter and after the zoom-out, no PREMISE BROKEN record, every covering tile reaches a terminal, and the status settles to the within-budget sentence"*. At this row's own level (paraphrase, since §2.4's words describe the automated assertion, not the screen): the within-budget sentence *"Showing all `<N>` features in view"* is what settles, and **not** the settled-partial sentence *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* (both quoted from M15's own row, which quotes the shipped strings). The partial sentence appearing here **is the finding** — entry 87's defect still standing — and is recorded as such, not as a new defect. **The refusal half (optional, record-only):** open the newest session log (`%LOCALAPPDATA%\dev.spatialide.shell\logs\session-*.log`, M12's own path) and look for `tile-stream-mint-refused` lines. Such a line is **not by itself** a deviation: §2.3 (i) exists so that a refusal is named rather than dropped — before it, verbatim (`:15`), the shell's bare `catch` *"deletes the tile's state with no log, no trace, no status, no requeue"*. A *spurious* refusal is one that stands while the status still settles to the partial sentence; record the count and one line verbatim if any appear. **Dated 2026-12-12:** the sentences quoted above are those of the builds before piece `strings-g-st-status-line-words`. On the build after it, the within-budget sentence reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* |
````

[19] fs/src/residency/candidateArmSession.refusal.test.ts, line 278 at MAIN, line 278 at W; strings C-1; found by fragment; EQUAL to the form's New (literal, N=3)
MAIN:
````text
    expect(p.text()).toBe("Showing all 3 features in view");
````
W:
````text
    expect(p.text()).toBe("Showing all features in view. 3 features loaded, including any outside the view.");
````

[20] fs/src/residency/candidateArmSession.refusal.test.ts, line 515 at MAIN, line 515 at W; strings C-1; found by fragment; EQUAL to the form's New (literal, N=3)
MAIN:
````text
    expect(p.text()).toBe("Showing all 3 features in view");
````
W:
````text
    expect(p.text()).toBe("Showing all features in view. 3 features loaded, including any outside the view.");
````

[21] fs/src/residency/candidateArmSession.test.ts, line 4025 at MAIN, line 4025 at W; strings C-1; found by fragment; EQUAL to the form's New (template with ${FEATURES})
MAIN:
````text
      expect(residencyStatusText(reduceEvents(events)!)).toBe(`Showing all ${FEATURES} features in view`);
````
W:
````text
      expect(residencyStatusText(reduceEvents(events)!)).toBe(`Showing all features in view. ${FEATURES} features loaded, including any outside the view.`);
````

[22] fs/src/residency/candidateArmSession.ts, line 542 at MAIN, line 542 at W; strings C-1; found by fragment; no form New (comment; the form's section 2.3 allows the New or the class name)
MAIN:
````text
   * ("Showing all N features in view") -- read by that same function to decide whether a later silent
````
W:
````text
   * (C-1, "Showing all features in view. N features loaded, including any outside the view.") -- read by that same function to decide whether a later silent
````

[23] fs/src/residency/residencyStatus.test.ts, line 19 at MAIN, line 19 at W; strings C-1; found by fragment; no form New (test name)
MAIN:
````text
  it("candidate, within budget: 'Showing all {N} features in view'", () => {
````
W:
````text
  it("candidate, within budget: the sentence says all features in view are shown and counts those loaded", () => {
````

[24] fs/src/residency/residencyStatus.test.ts, line 21 at MAIN, line 21 at W; strings C-1; found by fragment; EQUAL to the form's New (literal, N=42)
MAIN:
````text
    expect(residencyStatusText(status)).toBe("Showing all 42 features in view");
````
W:
````text
    expect(residencyStatusText(status)).toBe("Showing all features in view. 42 features loaded, including any outside the view.");
````

[25] fs/src/residency/residencyStatus.test.ts, line 153 at MAIN, line 153 at W; strings C-1; found by cross-check; no form New (test name)
MAIN:
````text
    it("candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording -- no new string needed for this classification", () => {
````
W:
````text
    it("candidate-within-budget, settled: 'complete': the same within-budget sentence as an unsettled one, with no suffix", () => {
````

[26] fs/src/residency/residencyStatus.test.ts, line 155 at MAIN, line 155 at W; strings C-1; found by fragment; EQUAL to the form's New (literal, N=42)
MAIN:
````text
      expect(residencyStatusText(status)).toBe("Showing all 42 features in view");
````
W:
````text
      expect(residencyStatusText(status)).toBe("Showing all features in view. 42 features loaded, including any outside the view.");
````

[27] fs/src/residency/residencyStatus.ts, line 131 to 132 at MAIN, line 131 to 132 at W; strings C-1; found by cross-check; no form New (comment)
MAIN:
````text
   * emits whenever it has just learned that a prior complete-looking reading ("Showing all N features
   * in view") no longer holds, so that reading is never left standing by inertia (the twice-convicted
````
W:
````text
   * emits whenever it has just learned that a prior complete-looking reading (C-1, "Showing all features
   * in view. N features loaded, including any outside the view.") no longer holds, so that reading is never left standing by inertia (the twice-convicted
````

[28] fs/src/residency/residencyStatus.ts, line 353 at MAIN, line 353 at W; strings C-1; found by fragment; no form New (comment; the block comment is rewritten by the form's section 2.3, lines 351 to 353 as one hunk)
MAIN:
````text
 *  - within budget: "Showing all {N} features in view"
````
W:
````text
 * The arm with a total keeps decisions 24(a)/(b)'s own verbatim wording (drafted for, and shipped for, the human's sight at the PR):
````

[29] fs/src/residency/residencyStatus.ts, line 389 at MAIN, line 389 at W; strings C-1; found by cross-check; no form New (comment)
MAIN:
````text
 * string at all: it renders the SAME pre-existing "Showing all N" text (see that function's own doc
````
W:
````text
 * string at all: it renders the C-1 sentence, the "Showing all N" class (see that function's own doc
````

[30] fs/src/residency/residencyStatus.ts, line 487 at MAIN, line 487 at W; strings C-1; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
      return `Showing all ${status.residentFeatureCount} features in view`;
````
W:
````text
      return `Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.`;
````

[31] KNOWN-LIMITATIONS.md, line 107 at MAIN (item 7's second line), lines 107 to 109 at W; strings C-1; found by fragment; EQUAL to the form's New (W lines 106 to 109 equal the form's New fence, 4 lines; MAIN's lines 107 and 108 are removed, 3 lines added). The W block is the same for [31] and [41].
MAIN:
````text
   line reads *"Showing all `<N>` features in view"*; past it, *"Showing `<N>` features — the farthest
````
W:
````text
   line reads *"Showing all features in view. `<N>` features loaded, including any outside the
   view."*; past it, *"Showing `<N>` features — parts of this view are not drawn, to stay within the
   render budget. Zoom in to see more detail."*
````

#### C-2

[32] fs/MANUAL-WALKTHROUGH.md, line 765 (row K2) at MAIN, line 765 at W; strings C-2; found by fragment; EQUAL to the form's New (row: both spans replaced, tag inserted once at the Expected cell's start)
MAIN:
````text
| K2 | **[CORRECTED 2026-09-07 — MUST-FIX 6: `setResidencyArm("candidate")` below is now a no-op re-confirmation, not a switch away from a baseline default — candidate IS the default reached fresh (Part K's own "Honest note" correction above), but running it explicitly here still costs nothing and keeps this row's own click-path unchanged; kept, not struck.]** Reload the app window (Ctrl+R) to return to idle. Open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("candidate")`, confirm it resolves `{ok:true}`, then run `await window.__SPATIAL_E2E__.setResidencyTileSizeLevel("fine")` (the campaign's own scored/screening-selected level — matching what ADR-028's evidence is actually about), confirm `{ok:true}`. Click **Open GeoParquet…** and reselect `polygons-100k.parquet`. Let it settle at its initial fit-to-extent view. | A `.residency-status` line appears, reading (verbatim, `residencyStatus.ts`'s ordinary case): *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* This is decision 24(a)/(b)'s own shape: a declared partial view, not an error, not a cancelled stream — the ceiling-refusal banner from K1/Part D does NOT appear. **Judge:** reading it cold, does "the farthest areas of this view are not drawn" read as an honest, specific account of what happened to the missing features — or as vague/evasive compared to Part D's blunter "ceiling reached" wording? Does "Zoom in to see more detail" read as actionable guidance, not an apology? |
````
W:
````text
| K2 | **[CORRECTED 2026-09-07 — MUST-FIX 6: `setResidencyArm("candidate")` below is now a no-op re-confirmation, not a switch away from a baseline default — candidate IS the default reached fresh (Part K's own "Honest note" correction above), but running it explicitly here still costs nothing and keeps this row's own click-path unchanged; kept, not struck.]** Reload the app window (Ctrl+R) to return to idle. Open DevTools and run `await window.__SPATIAL_E2E__.setResidencyArm("candidate")`, confirm it resolves `{ok:true}`, then run `await window.__SPATIAL_E2E__.setResidencyTileSizeLevel("fine")` (the campaign's own scored/screening-selected level — matching what ADR-028's evidence is actually about), confirm `{ok:true}`. Click **Open GeoParquet…** and reselect `polygons-100k.parquet`. Let it settle at its initial fit-to-extent view. | **[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]** A `.residency-status` line appears, reading (verbatim, `residencyStatus.ts`'s ordinary case): *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* This is decision 24(a)/(b)'s own shape: a declared partial view, not an error, not a cancelled stream — the ceiling-refusal banner from K1/Part D does NOT appear. **Judge:** reading it cold, does "parts of this view are not drawn" read as an honest, specific account of what happened to the missing features — or as vague/evasive compared to Part D's blunter "ceiling reached" wording? Does "Zoom in to see more detail" read as actionable guidance, not an apology? |
````

[33] fs/src/residency/candidateArmSession.refusal.test.ts, line 58 at MAIN, line 58 at W; strings C-2; found by fragment; EQUAL to the form's New (literal, N=3)
MAIN:
````text
  "Showing 3 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.";
````
W:
````text
  "Showing 3 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.";
````

[34] fs/src/residency/residencyStatus.test.ts, line 34 at MAIN, line 34 at W; strings C-2; found by fragment; EQUAL to the form's New (literal, N=900, whole)
MAIN:
````text
      "Showing 900 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
````
W:
````text
      "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
````

[35] fs/src/residency/residencyStatus.test.ts, line 79 at MAIN, line 79 at W; strings C-2; found by fragment; EQUAL to the form's New (literal, N=900, whole)
MAIN:
````text
        "Showing 900 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
````
W:
````text
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
````

[36] fs/src/residency/residencyStatus.test.ts, line 86 at MAIN, line 86 at W; strings C-2; found by fragment; EQUAL to the form's New as the prefix (N=900); the unchanged suffix follows
MAIN:
````text
        "Showing 900 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
````
W:
````text
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
````

[37] fs/src/residency/residencyStatus.test.ts, line 135 at MAIN, line 135 at W; strings C-2; found by fragment; EQUAL to the form's New as the prefix (N=900); the unchanged suffix follows
MAIN:
````text
        "Showing 900 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
````
W:
````text
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
````

[38] fs/src/residency/residencyStatus.test.ts, line 171 at MAIN, line 171 at W; strings C-2; found by fragment; EQUAL to the form's New as the prefix (N=900); the unchanged suffix follows
MAIN:
````text
        "Showing 900 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
````
W:
````text
        "Showing 900 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
````

[39] fs/src/residency/residencyStatus.ts, lines 356 to 358 at MAIN, lines 356 to 358 at W; strings C-2; found by cross-check; no form New (comment; at W it holds the form's S-C1 and S-C2 comment text and a line naming C-1 and C-2)
MAIN:
````text
 *  - over budget, no honest total known (`viewportTotal === null` -- the ordinary case today):
 *    "Showing {N} features — the farthest areas of this view are not drawn, to stay within the
 *    render budget. Zoom in to see more detail."
````
W:
````text
 * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2):
 * Declared gap (ADV-2026-12-12-13 items 2 and 3): the first clause, "Showing all features in view", stays up through a drag and for the 120 ms debounce after its last camera change, over ground that change newly exposed: `onViewportChanged` only marks the change pending and restarts the debounce, and at a complete settle no stream is outstanding to send another status before the debounced plan runs. The old words had the same gap; a behaviour node is proposed for it.
 * Declared gap (ADV-2026-12-12-13 items 2 and 4): after a camera change that brings the view back within the render budget, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up through the fill that change starts: `handleViewportChange` clears the budget flag, and `emitResidencyStatus` sends nothing until that fill settles. The old words had the same gap; its behaviour goes to the node that SR-A3's comment names.
````

[40] fs/src/residency/residencyStatus.ts, line 492 at MAIN, line 492 at W; strings C-2; found by fragment; EQUAL to the form's New (literal)
MAIN:
````text
          : `Showing ${status.residentFeatureCount} features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`;
````
W:
````text
          : `Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.`;
````

[41] KNOWN-LIMITATIONS.md, line 108 at MAIN (item 7's third line), lines 107 to 109 at W; strings C-2; found by fragment; EQUAL to the form's New (same block check as [31])
MAIN:
````text
   areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
````
W:
````text
   line reads *"Showing all features in view. `<N>` features loaded, including any outside the
   view."*; past it, *"Showing `<N>` features — parts of this view are not drawn, to stay within the
   render budget. Zoom in to see more detail."*
````

Places of the four strings that W does NOT change (unchanged; w-07-touch.json, w-15-unchanged.out). By the fragment method 14: C-1 11 (QUICKSTART.md lines 63 and 65, fs/e2e/source-changed.mjs lines 119 and 1118, fs/src/App.lateResult.test.tsx line 1377, fs/src/residency/candidateArmSession.test.ts lines 630 and 3110, candidateArmSession.ts lines 358, 664, 677 and 801), C-2 3 (QUICKSTART.md line 64, the two files of spikes/residency-debt-fix-live-probe, README line 26 and probe-thrash.json line 14). My own regex search at W (w-15) finds the Old words still at W in: C-1 45 lines (class-name comments "Showing all N" in candidateArmSession.ts, candidateArmSession.test.ts and residencyStatus.ts, the walkthrough lines 848 and 1264 (Part L and K4 wording), RESIDENCY-DEBT-1B.md lines 124, 181 and 250, QUICKSTART line 65, e2e source-changed.mjs, and the [P6 placeholder] table lines, which are a different string); C-2 9 lines (QUICKSTART lines 63 and 66, row M7 line 903 as history, RESULTS.md line 474, the two spike files, and three tile tests about "the farthest" tile, unrelated); W1 0; W2 0. The form names as staying: section 2.4 (history comments, class names), section 2.8 (QUICKSTART.md, spikes, RESIDENCY-DEBT-1B.md, KNOWN-LIMITATIONS item 56, the table's P6 placeholder lines). No other KNOWN-LIMITATIONS line holds the Old at W.

TABLE 3, other changed lines of git diff BASE to W not in table 2 (evidence: w-16-other.out, w-16-other.json, w-17-base-main.out)
- User-facing text outside table 2: 1 line, in a document, not a product source file: KNOWN-LIMITATIONS.md line 113 at MAIN, line 114 at W, the item 7 comment (an HTML comment). By script (w-17-base-main.out): W's line equals MAIN's line without its closing " -->", plus ". ", plus the form's section 2.5 note with the date 2026-12-12 and the piece id strings-g-st-status-line-words filled in, plus " -->"; MAIN's line ended "ADR-028 -->" as the form says. The note text (script-copied from the form, then filled): "Revised 2026-12-12 by strings-g-st-status-line-words: the two quoted sentences now read as ADV-2026-12-06-08 items 2 and 3 have them. They are the advisor's words, and they go in by item 5 of the human's approved message ADV-2026-12-06-14. The rest of the item is the human's wording as approved. The pins above are of the old words: history, not the current tree." The whole line carries 4 path-and-line cites of the item's pins, so it is not reproduced here; it is in w-13-table2... no: in w-02-diff-full.txt.
- No product source string literal shown to the user is changed outside table 2 (every added line outside table 2 is a comment or a test name, by w-16: "other" holds only the KL line above).
- Counts of the other changed lines (removed plus added, outside table 2): comments: fs/src/residency/residencyStatus.ts 18, fs/src/residency/residencyStatus.test.ts 6, fs/src/residency/candidateArmSession.refusal.test.ts 4, fs/src/App.streamFailure.test.tsx 2; test names: residencyStatus.test.ts 2 (renames at lines 76 of MAIN's file and the second beside it); KNOWN-LIMITATIONS.md 2 (the one line above, removed and added). No change at all in any other file of the 11 beyond table 2.

TABLE 4, BASE against MAIN (evidence: w-17-base-main.out)
- Main changed 34 files after BASE; 0 of them holds a place of table 2. Outside state, governance and site, main changed one file: fs/e2e/admission-remediation.mjs, which holds no place. Place lines: BASE text equals MAIN text for all 45 place lines of table 2 (0 differ). So no place of table 2 was changed by main after BASE; MAIN's text at each place is BASE's text, and W's change is a change against both.

FILES READ. Through git at MAIN and W unless noted: the PR 370 table report whole; G-ST's form at W (header, sections 0 to 9, its open point, and Amendment 1 items 1 to 5; the rest of Amendment 1, beyond item 5, was cut off in my first view and not read by me); the sources of ADV-2026-12-06-14 (the approved draft, the human's string 15 message, ADV-2026-12-06-40, block iii answers, ADV-2026-12-06-08 and -19, the sitting script, the listing consult, the part-AD draft, the evidence-reader part 2) were read only through the PR 370 scripts (w-03-extract.mjs), not by me by eye. The diff in full (w-02-diff-full.txt), and the scripts and outputs of D:/wt-data/370-strings-1212/w (listing, then copied scripts w-01b, w-02 and w-03).

SCRIPTS in w (each output beside it): w-01-diffstat.txt, w-02-diff-full.txt, w-03-extract.mjs and .out, w-04-strings.json and w-04-meta.json, w-05-place.mjs and .out, w-06-places.json and .txt, w-07-touch.mjs/.out/.json and w-07-wadds.json, w-08-list.mjs/.out, w-09-hunks.mjs/.out/.json, w-10-form.mjs/.out/.json, w-11-table.mjs/.out/.json, w-11-uncovered.json, w-12-build.mjs/.out and w-12-checks.out and w-12-table2* (first version; faulty, unused), w-13-build2.mjs/.out (final), w-13-table2.json, w-13-table2-verbatim.md, w-13-checks.out, w-14-grep files, w-15-unchanged.mjs/.out/.json, w-16-other.mjs/.out/.json, w-17-base-main.mjs/.out, w-18-table1.mjs/.out/.md, w-19-report2.mjs/.out/.md.

DEPARTURES FROM THE BRIEF
- A "place" is counted by line (or a short run of lines for one comment), and a line holding two strings is one place listed under its first string, with both named. The first-line total 41 is distinct places.
- I added 5 places found by my own cross-check over the removed lines (regex), because the PR 370 fragment method misses them ([11], [25], [27], [29], [39]); each is marked in its header. Without them the count is 36. Places [9], [22], [23], [28] are comments or a test name that the fragment method found.
- w-12-build.mjs was my first version: it gave 2 DIFF results caused by my script (L6 lacked K2's first span, which the form says L6 takes; one regex did not accept a closing semicolon) and double-listed two adjacent places. I did not overwrite it; w-13-build2.mjs is the corrected copy and every number above is from it.
- The checks use the date 2026-12-12, the one W wrote in its tags and notes; I did not check it against the UTC date of any clock (the form's Amendment 1 item 5 says the worker writes it by date -u +%F).
- The colon substitution [colon] in 4 places of the M16 row (rule: never write a path followed by a colon and a digit). Table 2's M16 text is otherwise byte-exact.
- Table 3's KNOWN-LIMITATIONS line is given by its inserted note and the check, not whole, for the same colon rule. (Correction of a typo in that bullet: the whole line is in w-02-diff-full.txt, not in a w-13 file.)
- I did not run anything heavy and did not read any folder outside D:/wt-data/gst-strings-1212 and D:/wt-data/370-strings-1212 and the read worktree's object store.

Pre-gate self-check: no code and no cross-module interface; every number has an evidence file named above; no user-facing message of my own; every script reached its output. Model: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5) by the agent definition; no override; no context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-strings-table-for-pr-406-worker-report.md

No call was refused.
