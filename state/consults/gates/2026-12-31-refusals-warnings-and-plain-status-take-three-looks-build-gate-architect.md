VERDICT: PASS WITH NOTES — the three looks at eb6d66cff, architect: the plain look claims more than its sentence no; a third path no; one place decides the look yes; colour alone no; the inset edge at 1 px holds; sights clear; documents now untrue 1; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: the head of pull request 546 @ eb6d66cff3632db76fe0ff871e41a9ed1c19b615, against e546fbd13. I ran nothing; every run named here is another's. The untrue document is `frontends/shell/MANUAL-WALKTHROUGH.md`, in two rows, K3 and U9.

## Checks

**1. Completeness (docs/01 principle 8; ADR-010 rule 5): the look does not claim more than the sentence.** `residencyStatusLook` gives plain on exactly the branches where `residencyStatusText` begins with the whole-view words. Section 3, state by state:
- Fits and filled: plain. The sentence is true, and the grey adds nothing to it.
- A row not read, or more rows than the map loads: warning.
- Over the budget, filling, paused or finished: warning, all three.
- Cancel; a failed tile; a failed first look: warning.
- Two items in the bar: each has its own look (picture e-two-items).
- On the two known paths plain repeats the sentence's error and goes no further. At the base the red stood on every status sentence, so it warned of neither. Staleness is signalled no less than before.

**2. Paths.**
- **The two known ones are named rightly in section 5.**
  - (a) `onViewportChanged` marks the change pending, restarts the wait and sends no status.
  - (b) A stored box that does not enclose its feature: KNOWN-LIMITATIONS item 90.
- **The third-path node's candidate is closed at this head,** by these symbols in `candidateArmSession.ts`:
  - `reissueUnrestricted` raises `untiledLookGeneration` before any await, and sets `untiledRowsSeen`, `lookDeliveredAll` and `lookRowsLetGo` back.
  - In `issueUntiledQuery`, `onBatch` drops a batch of an older generation. `onTerminal` writes `lookDeliveredAll` only where `wasCurrent` holds.
  - `endRefusedLook` never sets it. So after a refused look the plan's own cover decides.
  - The same guards stand in MAIN's copy.
- **Tests beside it, read and not run:** SR-B2-apply in `candidateArmSession.refusal.test.ts` (a failed look after an Apply gives the failure sentence, and a pan clears it). By title only, MW5 in `candidateArmSession.mintWindow.test.ts`. I found no test that follows a completed look, then a refused one, then a pan up to the whole-view sentence.
- **Other writers of the status, read:** failed, cancelled and dropped tiles, row limit, budget, cut cover, unplaced rows, a view past the plan, session end. None leads to the sentence with a placed row missing.
- **One thing beside it:** item 127 says that rows with no geometry, with too short a geometry, or an empty point are left out without a count. They have no readable place, so I do not count them as "in view". The advisor sees this reading below.

**3. One place decides.** `residencyStatusLook` stands beside the text, names all five kinds and has no default. `App.tsx` gives look and text the same `shownResidencyStatus` in one render. By search, no product code reads the displayed words. The condition is written twice in one file, once for text and once for look. That is a copy, not a second truth, and R1 holds the two together.

**4. Colour alone: no.** Every message carries its meaning in its words, and `role` is unchanged.
- In the two contrast-theme pictures the plain line, a warning and a strip line are all black on white, and all are legible.
- There the strip has no edge against the map. By the style rules it had none at the base either.

**5. Section 2.4.** The table is complete at HEAD. In MAIN the sentences of `reopenNotices.ts` and `saveProject.ts` are the same in number; only the words for a file you chose differ. Main-in adds no row from these two files.
- Is anything worse than at the base? "The project was saved." stood in alarm red before and stands in a refusal's look now.
- It reads slightly worse only because there are now other looks beside it. That is ruled (ADV-2026-12-27-61 item 4), and its node follows.

**6. The inset edge: 1 px holds.** I rest it on:
- It is the width that the other edges of this family already have: the refusal block's border and the cards' inset line.
- The tester measured it painted at 4.60 to 1 against its ground, above 3 to 1. It is whole on four sides where nothing overflows. I see the same in s-strip-one, p-problems-reopen and n-name-refused.
- Where the strip overflows, scrolled text crosses the bottom line, or the top line at the end of the scroll. The cause is paint order, not width: a shadow lies under the content, so a wider line would be crossed too. The side lines stay whole, and ground and words still carry the message.
- s-session-ended shows two lines, the strip's and the block's own border inside it. The form's rules give this, and it reads as one message in a frame.
- **Limit:** `.error-banner`, `.origin-mismatch-state` and `.console-entry-unclassified` were not brought about. I read them from the rules only. The origin state keeps its own amber bottom border beside the new edge, so its box does not change.

**7. Room for what follows.** Nothing built here has to be undone.
- **Kinds for the strip's lines:** it must give the strip itself the ground and edge of its top line's kind, since the blocks inside are transparent there, and narrow the shared `.canvas-refusal` rule so that the same line looks alike in Problems.
- **The map that stays empty after two refusals:** its sentence is the kind `candidate-first-look-failed`, already a warning; any new kind must be named in `residencyStatusLook`, or the typecheck fails.
- **The complete sentence and a camera change:** it must end the sentence by sending another status, and the look then follows by itself; it must keep no look of its own.

**8. Documents that say otherwise.** One, in two rows: F1 and F2.
- **The search:** dark red, pink, amber, reddish, "red" before strip, ground, panel, box, background, line, banner, border, item, status or notice, and "colours are placeholders".
- **Where:** `docs/` with the ADRs, the root documents, every document under `frontends/` and `renderer/`, and the shell's sources.
- `docs/` gave only "red line" in its other sense. The rows that speak of a red banner (D3 among them) still hold. No ADR is touched.

**9. Sights of section 8.**
1. Words: clear. The diff changes no displayed string.
2. Look read from text: clear.
3. A default: clear.
4. Colour alone: clear.
5. Widths: clear. The rules set colours and shadows only; the tester found 2274 boxes, 0 different.
6. Colours: clear. All are section 2.1's values, and plain is `--look-muted`.

**The ring of section 2.1,** checked because its selector names only three grounds (`.attention-strip`, `.canvas-refusal`, `.error-banner`): no button stands inside the other four. `RefusalBlock`, `.publish-notice`, `OriginMismatchState` and the unclassified Console entry render none. The promise is kept.

**10. The human's three rules.**
- The sentence that tells what an export contains says the same, in the same place, and now looks like a warning (x-scope-summary): kept.
- Nothing that answers a click or a key was changed: kept, by the diff.
- The map keeps its size and place: kept, by the tester's comparison.

**11. Posture.**
Posture (a): changes nothing. No trust boundary, permission, stored data or network path of docs/09 is touched; only how a message looks.
Posture (b): changes nothing. How a consumer is admitted, by ticket and by pinned origin (ADR-019, ADR-020), is not in the diff; the origin message keeps its words and still cannot be dismissed.
Posture (c): changes nothing. The page gains no command, event, plugin or capability.

**Evidence of others.** CI at eb6d66cff, by `ci.txt`: the runs exist at that commit and every row completed with success. The worker reports R1, R2 and R3 each red under its mutation, and 779 tests passed. The tester reports 22 of 29 rows of section 2.3 reached, and the six suites without a failure, with one declared skip. R2 would not catch a look kept from an earlier settled status until the next one; by reading, no such store exists.

## Findings

**F1. Documentation. Does not block; to be fixed before the merge.** `MANUAL-WALKTHROUGH.md`, row K3, says the status line's ground "has not changed" between K2 and K3 and is dark red. Both are now untrue. These are not the human's words.
- Replace from "**Look at the status line's own background color" up to and including "rather than silently resolved either way." with:
  > **Look at the status line in K2 and in this step: its look has changed.** In K2 the sentence is amber on a dark ground of its own. Here it is grey, with no ground of its own. **Judge:** does the sentence read as ordinary news here, and as a warning in K2?
- Clause check:
  - K2's sentence is the over-budget kind, so a warning: `--look-warning` on `--look-warning-ground`.
  - This step's sentence is plain: `--look-muted`, background none.
  - Both are the same under both system themes.

**F2. Documentation. Does not block; to be fixed before the merge.** The same file, row U9. Not the human's words.
- Replace "The colours are placeholders: record the colours you want, or "keep"." with:
  > The strip is dark red with light text and a thin red edge, the same in both themes: record what you would change, or "keep".
- Clause check: ground `--look-refusal`, text `--look-refusal-ink`, edge `--look-refusal-edge-line`. All three stand at the head of `look.css`, which has no rule by system theme for them. The tester found 0 of 371 unequal between the themes.

No Correctness, Evidence or Architecture finding.

**Observation, no change asked here:** in `styles.css` the variables `--attention-bg`, `--attention-fg`, `--status-item-bg` and `--status-item-fg` no longer reach the strip, the refusals or the status items. The form leaves that file alone. The node for the strip's kinds may remove them.

## To the advisor, in one place

1. The words of rows K3 and U9 (ADV-2026-12-31-49 item 5). My drafts are above; the reviewer tries them against the app first.
2. My reading that the rows item 127 leaves out without a count are not a third path, because they have no readable place. If the advisor reads it otherwise, section 5's stop applies.
3. The third-path node can be closed on the symbols of check 2. Its first step, following it to the screen, was not done. A test of the sequence named there would pin it; that is not this piece's work.
4. For the sitting list:
   - the export sentence's text contrast goes from 14.80 to 8.43 to 1, still above 4.5;
   - the plain look stands while the view moves;
   - scrolled text crosses the strip's top or bottom line;
   - "The project was saved." keeps a refusal's look until its node.

## Read

**Files at HEAD:** `look.css`, `styles.css` (parts), `App.tsx` (parts), `residencyStatus.ts`, `unplacedRows.ts`, `candidateArmSession.ts`, `tileIngest.ts`, `tileResidentSet.ts`, `WorkingCanvas.tsx` (parts), `ConditionView.tsx`, `ProblemsTab.tsx`, `RefusalBlock.tsx`, `OriginMismatchState.tsx`, `ConsolePanel.tsx` and `PublishPanel.tsx` (parts), the changed tests, `candidateArmSession.refusal.test.ts` (part), `MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md` (parts), docs 01 and 09, ADR-010 (rules 4 to 7), ADR-018.
**At MAIN:** the form, the rulings it cites, the plan nodes named here, the two earlier architect reads, `reopenNotices.ts` and `saveProject.ts` (by search), the session's guards.
**Beside them:** the diff, `ci.txt`, both reports, `PAIRS.tsv`.
**Pictures opened, head, 1366 light unless said:** a-fits, e-two-items (light and contrast), s-strip-one, s-strip-overflow, s-strip-overflow-end, s-strip-saved (contrast), s-session-ended, p-problems-reopen, r-export-refusal, n-name-refused, x-scope-summary. Base: s-strip-overflow.

REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
