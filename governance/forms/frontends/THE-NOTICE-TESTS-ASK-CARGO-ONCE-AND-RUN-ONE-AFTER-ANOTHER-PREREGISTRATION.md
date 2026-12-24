# The notice tests ask cargo once for each file and run one after another (the-notice-determinism-test-runs-past-its-own-time-limit), five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase. The ruling is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-24-50 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-50-the-notice-test-past-its-limit-the-repair-after-the-measurement.md`), items 3 to 6, on the reviewer's measurement (`state/consults/2026-12-24-the-notice-determinism-test-timed-alone-and-with-its-neighbours-reviewer-report.md`), whose repairs a and c it takes together.

Scope: `frontends/shell/src/notices/duckdbAmalgamation.test.ts` and `frontends/shell/vitest.config.ts`, on main alone. At most 60 lines, added plus removed, in all. No other file: no package file, no lockfile, no workflow, no script, and no other test.

Change: (a) the amalgamation test file calls `collectLinkedCrates` once and its five uses read that one result; the call stays inside the run of the tests, so that a cargo that fails still fails tests by name. (c) the test files under `src/notices` that start cargo run one after another, by the test runner's own configuration as the installed version documents it; every other test file runs as it does today. A plain `npx vitest run` and `npm run test` still cover every test, in one run with one exit code. The limit of 30 seconds is not changed, the determinism test keeps its two real collections, and no assertion changes. If (c) cannot be done inside these bounds, the piece stops and goes to the advisor.

Tests+mutation: no test is added and no mutation is named. The worker shows, from the runner's own output before and after, that the list of test files and the number of tests are the same, and that the notice files do not overlap in time (the start and end of each, printed by the runner). The gate is the reviewer's alone. It runs the shell's whole suite three times at the head, each in a hold, and gives the determinism test's time in each run with what else ran on the machine; it reads that a refused cargo call still turns the amalgamation tests red, by one mutation of its own; and it says the three posture sentences. Those three times go to the advisor, who rules on closing the node; it stays open when the piece merges.

Out-of-scope: `release/v0.2`; a shared collection for all the notice files and the test as a step of its own (the report's b and d); the scripts that call cargo; any claim that the time-out cannot happen again. No code of the product, ADR, CRS, persistence, wire or seam; no security surface (docs/09, ADR-019 and ADR-020, the page's calls and `capabilities/`, all unchanged); no figure of docs/08 is claimed.

## Amendment 1, 2026-12-24 (the closing amendment; pull request 486 at `0c59be0f9f473ffdec0a841c693708eee53265aa`)

References and hashes only.

- **Commit:** 0c59be0f9, one commit on main at b7b87f00c143c497d70ac8ab82d0ca9c7e04a91c.
- **The gate,** the reviewer's alone: `state/consults/gates/2026-12-24-the-notice-tests-ask-cargo-once-and-run-one-after-another-gate-reviewer.md`, PASS WITH NOTES, nothing blocking. It holds the three whole runs of the suite that the form asks for, with the time of the determinism test in each, and the mutation.
- **Size:** 41 lines added and 6 removed in two files, 47 of 60.
- **CI at the head,** all eight checks green: Product CI for the shell, run 51657210719 on the pull request and run 51654137859 on the branch; ported notices, runs 51657210649 and 51654137840; the sign-off, run 51657210618; the exposure scan, run 51657210611. No Rust file changes, so the workspace workflow with its macOS job does not run.
- **Left as the gate found it,** its notes 2 and 3: the list of the five files is kept by hand, and that the five start after every other file rests on the installed runner's code.
- **The node stays open** after the merge, by item 6 of ADV-2026-12-24-50. The three times go to the advisor.
