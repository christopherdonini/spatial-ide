VERDICT: PASS WITH NOTES — the plan check in lists at 8375e98c7, reviewer: (i) holds; (ii) holds; answers tried 37, passing wrongly 2 (malformed `merged_at` texts, which GitHub's documented format does not allow; N1); mutations red 3 of 3 and own 8 of 10; tests 624/0; blocking findings 0.

cut/the-plan-check-reads-pull-requests-in-lists @ 8375e98c7686ea4fccb236d2c802a13a5dbe5e9c

**In so many words**
- (i) No pull request that counted as merged before counts otherwise now. For the 395 that the plan names, this rests on the worker's comparison, whose script and log I read. For the rest it rests on the rule: `merged_at` is a time exactly when a pull request is merged.
- (ii) Nothing that failed the check before passes it now, for any answer in the format GitHub documents. One thing is intended: a pull request whose single lookup would have been refused passes when the lists are read and show it merged.

**Correctness: none. Evidence: none.** Two documentation findings (D1, D2) and three notes (N1 to N3) are below.

## The questions

**1. Fail closed.** My `answers.mjs` ran 37 cases through the exported `runVerify`, with a `gh` of my own and no network.
- **Every answer you listed fails the check:**
  - a refused list, first or second;
  - an empty or short list where more should follow;
  - an entry without `merged_at`, or without a number;
  - a number given as text;
  - an object in place of the array;
  - an HTML page;
  - exit code 0 with nothing printed.
- **Also failing:** a null entry, JSON `null`, a cut array, and `merged_at` as true, false or 0.
- **`merged_at` null** reads as not merged.
- **The same entry twice:** the last one counts. It passes only if that one is merged.
- **A cut list** never passes a node. The pull request is then "in no list", which fails for done and not-done nodes alike.
- **Two cases passed that I expected to fail:** `merged_at` as an empty text, and as the text "null" (N1).
- **The same full list for ever:** the reading never ends by itself; my cap of 50 calls stopped it. That is a hang until the job's 15-minute limit, not a pass. GitHub's paging does not do this.

**2. While the lists are read** (by reasoning)
- The order is by creation, oldest first, and all states are asked for. Opening one adds it at the end; merging or closing one moves nothing. So none is missed or read twice.
- One opened after the last list was read is in no list. A node naming it fails, and the next run clears it.
- One merged after its list was read counts as it stood at that moment: a done node fails, and a not-done node passes until the next run. The single lookups had the same window.
- If an entry vanished from an earlier list, the next list would skip one. That gives a false red, never a false pass.

**3. The tests.** I made each mutation alone. After each, the file was byte-equal to before and `git status --porcelain` was empty.

| Mutation | Result |
|---|---|
| M1, refused list taken as read | T2 red: two per-node findings in place of the one |
| M2, stops after list 1 | T1 red: PR 201 in no list; T2 red as well |
| M3, absent counts as merged | T3 red: the finding for PR 999 is gone |
| T4a, every entry `ok: true` | T4 red: "PR #3 is not merged" is gone |
| T4b, not-done nodes not looked up | T4 red, and T3 |
| T5a, no memory of releases | T5 red: a second `release view v9` |
| T5b, every release failure reads "not found" | T5 red |
| O1, type check of `merged_at` removed | T2 red |
| O2, refused list not reported | T2 red: no finding at all |
| O3, refused release counts as present | T5 red |
| O6, `missing` mark removed | T3 red |
| **O4, one release's answer used for every release name** | **all 29 pass** |
| **O5, only `in-progress` nodes looked up, not every not-done one** | **all 29 pass** |

- T1 to T3 each fail for the reason they name.
- For T4 the form asks that both directions fail "as today". For T5 it asks for one lookup per name, and refused told apart from absent. It names no mutation for either.
- O4 and O5 would each let a false record through (N2). The code at this head has neither fault.

**4. The words**
- No script or hook reads the changed findings. `health.mjs` calls `runVerify` with `offline: true`, and `buildHealth.mjs` imports only `ghRepoSlug`.
- The offline test's pattern matches "PR #" with a number, which the new "in no list" words still have. It does not match the two "refused" wordings (N3).
- `scripts/plan/README.md` and a comment in `governance-ci.yml` describe the single lookup (D1).
- No refusal reads as "not merged" or "not found".
- A network failure on a release reads "was refused". The ruling asks for that: a refused or failed lookup "is named as refused".
- gh's own "release not found" is still taken at its word, as before.

**5. The comparison**
- `same.mjs` takes the distinct pull requests of all nodes with `evidence.pr`, done or not. It compares the old script's own answers (`merged === true`) with the changed `listPulls`, fed the lists of the real run. A missing answer would count as differing.
- The log bears out the report: 395 named, 394 merged on both sides, 0 differing, 510 in the lists, 7 calls.
- My own count of the plan gives 409 nodes naming 395 pull requests, and 4 done nodes naming one release. This matches the 409 and 4 calls of the old script.
- The copy that was compared differs from the head only in import paths and one export.
- My one run of `node scripts/plan/verify.mjs`: exit 0, PASS.

**6. `--offline`, releases, drift**
- `--offline` makes no call (my case shows 0) and gives the same results. The drift checks are untouched.
- A release that failed before still fails. It is now looked up once per name, and the answer holds for each node that names it.
- The report is right that a not-done node whose pull request is in no list now fails; my case shows it. It is right by the ruling, since a failed lookup must fail the check. It is stricter than before, and no node of today's plan is hit.

**7. Scope and size**
- Two files, 49/27 and 64/0: 140 of 140. No workflow, dependency, token or permission.
- One sign-off line, a trailer naming Claude Sonnet 5.6, and no email in the message's own text.

**8. Posture**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call: changes nothing.

**9. The form's claims may stand.** It claims neither that the limit cannot be met again nor any time saved, and nor does the diff. One line of its "Why" is loose: the old script asked once per node that names a pull request (409 requests now), not once per pull request. The closing amendment can say so.

## Documentation findings (must-fix before the merge; no re-gate)

**D1. `scripts/plan/README.md`, section on `verify.mjs`.** It says the check asks for `pulls/N` and reads `.merged`, which is no longer so. These are not the human's words as far as I can see. It would be a third file, and the form stops the piece at a third file. The custodian must therefore place it: an amendment to the form, or the next documents pull request. The workflow comment has the same fault, and the form keeps it out by name.

OLD
```
   node's evidence must verify: `{pr: N}` — `gh api repos/{owner}/{repo}/pulls/N`, `.merged ===
   true` (skipped, not failed, under `--offline`); `{adr: "ADR-NNN"}` — the file exists under
```
NEW
```
   node's evidence must verify: `{pr: N}` — the repository's pull requests, read once in lists of
   a hundred by `gh api`, hold N with a `merged_at` time (a refused or unreadable list fails the
   check once; skipped, not failed, under `--offline`); `{adr: "ADR-NNN"}` — the file exists under
```
OLD
```
Reuses the same lookup and is skipped, not failed, under `--offline`.
```
NEW
```
A PR that no list holds fails too. Reuses the same lists and is skipped, not failed, under `--offline`.
```
Clause check:
- "once in lists of a hundred": `listPulls`, called once in `runVerify`.
- "`merged_at` time": `ok: at !== null`.
- "fails the check once": the `catch` in `runVerify`, and T2.
- "no list holds fails too": `missing`, and T3.

**D2. The record of the mutations.** `verify-mutation.mjs` against the parent gives exit 1: none of the five new tests has a recorded mutation naming it. It is a checklist, not in CI, and it runs no mutation. The test file has no line left in the budget. The form's closing amendment can name the five tests with M1 to M3 and T4a to T5b above, observed at 8375e98c7.

## Notes (optional)

**N1. `listPulls` takes any text as a merge time.** An empty text or "null" counts as merged. GitHub documents the field as a date-time or null, so I do not block. This closes it without changing the numstat. I tried it in the tree and put it back: 37 of 37 answers as expected, test file 29/0. It is a code line, so it would need a narrow read.

OLD
```
!(at === null || typeof at === 'string')
```
NEW
```
!(at === null || (typeof at === 'string' && !Number.isNaN(Date.parse(at))))
```

**N2. Two gaps in the tests, O4 and O5.** The only not-done node in today's plan that names a pull request is `unscheduled` (PR 110), a status no test looks up through `runVerify`. That gap is older than this change; O4's came with the release memory. A second release name in T5 and a not-done node of another status in T4 would close both. The budget is full, so this belongs to a later piece.

**N3. The offline test** would not notice a refused list or a refused release if `--offline` were ever ignored, because its pattern lacks the two new wordings. The result would be a false red, not a false pass.

## Not checked
- The single lookups were not made again, as you asked.
- I tried no real refusal by GitHub, only refusals of my own making.
- I did not run the cites, quotes or test-claims checks. The worker reports exit 0 for cites and test-claims, and names no run of the quotes check.
- I did not read CI for this branch.

Whole test run, once: exit 0; 624 pass, 0 fail, 0 skipped. The worktree is at the same head and clean, and nothing of mine still runs. My scripts and logs are in D:/wt-data/plancheck-1227/gate.

REPORT PATH: state/consults/gates/2026-12-27-the-plan-check-reads-pull-requests-in-lists-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
