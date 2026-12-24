# KNOWN-LIMITATIONS.md and the walkthrough on main: one sentence of item 107, and rows that say what is no longer so (words-rows-on-the-map-when-the-first-load-fails), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase. The texts and the rulings are the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-24-51 item 5 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-51-a-failed-first-load-repair-a-its-words-after-both-build-gates.md`), which gives the pair for item 107 and orders the piece; ADV-2026-12-24-52 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-52-six-pairs-of-walkthrough-words-in-the-piece-of-item-107.md`) for the walkthrough's six pairs, which it takes as they stand in the reviewer's read `state/consults/2026-12-24-the-walkthrough-rows-ac12-and-l6-against-main-reviewer-report.md`.

Scope: two files on main alone, `KNOWN-LIMITATIONS.md` and `frontends/shell/MANUAL-WALKTHROUGH.md`. At most 9 lines added and 9 removed, by git's count at the build head.

Change: a script takes the pair of item 107 out of the ruling's file and the six pairs P1 to P6 out of the report; nothing is typed. In item 107 one sentence is replaced; the new one is 226 bytes and is compared with the hash the ruling gives. In the walkthrough the pairs in rows AC12, L6, N6 and Q1 and in the text before AC1 go in as the report has them. Each old text occurs once in its file, or the script stops.

Tests+mutation: no test reads these texts, and none is added; no mutation is named. The script prints each of its comparisons, the change undone among them. The gate is the reviewer's alone, narrow, at the head, on main's code: the texts equal the ruling's and the report's and every other line of the two files is main's; each clause of item 107's new sentence and of the walkthrough's new words is signed or named untrue; whether the sentence of item 107 stays true with the piece of the form `governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md`; the three posture sentences. A clause found untrue goes to the advisor before the merge request.

Out-of-scope: every other sentence of item 107 and every other item; `release/v0.2`, whose second repair changes row L6 there in its own words; item 113, which that other piece changes. No code, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed. It merges before the pull request of the failed first load, by ADV-2026-12-24-51 item 5.

## Amendment 1, 2026-12-24 (class 3, a cite fix, before the gate)

ADV-2026-12-24-55 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-55-one-path-in-walkthrough-row-n6-follows-its-form.md`). The pair P5 changes the line of walkthrough row N6, and further on in that line stands the old path of a form that has moved. The cite check lets an old path stand in a line written before the move and refuses it in a line changed after it. So a second commit, 5620d33ff, puts the new path there, its line number unchanged, and nothing else. The count of the Scope line is as before: 6 lines added and 6 removed in the two files.

## Amendment 2, 2026-12-24 (the closing amendment; pull request 484 at `d8c08d9ac28538a6259e6a03726e080b0bc85b39`)

References and hashes only.

- **Commits:** 16b5d25bf, the seven pairs; 5620d33ff, the path of Amendment 1; d8c08d9ac, three pairs after the gate.
- **The gate,** the reviewer's alone: `state/consults/gates/2026-12-24-words-rows-on-the-map-when-the-first-load-fails-narrow-gate-reviewer.md`, PASS WITH NOTES at 5620d33ff, nothing blocking.
- **The three pairs of the third commit** are the gate's own words, F1, F2 and its first lead, taken by ADV-2026-12-24-56 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-56-pull-request-484-three-pairs-after-the-narrow-gate.md`), which asks for no second gate. The script that put them in took them from the gate's report and stopped unless each old text stood exactly once.
- **Size:** 6 lines added and 6 removed in the two files, against 9 and 9.
- **The cite check** of the walkthrough passes at the head.
- **Left for the next sitting,** by the gate and by item 5 of the ruling: two older places of row L6.
