# The README for the person discovering the project (readme-rewritten-for-the-person-discovering-the-project) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main `fd29abe0e3c76e5775569b737d5319901e7a4717`. Everything below is paraphrase.*

## The five lines

Authority: the human's approval of ADV-2026-12-19-35, whose text the page is (`state/consults/2026-12-19-advisor-draft-adv-2026-12-19-35-for-the-humans-approval-the-readme-for-main-after-v0-2-0-not-the-humans-words.md`); ADV-2026-12-27-03 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-03-the-merge-of-release-v0-2-first-then-the-approved-readme-and-nothing-in-between.md`), that it lands after the merge of `release/v0.2`; ADV-2026-12-27-05 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-05-the-five-clauses-of-the-approved-readme-are-the-advisors-to-correct.md`) and ADV-2026-12-27-06 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-06-the-readme-piece-the-five-sentences-the-links-and-the-record-file.md`), by which five sentences are corrected, three links go to the list at the tag, and the record file has its words. ADV-2026-12-27-07 item 3 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-07-the-merge-of-release-v0-2-the-test-with-no-cover-the-note-and-the-record-files-link.md`): in the record file the one target `#license` becomes `../README.md#license`.
Scope: on main, 2 files: `README.md` and the new `governance/FRONT-PAGE-RECORD.md`; declared line budget 450 lines, added plus removed by numstat. Over it, or a third file, the piece stops.
Change: one script (bytes 3154, sha256 `ff7426df0296a2bc9e5e6aef24b55e9ddde8e84ddcd5499b85863e387b6cd19d`) writes both files from the filed texts, and nothing is typed. `README.md` becomes the approved text with the eight changes. `governance/FRONT-PAGE-RECORD.md` holds the advisor's opening, then main's page as it stands at the commit the piece is cut from, up to its License section, with each relative link pointed one folder up, and `#license` pointed to the page.
Tests+mutation: none; documents alone. The pull request's own checks are the run.
Out-of-scope: `QUICKSTART.md` and `KNOWN-LIMITATIONS.md`; any first-person sentence of the page, which is the human's; the clauses that a reading cannot settle, which stay as approved; no code, CRS, persistence, wire or string the app shows; no tag, no release, no description of the repository. The human's three rules of design are not touched: no control, map move or operation changes.

## The checks, the class and the claims

- **By script at the head:** the two files and no third; numstat; the script's output; `node scripts/plan/verify-cites.mjs`; `node scripts/plan/verify-quotes.mjs` on both files.
- **The gate: the reviewer alone.** By a script of the reviewer's own: the page equals the approved text but for the eight changes; the record equals the opening and main's old page but for the links. By reading: each of the five new sentences and each sentence of the record's opening, true or not; every link of both files leads where it says, by GitHub's rule for relative links; no other file of main pointed into a section that is gone; the three posture sentences for (a) docs/09, (b) how the data plane admits a consumer (ADR-019, ADR-020), and (c) what the page may call.
- **Stops:** a sentence that is untrue goes to the advisor; a sentence in the first person that would change; any refusal.
- **Budget:** 30 minutes for the build, 60 for the gate. No build of the app, no app start, no timed run.
- **May not claim:** anything that the approved text does not say.
- **The merge** into main is the advisor's, after the gate and the advisor's merge check.
