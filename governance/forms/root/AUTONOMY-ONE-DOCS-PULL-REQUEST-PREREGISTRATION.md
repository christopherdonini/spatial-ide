# The one docs pull request on AUTONOMY's wording (autonomy-wording-of-the-directive-of-2026-11-16) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the architect, taken over with the changes of ADV-2026-12-27-10. Everything below is paraphrase.*

## The five lines

Authority: the human's directive of 2026-11-16, which asks for the wording in one docs pull request; their approval of ADV-2026-12-18-42, item 6; ADV-2026-12-18-35 item 4; ADV-2026-12-18-50 item 6; ADV-2026-12-27-02 item 1; ADV-2026-12-27-08 items 1 to 3, the words of §39 and of the standing form; ADV-2026-12-27-10 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-10-the-one-docs-pull-request-on-autonomy-the-architects-five-points.md`), the words of §40 and of the corrected line.
Scope: 2 files: `governance/AUTONOMY.md` and the new `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`; declared line budget 140 lines, added plus removed by numstat, of which 1 is removed (counted by a dry run on a copy: 124 added, 1 removed). Over it, or a third file, the piece stops.
Change: in one commit, by the script `lay-autonomy.mjs` (4190 bytes, sha256 3d82fc85795c67aee95e3d2a8df29fe820f444e38db6201fece994be50b3b06d) from the fences of the filed rulings and of the architect's two filed drafts, and never typed: the beginning of one line of AUTONOMY's §33 Part B is replaced in place; §39 and §40 are appended at the end in that order; the standing form is added whole. It is cut from main at the commit that files this form.
Tests+mutation: none; words only. The pull request's own CI is the run.
Out-of-scope: §41 and the limits of the advisor's merges, which stay with the node `advisor-session-merges-under-the-humans-rule` (ADV-2026-12-27-10 item 2); bullet (vii) of §40, which waits for the human's answer and follows in a small piece of its own (item 1); no code, test, ADR, security posture, wire, persistence, CRS or guarantee of the product; no other line of AUTONOMY, §9, §21 and the copied fences of §33 among them; no other governing document; no agent definition, setting, hook or Guardian file; PLAN and the ledger stay in the custodian's records commits. No piece of the shell is touched, so the three rules of the human's design direction are not.

## The checks, the gate and the claims

- **By script at the head, before the branch is published:** numstat and the two paths; AUTONOMY's base file is a prefix of the head's, byte for byte, once the one replaced beginning is put back; each appended section and the standing form equal their ruled fences; the OLD occurs once at the base and the NEW once at the head; `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-quotes.mjs` on the two files, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/forms-layout.mjs`, each with its exit code.
- **The gate: the reviewer alone,** with these questions:
  1. Is every line above §39 the base's, but for the one?
  2. Do the bytes of each section and of the standing form equal the ruled fences?
  3. Is each clause of §39 and §40 true of the text it names as governing? §39 is read line by line against the approved ADV-2026-12-18-42 and its four additions, the standing form against ADV-2026-12-18-47. Is any rule widened, or any condition or exception lost?
  4. Do §39, §40 and §21 leave a piece with two different classes anywhere?
  5. Is the corrected line true of the fence below it and of the ruling it names?
  6. Does any citation of AUTONOMY by line now point at other text?
  7. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **May not claim:** that anything here is a new rule, or that a paraphrase is the human's words.
- **No batch of the light lane travels before this pull request has merged** (ADV-2026-12-27-08 item 3).
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.

## Amendment 1, 2026-12-27 (the closing: after the gate and the narrow read, before the merge request)

References and counts only. Class 1 where a line says so.

- **Commits,** on the base `8f7129c954dbb85d9c0bba6895cfad89bec3e59d`: `7c2283435079ca5ed8e8febfe209ece61b6283f6` (the head that the gate read), `5b685b204346bb7775f1a9d4c359d788e4fc93af` (the ruled words; the head of the merge request).
- **The gate ended FAIL, on wording only** (class 1): `state/consults/gates/2026-12-27-the-one-docs-pull-request-on-autonomy-gate-reviewer.md`. Its three blocking findings, B1 to B3, are sentences of the standing form that let in more than the human's approved text. Its six notes, A1 to A6, are words of §39 and §40.
- **Two commits, where the Scope says one,** and two sources beside the filed rulings and drafts that it names: the gate's report and ADV-2026-12-27-18. Both commits are laid by script.
- **How it closes.** By `governance/AUTONOMY.md` §31 without a second gate, under the human's words of 2026-11-13 on a gate that ended FAIL on wording only:
  - the only blocking findings were wording;
  - the words ruled by ADV-2026-12-27-18 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-18-the-one-docs-pull-request-on-autonomy-the-words-after-the-fail.md`) are laid exactly, by the script `lay-ruled.mjs` (2935 bytes, sha256 4c1d15c78f8cbcf8fa03c8d490f9e1a709ad89216e553f730bb6fe93fc594dd9), which takes them from the filed report and the ruling by their hashes; the custodian ran its check at the head, and it ends CHECK-OK: both files are the gated ones with the ruled words and nothing else;
  - this amendment records it.
- **The narrow read** that the ruling orders, by the reviewer at `5b685b204`: PASS WITH NOTES, `state/consults/gates/2026-12-27-the-one-docs-pull-request-on-autonomy-narrow-read-reviewer.md`. Nine of nine places equal the ruled words, each finding of the gate is closed, and none of the advisor's clauses is wider than its source. Its two notes on words of §40, N1 in (ii) and N2 in (vi), are left open here by ADV-2026-12-27-19 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-19-the-docs-pull-request-on-autonomy-the-two-notes-of-the-narrow-read.md`): PLAN node `autonomy-section-40-the-bullet-on-repeated-runs` takes them.
- **The checks by script at the head,** each with its exit code: `verify-cites.mjs` on AUTONOMY 0; `verify-test-claims.mjs` 0; `forms-layout.mjs` 0; `verify-quotes.mjs` on the two files **1**. The two quotes it does not find stand in AUTONOMY's Appendices A and A2; main gives the same two, so the failure is not this piece's. The Governance workflow did not run for this pull request, because its path filter names neither file; so these four are the custodian's own runs, and the reviewer ran the same four.
- **Size:** 125 lines added plus removed of 140, in two files: 124 added, 1 removed.
- **Checks at the head,** all green: every commit is signed off 160980508597, no profile path in the range 160980508532, ported-notices 160980490499 and 160980508416.
- **Left out, as the Scope says:** the rule on repeated runs, which waits for the human's answer; §41.
