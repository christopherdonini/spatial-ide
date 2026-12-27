# The rule on repeated runs in AUTONOMY, section 40 (autonomy-section-40-the-bullet-on-repeated-runs) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase, but for the sentence in quotation marks in block W1.*

## The five lines

Authority: the human's approval of ADV-2026-12-27-09, item 2 (`state/directives/2026-12-27-the-humans-message-adv-2026-12-27-22-and-adv-2026-12-27-09-approved.md`); ADV-2026-12-27-27 item 9 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-27-astras-start-the-two-checks-the-exchange-folder-and-its-pages.md`), which fixes the words, the way and the gate; the notes N1 and N2 of `state/consults/gates/2026-12-27-the-one-docs-pull-request-on-autonomy-narrow-read-reviewer.md`.
Scope: 1 file, `governance/AUTONOMY.md`, in §40 alone; declared line budget 10 lines, added plus removed by numstat (7 counted on a copy). Over it, or a second file, the piece stops.
Change: in one commit, by a script that takes the four blocks below from this form and never by typing: W1 appended as the last line of the file; W2, W3 and W4 each replace their OLD, which stands once.
Tests+mutation: none; words only. The pull request's own CI is the run.
Out-of-scope: every other line of AUTONOMY, the copied fences of §33 among them; §39; the limits of the advisor's merges; `governance/AI_DEVELOPMENT.md` and every other governing document; no agent definition, brief, setting, hook or Guardian file; no code, test, ADR, security posture, wire, persistence, CRS or guarantee of the product.

## The four blocks

**W1,** a new last line of §40, after bullet (vi):

```text
- **(vii) Repeated runs.** A standing rule, in the human's own words: "Focused tests while building; the full suites once, on the final candidate. CI is the full run for each commit; the laptop keeps the app-window and timing tests. Reviewers reuse a run tied to the exact commit and environment, and reproduce only what they doubt. No two workers share a build folder or a test data folder."
```

**W2,** the lead of §40:

OLD
```text
for (vi), ADV-2026-11-18-02 item 2 and ADV-2026-11-22-42.
```
NEW
```text
for (vi), ADV-2026-11-18-02 item 2 and ADV-2026-11-22-42. Bullet (vii) is the exception: it is a quotation, from the human's approval of ADV-2026-12-27-09, item 2.
```

**W3,** bullet (ii), the reviewer's N1:

OLD
```text
a stated guarantee or invariant; what
```
NEW
```text
a change to a stated guarantee or invariant; what
```

**W4,** bullet (vi), the reviewer's N2:

OLD
```text
security or a hard review): worker-high
```
NEW
```text
security or a hard review). In particular: worker-high
```

## The checks, the gate and the claims

- **By script at the head, before the branch is published:** numstat and the one path; the head's file equals the base's with the four blocks applied, byte for byte, and a tampered control differs; the sentence in quotation marks stands byte for byte in the filed approval; `node scripts/plan/verify-cites.mjs --files governance/AUTONOMY.md`, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/forms-layout.mjs`, each with its exit code. `verify-quotes.mjs` on AUTONOMY already ends 1 on main, for two quotes in its appendices; the head must show those two and no other.
- **The gate: the reviewer alone,** with these questions:
  1. Is every line of the file the base's, but for the four places?
  2. Is the sentence of W1 the human's, byte for byte, and does nothing around it widen or narrow it?
  3. Do W3 and W4 change what a piece's class or an agent's model is, beyond what the two notes say?
  4. Does another place of AUTONOMY now say something against (vii)?
  5. Does any citation of AUTONOMY by line now point at other text?
  6. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **May not claim:** that (vii) is a new rule. It is item 2 of the directive of 2026-11-16, carried on by the human's word.
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.
