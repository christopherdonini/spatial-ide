BUILT. Head eb6d66cff3632db76fe0ff871e41a9ed1c19b615 on `cut/refusals-warnings-and-status-take-three-looks`. Size against e546fbd13: 121 lines added plus removed, five files.
REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-build-worker-report.md

**Read again at the base** (paths under frontends/shell/src)
- `residencyStatusText`, residency/residencyStatus.ts:499:
  - baseline-ceiling (501): "N of M features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)".
  - within budget (503): partial-failure (509), "Filling has finished for this view, but part of this view failed to load; …"; partial (513), "Filling has finished for this view — some areas were not loaded; …"; unplaced rows (515), "Filling has finished for this view. N features loaded, …"; else (516), "Showing all features in view. …".
  - over budget (518): "Showing N of ~M features — areas farthest …" or "Showing N features — parts of this view are not drawn, …", with the stalled suffix (423), the settled suffix (430) and the unplaced sentences.
  - relinquished (531): "Filling stopped — …" (479) or "Tile filling stopped — …" (487).
  - first look failed (535): "The map couldn’t load data for this view. …" (470), "… from this file. Reopen …" (463) or "… from this file. To try again, …" (474).
- Elements of section 2.3 and what coloured them at the base:
  - styles.css: `.app` variables 29-32 (light) and 46-49 (dark), `.attention-strip` 146, `.feature-notice` 388, `.error-banner` 442, `.origin-mismatch-state` 466, `.admission-refusal` 485, `.canvas-refusal` 591, `.residency-status` 636, `.scan-incomplete` / `.selection-ended` / `.attributes-not-held` 716, `.publish-filter-scope-sentence` 945, `.publish-notice` 993, `.console-entry-unclassified` 1238.
  - `.canvas-session-ended` has no rule. look.css coloured none of these; its button rules did reach the buttons on them.
- Elements in neither list. None was added since e8e583d06 (frontends/shell/src is unchanged since then). These state a limit, a caveat or a consequence and took no new look:
  - `.open-during-export-ask`
  - `.identity-declaration-cost-notice`
  - `.crs-assertion-claim-notice`
  - `.publish-selection-sentence` ("[P6 placeholder] The selection is not used. …")
  - `.command-option-unavailable`
- `.filter-refusal`, `.clause-refusal` and `.console-refusal` only wrap `.admission-refusal`, so they are covered.
- The whole-view condition has not changed since the form was read.
- **Third path: I found none, by reading.** One lead needs your eye. PLAN node `after-a-refused-first-load-the-status-can-say-all-is-shown-with-rows-thrown-away` (proposed, never followed to the screen; the form does not name it) would be one if it held. At this base I read it as closed: residency/candidateArmSession.ts:1489 drops an earlier load's batches by generation, and :1517 with :1608 stop its terminal setting `lookDeliveredAll`. I ran nothing on it.

**Already there and used:** `--look-warning`, `--look-muted`, `--look-panel`, the card buttons' ring rule (one selector line added), and the `html` prefix that beats styles.css. The whole-view condition reads the status fields. No library or dependency was needed.

**Built**
- residency/residencyStatus.ts (+16): `residencyStatusLook`, a `switch` with no default. Product caller: App.tsx:2692 (import at :75). Other callers: residencyStatus.test.ts only.
- App.tsx (+2 -1): the class `residency-status-plain`.
- look.css (+46 -7): five named values at the head (45-49), the ring selector (460), the rules (623-653), comments.
- residencyStatus.test.ts (+36 -1), App.viewShown.test.tsx (+12).
- styles.css is unchanged.
- Commits: 209563ee2 (tests), 86209bc1a (code), eb6d66cff (mutation records).

**Tests and mutations**
- Red at 209563ee2: R1 and R3 with "residencyStatusLook is not a function". R2 first could not load (the generated notice file was missing); after that file was generated, it failed with "the whole-view sentence is plain: expected false to be true".
- Each mutation was applied alone on 86209bc1a and restored with `git restore --worktree`; porcelain was empty after each.
- R1, "the look is read from the kind alone". The within-budget return became `return "plain";`. R1 (and R3) failed: "…1 row could not be read and is not drawn.: expected 'plain' to be 'warning'".
- R2, "kept from the last settled status". The App.tsx className test became `((globalThis as { kept?: boolean }).kept = shownResidencyStatus.kind === "candidate-within-budget" && shownResidencyStatus.settled === "complete" ? true : (globalThis as { kept?: boolean }).kept) ?`. R2 failed: "the plain look went with the sentence: expected true to be false".
- R3, "rows not placed left out". `&& unread === 0n && !more` was removed. R3 (and R1) failed: "expected 'plain' to be 'warning'".
- **Limit of R2:** its second sentence is itself a settled status (`settled: "partial"`). A latch that updates on any status carrying `settled` would pass it (by reading, not run). I found no direct step in that app harness from the whole-view sentence to a sentence without `settled` that keeps the item standing.

**Ratios** (script in my tmp/, values read from look.css): each equals the form's.

| Pair | Ratio |
|---|---|
| refusal text on its ground | 11.69 |
| edge on refusal ground / on panel | 4.71 / 5.28 |
| warning text on its ground | 8.43 |
| plain text on the status bar | 8.14 |
| button edge beside refusal ground / beside panel ring | 2.76 / 3.09 |
| text of the button that opens Problems (form asks 4.5) | 14.77 |
| focus ring on button face (not in the form) | 9.32 |
| refusal code at opacity .75 (not in the form) | 7.21 |

**Changed rules**, every property in each. None sets width, padding, margin, border width, font or weight.

| Rule in look.css | Properties |
|---|---|
| `html:root` | five new custom properties |
| `html :is(.attention-strip, .canvas-refusal, .admission-refusal, .publish-notice, .error-banner, .origin-mismatch-state, .console-entry-unclassified)` | background-color, color |
| `html :is(.attention-strip, .canvas-refusal, .publish-notice, .error-banner, .origin-mismatch-state)` | box-shadow (inset) |
| `html :is(.admission-refusal, .console-entry-unclassified)` | border-color |
| `html .attention-strip :is(.canvas-refusal, .admission-refusal)` | background, box-shadow |
| `html :is(.feature-notice, .residency-status, .scan-incomplete, .selection-ended, .attributes-not-held, .publish-filter-scope-sentence)` | background-color, color |
| `html .residency-status.residency-status-plain` | background, color |
| existing card-button ring rule, plus `:is(.attention-strip, .canvas-refusal, .error-banner) button` | box-shadow |

**The strip's edge, from the rules:** an inset shadow belongs to the strip's own box, so it does not scroll with the lines. Children paint over it, and in a scrolled strip they pass through the 4 px top and bottom padding. So inside the strip `.canvas-refusal` and `.admission-refusal` have no ground of their own; they show the strip's, the same colour. Buttons keep their opaque face and can pass over the line while scrolled. The scrollbar thumb can cover part of the right edge.

**Walkthrough rows** (none changed)
- K3 (line 766): "it has not changed (same dark red …)" no longer holds. K2 is now a warning, K3 is plain with no ground, and the "alarm-red" question is moot.
- U9 (line 2083): "The colours are placeholders" no longer holds. Legibility in both themes still applies, and both themes now look the same.
- The rows saying "red-bordered" or "red banner" (A8, B2, D2, D3, E5, H1, I1, I4, M7, AH1) still hold by reading.

**Section 8**
1. No word changed, hidden, cut or reordered: met. The non-test diff is a class, a function and CSS.
2. No look read from displayed text: met. The function reads `kind`, `settled`, `unread` and `more`.
3. No default in the switch: met.
4. No message told by colour alone: met, the words are unchanged.
5. No width, padding or border width differs: met by reading (table above); not measured.
6. Only the colours of section 2.1: met. Plain is `--look-muted`.

**Checks on eb6d66cff**
- `npm run typecheck`: exit 0.
- vitest, the 42 files that import a touched file: exit 0, "Tests 779 passed (779)". My first call used a wrong form of `--silent`, exited 1 and ran no test. No test reads look.css or styles.css as text in vitest.
- `npm run build` in one hold: exit 0, floor above on both drives, hold released.
- `git diff --numstat` against e546fbd13: as above.

**Posture:** what the app exposes: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

**Where I left the form or the brief, or chose**
- **The edge's width is not stated in the form.** I used 1 px, the width of every existing refusal and card edge. Please confirm it.
- The child grounds in the strip are transparent, as described above.
- I ran `npm run pretypecheck` early to generate the notice file for the red run (no cargo build).
- I added a third commit with the mutation records the repository's convention asks for.
- Besides the form's four comments, I added a clause to the ring rule's comment.
- `git commit -s` puts the sign-off after the Co-Authored-By line, so that is not the last line. I added no Claude-Session line, following your brief over the harness reminder.
- One of my commands had a stray `cat >` with no input and hung. `kill` did not end it, so I stopped that one process by its Windows id, after confirming its output was my own `tmp/tests.py` (left there, empty).

**Not shown; what the captures should look at first:** no app was started and no picture taken.
1. The strip with more lines than fit, scrolled: the edge and the button rings.
2. The 2 px rings on Dismiss beside its text.
3. The contrast theme (R7).
4. The session-ended block in Problems.

A session-ended condition with plain text instead of a refusal would have no look in Problems. The only product raise I found (App.tsx:1625) passes a refusal.

**Self-check:** cross-module use is the one function, over the existing type, with its caller above. Each completion claim names its test or check. No user-facing message changed. R1, R2 and R3 each reached their intended assertion under mutation.
**Model:** Sonnet 5.6 (claude-sonnet-5-6); no override; no context handoff.
**Refusals:** none by any hook or permission.

---

*Filed by the custodian as the worker gave it, unchanged.*
