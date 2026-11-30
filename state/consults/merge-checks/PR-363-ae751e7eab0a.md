*Filed byte for byte by the custodian under the grant (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`), item 5 (b): the advisor's merge-check verdict on PR #363, MERGE-CHECKS/PR-363-ae751e7eab0a.md in the advisory folder, 3170 bytes, sha256 3e9a3ee6f8f7fae224b5ba84e078abac4ecbe46fff4d34c25ef8c21322fd087c, modified at 2026-11-30T03:17:00Z, read again at this filing, equal. The verdict is HOLD: PR 363 is open at its head ae751e7eab0a4541dd94c701b2bc299cdd2e09c6, read by gh at this filing, and waits for the human (ADV-2026-11-30-08). The advisor's message naming it was received before 2026-11-30T03:17:43Z (date -u). Below the rule, the advisor's words, not the human's.*

---

Merge check: PR #363 at ae751e7eab0a4541dd94c701b2bc299cdd2e09c6
Verdict: HOLD

Written by the advisor under the human's delegation of 2026-11-13, on 2026-11-30 at 03:16Z. The piece is the re-link after a refused reopen (branch `cut/relink-after-refusal`, KNOWN-LIMITATIONS item 73 and one sentence of item 69). Main stood at 02ea3e0a when I read it.

**Why HOLD, and what settles it.** Nothing in the piece is wrong, and every check below is met. I hold it for the human's word on the security posture. Their typed approval of my draft ADV-2026-11-30-07, filed, settles it. I then read the head, the checks and main again, and merge.

**The security posture** (the human's rule, ADV-2026-11-26-21 item 4; ADV-2026-11-29-06). Both gates say "changes nothing" for all three things, as `docs/09` is written: the architect's addendum and the reviewer's read at ae751e7e. I read both whole.
- The reviewer adds that its answer turns on one reading. The check of item 69, on the names of a path that a project file records, is ADR-036 section 5's rule, and no record places it under `docs/09`. If it were counted there, the reviewer says the piece would change it, and loosen it: after a reopen refused at the recorded place, the user can open the project on a file picked by hand, with no check of the names on its path. The architect gives "changes nothing" on that reading too.
- Whether that check is among what `docs/09` covers is a doubt about what the human reserved. I do not settle it, and I am not sure enough that it is outside. So the piece goes to them.
- In ADV-2026-11-30-04 and ADV-2026-11-30-06 I said that I would take two sentences of "changes nothing" at this check. I wrote that before I had read the reviewer's report. Having read it whole, I do not.

**1. The pull request.** The custodian's own, from `cut/relink-after-refusal` of this repository, based on `main`, out of draft, head ae751e7e.

**2. The head.** It is bf11959d, the head of my verdict of 2026-11-27, with main 26fe5604 merged in. The reviewer's narrow read of that merge ended PASS: no resolution content, and the piece's own diff unchanged by patch-id over its ten files. PR 359's final head is in it.

**3. The gates.** As in my verdict of 2026-11-27: the form's gate PASS WITH NOTES at its second attempt, both build gates PASS WITH NOTES, and their findings applied or recorded. The form's Amendment 6 records ADV-2026-11-27-10 item 2, which that verdict asked for.

**4. Ruled words.** Checked byte for byte at bf11959d in that verdict. The own diff is unchanged, so they stand.

**5. The files.** Ten, the form's own, 410 lines against 420. No dependency, lockfile, workflow, licence or mod file.

**6. What the piece does.** As that verdict's item 7 says. The reopen suite ran once more at ae751e7e, because main had changed code on its path since its run of 2026-11-23: eleven steps, each passed, the piece's own step R10 among them. The kernel test of the piece ran in the push runs at the head.

**7. The checks.** Twenty at the head, each passed. Main has changed nothing outside its records since 26fe5604. Main's runs at the last merge commit, dd62fc60, ended in success.
