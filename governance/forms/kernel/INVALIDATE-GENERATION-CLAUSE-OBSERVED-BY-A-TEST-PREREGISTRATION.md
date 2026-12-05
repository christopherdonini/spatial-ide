# kernel: a test that observes `GenerationRegistry::invalidate`'s generation clause by minting a name again while it is live (invalidate-generation-clause-observed-by-a-test) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed. The PLAN node `invalidate-generation-clause-observed-by-a-test`, proposed on 2026-10-26 under the other-recorded-mutations piece's OPEN-1 (A), graded S4 and placed by ADV-2026-12-04-30 item 1 under the delegation of 2026-11-13. Its form, file, comment, shape, mutation, run, claims, scope and merge request follow that ruling's items 2 to 10 and 14. Drafted by lead-data from the code at main 04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76; the facts below are by that reading, and the gate checks them. Nothing below quotes a ruling or a form: every sentence about one is a paraphrase. Text marked verbatim is byte-copied from the file named.

---

## 1. Facts to confirm

- **F1, the methods.** In `kernel/src/skp.rs`, `impl GenerationRegistry`: `new() -> Arc<Self>`; `mint_for_open(&self, dataset: &str, session: SessionRef) -> u64`; `live_generation(&self, dataset: &str) -> Result<u64, NotLive>`; `attribute_ticket(&self, handle: &str, dataset: &str) -> bool`; `attributed_ticket_count(&self) -> usize`; `ticket_liveness(&self, handle: &str) -> TicketLiveness`; `dead_ticket_count(&self) -> usize`; `ended_reason(&self, dataset: &str) -> Option<SessionEndReason>`; `invalidate(&self, dataset: &str, reason: SessionEndReason) -> Option<EndReport>`; `forget_dataset(&self, dataset: &str)`. All of these are `pub`. `begin_close` is `pub(crate)`, out of a test file's reach, and the private `prune_locked(st: &mut GenerationState)` is out of its reach too. `EndReport` has public fields `session`, `reason` and `tickets: Vec<String>` and derives nothing. `TicketLiveness` derives `Debug` and `PartialEq` and has the variant `Unknown`.
- **F2, the sweep.** `prune_locked` keeps an attribution only when it is within the age bound and its generation is the dataset's live one (its condition 2). It is the first step under the lock in `live_generation`, `attribute_ticket`, `attributed_ticket_count`, `ticket_liveness`, `dead_ticket_count` and `ended_reason`. Once a second mint has made a new generation live, each of those six would sweep an attribution under the old generation. `forget_dataset` does not call it, but it drops all of the dataset's attributions by its own `retain`. `invalidate` calls it in its no-live-generation arm, and in its live arm only after it has collected the tickets and recorded them dead.
- **F3, the second mint.** `mint_for_open` calls `prune_locked` before it increments `next` and inserts the new live generation. At that prune the old generation is still live, so the second mint leaves the old attribution in place.
- **F4, what the code gives at the head, by reading.** The sequence is: mint `ds_a` (generation 1), attribute `sh_a1`, mint `ds_a` again (generation 2), then `invalidate`. `invalidate` removes generation 2 and collects through the filter `.filter(|(_, (d, tg, _))| d == dataset && *tg == g)` (verbatim, `GenerationRegistry::invalidate`). That excludes `sh_a1`, so no dead ticket is recorded, and its own prune then sweeps `sh_a1`. It returns `Some(EndReport)` with an empty `tickets`, and `ticket_liveness("sh_a1")` then answers `Unknown`. With `*tg == g` dropped, `tickets` holds `sh_a1`, and `ticket_liveness` answers `EndedBySourceChange`.
- **F5, the counting instruments.** The doc comments of `attributed_ticket_count` and `dead_ticket_count` in `kernel/src/skp.rs` list their callers by test name, five and two, all in `kernel/tests/session_generation.rs`. This piece changes no line of that module, so the new test calls neither.
- **F6, the comment above `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended`.** It is eight `///` lines. It records this mutation as applied at `2a6adbb10d2ab8bc65e3a3ab8fb9ae057683afcf` and says that it fails nothing in the file. Its last line is, verbatim:
  `/// each name once, and `SkpHost::open_dataset` mints a fresh `DatasetHandle` for every open.`
- **F7, the file.** Its module comment says the file asserts each rule the registry holds, and that no word of duration, rate or performance appears in it. It already imports `GenerationRegistry`, `SessionEndReason`, `TicketLiveness` and `SessionRef`, so no import is added. The file's convention for a recorded mutation is a `RECORDED MUTATION:` paragraph in the test's doc comment that names the change, the 40-hex commit, the test by name and the outcome by the assertion's message. By its header, `scripts/plan/verify-mutation.mjs` looks for the new test's name within 500 characters of the word "mutation" in the changed test file.
- **F8, CI.** `.github/workflows/product-ci-rust.yml` runs `cargo test --workspace --locked` on `windows-2022`, `ubuntu-24.04` and `macos-latest` for a pull request touching `kernel/**`. `.github/workflows/rust-fmt.yml` checks the file's formatting.

## 2. The change

- **One file:** `kernel/tests/session_generation.rs`. No other file changes.
- **The existing comment:** the eight lines of F6 stay byte for byte. These three lines go in directly after the last of them, before `#[test]`:

```rust
/// `invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced`, below, observes
/// the `*tg == g` clause by minting a name again while it is live, with no call on the registry
/// between that mint and `invalidate`.
```

- **The new test** goes directly after `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended`, so that it comes before the doc comment of `forget_dataset_removes_the_generation_the_invalidation_and_every_attribution`, with one blank line between. `<base>` is the only token the worker substitutes:

```rust
/// **A name minted again while it is still live, then ended.** `invalidate`'s report holds the
/// tickets of the generation it ended and no ticket attributed to the generation a second
/// `mint_for_open` replaced: that is its generation clause, which
/// `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended` does not reach. Between
/// the second mint and `invalidate` this test makes no call on the registry, since
/// `live_generation`, `attribute_ticket`, `ticket_liveness`, `ended_reason` and the two counting
/// instruments each prune first and would sweep the old attribution; `mint_for_open` prunes
/// before it inserts the new generation, so the second mint leaves it in place. It calls neither
/// counting instrument, whose doc comments list their callers by test name.
///
/// RECORDED MUTATION: in `GenerationRegistry::invalidate` (`kernel/src/skp.rs`), drop `*tg == g`
/// from the filter that collects the ended tickets, leaving `d == dataset` alone. Applied at
/// `<base>` with this test added, run and reverted:
/// `invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced` FAILED on
/// `the report holds no ticket of the replaced generation` (`left: ["sh_a1"]`).
#[test]
fn invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced() {
    let g = GenerationRegistry::new();
    g.mint_for_open("ds_a", SessionRef::mint());
    g.attribute_ticket("sh_a1", "ds_a");
    // Minted again while live, and no call on the registry until `invalidate` (the doc above).
    g.mint_for_open("ds_a", SessionRef::mint());

    let report = g
        .invalidate("ds_a", SessionEndReason::ObservedChange)
        .expect("ds_a has a live generation to end");
    assert_eq!(
        report.tickets,
        Vec::<String>::new(),
        "the report holds no ticket of the replaced generation"
    );
    assert_eq!(
        g.ticket_liveness("sh_a1"),
        TicketLiveness::Unknown,
        "a ticket of the replaced generation is not recorded dead"
    );
}
```

- **The steps, in order:** make a registry; mint `ds_a`; attribute `sh_a1`; mint `ds_a` again; `invalidate`. Between the second mint and `invalidate` there is no call on the registry. Then the report and `ticket_liveness("sh_a1")` are read.
- **The three assertions, as ADV-2026-12-04-30 item 5 names them:**
  1. `invalidate` returns a report (the `expect`).
  2. The report's tickets are empty.
  3. The handle's liveness is `Unknown`.
- **Why `attribute_ticket`'s answer is not asserted.** That keeps the test to the three assertions, as `forget_dataset_removes_the_generation_the_invalidation_and_every_attribution` also leaves one call unasserted. The mutation's failure at assertion 2 is what shows the attribution landed.
- **What the test does not add:** no helper, fixture, sleep, retry, skip or `#[ignore]`, and no word of duration, rate or performance.
- **Formatting:** each new line is 100 columns or less after `<base>` is substituted, and the file must pass `cargo fmt --check`.
- **If the head gives another answer:** if any of the three assertions fails at the head, the work stops and goes to the advisor, and no expectation is changed.

## 3. The mutation and the run

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, the worker checks that `git diff --quiet 04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76 <base> -- kernel/src/skp.rs kernel/tests/session_generation.rs` exits 0. If it does not, the facts above may no longer hold: the work stops and goes to the advisor.
- **The mutation** (ADV-2026-12-04-30 item 6).
  - It is made in `kernel/src/skp.rs`, in the worker's tree only: `&& *tg == g` is removed from the filter in `GenerationRegistry::invalidate`, and `d == dataset` stays.
  - It is applied at the branch's commit that adds the test. That commit's `kernel/src/skp.rs` is the blob at `<base>`, and the comment names `<base>`, because a commit cannot name its own hash.
  - The new test must fail at its assertion 2, `the report holds no ticket of the replaced generation`, with `left: ["sh_a1"]`.
  - By reading, every other test in the file passes under it, as the record at `2a6adbb10d2ab8bc65e3a3ab8fb9ae057683afcf` observed for `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended`.
  - Any other outcome is a stop: the new test passing, failing at another assertion, or not building, or another test failing. No word is changed to fit.
  - The change is reverted and never committed. The restore is checked against the base blob, for example with `git diff --exit-code <base> -- kernel/src/skp.rs` exiting 0, as for PR 385.
  - A `verify-mutation` run is not an observation.
- **The run** (ADV-2026-12-04-30 item 7).
  - The command, verbatim from that item: `cargo test -p spatial-kernel --test session_generation`. It runs once at the head, inside a shared hold, with the worktree's own target folder on D:, and the file's other tests run with it.
  - The bound is 45 minutes. At the bound the run is stopped, is void, and goes to the advisor.
  - The mutation's run is the same command under the same hold and bound.
  - The start and end of the head's run are taken by `date -u`.
  - No port and no e2e suite.
- **Another test in the file failing unexpectedly** at the head is a finding under the human's message of 2026-11-22 (paraphrase). It goes into the ledger with its own node, and it is not run again as it is.

## 4. The custodian's fact (ADV-2026-12-04-30 item 9), recorded and no more

- **The fact, the custodian's and not read by the drafter.** Eight unmerged `cut/` branches change `kernel/src/skp.rs`: b1-close-nul-names, b2-piece-1c-step-3-recovery-offer, identity-declaration-route-for-session-tier, identity-scan-refuses-a-null-by-name, kernel-ticket-drop-followups-p1-base, shell-scale-display, text-id-opens-for-the-session-by-row-position and text-id-reopen-with-a-recorded-declaration. None of the eight changes `mint_for_open`, `attribute_ticket`, `prune_locked` or `invalidate`.
- **The method.** `git log -L` over each function's span, from the line `fn <name>(` to the next line that is four spaces and a closing brace, over each branch's commits since its merge base with main at 04fd30a8.
- **The control.** The same command over main's history finds 4, 5, 4 and 6 commits for the four functions, which shows that the method finds changes.

## 5. The form

- **The node:** `invalidate-generation-clause-observed-by-a-test`, S4 (ADV-2026-12-04-30 item 1).
- **Its class:** the five-line form and the reviewer alone, with the standard worker (ADV-2026-11-16-06 item 2 (b); ADV-2026-12-04-30 item 2).
  - Test code only, in one file of one module.
  - No ADR, wire, CRS, persistence or seam is touched, and nothing ADR-020, ADR-009 or ADR-021 governs.
  - No product concurrency is touched: the test is single-threaded and changes no line of the registry.
  - The test observes a rule the code already holds, and changes no guarantee.
  - The gate gives the posture's three sentences.
- **Scope:** `kernel/tests/session_generation.rs` alone (ADV-2026-12-04-30 items 3 and 10). Any other file goes to the advisor before it changes.
- **Size:** 41 lines inserted and none deleted, by the drafter's count of §2 (38 for the new test and its blank line, 3 for the added sentence). Declared line budget 60, against §21c's 150 lines and 8 files and the ruling's limit of 150. Past the declared budget it is a class 6 amendment with the Scope not edited; past 150 the work stops and goes to the advisor.
- **Budget:** 60 minutes, the node's.
- **May claim** (ADV-2026-12-04-30 item 8):
  - that the registry's rule is observed through its public methods;
  - for Windows, by this machine's run;
  - for macOS and Linux, by the pull request's CI jobs that ran the test, each named with its run id;
  - nothing for a platform whose job did not run it.
  - The mutation is observed on Windows only.
- **May not claim:** any behaviour of the product. By the node's reading an open mints a fresh handle, so the product does not mint a name twice. It may not claim either that a test passed before its run is filed.
- **The merge request** (ADV-2026-12-04-30 item 14) goes to the advisor after the gate. It carries the head run's wall time, the mutation's record, and each CI job that ran the test, by name and run id.

## Amendment 1 — 2026-12-04 — the custodian's: the gate; the runs; the CI jobs that ran the test; main's macOS check; the closing amendment before the merge check

*References only. Nothing above is edited.*

1. **The gate** at `21a55570239af301155d35bc5bfd68fa4186fd97` (PR 386, branch `cut/invalidate-generation-clause-observed-by-a-test`), the reviewer alone, PASS, gate-log row 996: `state/consults/gates/2026-12-04-invalidate-generation-clause-observed-by-a-test-gate-at-21a55570-reviewer.md` (15126 bytes, sha256 0165b4989ec6b5ffbbd7b9f7e847aa60467a7e251749b165a0a929534833075c). Its checks 1 to 10 are its record. Its notes N1 to N4 ask no change; N3 lies outside the piece and is in the ledger.
2. **The run at the head on Windows,** this machine: the worker's, from 2026-12-04T15:20:18Z to 2026-12-04T15:29:10Z by its start and end files (8 min 52 s, a fresh build, inside the 45-minute bound), and the gate's re-run; both green, `test result: ok. 13 passed; 0 failed;` (the gate's Checks 7 and 9).
3. **The mutation,** §3's, observed by the worker and re-observed by the gate, each restored to the head's blob of `kernel/src/skp.rs` and never committed: the new test alone failed, at its second assertion, with the message `the report holds no ticket of the replaced generation` and `left: ["sh_a1"]`; the other twelve passed (the gate's Check 8). Off Windows no mutation is observed.
4. **macOS and Linux, by the pull request's CI** at `21a55570239af301155d35bc5bfd68fa4186fd97`: each job below ran the test, and its log holds the line `test invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced ... ok`: cargo test --workspace (macos-latest), job 145154843320 of the push run 47365722171; cargo test --workspace (windows-latest), job 145154843863 of the push run 47365722171; cargo test --workspace (ubuntu-24.04), job 145154843935 of the push run 47365722171; cargo test --workspace (macos-latest), job 145168734446 of the pull_request run 47369639450; cargo test --workspace (ubuntu-24.04), job 145168734983 of the pull_request run 47369639450; cargo test --workspace (windows-latest), job 145168735184 of the pull_request run 47369639450. Nothing more is claimed for a platform than those runs show.
5. **Main's macOS check** (ADV-2026-12-04-31 item 5). The branch was cut from main at `9abd40b221bdab875b1d725225ef543bc281a16c`. Between PR 385's merge `04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76`, where main's macOS job got no runner (`governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md`, Amendment 2), and that commit, only records changed. Both macOS jobs here got a runner and ran the workspace's tests green: job 145154843320 of the push run 47365722171; job 145168734446 of the pull_request run 47369639450. They stand as the macOS check of main's tree.
6. **Next:** the merge request to the advisor (ADV-2026-12-04-30 item 14), naming `9abd40b2` as the commit of main the branch was cut from (ADV-2026-12-04-31 item 5).

## Amendment 2 — 2026-12-04 — the custodian's: merged; main's runs at the merge commit, its macOS job among them; the gate's notes by reference; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 386 is merged at its head `21a55570239af301155d35bc5bfd68fa4186fd97` by the merge commit `6abfd1c02b5a60d0ed48c5a0cd4371c711825da3`, by GitHub, at 2026-12-04T16:32:30Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-386-21a55570239a.md`, with ADV-2026-12-04-32 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-32-pr-386-merged-its-closing-records-the-gates-four-notes-what-goes-next-the-module-comments-sentence-on-durations-placed-by-the-advisor.md`).
2. **Main's runs at the merge commit,** read by gh to their end at 2026-12-04T16:58:57Z (ADV-2026-12-04-32 item 2): all seven completed with success, on push.
   - Product CI — Rust workspace, run 47377107430, its first attempt: its three jobs `L1 portable correctness · cargo test --workspace (macos-latest)`, job 145195023560, `L1 portable correctness · cargo test --workspace (ubuntu-24.04)`, job 145195024238, `cargo test --workspace (windows-latest)`, job 145195024249 each ran with a runner and succeeded, and each job's log holds the line `test invalidate_leaves_out_a_ticket_of_the_generation_a_second_mint_replaced ... ok` once.
   - The six others: Exposure scan 47377107390; Governance CI — plan, queue, site 47377107445; Pages — plan, site, deploy 47377107402; Ported notices 47377107708; Product CI — shell 47377107479; Rust fmt 47377107395.
   - **The macOS job got a runner** at that commit (`L1 portable correctness · cargo test --workspace (macos-latest)`, job 145195023560), so no re-run was started (ADV-2026-12-04-32 item 3). Main's tree at `6abfd1c0` has its own macOS run of the workspace's tests, green.
3. **The gate's notes, by reference** (ADV-2026-12-04-32 item 4; the gate at `state/consults/gates/2026-12-04-invalidate-generation-clause-observed-by-a-test-gate-at-21a55570-reviewer.md`): N1 and N4 as recorded; N2 asks no change; N3 is the PLAN node `session-generation-module-comment-duration-sentence`, placed at S4 by ADV-2026-12-04-32 item 5, its form committed with these records as `governance/forms/kernel/SESSION-GENERATION-MODULE-COMMENT-DURATION-SENTENCE-PREREGISTRATION.md`.
4. **The closing records,** by literal paths, as logged at 2026-12-04T16:58:34Z (date -u, the hold note): the worktree D:/wt/igc, with its branch kept on the remote at its head; the build folder D:/wt-targets/igc-target, not kept, its last build having carried the mutation (ADV-2026-12-04-32 item 2); the data folders D:/wt-data/igc and D:/wt-data/igc-gate; the read checkout D:/wt/read-1204n, which served the next node's form.
5. **The node is done.** The advisor's next merge waits for main's runs at this records commit (ADV-2026-12-04-32 item 6).
