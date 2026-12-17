# frontends/shell docs on main: E-1's walkthrough row AK1, a zoom in after a paused over-budget view draws the new area (e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area) — five-line

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. The five lines and the block are the architect's draft (`state/drafts/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-architect-draft.md`, its sections 1 and 2), byte-copied by script, with one change its open point 5 asks: the dispatching ruling's id on the Authority line. The words are the architect's, not the human's.*

## The five lines

Authority: E-1's fix form (`governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md`), §9 Operator, as Amendment 1 items 16, 18 and 22 amend it (ADV-2026-12-16-38 items 5 and 6; ADV-2026-12-16-42 item 4). Also the PLAN node `e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area`, and E-1's merge: PR 435, merge commit 631693f7cb646574565695faaa4299a8011f4598, named in the form's Amendment 6. The ruling that dispatches this piece is ADV-2026-12-17-38 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-38-the-nine-open-points-of-e1s-walkthrough-row-ruled-the-ruling-that-dispatches-the-piece.md`).

Scope: one file, `frontends/shell/MANUAL-WALKTHROUGH.md`. The piece appends a new Part AK after the file's last line, which is the last line of Part AJ's result log. Part AK holds a heading, an opening paragraph, a "Before AK1" paragraph, a one-row table (AK1) and a blank result log. No existing line changes. Declared ceiling: 50 changed lines by numstat (insertions plus deletions), with 0 deletions. The piece stops if it goes over the ceiling, deletes any line, or touches a second file.

Change: one commit, on a branch cut from main at or after this form's commit. A script appends the block in §2 below byte for byte, reading it from this form's fence; none of it is typed. The commit holds no code, no test and no string the app shows.

Tests+mutation: no test is added or changed, so there is no mutation. The change is words only, and the row is operator evidence, queued with a blank log for the next sitting on a main build. The checks run in the foreground, each with its exit code:
- `git diff --numstat origin/main...HEAD`: one file, insertions within the ceiling, 0 deletions.
- A script that cuts the appended block off the head's file and finds the rest equal to main's file byte for byte. The same script checks that the block equals this form's fence byte for byte.
- A script that checks each status sentence the row quotes verbatim against the matching template in `residencyStatusText`, or the matching constant (`STALLED_SUFFIX`, `SETTLED_PARTIAL_SUFFIX`, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`), in `frontends/shell/src/residency/residencyStatus.ts`, with `<N>` in place of the count.
- `node scripts/plan/verify-cites.mjs`, in the foreground with the 600000 ms limit.
- `node scripts/plan/verify-quotes.mjs`.

Out-of-scope: the piece touches none of §21a's four categories. It touches no ADR, no security posture, no data plane or wire, and no stated guarantee or invariant. Also outside it:
- any code, test, or string the app shows;
- `KNOWN-LIMITATIONS.md`;
- every existing row and result log of the walkthrough, Parts K, L and M among them;
- the e2e suites;
- §2.3's case C and the node `over-budget-sentence-stays-up-through-a-fill`;
- C-3;
- `release/v0.2`;
- macOS and Linux;
- the packaged build;
- the row's run, which belongs to the next sitting.


## The open points as ruled (ADV-2026-12-17-38; paraphrase)

- 1: the amended text, with a zoom in; the node keeps its id. 2: a new Part AK, row AK1. 4: kept; the reviewer may confirm it against the fixture's code and says whether it did. 6 and 7: as drafted.
- 3: before the worker's commit, the reviewer confirms by symbol in the installed controller that the wheel zooms about the pointer. If it does not, nothing is committed and the step's new words go to the advisor.
- 8: a docs-lane worker appends the block by script from this form's fence; the reviewer alone reads it (the bytes against the fence, each quoted sentence against the code by symbol, the posture sentences); then the pull request, against main, goes to the advisor.
- 9: queued for a sitting on a build of main at or after E-1's merge; not a row of the sitting for v0.2.

## The block the worker appends (the draft's section 2, byte-copied)

````text

## Part AK — after a paused over-budget view, a zoom in to an area the map has not shown draws that area with no second camera change (e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles)

This Part is the Operator gate of `governance/forms/frontends/E-1-FIX-A-PAN-AFTER-A-PAUSED-VIEW-ISSUES-THE-NEW-VIEWS-TILES-PREREGISTRATION.md` §9, as that form's Amendment 1 items 16, 18 and 22 amend it, with a blank result log. **No duration appears in the row or its expected outcome** (`docs/08_Testing.md`; ADR-018). The row is the architect's wording, drafted for the custodian, and not the human's or the advisor's, except its Watch sentence, which has the words of the advisor's line in that form's Amendment 1 item 22. This Part is run on Windows.

**Before AK1:** read the form's §10, the last amendment first, and record the number of the last amendment you read. Run a dev build of `main` at or after E-1's merge commit `631693f7` (`npm run tauri dev`, the Prerequisites), not a `release/v0.2` build, which does not carry E-1's fix (the form's §2.5). Launch it fresh, with no dataset open and no DevTools call, so the map runs the shipped default arm and tile size, not Part L's `fine`. The fixture is `polygons-100k.parquet`, Part K's fixture (its path and the command that makes it are in Part K). Use no filter, Colour by or Recover in this Part.

| # | Step | Expected outcome |
|---|---|---|
| AK1 | Open `polygons-100k.parquet` and wait until features stop appearing. With the pointer over the middle of the drawn features, wheel out one notch at a time, each time waiting until features stop appearing, until the status line reads the paused sentence (in the next column); then wait once more until features stop appearing, and note how many notches you wheeled out. Put the pointer on a blank point of the map above the drawn features, about as far above their top edge as half their width: the layer goes on there, since it is about as tall as the strip drawn first at its bottom is wide. Wheel in toward that point in one continuous motion, about two notches more than you wheeled out. Then make no pan and no zoom until features stop appearing. | Before the wheel in, the status line reads, verbatim (`residencyStatusText` in `residencyStatus.ts`, the over-budget sentence with its paused suffix): *"Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."* By the time the wheel stops, that sentence has gone, and no residency sentence shows while the new area fills. The new area's features draw with no further pan or zoom. When they stop appearing, the status line reads *"Showing all features in view. `<N>` features loaded, including any outside the view."* **Watch:** the paused sentence goes at that pan or zoom, and the new area's features draw with no second camera change. **The finding:** once the wheel has stopped, an over-budget sentence standing with nothing new drawn, or new features that appear only after a second pan or zoom; record what you saw, and stop. **Recorded, not the finding:** (1) the status line changing while the wheel still turns; (2) before the wheel in, the over-budget sentence ending *"Filling has finished for this view — the render budget is full; pan or zoom to see other areas."* instead of the paused clause: wheeling out further does not bring the paused clause, so press Ctrl+R, open the file again and wheel out more notches in one motion; (3) drawn features of the paused view still inside the view after the wheel in: the row was not run as written, so press Ctrl+R and start again with a point farther from them; (4) the over-budget sentence coming back during or after the new area's fill: the view you reached was not within the render budget, so press Ctrl+R and start again, wheeling in one notch more; (5) at the end, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."* in place of the sentence above. |

## Result log

Fill in after running AK1 (the E-1 Part AK). Put each answer under its line as whole fenced lines.

- **Date run:**
- **Run by:**
- **Build/commit:**
- **Last amendment read (its number):**
- **AK1, the notches wheeled out, and the status line before the wheel in (verbatim):**
- **AK1, the notches wheeled in, and the status line when the wheel stopped and while the new area filled:**
- **AK1, whether the new area's features drew with no further pan or zoom, in your own words:**
- **AK1, the status line when features stopped appearing (verbatim):**
- **AK1, anything recorded under "Recorded, not the finding" (which case, and the sentence verbatim):**
````

The fence starts with one blank line, so the heading sits one blank line below Part AJ's last log line. The worker's script must keep the file's final newline (see `tail -c 1`).

## Amendment 1 — 2026-12-17 — the three rules (ADV-2026-12-17-39 item 4)

*Appended by the custodian, before the piece's gate. ADV-2026-12-17-39 item 4 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md`) has every form of a piece of the shell from that day name the three rules from the filed message and say for each whether the piece touches it. This form was committed at f8c162caba8459fd4594bdc92386a93b4b56f5fb, after that ruling was filed at 84b311381c90fb2a0b3e4e75fbf9f6891903545e, and did not name them. The fence above and the worker's commit are unchanged by this amendment.*

The three rules, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, verbatim (sha256 of the three lines with their newlines `9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9`):

- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.

For each of the three, the piece does not touch it. The piece appends words to `frontends/shell/MANUAL-WALKTHROUGH.md` only and changes no code, no test and no string the app shows (the Change and Out-of-scope lines above); no operation, control, tool or view of the app changes. The reviewer reads this amendment with the form.
