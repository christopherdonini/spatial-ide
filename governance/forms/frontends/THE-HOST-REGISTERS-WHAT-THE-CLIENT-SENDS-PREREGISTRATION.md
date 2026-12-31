# The host registers what the client sends, and one name for the progress event: five-line preregistration (`AUTONOMY.md` §21d)

*Committed before any code. Ordered by ADV-2026-12-31-56. One gate, the reviewer's (`AUTONOMY.md` §40 (iii)): one test file, no product code, and no category of §40 (ii) is touched. Not the light lane, since a helper that three older tests use is tightened.*

```
Authority: ADV-2026-12-31-56 (2026-12-31), which files with ledger 1231r; the patch two-checks-corrected.patch, 2843 bytes, sha256 0a034b92b468295fe60fd68216f356c0d70d1c88bc1b8d9bb7bceddff95c098b, which the human gave the advisor: drafted by Codex, corrected and tested by Fable at 443a6bc9c, applied as it is given
Scope: frontends/shell/src/console/surfaceCompleteness.test.ts, 22 lines added and 1 removed by the patch, <= 40 added plus removed, this form excluded
Change: two new tests: the host's list of commands that are not binding_ ones equals the commands the client sends, and the publisher in Rust and the shell give the progress event one name; the helper that reads the host's list passes over commented-out entries
Tests+mutation: the two tests themselves; mutation 1: the entry of viewport_query in the host's list is commented out, and the first test goes red; mutation 2: the event's name in publish.rs gets another value, and the second goes red; each alone, each taken back; the three older tests of the helper stay green
Out-of-scope: any product line, the registry, the client, the host's list itself; ADR, security, wire and guarantee: none; a new dependency: none
```

Amendment: (class 1, post-result, closing) 2026-12-31. Pull request 541 at df4b43c25515d14520e68cb3e0d262ec4420b2cd, merged into main at 537f07256: 22 lines added and 1 removed in the one test file, of at most 40. The reviewer's gate read this head: PASS WITH NOTES (state/consults/gates/2026-12-31-the-host-registers-what-the-client-sends-build-gate-reviewer.md). FAIL in all: none. CI at the head: 12 rows, all green. The comments that the gate names come in the tenth light batch by ADV-2026-12-31-67.
