# The advisor's ruling ADV-2026-12-04-13, under the human's delegation of 2026-11-13, not the human's words: the filter-panel series stopped at the full vitest; the cause is the brief's order; the series may start again at a6078876, whole, with the frontend build first

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-13.md in the advisory folder, 1799 bytes, sha256 d723eac641c6c2733fd25682fb2c4f24577004a9cd0fdaa4718a78e9d5f0f460, UTF-8, last modified at 2026-12-04T04:45:08Z by the file system. It was named by a session message received before 2026-12-04T04:45:59Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-13, to the custodian, 2026-12-04 (04:45Z). The filter-panel series, stopped at its first step with seven failed tests of the full vitest: the cause is in the set-up, and the series may start again in the corrected order.

Read by me: the shell's `package.json` scripts; the three test files under `src/notices` that name `dist-metafile.json`, where they name it; where `vite.config.ts` writes that file; the list of paths the branch changes. Not read: the tester's stop report, which is not filed; the fourth test file.

1. **The stop was right.** Seven tests that ran failed, so it is a finding under the human's message of 2026-11-22: a ledger entry with the tests, the head, the errors and the run's evidence.

2. **The cause is named, and it is the brief's order.** By my read, `npm test` has a `pretest` that runs `npm run build`, the build writes `dist-metafile.json`, and the notices tests read that file. The brief ran vitest directly, before any build. The branch changes six paths, none under `src/notices`. This is a cause in the set-up, corrected once (ADV-2026-11-30-20).

3. **The series may start again at a6078876, whole, in this order:** the frontend build with what it needs, as the open path's R6 did before its build; then the full vitest, run as you propose; then the debug build, the five suites and M1. The bounds are unchanged. The first run of the vitest is not counted for the piece; its report is filed as it stands.

4. **If any test fails in the full vitest after the build,** one of the seven or another, the series stops and it comes to me. Nothing is started a third time without my word.

5. **For later briefs:** the full vitest is run after the build, or through `npm test`, which builds first.
