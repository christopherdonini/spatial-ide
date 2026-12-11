*The reviewer's form gate for the PLAN node `table-max-attribute-bytes-measurement`, attempt 2, narrow (ADV-2026-12-05-09 item 7): the two items of the form's Amendment 1 that answer its attempt 1's E1, read against §4's test text and `TableSource.add`, at main `af3b3e7800c618e93e83a92a1b10453ab2ec2e01` (node:table-max-attribute-bytes-measurement@form-gate-reviewer), read only in a detached read checkout, with no run. Its dispatch noted at 2026-12-05T05:34:19Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T05:35:44Z (date -u, the hold note), with the harness's two-space indent removed (5898 bytes, sha256 5da961364c7df73495b2e0ac58392059fe28e3c64b49260e13cf64e1cc2a1848); the agent wrote no record file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T05:34:14.146Z to 2026-12-05T05:35:17.373Z, 16 on claude-opus-5-5.*

---

VERDICT: PASS — detached @ af3b3e7800c618e93e83a92a1b10453ab2ec2e01 (main with Amendment 1), read in D:/wt/read-1205i. Amendment 1's "E1, narrowed" bullet copies my attempt 1's items 1 and 2 byte for byte. Each clause of the two replacement sentences holds against §4's test text and `TableSource.add`. No other item of Amendment 1 reopens E1. E1 is closed, and I have no findings.

**Check 1: are the two items the same bytes as my attempt 1?**
- Commands:
  - `git rev-parse HEAD` gave af3b3e78…; rc=0.
  - `git log --oneline -1 --` on the attempt-1 report gave d96e5406; rc=0.
  - A grep of the attempt-1 report found its fenced amendment's items 1 and 2 as the first two numbered lines inside the fence; rc=0.
- How I compared them: I took those two lines from the attempt-1 report with `sed -n`. I took the two sub-bullets under "E1, narrowed" from the form's §10 and stripped only the list prefix (four spaces, a dash and a space).
  - Both gave sha256 521e4ee6bffa7048368a74bc050f53214e5878bd5313f65d79c1d58ab4a0f965; rc=0 each.
  - `diff` of the two gave diffrc=0.
  - A grep counted 2 of 2 lines carrying the `    - 1. ` and `    - 2. ` prefix; rc=0.
- Result: the same bytes. The bullet's own lead also matches ADV-2026-12-05-09 item 3 (paraphrase): no second mutation, the phase and ceiling assertions stay in the tests as conditions of a sound record, and neither is claimed as guarded.

**Check 2: the clauses against the code**
- Commands: a grep of `tableSource.ts` for the fields, `add` and the ceiling (rc=0), then a read of `TableSource.start` through `emit`.

Clauses of the §4 replacement and of the §1 may-claim item 2 replacement:
- **"M1 guards the equality, `expect(held).toBe(counted)`" and "M1 guards the equality alone": hold.**
  - Under M1, `this.held += bytes;` becomes `this.held += 0;`, so `held` stays 0.
  - The check in `add` then reduces to `bytes > TABLE_MAX_ATTRIBUTE_BYTES` for each single batch, and none is that large. So no batch stops the source and all 10 are kept.
  - `feed` sees phase `"loading"` and calls `sink.onTerminal({ kind: "Completed", … })`. In `terminal`, `selfCancelled` does not hold "sh_1", because `cancelHandle` runs only on a stop, and `this.handle === stream`. So the phase becomes `"completed"`.
  - In each of TM-1 to TM-3, the first assertion, `expect(["completed", "stopped"]).toContain(phase)`, therefore passes.
  - The second, `expect(held).toBe(counted)`, gets 0 against a sum above 0 (for D3 alone the body is 62,784 bytes a batch), so it fails there, as §4's M1 prediction says ("receiving 0").
  - The third assertion is not reached. If it were, `0 <= TABLE_MAX_ATTRIBUTE_BYTES` would pass.
  - So M1 fails each test at its equality assertion and at no other.
  - M1's quoted line `this.held += bytes;` matches `add`'s line in the tree.
- **"no recorded mutation in this piece is shown to fail the phase assertion or the ceiling assertion": holds.**
  - The form records one mutation, M1. A grep of the form for guard, M1 and mutation found no other (rc=0).
  - The RECORDED MUTATION comments that commit C adds are for M1 only, and their stated failure names only the equality.
  - The comment above "PC-U13" is in `tableSource.test.ts`, which §1 lists as untouched, so it is not this piece's mutation. ADV-2026-12-05-09 item 4 declines to rest a claim on it.
- **"so neither is claimed as guarded": holds.** Read as Amendment 1 leaves them:
  - §1's only guard claim is may-claim item 2, which is now replaced.
  - §4's only one is the "Which is which" sentence, which is now replaced.
  - Every other mention of M1 in §4 names the equality only: the prediction, "A record line printed under M1 is not a result", and the comment template. §4's test-header comment says only "the assertions are the count's own".
  - The superseded index lists both replaced places.
  - Outside §1 and §4 (a note, not in scope): §5 P1 "M1 fails them as §4 names" and I3 point back at §4's prediction, which is the equality.
- **"TM-1 to TM-3 assert this": holds.** Each test asserts both the equality and `held <= TABLE_MAX_ATTRIBUTE_BYTES`.

**Check 3: does the rest of Amendment 1 reopen E1?** No commands beyond the reads above.
- The header says that no test, assertion, mutation, prediction or code line of §4 changes. That is true: item 1 changes §4's prose sentence only.
- The architect's items 1, 2, 4, 5 and 6, the reviewer's items 4 to 7, the words of §2 item 3, the clause list, §7, "no hash", the Results-amendment note, the reuse index and the node all add no guard claim and remove no part of the two items.
  - The architect's item 3, which would have claimed the check guarded by PC-U13's mutation, is stated as not taken.
  - The reviewer's item 4 only records that PC-U13's comment and assertion are unchanged in F5; it claims nothing for this piece.
- Nothing makes the two items untrue.

**Findings**
None (Correctness: none; Evidence: none; Architecture: none; Documentation: none). Nothing needs a ruling from the advisor.

**Files read** (all in D:/wt/read-1205i at af3b3e78)
- state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-09-the-table-form-gates-e1-closed-by-narrower-words-one-more-sentence-in-the-comment-words-no-hash-a-narrow-reviewer-read.md, whole
- governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md: §1, §4 whole, §10 whole, and a grep across the whole form
- state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-reviewer.md: grep and `sed -n` of the verdict line, E1 and the fenced amendment's items 1 and 2
- frontends/shell/src/table/tableSource.ts: the fields, `start`, `cancel`, `end`, `dispose`, `reset`, `cancelHandle`, `add`, `terminal`, `refuse` and `emit`

REPORT PATH: state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-reviewer-attempt-2.md

No call was refused.
