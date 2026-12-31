# Layers and the spinner, preview 2: pictures and readings

Facts only. Base: 727326f7564b358c0b0cfc4f3f4cb4cb7fa08c04. Head: b7530f051 (the three patches of in/ly-v2 applied by `git am` on the base, unchanged; `frontends/shell/src/look.css`, 149 lines added). Order: in/ly-v2/order.md (ADV-2026-12-28-16). Taken 2026-12-28.

## How it was taken

- The app was the shell's dev launch of the checkout through `frontends/shell/e2e/lib.mjs`, one app at a time, on stores and audit folders under my run folder. The script is t-ly/p2/ly2.mjs, the comparison t-ly/p2/compare2.mjs, the raw readings t-ly/p2/facts/.
- Base readings and base pictures are preview 1's (ly-base, t-ly/facts/) except the four readings' base side (the answers on the recovery offer, and Save project already in the panel), which were taken again at the base with corner points: ly-base-2, t-ly/p2/facts/base-*.
- Widths 200 and 260 px, set by dragging the Layers splitter. The form's third width, the default, is 260 px in the code. Windows 1366 x 768 and 1280 x 800.
- "light" and "dark" in a name are the colour-scheme media the script set. `look.css` declares `color-scheme: dark`.
- PAIRS.tsv lists each head picture and its base picture. The four spinner pair pictures have "-" for a base: at the base no pair of spinner pictures exists.
- No real click was made on an Open button, because each one opens the native file picker, which the harness cannot drive; the open was started through the suites' own hooks.

## The states

| name | how it was reached |
|---|---|
| s1-nothing | fresh launch |
| s2-open | openPath, filter-zoned.parquet |
| s3-flight | openPath with a declared identity `id` on slow-filter-scan.parquet; pictures taken from screencast frames painted while the liveness line stood, readings taken inside the page at the first change of Layers in which it stood |
| s4-recovery | a copy of a store of mine holding two unsaved records (parcels-a, parcels-b) |
| s5-no-crs | openPath, no-crs-refused.parquet |
| s6a-no-identity | openPath, string-id-refused.parquet |
| s6b-no-identity-rowchoice | openPath, dupkey-refused.parquet |
| s6c-declare-offer, -expanded | openPath, no-id-column.parquet (an extra state) |
| s6d-no-identity-no-choice | openPath, dupkey-refused.parquet with identity `id` declared |
| s7-question | a copied project folder, e2eOpenProjectFolder |
| s8-not-found | the saved data file renamed, e2eOpenProjectFolder |
| s9-export-ask | an open asked while a publish export of 100k-happy-path ran |

## The ring's two pictures

An open started from the views of the set ended too soon for two pictures 200 ms apart. The pairs are from a further plain open of skp-filter-cancel-late-match.parquet with a dataset open behind (label "Opening..."): 267 ms apart at 260, 300 ms apart at 200. The first further open at each width ended without the liveness line having stood; the second gave no pair; the third gave the pair.

## Readings to be read with the tables

- L3, what stands at a point: a screenshot call takes longer than most of these opens, so many of the point readings in the L3 table were read after the open had ended; each row says which. At the head the two points were read again inside the page while Cancel stood (the second table). At the base only the rows marked "yes" say what stood there while Cancel stood. By the boxes alone, Cancel's box holds one of the two old centres in the base cases "Open GeoParquet, 260" and in no other.
- L4 and the ordinary Recover (no Save project before the press): at the head nothing that answers stands at the pressed box's centre or corners, at 200 and at 260. At the base at 200 the two bottom corners are on the Recover of parcels-b.
- After Discard: the Discard of parcels-b stands at the pressed box's centre and top left, at both widths and both windows, at the head; **this is at the base too**.
- Recover with Save project already in the panel: the Recover of parcels-b stands at the pressed box's centre at the head at both widths. At 260 **this is at the base too**. At the base at 200 the centre is on the panel, the top corners on the Discard of parcels-b and the bottom corners on the row under the offer. Read at 1366 x 768, light, only; both widths were reached on the first try at both sides.
- L5: the last line was checked vertically only. With the definition open at 200 px the panel also scrolls sideways at both sides.
- L2: at 200 px the panel scrolls sideways at both sides in s5 and s6a to s6d, by the same amounts (214/185, 223/185).

## L1. Boxes of every button, field and summary of Layers

Views compared (state x width x window x theme): 104. Boxes compared 646, moved 622, resized 0 (a difference over 0.5 px; each view counts its boxes). In the view lists, 260/1366/l means width 260, window 1366, light.

| state and width | views | boxes compared | moved | resized |
|---|---|---|---|---|
| s1-nothing w200 | 4 | 8 | 8 | 0 |
| s1-nothing w260 | 4 | 8 | 8 | 0 |
| s2-open w200 | 4 | 16 | 16 | 0 |
| s2-open w260 | 4 | 16 | 16 | 0 |
| s3-flight w200 | 4 | 20 | 20 | 0 |
| s3-flight w260 | 4 | 18 | 18 | 0 |
| s4-recovery w200 | 4 | 24 | 24 | 0 |
| s4-recovery w260 | 4 | 24 | 24 | 0 |
| s5-no-crs w200 | 4 | 40 | 40 | 0 |
| s5-no-crs w260 | 4 | 40 | 40 | 0 |
| s6a-no-identity w200 | 4 | 28 | 28 | 0 |
| s6a-no-identity w260 | 4 | 28 | 28 | 0 |
| s6b-no-identity-rowchoice w200 | 4 | 28 | 28 | 0 |
| s6b-no-identity-rowchoice w260 | 4 | 28 | 28 | 0 |
| s6c-declare-offer-expanded w200 | 4 | 36 | 32 | 0 |
| s6c-declare-offer-expanded w260 | 4 | 36 | 32 | 0 |
| s6c-declare-offer w200 | 4 | 20 | 20 | 0 |
| s6c-declare-offer w260 | 4 | 20 | 20 | 0 |
| s6d-no-identity-no-choice w200 | 4 | 32 | 28 | 0 |
| s6d-no-identity-no-choice w260 | 4 | 32 | 28 | 0 |
| s7-question w200 | 4 | 28 | 24 | 0 |
| s7-question w260 | 4 | 28 | 24 | 0 |
| s8-not-found w200 | 4 | 20 | 20 | 0 |
| s8-not-found w260 | 4 | 20 | 20 | 0 |
| s9-export-ask w200 | 4 | 24 | 24 | 0 |
| s9-export-ask w260 | 4 | 24 | 24 | 0 |

### Each resized box

| control | text | base w x h | head w x h | preview 1 head w x h | text lines base/head | wrapping | views |
|---|---|---|---|---|---|---|---|

## L2. Each block of Layers: distance to the panel's left and right inner edge (px), and sideways scroll

The inner edge is the panel's client area (a vertical scrollbar is outside it). A negative right distance is a box that reaches past the edge.

| block | base left / right | head left / right | views |
|---|---|---|---|
| h2.region-heading#1 | 0 / 0 | 0 / 0 | s1-nothing (all 8); s2-open (all 8); s3-flight (all 8); s4-recovery (all 8); s5-no-crs (all 8); s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8); s6d-no-identity-no-choice (all 8); s7-question (all 8); s8-not-found (all 8); s9-export-ask (all 8) |
| div.admission-panel#1 | 0 / 0 | 0 / 0 | s1-nothing (all 8); s2-open (all 8); s3-flight (all 8); s4-recovery (all 8); s5-no-crs (all 8); s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8); s6d-no-identity-no-choice (all 8); s7-question (all 8); s8-not-found (all 8); s9-export-ask (all 8) |
| button#1 | 16 / 46.5 | 16 / 46.5 | s1-nothing (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s2-open (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s4-recovery (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s8-not-found (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s9-export-ask (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-open-project#1 | 16 / 78.3 | 16 / 78.3 | s1-nothing (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s2-open (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s4-recovery (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s8-not-found (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s9-export-ask (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button#1 | 16 / 106.5 | 16 / 106.5 | s1-nothing (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s2-open (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s4-recovery (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s8-not-found (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s9-export-ask (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-open-project#1 | 16 / 138.3 | 16 / 138.3 | s1-nothing (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s2-open (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s4-recovery (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s8-not-found (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s9-export-ask (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.save-project#1 | 0 / 109.9 | 16 / 93.9 | s2-open (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s8-not-found (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s9-export-ask (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| div.layers-row#1 | 0 / 0 | 0 / 0 | s2-open (all 8); s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l 260/1280/d 260/1280/l 260/1366/d); s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8); s6d-no-identity-no-choice (all 8); s7-question (all 8); s8-not-found (all 8); s9-export-ask (all 8) |
| button.save-project#1 | 0 / 169.9 | 16 / 153.9 | s2-open (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s3-flight (260/1280/d 260/1280/l 260/1366/d); s6c-declare-offer (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s8-not-found (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s9-export-ask (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button#1 | 16 / 104.3 | 16 / 104.3 | s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-open-cancel#1 | 121.7 / 20.8 | 16 / 126.5 | s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| div.admission-open-liveness#1 | 16 / 16 | 16 / 16 | s3-flight (all 8) |
| button#1 | 16 / 164.3 | 16 / 164.3 | s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-open-project#1 | 95.7 / 58.6 | 16 / 138.3 | s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-open-cancel#1 | 16 / 186.5 | 16 / 186.5 | s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| div.recovery-offer#1 | 0 / 0 | 8 / 8 | s4-recovery (all 8) |
| h2.recovery-heading#1 | 0 / 0 | 16 / 16 | s4-recovery (all 8) |
| ul.recovery-entries#1 | 0 / 0 | 16 / 16 | s4-recovery (all 8) |
| li.recovery-entry#1 | 40 / 0 | 20 / 20 | s4-recovery (all 8) |
| li.recovery-entry#2 | 40 / 0 | 20 / 20 | s4-recovery (all 8) |
| button#1 | 16 / 31.5 | 16 / 31.5 | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6a-no-identity (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-open-project#1 | 16 / 63.3 | 16 / 63.3 | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6a-no-identity (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| div.admission-refusal#1 | 16 / 16 | 16 / 16 | s5-no-crs (all 8); s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6d-no-identity-no-choice (all 8) |
| form.crs-assertion-form#1 | 16 / 16 | 8 / 8 | s5-no-crs (all 8) |
| p.crs-assertion-claim-notice#1 | 16 / 16 | 16 / 16 | s5-no-crs (all 8) |
| fieldset.crs-assertion-catalog#1 | 18 / 18 | 18 / 18 | s5-no-crs (all 8) |
| fieldset#1 | 18 / -29 | 18 / -29 | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| label.crs-assertion-identifier#1 | 16 / -8 | 16 / -8 | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button#2 | 16 / 58.9 | 16 / 58.9 | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button#1 | 16 / 91.5 | 16 / 91.5 | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6a-no-identity (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-open-project#1 | 16 / 123.3 | 16 / 123.3 | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6a-no-identity (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| fieldset#1 | 18 / 18 | 18 / 18 | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6a-no-identity (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| label.crs-assertion-identifier#1 | 16 / 52 | 16 / 52 | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button#2 | 16 / 118.9 | 16 / 118.9 | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| form.identity-declaration-form#1 | 16 / 16 | 8 / 8 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6d-no-identity-no-choice (all 8) |
| p.identity-declaration-cost-notice#1 | 16 / 16 | 16 / 16 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6c-declare-offer-expanded (all 8); s6d-no-identity-no-choice (all 8) |
| fieldset.identity-declaration-candidate-list#1 | 18 / 18 | 18 / 18 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6c-declare-offer-expanded (all 8); s6d-no-identity-no-choice (all 8) |
| fieldset#1 | 18 / -38 | 18 / -38 | s6a-no-identity (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button#2 | 16 / 35.9 | 16 / 35.9 | s6a-no-identity (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| div.admission-row-position#1 | 16 / 16 | 8 / 8 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8) |
| p.admission-row-position-explanation#1 | 16 / 16 | 16 / 16 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8) |
| button.admission-row-position-choose#1 | 16 / 16 | 16 / 16 | s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8) |
| button#2 | 16 / 95.9 | 16 / 95.9 | s6a-no-identity (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| details.admission-declare-identity#1 | 16 / 16 | 8 / 8 | s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8) |
| summary#1 | 16 / 16 | 16 / 16 | s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8) |
| p.admission-declare-identity-first-line#1 | 16 / 16 | 16 / 16 | s6c-declare-offer-expanded (all 8) |
| form.identity-declaration-form#1 | 16 / 16 | 16 / 16 | s6c-declare-offer-expanded (all 8) |
| button.save-project#1 | 0 / 94.9 | 16 / 78.9 | s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.save-project#1 | 0 / 154.9 | 16 / 138.9 | s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| div.admission-reopen-question#1 | 16 / 16 | 8 / 8 | s7-question (all 8) |
| p#1 | 16 / 16 | 16 / 16 | s7-question (all 8); s8-not-found (all 8) |
| button.admission-reopen-copy#1 | 16 / 128 | 16 / 128 | s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-reopen-same#1 | 16 / 65 | 16 / 65 | s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-reopen-cancel#1 | 16 / 95.4 | 16 / 95.4 | s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-reopen-copy#1 | 16 / 188 | 16 / 188 | s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-reopen-same#1 | 72 / 69 | 80 / 61 | s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| button.admission-reopen-cancel#1 | 16 / 155.4 | 16 / 155.4 | s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| div.admission-reopen-not-found#1 | 16 / 16 | 8 / 8 | s8-not-found (all 8) |
| button.admission-reopen-relink#1 | 16 / 36.1 | 16 / 36.1 | s8-not-found (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| button.admission-reopen-relink#1 | 16 / 96.1 | 16 / 96.1 | s8-not-found (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| div.open-during-export-ask#1 | 16 / 16 | 16 / 16 | s9-export-ask (all 8) |

### The panel's scrollWidth / clientWidth

| base | head | scrolls sideways base | scrolls sideways head | views |
|---|---|---|---|---|
| 200 / 200 | 200 / 200 | no | no | s1-nothing (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s2-open (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s4-recovery (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s7-question (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s8-not-found (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s9-export-ask (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| 260 / 260 | 260 / 260 | no | no | s1-nothing (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s2-open (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s4-recovery (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s7-question (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s8-not-found (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s9-export-ask (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| 214 / 185 | 214 / 185 | yes | yes | s5-no-crs (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| 245 / 245 | 245 / 245 | no | no | s5-no-crs (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6a-no-identity (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l 260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| 223 / 185 | 223 / 185 | yes | yes | s6a-no-identity (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l 200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |

### Elements inside the panel that scroll sideways at one side alone

| side | element | views |
|---|---|---|
| head | span.layers-row-label scrollWidth 417 clientWidth 44 | s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| base | span.layers-row-label scrollWidth 473 clientWidth 44 | s6d-no-identity-no-choice (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| head | span.layers-row-label scrollWidth 417 clientWidth 104 | s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |
| base | span.layers-row-label scrollWidth 473 clientWidth 104 | s6d-no-identity-no-choice (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |

## L3. The two Open buttons and the box of Cancel

No real click was made: each Open button opens the native file picker, which the harness cannot drive. The open was started through the suites' own hooks (openPath for the GeoParquet button, e2eOpenProjectFolder for the project button). Boxes were read before, and Cancel's box in the first change of the panel in which it stands.

| side | open started for | width | window | old box GeoParquet | old box project | box of Cancel | Cancel over old GeoParquet box | Cancel over old project box | at the started button's old centre | at the other button's old centre | open still in flight at these two readings |
|---|---|---|---|---|---|---|---|---|---|---|---|
| base | Open GeoParquet | 260 | 1366 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 16 y 105 57.5x21 | no (gap 2 px) | yes, 57.5 x 21 px | button "Opening…" (disabled) | button.admission-open-cancel "Cancel" | yes |
| base | Open GeoParquet | 260 | 1280 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 16 y 105 57.5x21 | no (gap 2 px) | yes, 57.5 x 21 px | button "Opening…" (disabled) | button.admission-open-cancel "Cancel" | yes |
| base | Open GeoParquet | 200 | 1366 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 121.7 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | yes |
| base | Open GeoParquet | 200 | 1280 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 121.7 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | NO: read after the open had ended |
| base | Open project | 260 | 1366 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 139.5 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| base | Open project | 260 | 1280 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 139.5 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| base | Open project | 200 | 1366 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 121.7 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| base | Open project | 200 | 1280 | x 16 y 82 137.5x21 | x 16 y 105 105.7x21 | x 121.7 y 105 57.5x21 | no (gap 2 px) | no (gap -21 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| head | Open GeoParquet | 260 | 1366 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | NO: read after the open had ended |
| head | Open GeoParquet | 260 | 1280 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | NO: read after the open had ended |
| head | Open GeoParquet | 200 | 1366 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | NO: read after the open had ended |
| head | Open GeoParquet | 200 | 1280 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button "Open GeoParquet…" | button.admission-open-project "Open project…" | NO: read after the open had ended |
| head | Open project | 260 | 1366 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| head | Open project | 200 | 1366 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| head | Open project | 200 | 1280 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" | NO: read after the open had ended |
| head | Open project | 260 | 1280 | x 16 y 80 137.5x21 | x 16 y 109 105.7x21 | x 16 y 138 57.5x21 | no (gap 37 px) | no (gap 8 px) | button.admission-open-project "Open project…" | button "Open GeoParquet…" (disabled) | yes |

A row marked NO says nothing about what stood at the point while Cancel stood; its boxes are from the first change and hold. At the head, the two points were read again inside the page at the first change of Layers with Cancel:

| open started for | width | window | at the old GeoParquet box's centre | at the old project box's centre |
|---|---|---|---|---|
| Open GeoParquet | 260 | 1366 | button "Opening…" (disabled) | button.admission-open-project "Open project…" (disabled) |
| Open GeoParquet | 260 | 1280 | button "Opening…" (disabled) | button.admission-open-project "Open project…" (disabled) |
| Open GeoParquet | 200 | 1366 | button "Opening…" (disabled) | button.admission-open-project "Open project…" (disabled) |
| Open GeoParquet | 200 | 1280 | button "Opening…" (disabled) | button.admission-open-project "Open project…" (disabled) |
| Open project | 260 | 1366 | button "Open GeoParquet…" (disabled) | button.admission-open-project "Opening project…" (disabled) |
| Open project | 260 | 1280 | button "Open GeoParquet…" (disabled) | button.admission-open-project "Opening project…" (disabled) |
| Open project | 200 | 1366 | button "Open GeoParquet…" (disabled) | button.admission-open-project "Open project…" (disabled) |
| Open project | 200 | 1280 | button "Open GeoParquet…" (disabled) | button.admission-open-project "Open project…" (disabled) |

## L4. What stands at the pressed point after the answer

The buttons of the question and Recover and Discard were pressed with a real mouse click. The relink button of the not-found block opens the native picker: its handler was run through e2eRelinkFile and the point is the button's own centre.

| side | press | box pressed | at the point before | first frame after the block left | after 2.5 s | scrollTop/clientWidth | preview 1 head: box pressed; after 2.5 s |
|---|---|---|---|---|---|---|---|
| base | question cancel w260 1366 | x 16 y 414 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question same w260 1366 | x 72 y 391 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question copy w260 1366 | x 16 y 391 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question cancel w260 1280 | x 16 y 414 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question same w260 1280 | x 72 y 391 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question copy w260 1280 | x 16 y 391 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | question cancel w200 1366 | x 16 y 500 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | question same w200 1366 | x 16 y 477 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | question copy w200 1366 | x 16 y 454 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | question cancel w200 1280 | x 16 y 500 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | question same w200 1280 | x 16 y 477 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | question copy w200 1280 | x 16 y 454 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | not found relink w260 1366 | x 16 y 265 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | not found relink w260 1280 | x 16 y 265 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | - |
| base | not found relink w200 1366 | x 16 y 328 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| base | not found relink w200 1280 | x 16 y 328 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | - |
| head | question cancel w260 1366 | x 16 y 414 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 414 88.6x21; aside.region-layers |
| head | question same w260 1366 | x 80 y 385 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 80 y 385 119x21; aside.region-layers |
| head | question copy w260 1366 | x 16 y 385 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 385 56x21; aside.region-layers |
| head | question cancel w260 1280 | x 16 y 414 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 414 88.6x21; aside.region-layers |
| head | question same w260 1280 | x 80 y 385 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 80 y 385 119x21; aside.region-layers |
| head | question copy w260 1280 | x 16 y 385 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 385 56x21; aside.region-layers |
| head | question cancel w200 1366 | x 16 y 506 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 506 88.6x21; aside.region-layers |
| head | question same w200 1366 | x 16 y 477 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 477 119x21; aside.region-layers |
| head | question copy w200 1366 | x 16 y 448 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 448 56x21; aside.region-layers |
| head | question cancel w200 1280 | x 16 y 506 88.6x21 | button.admission-reopen-cancel "Do not open" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 506 88.6x21; aside.region-layers |
| head | question same w200 1280 | x 16 y 477 119x21 | button.admission-reopen-same "The same project" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 477 119x21; aside.region-layers |
| head | question copy w200 1280 | x 16 y 448 56x21 | button.admission-reopen-copy "A copy" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 448 56x21; aside.region-layers |
| head | not found relink w260 1366 | x 16 y 261 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 261 147.9x21; aside.region-layers |
| head | not found relink w260 1280 | x 16 y 261 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/260 -> 0/260 | x 16 y 261 147.9x21; aside.region-layers |
| head | not found relink w200 1366 | x 16 y 324 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 324 147.9x21; aside.region-layers |
| head | not found relink w200 1280 | x 16 y 324 147.9x21 | button.admission-reopen-relink "Choose the data file…" | aside.region-layers | aside.region-layers | 0/200 -> 0/200 | x 16 y 324 147.9x21; aside.region-layers |

Recover and Discard with two entries are in the four readings below.

## L5. The longest CRS definition of the suites' fixtures, width 200, scrolled to its end

| side | window | definitions | characters | scrollTop | scrollHeight | clientHeight | box top..bottom | last character top..bottom | panel top..bottom | last line inside the box and the panel |
|---|---|---|---|---|---|---|---|---|---|---|
| base | 1366 | 2 | 3919 | 2478 | 2670 | 192 | 512.6..704.6 | 689.6..704.6 | 40..720 | yes |
| base | 1280 | 2 | 3919 | 2478 | 2670 | 192 | 544.6..736.6 | 721.6..736.6 | 40..752 | yes |
| head | 1366 | 2 | 3919 | 2478 | 2670 | 192 | 512.6..704.6 | 689.6..704.6 | 40..720 | yes |
| head | 1280 | 2 | 3919 | 2478 | 2670 | 192 | 544.6..736.6 | 721.6..736.6 | 40..752 | yes |

## L6. The spinner beside "opening"

| base | head | preview 1 head | views |
|---|---|---|---|
| not there | not there | not there | s1-nothing (all 8); s2-open (all 8); s4-recovery (all 8); s5-no-crs (all 8); s6a-no-identity (all 8); s6b-no-identity-rowchoice (all 8); s6c-declare-offer-expanded (all 8); s6c-declare-offer (all 8); s6d-no-identity-no-choice (all 8); s7-question (all 8); s8-not-found (all 8); s9-export-ask (all 8) |
| there: x 16 y 126 0x21, none 0s | there: x 16 y 185.2 17.6x17.6, scan-liveness-spin 0.8s | there: x 16 y 185.2 9.3x17.6, scan-liveness-spin 0.8s | s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| there: x 16 y 126 0x21, none 0s | there: x 16 y 185.2 17.6x17.6, scan-liveness-spin 0.8s | there: x 16 y 176.2 11.3x17.6, scan-liveness-spin 0.8s | s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |

The boxes above are the turning element's bounding box and change with the angle; the laid-out box is under "The ring". The flights:

| side | view | try | liveness line stood (ms) | frames painted in that time | openPath answered |
|---|---|---|---|---|---|
| base | s3-flight-w260-1366-light | 1 | 155 | 1 | admitted |
| base | s3-flight-w260-1366-dark | 1 | 313 | 2 | admitted |
| base | s3-flight-w260-1280-light | 1 | 293 | 1 | admitted |
| base | s3-flight-w260-1280-dark | 1 | 286 | 2 | admitted |
| base | s3-flight-w200-1366-light | 1 | 127 | 1 | admitted |
| base | s3-flight-w200-1366-dark | 1 | 170 | 1 | admitted |
| base | s3-flight-w200-1280-light | 1 | 339 | 2 | admitted |
| base | s3-flight-w200-1280-dark | 1 | 329 | 2 | admitted |
| head | s3-flight-w260-1366-light | 1 | 246 | 12 | admitted |
| head | s3-flight-w260-1366-dark | 1 | 212 | 5 | admitted |
| head | s3-flight-w260-1280-light | 1 | 203 | 6 | admitted |
| head | s3-flight-w260-1280-dark | 1 | 381 | 10 | admitted |
| head | s3-flight-w200-1366-light | 1 | 248 | 8 | admitted |
| head | s3-flight-w200-1366-dark | 1 | 493 | 11 | admitted |
| head | s3-flight-w200-1280-light | 1 | 634 | 11 | admitted |
| head | s3-flight-w200-1280-dark | 1 | 477 | 11 | admitted |

## L7. Map width and height

| base | head | equal | views |
|---|---|---|---|
| 728 x 712 | 728 x 712 | yes | s1-nothing (200/1280/d 200/1280/l); s2-open (200/1280/d 200/1280/l); s3-flight (200/1280/d 200/1280/l); s4-recovery (200/1280/d 200/1280/l); s5-no-crs (200/1280/d 200/1280/l); s6a-no-identity (200/1280/d 200/1280/l); s6b-no-identity-rowchoice (200/1280/d 200/1280/l); s6c-declare-offer-expanded (200/1280/d 200/1280/l); s6c-declare-offer (200/1280/d 200/1280/l); s6d-no-identity-no-choice (200/1280/d 200/1280/l); s7-question (200/1280/d 200/1280/l); s8-not-found (200/1280/d 200/1280/l); s9-export-ask (200/1280/d 200/1280/l) |
| 814 x 680 | 814 x 680 | yes | s1-nothing (200/1366/d 200/1366/l); s2-open (200/1366/d 200/1366/l); s3-flight (200/1366/d 200/1366/l); s4-recovery (200/1366/d 200/1366/l); s5-no-crs (200/1366/d 200/1366/l); s6a-no-identity (200/1366/d 200/1366/l); s6b-no-identity-rowchoice (200/1366/d 200/1366/l); s6c-declare-offer-expanded (200/1366/d 200/1366/l); s6c-declare-offer (200/1366/d 200/1366/l); s6d-no-identity-no-choice (200/1366/d 200/1366/l); s7-question (200/1366/d 200/1366/l); s8-not-found (200/1366/d 200/1366/l); s9-export-ask (200/1366/d 200/1366/l) |
| 668 x 712 | 668 x 712 | yes | s1-nothing (260/1280/d 260/1280/l); s2-open (260/1280/d 260/1280/l); s3-flight (260/1280/d 260/1280/l); s4-recovery (260/1280/d 260/1280/l); s5-no-crs (260/1280/d 260/1280/l); s6a-no-identity (260/1280/d 260/1280/l); s6b-no-identity-rowchoice (260/1280/d 260/1280/l); s6c-declare-offer-expanded (260/1280/d 260/1280/l); s6c-declare-offer (260/1280/d 260/1280/l); s6d-no-identity-no-choice (260/1280/d 260/1280/l); s7-question (260/1280/d 260/1280/l); s8-not-found (260/1280/d 260/1280/l); s9-export-ask (260/1280/d 260/1280/l) |
| 754 x 680 | 754 x 680 | yes | s1-nothing (260/1366/d 260/1366/l); s2-open (260/1366/d 260/1366/l); s3-flight (260/1366/d 260/1366/l); s4-recovery (260/1366/d 260/1366/l); s5-no-crs (260/1366/d 260/1366/l); s6a-no-identity (260/1366/d 260/1366/l); s6b-no-identity-rowchoice (260/1366/d 260/1366/l); s6c-declare-offer-expanded (260/1366/d 260/1366/l); s6c-declare-offer (260/1366/d 260/1366/l); s6d-no-identity-no-choice (260/1366/d 260/1366/l); s7-question (260/1366/d 260/1366/l); s8-not-found (260/1366/d 260/1366/l); s9-export-ask (260/1366/d 260/1366/l) |

## The ring

offsetWidth and offsetHeight are the laid-out box, without the turn. From the views of the open in flight:

| Layers width | offsetWidth x offsetHeight | computed width x height | as wide as high | views |
|---|---|---|---|---|
| 200 | 18 x 18 | 13.5938px x 13.5938px | yes | s3-flight (200/1280/d 200/1280/l 200/1366/d 200/1366/l) |
| 260 | 18 x 18 | 13.5938px x 13.5938px | yes | s3-flight (260/1280/d 260/1280/l 260/1366/d 260/1366/l) |

Preview 1's head (a probe): 11 x 18 at 260, 9 x 18 at 200; computed 7.30 x 13.59 and 5.28 x 13.59.

The two pictures at each width, and every open tried for them:

| Layers width | open | frames painted | liveness line stood (ms) | ms between the two pictures |
|---|---|---|---|---|
| 260 | the first view's own open | 12 | 246 | no frame 200 ms later: no pair from this open |
| 200 | the first view's own open | 8 | 248 | no frame 200 ms later: no pair from this open |
| 260 | further open 2, declared open of slow-filter-scan | 6 | 159 | no frame 200 ms later: no pair from this open |
| 260 | further open 3, plain open of skp-filter-cancel-late-match | 11 | 490 | 267 |
| 200 | further open 2, declared open of slow-filter-scan | 6 | 228 | no frame 200 ms later: no pair from this open |
| 200 | further open 3, plain open of skp-filter-cancel-late-match | 9 | 438 | 300 |

## After Recover of the first of two entries (the entry left is parcels-b)

| side | width | window | when | old box of the pressed button | remaining Recover | distance to the old box | remaining Discard | distance to the old box | scrollTop/clientWidth | Save project in the panel |
|---|---|---|---|---|---|---|---|---|---|---|
| base | 260 | 1366 | at once | x 40 y 374.8 165.7x21 | x 40 y 397.8 165.7x21 | gap 2 down or up | x 40 y 420.8 161.2x21 | gap 25 down or up | 0/260 (before 0/260) | yes |
| base | 260 | 1366 | after 4 s | x 40 y 374.8 165.7x21 | x 40 y 397.8 165.7x21 | gap 2 down or up | x 40 y 420.8 161.2x21 | gap 25 down or up | 0/260 (before 0/260) | yes |
| base | 260 | 1280 | at once | x 40 y 374.8 165.7x21 | x 40 y 397.8 165.7x21 | gap 2 down or up | x 40 y 420.8 161.2x21 | gap 25 down or up | 0/260 (before 0/260) | yes |
| base | 260 | 1280 | after 4 s | x 40 y 374.8 165.7x21 | x 40 y 397.8 165.7x21 | gap 2 down or up | x 40 y 420.8 161.2x21 | gap 25 down or up | 0/260 (before 0/260) | yes |
| base | 200 | 1366 | at once | x 40 y 425.8 160x36 | x 40 y 448.8 160x36 | overlap 160 x 13 | x 40 y 484.8 160x36 | gap 23 down or up | 0/200 (before 0/200) | yes |
| base | 200 | 1366 | after 4 s | x 40 y 425.8 160x36 | x 40 y 448.8 160x36 | overlap 160 x 13 | x 40 y 484.8 160x36 | gap 23 down or up | 0/200 (before 0/200) | yes |
| base | 200 | 1280 | at once | x 40 y 425.8 160x36 | x 40 y 448.8 160x36 | overlap 160 x 13 | x 40 y 484.8 160x36 | gap 23 down or up | 0/200 (before 0/200) | yes |
| base | 200 | 1280 | after 4 s | x 40 y 425.8 160x36 | x 40 y 448.8 160x36 | overlap 160 x 13 | x 40 y 484.8 160x36 | gap 23 down or up | 0/200 (before 0/200) | yes |
| head | 260 | 1366 | at once | x 20 y 296 165.7x21 | x 20 y 333 165.7x21 | gap 16 down or up | x 20 y 362 161.2x21 | gap 45 down or up | 0/260 (before 0/260) | yes |
| head | 260 | 1366 | after 4 s | x 20 y 296 165.7x21 | x 20 y 333 165.7x21 | gap 16 down or up | x 20 y 362 161.2x21 | gap 45 down or up | 0/260 (before 0/260) | yes |
| head | 260 | 1280 | at once | x 20 y 296 165.7x21 | x 20 y 333 165.7x21 | gap 16 down or up | x 20 y 362 161.2x21 | gap 45 down or up | 0/260 (before 0/260) | yes |
| head | 260 | 1280 | after 4 s | x 20 y 296 165.7x21 | x 20 y 333 165.7x21 | gap 16 down or up | x 20 y 362 161.2x21 | gap 45 down or up | 0/260 (before 0/260) | yes |
| head | 200 | 1366 | at once | x 20 y 338 160x36 | x 20 y 375 160x36 | gap 1 down or up | x 20 y 419 160x36 | gap 45 down or up | 0/200 (before 0/200) | yes |
| head | 200 | 1366 | after 4 s | x 20 y 338 160x36 | x 20 y 375 160x36 | gap 1 down or up | x 20 y 419 160x36 | gap 45 down or up | 0/200 (before 0/200) | yes |
| head | 200 | 1280 | at once | x 20 y 338 160x36 | x 20 y 375 160x36 | gap 1 down or up | x 20 y 419 160x36 | gap 45 down or up | 0/200 (before 0/200) | yes |
| head | 200 | 1280 | after 4 s | x 20 y 338 160x36 | x 20 y 375 160x36 | gap 1 down or up | x 20 y 419 160x36 | gap 45 down or up | 0/200 (before 0/200) | yes |

| side | width | window | when | at the old box's centre and four corners (1 px inside) |
|---|---|---|---|---|
| base | 260 | 1366 | at once | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1366 | after 4 s | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1280 | at once | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1280 | after 4 s | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1366 | at once | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left button.recovery-recover of parcels-b.parquet; bottom right button.recovery-recover of parcels-b.parquet |
| base | 200 | 1366 | after 4 s | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left button.recovery-recover of parcels-b.parquet; bottom right button.recovery-recover of parcels-b.parquet |
| base | 200 | 1280 | at once | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left button.recovery-recover of parcels-b.parquet; bottom right button.recovery-recover of parcels-b.parquet |
| base | 200 | 1280 | after 4 s | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left button.recovery-recover of parcels-b.parquet; bottom right button.recovery-recover of parcels-b.parquet |
| head | 260 | 1366 | at once | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right span.recovery-entry-text of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1366 | after 4 s | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right span.recovery-entry-text of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1280 | at once | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right span.recovery-entry-text of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1280 | after 4 s | centre span.recovery-entry-text of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right span.recovery-entry-text of parcels-b.parquet; bottom left span.recovery-entry-text of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | at once | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | after 4 s | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1280 | at once | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1280 | after 4 s | centre li.recovery-entry of parcels-b.parquet; top left span.recovery-entry-text of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |

## After Discard of the first of two entries (the entry left is parcels-b)

| side | width | window | when | old box of the pressed button | remaining Recover | distance to the old box | remaining Discard | distance to the old box | scrollTop/clientWidth | Save project in the panel |
|---|---|---|---|---|---|---|---|---|---|---|
| base | 260 | 1366 | at once | x 40 y 397.8 161.2x21 | x 40 y 374.8 165.7x21 | gap 2 down or up | x 40 y 397.8 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| base | 260 | 1366 | after 4 s | x 40 y 397.8 161.2x21 | x 40 y 374.8 165.7x21 | gap 2 down or up | x 40 y 397.8 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| base | 260 | 1280 | at once | x 40 y 397.8 161.2x21 | x 40 y 374.8 165.7x21 | gap 2 down or up | x 40 y 397.8 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| base | 260 | 1280 | after 4 s | x 40 y 397.8 161.2x21 | x 40 y 374.8 165.7x21 | gap 2 down or up | x 40 y 397.8 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| base | 200 | 1366 | at once | x 40 y 461.8 160x36 | x 40 y 425.8 160x36 | gap 0 across | x 40 y 461.8 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| base | 200 | 1366 | after 4 s | x 40 y 461.8 160x36 | x 40 y 425.8 160x36 | gap 0 across | x 40 y 461.8 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| base | 200 | 1280 | at once | x 40 y 461.8 160x36 | x 40 y 425.8 160x36 | gap 0 across | x 40 y 461.8 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| base | 200 | 1280 | after 4 s | x 40 y 461.8 160x36 | x 40 y 425.8 160x36 | gap 0 across | x 40 y 461.8 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| head | 260 | 1366 | at once | x 20 y 325 161.2x21 | x 20 y 296 165.7x21 | gap 8 down or up | x 20 y 325 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| head | 260 | 1366 | after 4 s | x 20 y 325 161.2x21 | x 20 y 296 165.7x21 | gap 8 down or up | x 20 y 325 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| head | 260 | 1280 | at once | x 20 y 325 161.2x21 | x 20 y 296 165.7x21 | gap 8 down or up | x 20 y 325 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| head | 260 | 1280 | after 4 s | x 20 y 325 161.2x21 | x 20 y 296 165.7x21 | gap 8 down or up | x 20 y 325 161.2x21 | overlap 161.2 x 21 | 0/260 (before 0/260) | no |
| head | 200 | 1366 | at once | x 20 y 382 160x36 | x 20 y 338 160x36 | gap 8 down or up | x 20 y 382 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| head | 200 | 1366 | after 4 s | x 20 y 382 160x36 | x 20 y 338 160x36 | gap 8 down or up | x 20 y 382 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| head | 200 | 1280 | at once | x 20 y 382 160x36 | x 20 y 338 160x36 | gap 8 down or up | x 20 y 382 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |
| head | 200 | 1280 | after 4 s | x 20 y 382 160x36 | x 20 y 338 160x36 | gap 8 down or up | x 20 y 382 160x36 | overlap 160 x 36 | 0/200 (before 0/200) | no |

| side | width | window | when | at the old box's centre and four corners (1 px inside) |
|---|---|---|---|---|
| base | 260 | 1366 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1366 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1280 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1280 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1366 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1366 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1280 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1280 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1366 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1366 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1280 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1280 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1280 | at once | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1280 | after 4 s | centre button.recovery-discard of parcels-b.parquet; top left button.recovery-discard of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |

## Recover with Save project already in the panel (a file opened while the offer stood)

| side | width | window | when | old box of the pressed button | remaining Recover | distance to the old box | remaining Discard | distance to the old box | scrollTop/clientWidth | Save project in the panel |
|---|---|---|---|---|---|---|---|---|---|---|
| base | 260 | 1366 | at once | x 40 y 397.8 165.7x21 | x 40 y 397.8 165.7x21 | overlap 165.7 x 21 | x 40 y 420.8 161.2x21 | gap 2 down or up | 0/260 (before 0/260) | yes |
| base | 260 | 1366 | after 4 s | x 40 y 397.8 165.7x21 | x 40 y 397.8 165.7x21 | overlap 165.7 x 21 | x 40 y 420.8 161.2x21 | gap 2 down or up | 0/260 (before 0/260) | yes |
| base | 200 | 1366 | at once | x 40 y 512.8 145x36 | x 40 y 448.8 160x36 | gap 28 down or up | x 40 y 484.8 160x36 | overlap 145 x 8 | 0/200 (before 0/185) | yes |
| base | 200 | 1366 | after 4 s | x 40 y 512.8 145x36 | x 40 y 448.8 160x36 | gap 28 down or up | x 40 y 484.8 160x36 | overlap 145 x 8 | 0/200 (before 0/185) | yes |
| head | 260 | 1366 | at once | x 20 y 333 165.7x21 | x 20 y 333 165.7x21 | overlap 165.7 x 21 | x 20 y 362 161.2x21 | gap 8 down or up | 0/260 (before 0/260) | yes |
| head | 260 | 1366 | after 4 s | x 20 y 333 165.7x21 | x 20 y 333 165.7x21 | overlap 165.7 x 21 | x 20 y 362 161.2x21 | gap 8 down or up | 0/260 (before 0/260) | yes |
| head | 200 | 1366 | at once | x 20 y 375 160x36 | x 20 y 375 160x36 | overlap 160 x 36 | x 20 y 419 160x36 | gap 8 down or up | 0/200 (before 0/200) | yes |
| head | 200 | 1366 | after 4 s | x 20 y 375 160x36 | x 20 y 375 160x36 | overlap 160 x 36 | x 20 y 419 160x36 | gap 8 down or up | 0/200 (before 0/200) | yes |

| side | width | window | when | at the old box's centre and four corners (1 px inside) |
|---|---|---|---|---|
| base | 260 | 1366 | at once | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 260 | 1366 | after 4 s | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| base | 200 | 1366 | at once | centre aside.region-layers; top left button.recovery-discard of parcels-b.parquet; top right button.recovery-discard of parcels-b.parquet; bottom left div.layers-row; bottom right div.layers-row |
| base | 200 | 1366 | after 4 s | centre aside.region-layers; top left button.recovery-discard of parcels-b.parquet; top right button.recovery-discard of parcels-b.parquet; bottom left div.layers-row; bottom right div.layers-row |
| head | 260 | 1366 | at once | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 260 | 1366 | after 4 s | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | at once | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
| head | 200 | 1366 | after 4 s | centre button.recovery-recover of parcels-b.parquet; top left button.recovery-recover of parcels-b.parquet; top right li.recovery-entry of parcels-b.parquet; bottom left li.recovery-entry of parcels-b.parquet; bottom right li.recovery-entry of parcels-b.parquet |
