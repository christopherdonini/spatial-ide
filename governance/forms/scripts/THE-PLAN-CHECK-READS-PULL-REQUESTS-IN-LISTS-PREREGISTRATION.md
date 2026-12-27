# The plan check asks GitHub for the pull requests in a few lists (the-check-of-the-plan-asks-github-for-each-old-pull-request-and-fails-when-refused) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase.*

## The five lines

Authority: ADV-2026-12-27-20 item 4 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-20-main-s-governance-check-refused-twice-no-revert-and-the-repair-of-the-script.md`), under the human's delegation of 2026-11-13. The node has stood since ADV-2026-12-26-07 item 5.
Scope: 2 files: `scripts/plan/verify.mjs` and `scripts/plan/verify.test.mjs`; declared line budget 140 lines, added plus removed by numstat, tests and comments counted. Over it, or a third file, the piece stops.
Change: the check reads the repository's pull requests once, in lists of a hundred, oldest first, until a list comes back short, and keeps number, state and whether each has merged. The two places that look up a pull request (a done node's evidence, and a node not done whose evidence names one) read from that. If a list is refused or cannot be read, the check fails with one finding that names the call and GitHub's own message and says that no pull request was checked; it then says of no pull request that it is not merged. A pull request that the lists do not hold fails by its number, in words that say so. A release is looked up once per name, and a refused lookup says that it was refused, where today it says that the release was not found.
Tests+mutation: T1 to T5 and M1 to M3 below, in `scripts/plan/verify.test.mjs`, with the call to GitHub given to the function as an argument, so that no test uses the network.
Out-of-scope: any dependency; the token and its permissions, which are the human's; every workflow file, the comment in the governance workflow that names the single lookup included; the `--offline` switch, which stays as it is; a retry or a wait of the script's own; a stored copy of the lists between runs; the drift checks; which statuses need which evidence.

## Why

At the merge of pull request 505 the governance check on main failed twice in one step. The first attempt's 346 findings were all refused lookups; the second had 408, of which 404 were refused lookups of a pull request and 4 a lookup of one release that failed in the same step. Each finding said that a pull request is not merged, or that a release was not found, which is not what had happened. The script asks once for each of the 392 pull requests that the plan names, and two workflows run it at each commit on main.

## The tests

- **T1:** three lists, the last one short, give one call each and no fourth; a merged pull request of the last list verifies a done node.
- **T2:** the second list refused: one finding, with GitHub's message in it; no finding says of a pull request that it is not merged.
- **T3:** a done node naming a pull request that no list holds fails, by node and number.
- **T4:** a done node naming a pull request closed without a merge fails; a node not done naming a merged one fails. Both as today.
- **T5:** two nodes naming one release give one lookup; a refused lookup is reported as refused, and an absent release as not found.

**Mutations,** each alone, each expected to turn the named test red: M1, a refused list is taken for an empty one (T2); M2, the reading stops after the first list (T1); M3, a pull request that no list holds counts as merged (T3).

## The checks, the gate and the claims

- **By the worker at the head:** the whole of `node --test scripts/plan/*.test.mjs scripts/hooks/*.test.mjs`; `node scripts/plan/verify.mjs` against the real plan, with its exit code and the number of calls it made; the same findings as the script of main at the same plan, both runs compared by a script.
- **The gate: the reviewer alone.** It says in so many words that no pull request counted as merged before is counted otherwise now, and that nothing that failed the check before passes it now; or it says what stands against that. Its questions:
  1. Does the check still fail closed: is there any answer of GitHub, an empty or a cut list included, after which a node passes that would fail today?
  2. Can a pull request be missed while the lists are read, when one is opened or merged at that moment?
  3. Do T1 to T5 fail for the reason they name under M1 to M3?
  4. Does any other script, hook or document rest on the words of the findings that change?
  5. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **What closes the finding:** the red of this check at main's commit eed70f6ab is closed by the merge of this piece, not by a later green run (item 1 of the ruling).
- **May not claim:** that the rate limit cannot be met again, or any time saved.
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.

## Amendment 1, 2026-12-27 (closing; made after the outcomes were seen)

- **Merging head:** `8375e98c7686ea4fccb236d2c802a13a5dbe5e9c`, pull request 512, on base `af50f69d0338735a07f1c2a26d2fae90338a8333`. No commit follows the gate.
- **The build:** `state/consults/gates/2026-12-27-the-plan-check-reads-pull-requests-in-lists-worker-report.md`. **The gate,** the reviewer alone: PASS WITH NOTES, no blocking finding, `state/consults/gates/2026-12-27-the-plan-check-reads-pull-requests-in-lists-build-gate-reviewer.md`.
- **The two sentences the gate owes:** it says that no pull request that counted as merged before counts otherwise now, and that nothing that failed the check before passes it now, for any answer in the format that GitHub documents. 37 answers were tried without a network. The two that passed against its expectation are an empty text and the text null in place of a merge time.
- **The comparison:** 395 pull requests named by the plan, old answers and new the same for each. The run made 7 calls to GitHub.
- **The mutations,** which the test file does not record: M1 turns T2 red, M2 turns T1 and T2 red, M3 turns T3 red. The gate's own, for the two tests that had none: every entry counted as merged, and a node not done not looked up, each turn T4 red; a release looked up again for each node, and every release failure read as not found, each turn T5 red. Observed at the merging head.
- **"Why", read more exactly:** the old script asked once for each node that names a pull request, 409 requests at that plan, and not once for each pull request.
- **Stricter than before, as the ruling asks:** a node not done whose pull request stands in no list now fails. No node of today's plan is hit.
- **Left for a later piece,** node `the-plan-check-in-lists-its-readme-and-three-notes-of-the-gate`: the words of `scripts/plan/README.md` on the single lookup (finding D1; a third file is outside this form), the comment in the governance workflow, two gaps in the tests, one stricter reading of the merge time, and the pattern of the offline test.
- **Size:** 140 lines added plus removed, of 140, in two files.
- **Checks at the merging head,** each green: test · verify:plan · queue/site drift 161023881352 and 161024207512, every commit is signed off 161024207258, cfg boundary (PORTABILITY R2) 161023881101 and 161024207178, ported-notices 161023880992 and 161024207022, no profile path in the range 161024206985.
- **Posture,** by the gate: docs/09, the data plane's admission of a consumer (ADR-019, ADR-020) and what the page may call: the piece changes nothing.

## Amendment 2, 2026-12-27 (scope addition and budget, by ruling; made before the commit it allows)

- **The ruling:** ADV-2026-12-27-26 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-26-the-gates-finding-d1-goes-into-pull-request-512-before-the-merge.md`). It widens item 4 of ADV-2026-12-27-20 by one file.
- **Scope:** three files. The third is `scripts/plan/README.md`, for the two places that finding D1 of the gate names and nothing else.
- **Budget:** 150 lines added plus removed, in place of 140.
- **The words:** the reviewer's two NEW texts of finding D1, byte for byte, each at the place of its OLD (`state/consults/gates/2026-12-27-the-plan-check-reads-pull-requests-in-lists-build-gate-reviewer.md`, sha256 b836f0ba264b312a7ded4a61669d8b37162268f2fb39371eaa21e80bfb269f59). One commit on top of `8375e98c7686ea4fccb236d2c802a13a5dbe5e9c`, that file only.
- **No second gate,** by item 4 of the ruling. The body of the pull request lists the words, and the advisor reads the commit at the merge check.
- **What this changes in Amendment 1:** the merging head is that commit and not `8375e98c7`, and the README no longer waits on the node `the-plan-check-in-lists-its-readme-and-three-notes-of-the-gate`. The rest of what it leaves there stays there. The merging head and its checks are named in the record of the merge.
