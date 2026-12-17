# KNOWN-LIMITATIONS on main: item 90, the covering-value fault (known-limitations-covering-value-fault-on-main) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 26ae2595df3eb2a41e88d24dc60ba5737de3b3bd. Everything below is paraphrase unless it is marked verbatim; the item is byte-copied by script from ADV-2026-12-17-15 item 3, filed in this form's own commit. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-17-09 item 8, which gives main's list the fault now by a small piece of its own, the five-line form, a worker and the reviewer alone (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-09-section-d-taken-the-design-is-the-fix-the-file-statement-counted-a-design-packet-the-tile-half-merges-last.md`); ADV-2026-12-17-12 item 5 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-12-item-77-the-reviewers-finding-taken-the-sentence-on-a-box-the-wrong-way-round-corrected-new-figures-a-second-commit.md`); ADV-2026-12-17-15 items 1 to 5, the item for main whole, its comment and the piece, which replace what ADV-2026-12-17-09 item 8 and ADV-2026-12-17-12 item 5 say of the item's bytes (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-15-item-90-for-main-whole-the-dialog-clause-for-main-the-comment-changed-only-in-the-architects-clauses.md`). The reader's check that ADV-2026-12-17-09 item 8 asks before the worker starts is the architect's report, its Task 2 (`state/consults/2026-12-17-c3-amendment-1-two-texts-and-known-limitations-item-90-reading-architect.md`), taken by ADV-2026-12-17-15 item 1.
Scope: `KNOWN-LIMITATIONS.md` on main, 1 file; declared line budget 5 added and 0 removed by numstat: one empty line, then the item's three lines, then its comment line, all after the file's last line (line 623 at 26ae2595df3eb2a41e88d24dc60ba5737de3b3bd, item 87's comment). Over it the piece stops.
Change: in one commit on the branch cut/known-limitations-covering-value-fault-on-main, cut from origin/main at its head when the worker starts, the worker's script, never typed text, appends to the file after its final newline: one empty line; the item below, byte for byte, with its final line's newline added; the comment, made as below, with a final newline. Every byte of the base file stays as it is. Number 90, after item 87 and its comment, set off as item 87 is from what stands before it. Items 88 and 89 are placed for other pieces (88 for the N2 piece on main, ADV-2026-12-16-05; 89 for N-1's item, ADV-2026-12-17-07 item 3), and this piece enters neither. If the number is not 90 at the piece's base, the worker changes the number alone and gives the new size and hash in its report, and the custodian appends them to this form as a line of record (ADV-2026-12-17-15 item 3).
Tests+mutation: none; words only. No test, script or workflow on main reads the file's items past 87. By search at 26ae2595df3eb2a41e88d24dc60ba5737de3b3bd, the files outside the documents that name KNOWN-LIMITATIONS are `scripts/plan/moved-map.mjs` (the file's name in a list), `scripts/plan/rotate-plan-summaries.mjs` (whether a `<n>. **` line exists for an item a PLAN summary names), that script's test and `scripts/plan/verify-cites.test.mjs` (fixtures and other forms' cites), and one comment in `.github/workflows/product-ci-rust.yml` naming item 1. The checks are the worker's script and the reviewer's read, below.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; nothing on `release/v0.2`, whose item 77 this piece does not change; no other item of the file moves in number or changes; items 88 and 89 are not entered; the file's header is not changed; the sitting folder is not touched; the fault is not run in the app; the fix itself.

## The item, verbatim, byte-copied by script from ADV-2026-12-17-15 item 3

````text
90. **A feature whose stored bounding box is missing, damaged or does not enclose it can be left out of the map and of an export of the Current view, and nothing says so.**
    A GeoParquet file can store a bounding box for each row, in the columns its `covering.bbox` names. The map loads what is in view one area at a time, and an export with **Current view** chosen reads one area, the extent given in the row-scope line of the Export section's summary. Each of these reads only the rows whose stored box meets its area, and the app does not check a stored box against its feature, when the file is opened or later. A feature whose stored box is missing, or has one of its four values missing, is left out of every such area. A feature whose stored box is the wrong way round in one direction, its smallest x larger than its largest x or the same for y, is left out of every area that does not hold, in that direction, the whole span between its two stored values; where those values are the feature's own, swapped, that is every area that does not hold the whole feature in that direction. A feature with a stored value that is not a number can be left out of an area it lies in, and can be read for an area it does not meet. A feature whose stored box does not enclose it, such as a box of four zeros or a box smaller than the feature, is left out of an area that meets the feature but not that box, and is read for an area that meets that box but not the feature. A feature left out of an area is not drawn by that area's load, and an export of the Current view does not carry it. An export of the Current view finds its rows the same way, so it can also carry a feature from outside the extent when that feature is read for an area it does not meet; no export of such a file has been run. A feature left out of an area can still be drawn when it is among the up to 10,000 rows the map reads first, from anywhere in the file, after the file is opened or the filter changes; whether it stays drawn after a pan or a zoom has not been tried. Nothing says that a feature was left out: the file opens with no notice, the status line can say *"Showing all features in view. `<N>` features loaded, including any outside the view."*, the row-scope line gives only the extent, and after an export the Rows count is the number of rows the bundle carries. An export with **Whole dataset** chosen reads no area and carries such features. Where item 8 speaks of a feature's bounding box meeting the extent, that is this stored box, and what this item says of a stored value that is not a number holds there too. Item 31 says what happens to a row whose geometry is null.
    *Found 2026-12-16 by a probe of the engine on `main`. The app was not run on such a file.*
````

Three lines, 2758 bytes without a closing newline, sha256 `ba46c171effeb56a61d786e314c37a0cde07016490f85942d929d7e9a100c4ca`, as the ruling gives them.

## The comment, made by the worker (ADV-2026-12-17-15 item 4)

- **Its base** is the fence of ADV-2026-12-17-12 item 3, one line, 4472 bytes without a closing newline, sha256 `fc6a04206a30283130bb8b7b447fa342782bb4d237cdd10a1f6b803c1707ee7e`, read by the worker's script from that ruling at main.
- **It changes only** in the seven clauses the architect's Answer 3 lists, each to say of main what that reading found. A clause the ruling does not name below, such as Answer 3's fifth (the reading of item 8), says of main what Answer 3 found for it. ADV-2026-12-17-15 item 4 names:
  - no fix on main either;
  - the number is 90, with 88 and 89 placed;
  - the symbols at the piece's base on main;
  - the probe's commit on main;
  - the clause on what is not in the branch's tree removed, since main's tree holds those paths.
- **It names** ADV-2026-12-17-15 and ADV-2026-12-17-09 beside the two rulings it names.
- **Nothing else of the base changes.** The worker's report gives each change as its Old and its New, byte-copied by its script, with the comment's size and sha256. The comment is one line and holds no placeholder.

## The facts at 26ae2595df3eb2a41e88d24dc60ba5737de3b3bd

- `KNOWN-LIMITATIONS.md` has 623 lines and ends with a newline. Item 87 is its last item: its first line is line 621, its text line 622, and its comment line 623. Line 620 is empty.
- The appended lines move no line of the file.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 5 added and 0 removed;
  - the head's file is the base's file followed by an empty line, the item with a newline and the comment with a newline, byte for byte;
  - the item and the comment each occur once in the head's file;
  - the comment differs from its base only as listed above;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker and the reviewer alone (ADV-2026-12-17-15 item 5).
- **The reviewer:**
  - checks the item's bytes against ADV-2026-12-17-15 item 3;
  - reads each clause of the item against main's code at the head;
  - signs every clause of the comment and gives its size and hash (item 4);
  - gives the three posture sentences below.
  - A clause found untrue goes to the advisor before any change (item 5).
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words, and (d) whether the change reaches any integration binary.
- **Budget:** 45 minutes.
- **Gate range:** `origin/main...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay in the custodian's records commits.
- **May claim:** that main's KNOWN-LIMITATIONS item 90 says, in the advisor's words, what the probe found of a feature whose stored bounding box is missing, damaged or does not enclose its feature, as the item words it.
- **May not claim:** that the fault was run in the app; that main carries a fix; anything of `release/v0.2`; any duration, rate or performance.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check. The merge request carries the pull request's CI by run id and conclusion, the commit of main the branch was cut from, the added lines byte-copied from the head, and the reviewer's gate by its path and gate-log row.

### Amendments
