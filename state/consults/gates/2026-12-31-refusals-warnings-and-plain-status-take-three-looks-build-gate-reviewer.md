VERDICT: PASS WITH NOTES — the three looks at eb6d66cff, reviewer: lines 121 of 238, files 5 of 6; colours as approved yes; rows of 2.3 true 29 of 29, missing 0; the inset edge at 1 px holds; a third path no; boxes that differ 0; lowest ratios text 7.21, edge 3.09; tests hold their claims 3 of 3; mutations red as named 2 of 3; walkthrough rows untrue 2; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/refusals-warnings-and-status-take-three-looks @ eb6d66cff3632db76fe0ff871e41a9ed1c19b615

The third mutation is my own and was not red: see check 11. The sixth file is the walkthrough, still to come. Two Documentation findings, D1 and D2, must be fixed before the merge.

**1. Bounds** (own script). App.tsx 3 of 6; App.viewShown.test.tsx 12 of 45; look.css 53 of 90; residencyStatus.test.ts 37 of 60; residencyStatus.ts 16 of 25. Together 121. `styles.css`, the kernel, the engine, `protocol/`, `renderer/` and `src-tauri` are unchanged. App.tsx has one new import and one changed `className`; no handler line changes.

**2. Colours.**
- Refusal `#3b1f22`, `#f7dedb`, edge `#d9736b`; warning ground `#33291a`: each as approved, each once in `look.css` as a number.
- `--look-warning` and `--look-muted` stood there already and are used, not written again.

**3. Section 2.3, all 29 rows.** Every new rule starts with `html`, so it beats the single class in `styles.css`, which loads later. The plain rule names both classes, so it beats the warning's. Base looks are as the form says; each row's look at HEAD is the one its row gives.

| Rows | Picture at head |
|---|---|
| Status item, 11 rows: whole view | a-fits (plain) |
| rows not read; areas not loaded; part failed | b-unread-row; s3-areas-not-loaded; d-tile-failed |
| over the budget; stopped | c-paused (the paused form only); d-cancel-stopped |
| no load of this view; of this file; ceiling | d-first-failed-view; d-first-failed-file (one of two forms); s11-ceiling-status |
| farthest not drawn; "Tile filling stopped" | none: by the rules |
| Selection ended; filter scan incomplete | e-two-items, g1-feature-notice-ended; x-scan-incomplete |
| The two export sentences | x-scope-summary, x-scope-whole (none of the place before the summary) |
| "holds at most"; attributes memory limit | none: by the rules |
| Strip, 7 rows | s-session-ended, s-load-row, s-load-other, s-strip-ceiling, s-record-filter, s-record-style, s-strip-saved, s-not-saved, s-strip-one, s-reopen-chosen, p-problems-reopen |
| `.admission-refusal` | r-layers, r-filter, r-command, r-console, r-table, r-export (not the recovery offer, not the cards) |
| `.publish-notice` | n-name-taken, n-name-refused, n-summary-changed (not "an export is running") |
| `.error-banner`, `.origin-mismatch-state`, `.console-entry-unclassified` | none: by the rules. The origin's amber line and the Console entry's bold weight stay |

I searched the product for every use of the changed classes. No sentence changes its look outside the table, so there is no stop.

**4. Section 2.2.** `residencyStatusLook` names all five kinds and has no default. It is plain exactly where the text has nothing partial, nothing failed, `unread` at zero and no `more`. I found no state in which look and text disagree. Its product caller is App.tsx.

**5. A third path: none found, by reading.** The node's candidate is closed at this head, in `candidateArmSession.ts`:
- `reissueUnrestricted` raises `untiledLookGeneration` before any await.
- The batch handler of `issueUntiledQuery` drops a batch whose generation is old.
- `wasCurrent` carries the generation, and `lookDeliveredAll` is set only under it.

An earlier load that ends clean can therefore no longer claim that everything was delivered. One thing to state beside the sentence, already in KNOWN-LIMITATIONS item 127: rows with no geometry or an empty point are left out without a count. They have no readable place, so none is "in view".

**6. Section 2.4.** Two lines are missing from its table (finding D3). No element of the "does not touch" list is matched by a changed rule.

**7. Boxes.** My own comparison of the facts: 2274 elements; box, font, padding, margin, border width and style differ on 0. No new rule sets any of them. Both themes at head: 0 of 1162 pairs differ. The refusal's red edge still stands (r-layers-refusal, r-filter-exhausted).

**8. The inset edge: 1 px holds.**
- **Four sides:** whole in every strip whose content fits, in Problems (p-ended-and-refusal) and on `.publish-notice` (n-name-taken).
- **Scrolled strip:** letters cross the line, 388 of 742 columns at the bottom in s-strip-overflow and 382 at the top in s-strip-overflow-end. At full size the line reads through the gaps, and the two sides stay whole. This is an ordinary cut of scrolling text. A real border would avoid it and would change the box, which section 2.5 forbids.
- **Button:** "2 more in Problems" stands clear of the line (s-strip-overflow-end).
- **Scrollbar:** the line is whole beside it, with two columns of ground between.
- **Two lines at a session's end** (s-session-ended): the form orders this. It reads as a box inside a strip.
- **r-export-refusal:** its top and bottom lines are outside the panel's scrolled view, not missing.
- **Forced colours:** no edge, as section 2.1 says; all words legible.
- **Contrast inside:** 4.71 to 1 everywhere (4.60 as painted).
- **Contrast outside:** 5.28 on the panel, 5.81 on the empty map, 3.61 on the divider above. Where map data lies directly under the lower line it is below 3: 1.72 on `#3b65b6` in s-load-row, about 1.04 against solid default points. Map colours are the user's, so no fixed colour can hold there. The line stays visible by its inner side. Width does not enter into it.

**9. The pictures.** I opened all 80 pairs and both forced-colour pictures, and computed where each pair differs.
- What differs is what section 3 predicts.
- No word is cut, hidden or moved that was not so at base. r-reopen-not-found has text running past its box in both.
- p-session-ended at 1280 light and 1366 dark is equal at base and head.
- The map's fill colour differs in some pairs (s-strip-saved, s-strip-one, s-not-saved, r-reopen-not-found, s-reopen-chosen, p-problems-saved, p-problems-link). By inference that is the style change which n-summary-changed needed, made in the main run at head and in another run at base. It is not the piece.
- No colour tells what no word tells.
- **Paths:** the Layers row shows the start of a path under D:\wt-data in most pictures, and under C:\dev\spatial-ide in x-scan-incomplete. r-export-refusal shows a whole path under D:\wt-data. No person's name, no profile path.

**10. Ratios, own script.** Lowest of each kind at head:
- **Text:** 7.21, a refusal's code line at 75 %. Plain 8.14, warning 8.43, refusal 11.69, buttons 14.77.
- **Edges:** 3.09, a strip button against its own face and against the 2 px ring. The same edge against the refusal's ground would be 2.76, which is why the ring is there. Refusal edge 4.71.
- **Focus ring:** 8.32 against the strip, 9.32 against face and ring. At base in light it was 1.47 against the strip, so this is better.

One thing falls: the strip's scrollbar thumb (finding N1).

**11. Tests.** Both files are green at HEAD, 63 of 63, and the typecheck exits 0. I used my own vitest configuration, with a stand-in for the generated notice text, which only a cargo run writes.
- **M1**, in `residencyStatus.ts`: `=== "partial-failure" && unread === 0n && !more ? "plain"` style terms dropped, the line then reading `return status.settled !== "partial" && status.settled !== "partial-failure" ? "plain" : "warning";`. R1 and R3 fail, as named.
- **M2**, in App.tsx: the look put behind `(globalThis as any).kept ||=`. R2 fails, as named: "the plain look went with the sentence".
- **M3**, my own, in App.tsx: the class is taken from the last status that carries a `settled` reading. **All 63 pass.**

M3 is also the plainest reading of the form's words for R2's mutation, "the class is kept from the last settled status". R2 proves its claim for the one change it makes, whole view to "some areas were not loaded". It does not prove it for a change to a sentence with no settled reading, such as "Filling stopped". The shipped line takes class and words from the same value in the same render, so no fault is open. See E1.

**12. Comments.** The four corrected ones are true clause by clause, as is the added 2.76 to 1. Two older ones in `look.css` give a reason that has gone: see D4.

**13. Walkthroughs.** One is live, `frontends/shell/MANUAL-WALKTHROUGH.md`; the rest are records. The README, docs and KNOWN-LIMITATIONS describe none of these looks.
- **Still hold:** A8 and D3 ("red banner"); B2, D2, E5, H1, I1, I4, M7, AH1 and the dated pointer after Part H ("red-bordered"); E3 ("red-outlined"). D2 holds better than before, since the strip had no edge.
- **Untrue:** K3 and U9.

*Row K3, OLD*, from and up to these words, both included:
`**Look at the status line's own background color across both K2 and this step — it has not changed**` … `This was left open at P4 (out of that phase's scope) rather than silently resolved either way.`

*My NEW:*
`**Compare the status line's look in K2 and in this step: it changes with the text.** In K2 the sentence is amber on a dark amber ground. Here it is the status bar's own muted grey, with no ground and no edge. **Judge:** does the plain look read as "nothing is missing here", and the amber as "something is missing", each with its words?`

*The architect's words for K3:* every clause is true. Amber on a ground of its own: c-paused. Grey with no ground: a-fits. **I would enter the architect's:** shorter, and the question leads the answer less.

*Row U9, OLD:* `The colours are placeholders: record the colours you want, or "keep".`

*My NEW:* `The strip looks the same in both themes: pale text on a dark red ground, with a thin lighter red line round the strip and one more round the message. Say "keep", or name what you would change.`

*The architect's words for U9:* every clause is true (s-session-ended, 1280 light and 1366 dark). They name one edge; the row's own state shows two, and a reader could report the second as a fault. **I would enter the architect's with one clause added:**
`The strip is dark red with light text and a thin red edge, and the message in it has a thin red edge of its own, the same in both themes: record what you would change, or "keep".`

Both rows together cost 4 lines of the 12. K3 and U9 are not the human's wording.

**14. Suites and CI.** All six ran at eb6d66cff with a clean tree, each exit 0, no FAIL line: conditions 15 of 15; selection 18, with one SKIP of a recorded observation; layout 13; publish 5; admission 14; reopen 12. The tester writes 21 for layout and 14 for reopen (finding E2). `ci.txt` gives CI at this commit, pull request 546: build, typecheck with vitest and cargo test, sign-off, no profile path and ported notices, all success. I rest on that file and did not ask the service.

**15. The human's three rules.**
- **What an export contains is said where it was said:** same words, same place, now in the look of a warning. Contrast of the sentence: base 14.8 to 1 (`#edf1f6` on `#201c22` as painted), head 8.43 to 1 (`#f5bd75` on `#33291a`), the same in both themes. The text contrast is lower and well above 4.5; the sentence now stands out by colour, where before it looked like ordinary text.
- **No control does anything else than before:** no handler line changes.
- **The map keeps its size:** its box and its canvas's box are equal at base and head in every state measured.

**16. Posture.**
Posture (a): changes nothing. Only colours, one class and one pure function; no permission, grant or audit of docs/09 is touched.
Posture (b): changes nothing. No line of the data plane or of how it admits a consumer (ADR-019, ADR-020).
Posture (c): changes nothing. The page gains no command and no call.

**FINDINGS**

*Correctness:* none.

*Evidence*
- **E1, not blocking.** R2 passes under M3. Change proposed: one more step in the app test, from the whole-view sentence to a status with no `settled` field that is a warning (a fill cancelled, "Filling stopped — …"), asserting that the plain class is gone. I do not hold it owed before the merge.
- **E2, not blocking.** In the tester's report, suites table: layout "21 PASS" should read "13 PASS", reopen "14 PASS" should read "12 PASS" (`suite-layout.log`, `suite-reopen.log`, `layout-results`). No outcome changes. To be corrected where the figures are carried on.

*Architecture*
- **N1, not blocking.** The strip's scrollbar thumb, `#424b58`, stood at 7.22 to 1 on the base's light strip and stands at 1.69 on the new ground. In the dark theme it was 1.74, and on the app's panels it is 1.90. The cut line of text still shows that more follows (s-strip-overflow). The form does not name it.

*Documentation, none blocking the verdict*
- **D1, must be fixed before the merge.** Row K3 says that the status line's colour "has not changed (same dark red …)". Words in check 13.
- **D2, must be fixed before the merge.** Row U9 calls the colours placeholders. Words in check 13.
- **D3.** Section 2.4's table leaves out: (i) the line that counts repeats, "Raised … times in all. The latest:" (`raisedTimesText`), which can stand on a reopen notice; (ii) "A selection made by clicking is not saved." also after a save that failed (`saveProject.ts`), while the table puts it only under a save that was made. Each keeps the strip's one look, so nothing is drawn wrongly. For the node on the strip's kinds of line.
- **D4, optional.** In `look.css`: "Keep the panel behind a refusal inside the offer." and "… the scope, columns and filter warning retain their grounds." A refusal and the filter warning now bring opaque grounds of their own. In `styles.css`, `--attention-*` and `--status-item-*` no longer reach the screen, and the comment "Colours are P6 placeholders" speaks of them too. That file is outside this piece; a later cleanup.

**FOR THE ADVISOR**
1. The words of K3 and U9 (check 13).
2. E1: is the further step of R2 wanted in this piece or later?
3. N1: is the thumb accepted as it is in the dark theme today, or a small node?
4. For knowledge: outside the strip's lower line, over map data, contrast is under 3 to 1; the inner side holds.
5. D3, for the strip's node.
6. The tester's own departure, in that report: two processes were ended by a match of their command line, not by the id of the launch. By the tester's inference they were the tester's own.

**PICTURES OPENED:** every base and head picture of `PAIRS.tsv`, 82 rows, laid base beside head in D:/wt-data/p11-1231/gate/r/sheets; small ones at full size, whole windows reduced, the strip's edge again enlarged three times. I rest on those named in checks 3, 8, 9 and 13.

**CHECKOUT:** D:/wt/gate-p11-r at eb6d66cff, status empty, no difference. `npm ci` was run in `frontends/shell` and `renderer/bundle-viewer` (ignored folders). Nothing of mine runs. Scripts and logs: D:/wt-data/p11-1231/gate/r. Ended about 01:32 UTC, 2027-01-01.

REPORT PATH: state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
