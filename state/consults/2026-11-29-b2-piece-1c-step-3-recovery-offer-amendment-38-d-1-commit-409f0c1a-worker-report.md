This is the custodian's filing note, 2026-11-29: the recovery offer, the branch cut/b2-piece-1c-step-3-recovery-offer: the worker's report on its one commit under the form's Amendment 38 item 4, 409f0c1ac20d53be8c52fca42661553aa5466145, in D:/wt/recov with its logs in D:/wt/recov-logs. Dispatched at 2026-11-29T21:22:05Z (the same dispatch line names it) and received at 2026-11-29T21:26:17Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T21:21:57Z to 2026-11-29T21:25:25Z, 17 records on claude-sonnet-5-5; Bash 24, SubagentHandback 1; main-checkout calls: 12 as the shell's starting folder. The commit's sign-off line is a known record note. It takes no gate-log row.

Below the rule, the report as handed back (saved by Write with the harness's indent removed; 3249 bytes, sha256 b912b0047d18de3a6ffbb862b90caefae6bd420eb4523a2eabe1c3b5653142ac), byte for byte.

---

COMMIT 409f0c1ac20d53be8c52fca42661553aa5466145 pushed
numstat: kernel/tests/recovery.rs 4 added, 3 removed (one file)

Before (d1-01-before.txt): HEAD and origin's branch were both d54f74f9c85e117abe4759d0b2a880786247daeb. Porcelain was empty. df -m showed C: 41697 MB free and D: 56100 MB free. Re-read before the heavy run: C: 41676, D: 56100. Both are above the floors.

The pair:
- Script: D:/wt/recov-logs/d1-02-apply.mjs, output in d1-02.log. It sliced the Old and New fences from the narrow read's bytes in D:/wt/read-1129x at 34fa8d3b.
- Its checks, all held: Old is 3 lines and New is 4. Every New line is 100 columns or fewer. The file has LF endings. The Old block occurs once, as consecutive lines, starting at line 914.
- The file at the new head: lines 914-917 are the New's four lines, and lines 913 and 918 on are unchanged. The old tail "This is the means of" now sits on the New's fourth line, "the means of", with the `an_unlistable_directory...` line after it.
- sha256 before: ad3fb32bb704b3035adf0e9486ab61afc41b15832432c4c0a3c48c534e1c23eb
- sha256 after: a455802af8b07dd869560a2a0d8664e384f06a2969e5dd87a0e09e31307a9af1

Checks:
- `cargo fmt --check` from D:/wt/recov: exit 0 (d1-03-fmt.log).
- `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"`: exit 0. 623 tests, 623 pass, 0 fail (d1-04-nodetest.log).
- `node scripts/plan/verify-test-claims.mjs`: exit 0. "verify:test-claims PASS — all 1024 claimed test(s) across 306 file(s) exist or are planned, superseded or withdrawn (36 planned, 16 superseded, 17 withdrawn, advisory)." (d1-05-claims.log)
- `CARGO_TARGET_DIR=D:/wt/recov-target cargo test -p spatial-kernel --test recovery`, inside a shared hold: exit 0. "running 27 tests", "test result: ok. 27 passed; 0 failed" (d1-06-cargo-recovery.log).
- `git diff --numstat` before the commit: `4	3	kernel/tests/recovery.rs`.
- Porcelain before the commit: `M  kernel/tests/recovery.rs`, and nothing else.

Commit message (d1-msg.txt):
docs: the recovery offer, the narrow read's D-1: the Windows guard's doc says what the hold does (Amendment 38)

D-1 of the narrow read of d54f74f9: the doc comment of the Windows unlistable-folder guard in kernel/tests/recovery.rs, lines 914-916 (now 914-917), said "any other open ... while the guard lives". It now says another open that asks to read, write or delete it fails while the handle is held. The Old and New were byte-copied by script from the filed narrow read of d54f74f9. Comment lines only: no code line changes.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Signed-off-by: <added by -s>

Remote head after the push and a fetch: 409f0c1ac20d53be8c52fca42661553aa5466145. Porcelain after the commit: empty.

Push runs at my head, from one `gh run list` call. One run is listed at 409f0c1a: "Ported notices" (id 46312041781), status queued, conclusion empty. The other four workflows at 409f0c1a were not listed yet (Rust fmt, Governance CI, Product CI Rust workspace, Product CI shell). The listing's other runs are at earlier heads (d54f74f9, 66c94986, e8bee5ba). I did not wait or poll.

Departures and stops: none. Model: Sonnet 5.5, as my definition gives. I received no context handoff and produced none.
