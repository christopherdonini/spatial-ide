# TEXTID-C1's choice waits for the drawing before its save (console-nested-admission-textid-c1-save-before-camera) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main a1eb4ffed381c4961a87e31c02cc0cb66bd5ee77. Everything below is paraphrase unless it is marked verbatim. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-12-19 item 3 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-19-pr-370-consoles-row-red-it-does-not-hold-back-the-merge-request-the-fix-a-five-line-form-on-main.md`): the node's fix, a five-line form on main that changes only the admission suite, the reviewer alone; the finding is ADV-2026-12-12-18 item 3's (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-18-pr-370s-series-the-void-at-suite-14-the-briefs-a-third-start-consoles-red-a-finding.md`), the reviewer's diagnosis read (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-textid-c1-not-asked-reviewer-diagnosis.md`) and the comparison run (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-comparison-run-at-6046716c-tester-report.md`).
Scope: `frontends/shell/e2e/admission-remediation.mjs`, 1 file; declared line budget 14 added and 4 removed. Over it the worker stops.
Change: (a) the step TEXTID-C1's `choose`, before it returns, waits as TEXTID' does after its summary line: the same `waitForSettle` call on the console's render trace (quiet 3000 ms, deadline 45000 ms) and the same check that the canvas's non-background fraction is above 2%, its error naming TEXTID-C1 and the step id; for that wait the step's function takes the console's handle as TEXTID''s does, and its one caller in `main` passes it; (b) where the save hook answers other than "asked" in TEXTID-C1, the step's error carries the text of the save-notice strip (`.save-notice`) as it stands then. No sleep, no second try of the save or of any assertion, no longer timeout.
Tests+mutation: no reproducer: the red is a race at the base and does not come on demand (the ruling, item 3). Evidence: the admission suite once alone and console once, at the fix's head, each reported as it ends; a green there does not prove the fix. The proof is the argument from the cause, which the reviewer gives (below).
Out-of-scope: every other step and suite, the shell's source, the saver, the canvas, the e2e surface and README, PR 370's branch, G-ST's; no ADR, CRS, persistence, wire, MCP surface or seam.

## The facts at main's head

- At a1eb4ffed381c4961a87e31c02cc0cb66bd5ee77, TEXTID-C1's `choose` waits only until the summary carries the set-aside line, then returns; part (1) then calls the save hook. TEXTID''s own `choose` waits on after that line for the render trace to settle and for a drawn fraction above 2%.
- The saver answers with its no-view notice, before it asks for a folder, while the new open's canvas has no camera; the camera is first written when the first batch arrives (the read, `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-console-textid-c1-not-asked-reviewer-diagnosis.md`).
- TEXTID-C1's `choose` is called twice, in parts (1) and (3); the wait holds at both. TEXTID''s own `choose` is a separate function and does not change.
- TEXTID-C1's step function takes the page alone, and `main` calls it so; TEXTID''s takes the console's handle as well. The wait needs the handle, so the signature and that one call change (two lines changed, counted in the budget). The save hook is called once in TEXTID-C1, in part (1); its one failing line becomes a block that reads the strip first.

## Every e2e caller of the save hook at a1eb4ffed381c4961a87e31c02cc0cb66bd5ee77, and what stands between its open and its save

- `admission-remediation.mjs`, TEXTID' (d): the summary line, then the render trace settled and a drawn fraction above 2%. No gap.
- `admission-remediation.mjs`, TEXTID-C1 (1): the summary line only. The gap this piece closes.
- `colour.mjs`, PB-E5: the save comes after the colour by and a drawn dominant colour read under each filter. No gap.
- `conditions.mjs`: the open admitted, then the render trace settled (quiet 2000 ms); no drawn check. Not the same gap: it waits on the drawing's trace, not on a DOM line alone. Named here for the reviewer.
- `project.mjs`: each of its three opens before a first save waits for first pixels (a non-background count above 0) and a settled trace; its second save of the same data is meant to answer "not-asked". No gap.
- `reopen.mjs`: its open helper waits for the Save control, for first pixels and for a settled trace; its other saves follow a reopen with first pixels. No gap.
- `second-open.mjs`: its open helper waits for the Save control and for first pixels. No gap.
- PR 370's branch adds `recover.mjs`, which does not call the save hook.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push: `git diff --numstat origin/main...HEAD` gives the file alone, inside the budget; `node --check` on the file exits 0; one commit, signed off. The two runs are the tester's, on the machine after PR 370's series (the ruling, item 4).
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-12-19 item 3).
- **The reviewer** says in so many words whether, once the wait has returned, the new open's canvas holds a camera, with the lines it rests on; that the wait is TEXTID''s, with a deadline and on a real signal; that the failing line carries the strip's text; that nothing else changes; and the posture.
- **The finding** stays open in the ledger until this piece merges (the ruling, item 3).

## Amendment 1 (closing), 2026-12-12, the custodian: references and hashes only

- **The head:** d44ae680fc6b10774b085ad5a179e5bf42cf8736, PR 407, one commit over 70db3d01c55f64e3f0d2d981c1a2217b8cb9bbab; by git, +10/-3 in `frontends/shell/e2e/admission-remediation.mjs` alone.
- **The worker's report:** `state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-worker-report.md`, sha256 ad3e636f2c73a9bd21a4211a210da75294eaf7e294c3c2f623d6c327f669e198.
- **The reviewer's gate,** PASS WITH NOTES, gate-log row 1099: `state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-reviewer.md`, sha256 b1d3592679cade1a7f1275cd947ac6e9855696e58da053b724770fb569c394eb.
- **The two runs** (ADV-2026-12-12-19 item 4), after PR 370's series: `state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-two-runs-tester-report.md`, sha256 ff17132cac95bf7349dcabb0b8af693e28c31acb6bdbbfd1a0da3f8aaaed17e7. Admission green, its TEXTID-C1 step passed; console green, its REGRESS' step saying the nested admission run exited 0.
- **CI at the head:** the pull request's 8 checks, each completed with success (gh, read at 2026-12-12T15:53:56Z).
- **The finding** stays open until this piece merges (ADV-2026-12-12-19 item 3).
