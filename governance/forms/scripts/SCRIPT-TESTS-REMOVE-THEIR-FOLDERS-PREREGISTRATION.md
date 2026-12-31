# The script tests remove the temporary folders they make: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before any code. The node was opened by ADV-2026-12-30-04, item 3. One gate, the reviewer's (§21b): none of §21a's four categories is touched.*

```
Authority: PLAN node the-script-tests-leave-their-folders-behind; ADV-2026-12-30-04 item 3 (state/directives/2026-12-30-advisor-ruling-adv-2026-12-30-04-under-the-floor-no-gate-the-leftovers-to-the-human-one-macos-result.md)
Scope: scripts/plan/docsOnly.test.mjs, health.test.mjs, site.test.mjs, verify.test.mjs, verify-cites.test.mjs, verify-mutation.test.mjs, verify-quotes.test.mjs, and scripts/hooks/hooks.test.mjs; 8 files; <= 100 changed lines, this form excluded
Change: each of these files removes every temporary folder it made when its tests have ended, whatever their outcome, by the wrapper round fs.mkdtempSync that scripts/plan/verify-test-claims.test.mjs has today; no check, no test name, no assertion and no order of tests changes
Tests+mutation: no new test. The proof is a count, taken with the temporary folder set to a new empty folder: (1) the whole script-test command of governance-ci.yml leaves 165 entries at the base and 0 at the head, with the same number of tests passed; (2) for each file alone, with one assertion of one test that makes a folder turned round, that test fails by name and 0 entries stay; (3) mutation, for each file alone: the line that removes the folders is taken out, and entries stay again; every change of (2) and (3) is put back and the diff compared
Out-of-scope: scripts/hooks/flush.test.mjs, whose one test 'spatial-flush-cli-' leaves its folder only when it fails (a ninth file, over §21c's eight); the fifteen other files that make folders and remove them in a hook or a finally block; the checking scripts and the hooks themselves; the folders already left; ADR, security, wire and guarantee: none
```

**How the 165 were counted.** In the temporary folder of its own that each records gate has on the second drive. The last five gates left 165 entries each; by their prefixes they come from the eight files of the Scope line.

**One limit, said openly.** A folder that Windows still holds open when the tests end stays, and no test turns red for it: a clean-up that fails is no fault of what the test checks. A process that is stopped from outside removes nothing.
