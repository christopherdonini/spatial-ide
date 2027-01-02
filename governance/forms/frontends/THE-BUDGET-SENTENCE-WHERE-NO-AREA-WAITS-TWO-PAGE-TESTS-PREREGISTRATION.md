# The budget sentence where no area waits for room: two page tests (the-over-budget-sentence-the-cases-that-are-left), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any code, per the short-form discipline; append-only once committed. Drafted by the custodian at main 7408404e483cb4e83bbc9a5306b9709924124ee1. Everything below is paraphrase.*

## The five lines

Authority: ADV-2027-01-02-08 items 2, 3 and 4 (`state/directives/2027-01-02-advisor-ruling-adv-2027-01-02-08-the-five-cases-of-the-budget-sentence-two-page-tests-come-first.md`): two page tests, alone, before any form of a cure, with the reviewer alone at the gate. They rest on the architect's read of the five cases (`state/consults/2027-01-02-the-budget-sentence-the-five-cases-that-were-left-read-at-the-code-of-today-architect.md`), made by reading alone. Nobody has seen the third, the fourth or the fifth case in the app or in a test.

Scope: one file, `frontends/shell/src/residency/candidateArmSession.cutArea.test.tsx`; line budget 200 lines, added plus removed by git's count. A line of product code, a second file, or an old test of this file that changes what it expects stops the piece. Its rig may get what the tests need: a second look with a handle of its own, a stream that fails part way.

Change: two groups of tests on the real session, the real manager and the real canvas of that file. **The first group, cases 4 and 5 and what is left of case 1:** a filter is applied and its look is held open; the areas of one view are filled; a batch is cut in a second view; the view goes back to the first, where nothing is left to fetch. Read the line there. Then the same with one more batch of the look, cut outside the view, after the way back. Then a move to ground with areas to fetch, the look still open, and the line read again. **The second group, case 3:** an area is cut, the view goes into it with room, its stream fails part way; then a view whose areas nearly fill the budget. Read the line and count how often the area is asked for, at the failure and after one more move. Then the clean endings: the same with the last stream ending clean; and once with no failure at all, a way back from a view within the budget to an area cut before, where the areas in view pass the fraction of the budget and the rest of its rows still fit.

Tests+mutation: the tests are the piece. A test that shows a fault holds the behaviour of today, says so in its name and in one comment that names this form and the live node, and turns with the cure; its mutation is a change of the product code that makes the line right, seen to turn the test red. A test that shows no fault holds the right line; its mutation is one that brings the fault, seen red. Each mutation is run once, recorded beside its test as run, and put back. Each step of a case that the read takes for given is a set-up line of its own: that the area is cut, that the flag is up or down, that no area waits, that the look still runs, what the areas in view hold against the fraction.

Out-of-scope: any product line; the cure of either case and its form; the grades, which the advisor gives by what the tests show; a sentence for the list of limitations, which the reviewer writes only if a test shows its case; the two comments that the read finds incomplete; the words that the app shows, which are the human's; CRS, persistence, wire. The human's three rules of design are not touched: no control, map move or operation changes.

## The checks, the class and the claims

- **A step that cannot be reached is a result.** The worker then says which rule of the code prevents it, and the test holds that rule. Nothing is bent to reach a case: no product state is set by hand where a user's act, a batch or a stream's end would set it.
- **What goes to the advisor at once** (item 3 of the ruling): the clean ending shown with no failure at all, so the sentence on a full render budget at rest over a view whose areas are all loaded, reached by moves alone.
- **The runs:** the file alone for each test and each mutation; then the type check and the whole suite of the shell once.
- **May not claim:** that ordinary use in the app reaches a state, or how long it lasts there. The budget in these tests is lowered to 40 vertices.
- **Budget:** 90 minutes for the worker, 45 for the gate. No start of the app, no timed run.
- **The gate** is the reviewer's alone, with these questions: does each test reach its case by acts that the app can make; does the name say what the test holds; is each set-up line true and needed; is each mutation the right one and seen red; is every old test of the file unchanged; the three posture sentences.
- **The merge** into main is the advisor's, after the gate and the merge check.
