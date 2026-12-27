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
