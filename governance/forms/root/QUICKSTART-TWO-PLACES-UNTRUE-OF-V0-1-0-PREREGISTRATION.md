# QUICKSTART.md on main: two places untrue of v0.1.0 as released (quickstart-on-main-two-places-untrue-of-v0-1-0), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 86af2abf05969e6bd6e081aeb21a2b3c8b124e9d. Everything below is paraphrase. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-18-26 items 2 and 3 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-26-two-places-of-the-quickstart-corrected-in-a-small-piece-contributing-unchanged-three-leads-on-an-s3-node.md`), which give the four fences and place the piece with the five-line form, a worker by script and the reviewer; ADV-2026-12-19-36 items 2 to 5 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-36-the-quickstart-node-held-whole-closed-as-overtaken-at-the-merge-or-dispatched-on-2026-12-24.md`), by which the piece goes when 2026-12-24 begins (UTC) and no tag v0.2.0 exists. Read by the custodian at 2026-12-24T00:20:38Z: the remote's list of tags holds v0.1.0 and no v0.2.0.

Scope: one file, `QUICKSTART.md`, on main alone. At most 6 lines added and 7 removed, by git's count at the build head.

Change: the two lines of section 5 on the style held in memory, and the five lines of section 6 on publishing with a filter, are replaced by the ruling's New fences, by a script that takes them from the filed ruling at their sizes and hashes. Nothing is typed and no other byte changes.

Tests+mutation: no test reads the page, and none is added; no mutation is named. The script prints each of its comparisons, the change undone among them. The gate is the reviewer's alone: each clause of the two New texts against the code at the tag v0.1.0, by symbol, holds or does not hold there; the three posture sentences. A clause untrue there, or that the reviewer cannot say, goes to the advisor before the merge request (ADV-2026-12-18-26 item 3).

Out-of-scope: every other line of the page, which stays headed v0.1.0 (ADV-2026-12-18-26 item 4); `CONTRIBUTING.md` (its item 6); `KNOWN-LIMITATIONS.md` and the walkthrough; `release/v0.2`, whose page becomes main's at its merge (its item 5). No code, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed.

## Amendment 1 (2026-12-24, class 8 and closing)

*By the custodian, after the gate closed; references and hashes only.*

- **Size: budget overrun, §7 not edited** (here the Scope line). Declared: at most 6 lines added and 7 removed. At `0b2d6b235cd1a37b294d031e1255db427b7e57a5`: 8 added and 7 removed, by `git diff --numstat` against main. The reason: the ruled words for publishing with a filter took two lines more, one of them in the opening paragraph (ADV-2026-12-24-06 item 5).
- **Beyond the Change line:** the last line of the opening paragraph changed too, by ADV-2026-12-24-06 item 3 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-06-the-quickstart-new-words-for-publishing-with-a-filter-and-one-sentence-of-the-opening.md`), since the correction itself had made it inexact.
- **The words after the gate:** one commit, `0b2d6b235` on `2931600f2`, by the custodian's script from the filed fences (`state/consults/gates/2026-12-24-ruled-words-for-the-silent-click-and-the-quickstart-worker-report.md`; the first commit's report is `state/consults/gates/2026-12-24-quickstart-two-places-untrue-of-v0-1-0-build-worker-report.md`).
- **The gate,** the reviewer's alone: FAIL at `2931600f2` on one clause (`state/consults/gates/2026-12-24-quickstart-two-places-untrue-of-v0-1-0-build-gate-reviewer.md`); PASS WITH NOTES at `0b2d6b235`, every clause of both texts true of the code at `v0.1.0`, the gate closed (`state/consults/gates/2026-12-24-the-quickstart-two-places-of-v0-1-0-narrow-read-reviewer.md`).
- **Not covered:** the opening paragraph's claim for the rest of the page was not read against the code.
- **The checks at `0b2d6b235`:** all 4 pass, read 2026-12-24T05:06:34Z: the sign-off check, the profile-path scan, and the ported notices on the push and on the pull request.
