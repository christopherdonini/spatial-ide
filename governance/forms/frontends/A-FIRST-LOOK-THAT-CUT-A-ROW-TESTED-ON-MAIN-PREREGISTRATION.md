# A first look that cut a row, tested on main (a-first-look-that-cut-a-row-may-still-count-as-holding-every-row) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any code, per the short-form discipline; append-only once committed. Drafted by the custodian at main `fd29abe0e3c76e5775569b737d5319901e7a4717`. Everything below is paraphrase.*

## The five lines

Authority: ADV-2026-12-27-07 item 1 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-07-the-merge-of-release-v0-2-the-test-with-no-cover-the-note-and-the-record-files-link.md`): the product line behind the release branch's test V21 gets a node on main, and first a test on main in V21's order with no product change. A lead, not a finding: nobody has seen the app do it.
Scope: 1 file, `frontends/shell/src/residency/candidateArmSession.viewShown.test.tsx`; declared line budget 60 lines, added plus removed by numstat. A line of product code, or a second file, stops the piece.
Change: one test, in the order of V21 at the tag v0.2.0. A first look has a row cut whole for want of room; its emptied entry is let go; its next row is taken in; the look ends clean; the map is made larger and meets the cut row. The status may then not say that every feature in view is shown.
Tests+mutation: the test is the piece. Green on main: one mutation shows that it can go red, chosen by the worker among the terms that keep the exemption down, and recorded as run. Red on main: no mutation; the red run is the result.
Out-of-scope: any product line; main's rule that a row cut wholly outside the shown view raises no flag; the repair of an area cut at the render budget, a piece of its own that leaves these lines as they are; any string the app shows; CRS, persistence, wire. The human's three rules of design are not touched: no control, map move or operation changes.

## The checks, the class and the claims

- **Set-up lines first.** Main differs from the branch: there a row cut outside the shown view raises no over-budget status. The test asserts by set-up lines that the row was cut, that no row of it is held, that the look's entry reads whole at the end, and that the larger view meets the cut row while the planned tiles do not. Where one of these cannot be reached on main, that is the result, and the report says which rule of main prevents it.
- **Both orders of the view.** Once with the cut row outside the shown view when it is cut, and once inside it, in one test or two.
- **The run:** the file alone, then the whole suite of the shell once, with `tsc`.
- **Green:** the test stays, by a pull request with the reviewer alone at the gate. **Red:** the piece stops, the advisor grades it at once, and the test waits on its branch for the repair.
- **Budget:** 60 minutes for the worker, 45 for the gate. No app start, no timed run.
- **May not claim:** that ordinary use reaches this state, or that it does not.
- **The merge** into main is the advisor's, after the gate and the advisor's merge check.
