*DRAFT, not a ruling and not the human's words. Lead-data's draft of the five-line form for the node invalidate-generation-clause-observed-by-a-test, under ADV-2026-12-04-30 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-30-invalidate-generation-clause-test-goes-next-placed-by-the-advisor-into-the-existing-session-generation-test-file.md`), read at main 04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76 in a detached read checkout. Filed by the custodian from lead-data's hand-back message, its text byte for byte with the harness's two-space indent removed (21018 bytes, sha256 c99b16ce441d65598ac4b15f4c598ff7ccc054ee394577b26962d574910313a4); lead-data wrote no file. Received before 2026-12-04T15:00:41Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. The form's text, the fenced block below, is committed byte for byte at `governance/forms/kernel/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md`. None of its tests had run when it was drafted. Before filing, the custodian checked at 04fd30a8: the two lines the draft marks verbatim, each found once, byte for byte, in the file it names; `SessionRef::mint` in `protocol/skp/src/v0/handles.rs`; `SessionEndReason::ObservedChange` mapped to `TicketLiveness::EndedBySourceChange` in `kernel/src/skp.rs`; every line of the two Rust blocks at 100 columns or less with a 40-hex base put in; and ADV-2026-12-04-30 item 7 naming the human's message of 2026-11-22.*

---

IGC FORM DRAFT: governance/forms/kernel/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md; LINES: 41 (38 for the new test, 3 for the added sentence; 0 deletions; declared budget 60); OPEN POINTS: none

No fact I read contradicts ADV-2026-12-04-30 item 5, so the draft runs to the end. The read checkout is D:/wt/read-1204m at main 04fd30a8bdd8f5c58ecacc2df8bb2d2b96e5ed76. I changed no file and ran nothing. No test has run.

## The facts of section 1, each with its place

- **F1, signatures** (`kernel/src/skp.rs`, `impl GenerationRegistry`):
  - `pub fn new() -> Arc<Self>`
  - `pub fn mint_for_open(&self, dataset: &str, session: SessionRef) -> u64`
  - `pub fn live_generation(&self, dataset: &str) -> Result<u64, NotLive>`
  - `pub fn attribute_ticket(&self, handle: &str, dataset: &str) -> bool`
  - `pub fn attributed_ticket_count(&self) -> usize`
  - `pub fn ticket_liveness(&self, handle: &str) -> TicketLiveness`
  - `pub fn dead_ticket_count(&self) -> usize`
  - `fn prune_locked(st: &mut GenerationState)`
  - `pub fn ended_reason(&self, dataset: &str) -> Option<SessionEndReason>`
  - `pub(crate) fn begin_close(&self, dataset: &str)`
  - `pub fn invalidate(&self, dataset: &str, reason: SessionEndReason) -> Option<EndReport>`
  - `pub fn forget_dataset(&self, dataset: &str)`
  - `EndReport` (`kernel/src/skp.rs`, struct `EndReport`) has public fields `session: SessionRef`, `reason: SessionEndReason` and `tickets: Vec<String>`. It derives nothing.
  - `TicketLiveness` (enum `TicketLiveness`) derives `Debug, Clone, Copy, PartialEq, Eq` and has four variants: `Live`, `EndedBySourceChange`, `EndedByCoverageLoss` and `Unknown`.
  - The state, struct `GenerationState`: `live` is `HashMap<String, (u64, SessionRef)>` and `tickets` is `HashMap<String, (String, u64, Instant)>`. It also holds `invalidated`, `dead_tickets`, `closing` and `next`.
- **F2, who calls `prune_locked` and what a sweep does.**
  - Six methods call it first, under the lock: `live_generation`, `attribute_ticket`, `attributed_ticket_count`, `ticket_liveness`, `dead_ticket_count` and `ended_reason`.
  - `mint_for_open` calls it before it inserts.
  - `invalidate` calls it in its no-live-generation arm before it returns `None`, and in its live arm after it has collected `ended` and recorded the dead tickets.
  - `begin_close` and `forget_dataset` do not call it. `forget_dataset` drops every one of the dataset's attributions by its own `retain`.
  - `prune_locked` keeps an attribution only if two things hold: it is no older than `TICKET_TTL + TERMINAL_ENTRY_MAX_AGE`, and its generation is the dataset's live one. Once a second mint has made generation 2 live, any of the six methods would sweep an attribution under generation 1.
- **F3, the order inside `mint_for_open`.** It prunes first, then increments `next`, then inserts the new live generation. At that prune the old generation is still live, so the old attribution stays.
- **F4, what `invalidate` gives, by reading.**
  - It removes generation 2 and collects through the filter `.filter(|(_, (d, tg, _))| d == dataset && *tg == g)` (verbatim, `kernel/src/skp.rs`, `GenerationRegistry::invalidate`). That excludes the generation-1 handle, so it records no dead ticket and its own prune sweeps the handle.
  - It returns `Some(EndReport)` with an empty `tickets`.
  - `ticket_liveness` on that handle afterwards answers `Unknown`.
  - Under the mutation, `tickets` holds the handle and `ticket_liveness` answers `EndedBySourceChange`.
- **F5, callers named by test** (`kernel/src/skp.rs`).
  - The doc comment of `GenerationRegistry::attributed_ticket_count` lists five tests in `kernel/tests/session_generation.rs`.
  - The doc comment of `GenerationRegistry::dead_ticket_count` lists two.
  - The new test calls neither.
- **F6, the existing comment** above `invalidate_returns_exactly_the_tickets_of_the_generation_it_ended` (`kernel/tests/session_generation.rs`).
  - It is eight `///` lines. It records the mutation as applied at `2a6adbb10d2ab8bc65e3a3ab8fb9ae057683afcf` and says that it fails nothing in the file.
  - Its last line, verbatim: `/// each name once, and `SkpHost::open_dataset` mints a fresh `DatasetHandle` for every open.`
  - The file's convention for this comment is a `RECORDED MUTATION:` paragraph in the test's doc comment. It names the change, the 40-hex commit, the test by name, and the outcome by the assertion's message.
  - `scripts/plan/verify-mutation.mjs`, by its header, needs the test's name within 500 characters of the word "mutation" in the changed test file.
- **F7, the file's rules and imports** (`kernel/tests/session_generation.rs`).
  - The module comment rules out any word of duration, rate or performance, and says the file asserts every rule the registry holds.
  - The file already imports `GenerationRegistry`, `SessionEndReason`, `TicketLiveness` and `SessionRef`, so the new test needs no new import.
- **F8, CI** (`.github/workflows/product-ci-rust.yml`).
  - On a change under `kernel/**` it runs `cargo test --workspace --locked` on `windows-2022`, `ubuntu-24.04` and `macos-latest`.
  - `.github/workflows/rust-fmt.yml` exists and checks formatting.

## The form

````markdown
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
````

## Files read
- D:/wt-data/igc/ref/ADV-2026-12-04-30.md, whole.
- `kernel/README.md`, the Owner's index section, whole.
- `engine/README.md`, the Owner's index section, whole.
- `governance/PLAN.yaml`, the node `invalidate-generation-clause-observed-by-a-test` only.
- `state/consults/2026-10-26-session-generation-other-recorded-mutations-name-no-commit-five-line-form-architect-draft.md`, whole.
- `kernel/src/skp.rs`:
  - the doc comment and struct of `GenerationRegistry`;
  - `GenerationState`, `NotLive` and `TicketLiveness`;
  - all of `impl GenerationRegistry`;
  - `EndReport`;
  - by search, the callers of `prune_locked` and the constants `TICKET_TTL` and `TERMINAL_ENTRY_MAX_AGE`.
- `kernel/tests/session_generation.rs`, whole.
- `scripts/plan/verify-mutation.mjs`, the header (the first 80 lines).
- `scripts/plan/forms-layout.mjs`, whole.
- `governance/forms/kernel/AUDIT-LOG-RELATIVE-OVERRIDE-REFUSAL-TEST-PREREGISTRATION.md`, whole.
- `governance/AUTONOMY.md`, §21c and §21d.
- `.github/workflows/product-ci-rust.yml`, by search only: its paths, matrix and test command.
- `.github/workflows/rust-fmt.yml`, checked only that it exists.
- `kernel/Cargo.toml` and `kernel/src/lib.rs`, by search only: neither denies warnings, so the mutation builds with its unused variables. The record at 2a6adbb1 also shows it ran.

I did not open `.claude/agents/architect.md`. The brief did not list it, and this form's gate is the reviewer alone.

REPORT PATH: state/drafts/2026-12-04-invalidate-generation-clause-observed-by-a-test-form-lead-data-draft.md

No call was refused.
