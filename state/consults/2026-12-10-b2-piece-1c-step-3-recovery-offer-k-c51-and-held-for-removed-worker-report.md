# PR 370, the recovery offer: the worker's commit that removes K-C51 and HELD_FOR (ADV-2026-12-07-18 item 4); pushed at fa063c1c

*Filed by the custodian through a script from the final message of the worker (Sonnet; by the facts script its first call was at 2026-12-10T01:53:26.125Z and its last at 2026-12-10T01:55:33.917Z, on claude-sonnet-5-5 alone, its calls Bash 22, SubagentHandback 1; the 11 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T01:55:49Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2901 bytes, sha256 240f9ce4047c28d4b7274643b44c44b1f0a20f041f9a5eef6783ca47fa40e70e). Nothing is changed. This script read the commit and its parent: 95 lines removed from kernel/src/recovery.rs, none added, and no other file.*

---

REMOVED: PUSHED fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8

Pre-check: HEAD was 093668a59e17226615bef1a67ffcc774b88ee9e2 and the porcelain was empty.

Checks:
- numstat: one file, kernel/src/recovery.rs, 0 added and 95 deleted.
- grep for HELD_FOR, K-C51, M-K51 and the test name: no hit outside governance/ and state/.
- Use counts in the test module (counts include the definition or `use` line):
  - SEEN_WITHIN 2 (definition plus its use at the wait loop).
  - gate_is_taken 7.
  - ONE_AT_A_TIME 4.
  - Duration 2 (`use` plus the SEEN_WITHIN type).
  - Instant 3.
  - LOCATIONS 4.
  - HISTORY 8.
  - recover_bytes 1 (one call).
  - SKP_VERSION 6.
  - RecoverSessionRequest 1 (one call).
  - ProjectUri 0 in the module. It comes from `super::*`, which imports it at the parent's line 49, and the parent still uses it. A glob import gives no warning.
- Other `use` lines: Arc 5, write_geoparquet 2, AttributeMode 2, FixtureSpec 2, OpenDatasetRequest 2, RecordStepRequest 2, session_end_channel 2, StreamRegistry 2, Catalog 2.
- Rig fields and helpers: ChecksOnly 4, taken_before_the_state_lock 5, root() 3 plus its definition, `.handle` 3, `.copy` 8, `.host` 3, `.dir` 3, `.recorder` in use. Nothing is left without a use.
- Counts come from grep over the module text only. No build was run, as ordered.
- `cargo +1.100.0 fmt -- --check` exited 0.
- verify-cites exited 0, and so did verify-test-claims.
- No build and no test run.

Commit message (without Signed-off-by):
test: the recovery offer: K-C51 and HELD_FOR removed, as the green could still fail on a correct build (ADV-2026-12-07-18 item 4)

The test waits for the call's reservation, then looks for the gate let go early; the call can finish
before the test's thread looks, so a correct build could still fail the green.
The rule that the twin search runs only under the gate now rests on review and on the guard that
`adopt_bound` takes by value. Only the test and the HELD_FOR constant are removed.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>

After the push: HEAD fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8, porcelain empty, and ls-remote shows the same hash on refs/heads/cut/b2-piece-1c-step-3-recovery-offer.

Departures:
- I deleted by line range (1450-1457 for the constant and its leading blank line and doc, 1587-1673 for the test, its doc and the blank line before it). I read the lines first and checked the boundaries. One blank line is left between SEEN_WITHIN and gate_is_taken.
- I wrote a scratch copy of the module text, the two script logs and the message file to D:/wt-data. The message file is D:/wt-data/recov-kc51-1210/msg.txt.

Files read: kernel/src/recovery.rs in D:/wt/recov, and the scratch copies I wrote in D:/wt-data.

Off-scope: none noticed.

REPORT PATH: state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-k-c51-and-held-for-removed-worker-report.md

Refusals: No call was refused.
