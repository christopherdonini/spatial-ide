THE PLAN CHECK IN LISTS: head 8375e98c7686ea4fccb236d2c802a13a5dbe5e9c, parent af50f69d0; size 2 files, 113 added, 27 removed of 140; tests 624/0; mutations 3 of 3; calls to GitHub 7; pull requests compared 395, differing 0; published yes

**Step 1, the change** (`scripts/plan/verify.mjs`, 49 added, 27 removed)
- The pull requests are read in lists of a hundred, oldest first, until one is short. Both places that look one up read from that result.
- `runVerify` takes `gh` as an optional argument, with the real call as its default (maxBuffer 64 MB, no `--jq`).
- A release is looked up once per name. "release not found" reads as not found; any other failure reads as refused.
- No test of today changed, and no export was added. `health.mjs` calls `runVerify` with `offline: true` and `buildHealth.mjs` imports only `ghRepoSlug`, so neither is affected.

**Step 2, fail closed.** New finding words, as they stand in the code:
- `` `gh api "${call}" was refused or could not be read, so no pull request was checked: ${ghSaid(e)}` `` (one finding)
- `` `node "${node.id}": PR #${pr} is in no list of the repository's pull requests` `` (not-done node; the done-node line has the same words)
- `` `was not checked: gh release view was refused: ${ghSaid(e)}` `` (follows the release's name)

Unreadable means: not JSON, not an array, an entry without an integer number, or an entry whose `merged_at` is neither null nor a string. The last is my addition; without it a missing `merged_at` could read as merged.

**Step 3, tests** (`scripts/plan/verify.test.mjs`, 64 added): five tests, T1 to T5, none using the network. The file ran 29 pass, 0 fail.

**Step 4, mutations**, each alone. After each the file was put back and `git diff --stat` was equal to before.

| | Changed line | Red | Message |
|---|---|---|---|
| M1 | 65: `return pulls;` put before the `throw new Error(...)` in the catch | T2, "a refused or unreadable list is one finding ..." | AssertionError listing two per-node findings (PR #150 in no list; PR #2 reported merged) in place of the one finding |
| M2 | 63: `if (list.length < 100) return pulls;` became `return pulls;` | T1, "lists are read until one is short ...", and also T2 | T1: "Expected values to be strictly deep-equal"; T2: the same two per-node findings |
| M3 | 196: `?? { ok: true }` added to `pulls.get(String(evidence.pr))` | T3, "a pull request that no list holds fails ..." | "Expected values to be strictly deep-equal" |

T4 and T5 pass; no mutation was aimed at them.

**Step 5, checks**
- `node --test scripts/plan/*.test.mjs scripts/hooks/*.test.mjs`: exit 0; 624 tests, 624 pass, 0 fail, 0 skipped.
- `node scripts/plan/verify.mjs`: exit 0, PASS.
- `w/same.mjs`: exit 0.
  - The plan names 395 pull requests. Old answers 395 (394 merged), new answers 395 (394 merged), differing 0.
  - Main's script: 0 findings. It made 409 pull request requests, 395 of them distinct and sent once each, plus 4 release lookups.
  - Changed script: 0 findings, the same as main's. It made 7 calls: 6 lists (510 pull requests) and 1 release lookup.
- `git diff --cached --check`: exit 0. Numstat against af50f69d0: 49/27 and 64/0, so two files and 140 lines, exactly the budget.
- `verify-cites.mjs` and `verify-test-claims.mjs` at the new head: both exit 0, both PASS.

**Steps 6 and 7:** one signed-off commit with the given first line and trailers, then pushed without force in a call of its own. The tree is clean (`git status --porcelain` is empty). No pull request opened.

**Departures**
- My first draft was 155 lines; I trimmed it to 140 before the mutations, the whole-suite run and the commit. One last one-line trim to the test file also came before the mutations.
- `same.mjs` also runs main's whole script, because the form asks for the same findings from both. The single lookups happened only inside that one run.
- The new per-pull-request answers come from a copy of the changed file in `w/` with `listPulls` exported, fed the lists that the new run received.
- The call count comes from wrapping `execFileSync` for the real run, not from passing `gh`.
- `same.mjs` made one extra lookup of a release that does not exist, to see gh's words for it (exit 1, "release not found").
- I ran the two record checks twice. The first run's exit codes went only to the background task's output, which I did not open; the second wrote them to my own log.

**For the gate**
- A not-done node naming a pull request that no list holds now fails. Before, the failed lookup was silently ignored.
- The one-finding rule covers lists only. A refused release lookup still gives one finding for each node that names the release, and release lookups still run when a list is refused.
- Noticed and left alone, out of scope by the form: the governance workflow's comment about the single lookup.

**Self-check**
- Cross-module use: the two other importers were checked by search, as above.
- Completion claims: each rests on a test, mutation or run listed here.
- Messages: each describes behaviour present at this commit.
- Required tests: M1 to M3 show T1 to T3 reach their assertions; T4 and T5 rest on passing alone.
- Model observed: Sonnet 5.6, no override, no context handoff.

REPORT PATH: state/consults/gates/2026-12-27-the-plan-check-reads-pull-requests-in-lists-worker-report.md
No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
