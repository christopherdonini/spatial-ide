*The reviewer's confirming read 5 of ADV-2026-12-06-09 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), reading only, on the one suspected point of section 2 of the independent review filed as `state/drafts/2026-12-06-platform-independent-review-pr-373-and-pr-368.md`, at the head of PR 368, the scale display, 56897cb477be31fed65a898a38dde8a3b3936de1, in its own checkout. Its dispatch is noted at 2026-12-06T02:40:52Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:45:25Z (date -u, the hold note), with the harness's two-space indent removed (12366 bytes, sha256 e10125b60b6c992017223e13d062dedecf0bdf062337dea260d97d28be277f2e); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:40:43.003Z to 2026-12-06T02:44:13.365Z, the model claude-opus-5-5 only (54 records); tool_use items Bash 66 as the script counts them over the records (the completion notice gave 33 tool uses; the counts here are twice that); 33 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands. No call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ 56897cb4: TRUE none; FALSE none; NOT ESTABLISHED S-3 visible

Reviewed: cut/shell-scale-display @ 56897cb477be31fed65a898a38dde8a3b3936de1. HEAD matched and the porcelain was empty. The three ref/ files matched SIZES.txt in byte size and sha256.

## Check 1: whether S-3 is visible

**The lead (paraphrase):** S-3, the line shown for a dataset in degrees, is a long sentence. It is the last item in a status bar that has a fixed height and wraps. E-SCALE checks the item's rect only on the rows that show a bar, so the line may not be visible.

**Verdict:**
NOT ESTABLISHED at 56897cb4.

Two parts of the lead can be settled by reading:
- **"Cut off": no, not in the sense of clipped out of reach.** The bar has `overflow-y: auto`, so anything past its box scrolls inside the bar. This is by design (see the `STATUS_BAR_HEIGHT_PX` doc below).
- **"Hidden": yes, in one condition.** When the items before S-3 fill the bar's two visible lines, S-3 lies below the box and the operator sees it only after scrolling the status bar. This follows from the CSS.

What reading cannot settle is whether ordinary use reaches that condition. It depends on the window's width, the font's real metrics, and which items stand at the same time. Nothing at the head measures it.

**The lines (verbatim where marked):**

- **The bar's rules.** `frontends/shell/src/styles.css`, selector `.status-bar`, verbatim:
  ```
    height: var(--status-h);
    overflow-y: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.15rem 0.75rem;
    padding: 0.15rem 0.75rem;
    font-size: 0.8rem;
    border-top: 1px solid rgba(128, 128, 128, 0.3);
  ```
  It also sets `box-sizing: border-box`, and `align-content` is not set.

- **The height.**
  - `frontends/shell/src/layout/layoutConstants.ts`, `STATUS_BAR_HEIGHT_PX`, verbatim: `export const STATUS_BAR_HEIGHT_PX = 48;`
  - Its doc, verbatim: "Bounds the status bar's height, which is fixed at two lines (its grid row and its box both read this value), so a status item coming or going never changes the map's size; beyond two lines the bar scrolls inside."
  - `frontends/shell/src/layout/StudioLayout.tsx` sets `--status-h` from that constant.
  - The `.app` rule's `grid-template-rows` gives the status row `var(--status-h)`.
  - Paraphrase of my reading, not measured: 48 px, less the 1 px border and 2 × 0.15rem padding, leaves room for two lines of 0.8rem text and the row gap, and not for a third.

- **The item's own rules.**
  - `styles.css`, selector `.status-scale`, verbatim: `display: flex;` `align-items: center;` `gap: 0.4rem;`
  - It sets no width, min-width, white-space or flex rule. S-3 is plain text inside it, so on a narrow line the text wraps onto more lines of its own.
  - `frontends/shell/src/layout/regionParts.tsx`, `ScaleItem`, verbatim: `if (reading.kind === "not-metre") return <div className="status-scale">{SCALE_NOT_METRE_TEXT}</div>;`

- **S-3's length.**
  - `frontends/shell/src/layout/scaleBar.ts`, `SCALE_NOT_METRE_TEXT`, verbatim: `No scale bar: this dataset's coordinates are not known to be in metres.`
  - It is 71 characters (log sc-01).

- **What shares the bar, and in what order.**
  - `frontends/shell/src/layout/contributions.ts`, `STATUS_ITEMS`, in this order: residency, scanLiveness, scanIncomplete, sourceWatch, selectionEnded, scale. The scale item is last (OPEN-6 (a)).
  - `StudioLayout.tsx` renders them in that order inside `<footer className="status-bar">`.
  - In `frontends/shell/src/App.tsx`'s slots:
    - `status.sourceWatch` renders `WatcherStatusItem` for every admitted dataset. Its text is `[P6 placeholder] source watch: …`, in monospace, from `watcherStatusText` in `layout/statusItems.ts`. It is longer when the coverage is checks-only (with a reason) or the checks are degraded.
    - `status.residency` can hold two items at once. One is `residencyStatusText`: for instance the candidate-over-budget sentence, about 140 or more monospace characters with its suffixes, which stands until a later residency event (`nextResidencyStatus`). The other is `ATTRIBUTES_NOT_HELD_TEXT`, about 125 monospace characters.
    - `status.scanIncomplete` and `status.selectionEnded` are persistent monospace items when they stand.
    - The monospace items each carry padding (`.residency-status`; `.scan-incomplete, .selection-ended, .attributes-not-held`).
  - Paraphrase of an unmeasured estimate: with the over-budget and attributes-not-held items standing, the items before S-3 seem to fill two lines at 1366 and at 1024 CSS px wide. With only the watcher item, S-3 seems to fit unless the window is far narrower than `VIEWPORT_FLOOR` (1024 × 640).
  - `frontends/shell/src-tauri/tauri.conf.json` gives a window of 1280 × 800 and no minimum size, so the window can be made narrower than the floor.

- **The suite's checks of the item's box.**
  - `frontends/shell/e2e/layout.mjs`, `assertBar`, makes the inside check (the item's rect against `.status-bar`'s rect).
  - `assertBar` is called only from `barRow` (rows Z1 to Z5 and Z1 again) and for W.
  - Z6 and D use `waitForScale` and check the text and `bar === null` only. D checks no rect.
  - No row reads S-3's rect, the bar's scroll position, or `scrollHeight` against `clientHeight`.

**Whether the form declares it.** It does not declare the case. What it has (form at main, ref copy):
- §1's May claim and KNOWN-LIMITATIONS item 80 at the head: §1 says the bar "shows S-3"; item 80 says "the status bar says so". Neither carries a visibility condition, and no KNOWN-LIMITATIONS item mentions the bar's two-line room or its scrolling.
- §4's E-SCALE paragraph: it checks the rect "At each bar row" only.
- §9's Operator sketch, row 3: at 1366 × 768 "with every status item showing".
- Amendment 14, item 3: records that the ruled row AI3 narrows that sketch (class 5).
- At the head, `frontends/shell/MANUAL-WALKTHROUGH.md` Part AI:
  - AI2 opens corpus #8 at an unstated window size, presumably the default 1280 × 800, with only the items that file raises.
  - AI3 sets 1366 × 768 with `100k-happy-path.parquet`, a metre file, so it checks the bar and not S-3.
  - The result log is blank.

**The run that would settle it** (I did not run it):
- **Sizes:** the app's window at 1024 × 640 (`VIEWPORT_FLOOR`), 1280 × 800 (the default) and 1366 × 768.
- **Datasets:**
  - corpus file #8 (`gdal/ogr2ogr-epsg4326-default.parquet`) at each size;
  - also a dataset in degrees large enough to raise the candidate-over-budget residency item and the attributes-not-held item, with a cancelled scan to raise scan-incomplete. No such degree fixture is named in `e2e/`; without one, the run settles only corpus #8's case.
- **What to compare, with `.status-bar`'s `scrollTop` at 0:**
  - `.status-scale`'s `getBoundingClientRect()` against `.status-bar`'s content box (its rect less its border and padding);
  - `.status-bar`'s `scrollHeight` against its `clientHeight`;
  - which status items are present.
- S-3 is hidden at a size exactly when its rect's bottom lies below the content box's bottom.

## Check 2: what in the review's section 2 my answer makes me doubt

- **The suspected note's wording.** It calls the bar a "fixed-height wrapping status bar" and cites `styles.css:159-171`, but leaves out `overflow-y: auto` from those same lines. As I read it, "may not be visible" holds only as "out of view until the bar is scrolled", never as clipped out of reach.
- **"A long sentence".** S-3 is 71 characters. On its own it does not overflow the bar at the floor width. Only the items standing before it can push it to a third line.
- **"What I would run" (corpus #8 at 1366 × 768, comparing rects).** It is the right comparison but does not reach far enough. Corpus #8 alone probably raises only the watcher item. The case that bears on the lead needs the busier bar above, and the floor width.
- **The review's claim that E-SCALE checks the rect only on bar rows:** confirmed (`assertBar`'s callers).
- Nothing else in section 2 is put in doubt by this answer.

## Findings beyond the lead

None.

## Files read (all at the head unless named as ref/)

- ref/SIZES.txt, whole.
- ref/ADV-2026-12-06-09.md, whole.
- ref/platform-review-pr-373-and-pr-368-as-filed.md, whole: the head, section 1 skimmed and not answered, section 2 whole, and the Gaps section.
- ref/pr368-form-at-main.md:
  - §1, §2, §3 and its table, §4's E-SCALE paragraph, §5, §6, §9 and the OPEN questions;
  - Amendment 4's head and items 1 to 3;
  - Amendments 14 to 20 whole;
  - a grep of the whole file for S-3, the status bar, wrap, scroll, 1366, rect, OPEN-6 and AI rows.
- `frontends/shell/src/styles.css`:
  - the head comment and `.app`;
  - `.attention-strip`, `.status-bar`, `.status-scan-liveness`, `.status-source-watch`, `.status-scale`, `.status-scale-bar`;
  - `.residency-status`, and `.scan-incomplete, .selection-ended, .attributes-not-held`.
- `frontends/shell/src/layout/layoutConstants.ts`: `TOP_BAR_HEIGHT_PX`, `STATUS_BAR_HEIGHT_PX`, `ATTENTION_MAX_HEIGHT_PX` with their docs, and `VIEWPORT_FLOOR`.
- `frontends/shell/src/layout/StudioLayout.tsx`: the `--status-h` line and the status-bar footer.
- `frontends/shell/src/layout/contributions.ts`: `STATUS_ITEMS`.
- `frontends/shell/src/layout/regionParts.tsx`: `ScanLivenessMirror`, `WatcherStatusItem`, `ScaleItem`.
- `frontends/shell/src/layout/statusItems.ts`: `watcherStatusText`.
- `frontends/shell/src/layout/scaleBar.ts`: `SCALE_NOT_METRE_TEXT` and `SCALE_OUT_OF_RANGE_TEXT`, by grep and `git show`.
- `frontends/shell/src/App.tsx`:
  - the status slots `status.residency` to `status.scale`, and the `inspector.style`, `topBar.tools` and `inspector.feature` slots between them;
  - `ATTRIBUTES_NOT_HELD_TEXT`, by grep.
- `frontends/shell/src/residency/residencyStatus.ts`: `residencyStatusText`, and the tail of `nextResidencyStatus`.
- `frontends/shell/src/skp/types.ts`: `CoverageState`, by grep.
- `frontends/shell/src/admission/describeSummaryText.ts`: the checks-only lines, by grep.
- `frontends/shell/e2e/layout.mjs`: the E-SCALE block through `stepScale`, and the start of `main`.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AI and its result log.
- `KNOWN-LIMITATIONS.md`: items 79 and 80, plus greps for "status bar", "two lines" and "scroll".
- `frontends/shell/src-tauri/tauri.conf.json`: the `app.windows` block, and a grep for min, max and resizable keys (none found).

## Commands run (each exited 0)

1. HEAD check, porcelain count, ref listing, SIZES.txt.
2. Recomputed the ref files' sizes and sha256; read the ruling.
3. Read the review.
4. `styles.css`, lines 140 to 215, and a grep for "status".
5. Grep for `--status-h`; `styles.css` lines 1 to 60.
6. Grep `regionParts.tsx` for "status".
7. `regionParts.tsx` lines 185 to 262, and greps for the S-3, S-4 and height constants.
8. `layoutConstants.ts` lines 30 to 70; `StudioLayout.tsx` status grep.
9. `StudioLayout.tsx` lines 460 to 480; `STATUS_ITEMS` grep.
10. `contributions.ts` lines 40 to 70; `App.tsx` status-slot grep.
11. `App.tsx` lines 2545 to 2640.
12. `watcherStatusText` and the `VIEWPORT_FLOOR` grep.
13. Grep for E-SCALE in `layout.mjs`.
14. `layout.mjs` lines 520 to 615.
15. `ATTRIBUTES_NOT_HELD_TEXT` grep, and `residencyStatusText`.
16. `styles.css` lines 630 to 660 and 710 to 730; "delivery-complete" grep.
17. `residencyStatus.ts` lines 195 to 240.
18. Coverage-state greps.
19. Form headings grep.
20. Form grep for S-3 and the status bar's room.
21. Form lines 58 to 130.
22. Form lines 131 to 148, 183 to 218 and 268 to 322.
23. Part AI grep.
24. Walkthrough lines 2135 to 2175.
25. KNOWN-LIMITATIONS item 80 grep.
26. KNOWN-LIMITATIONS lines 570 to 585, and its "status bar" grep.
27. Greps for "two lines" and "scroll".
28. Form grep for OPEN-6, AI and "visible".
29. Form lines 1199 to 1300.
30. Form lines 630 to 660, and the 1366 grep.
31. Degree-fixture grep in `e2e/`, and the `tauri.conf.json` window block.
32. Wrote log D:/wt-data/pr368-confirm-1206/sc-01.txt (S-3's character count by `git show` and awk, and the line count of `styles.css`), behind a no-overwrite test.

No node command was run. Nothing was built and no git write was made.

REPORT PATH: state/consults/gates/2026-12-06-shell-scale-display-confirming-read-of-the-platform-review-at-56897cb4-reviewer.md

No call was refused.
