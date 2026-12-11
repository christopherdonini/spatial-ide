*The architect's narrow read of Amendment 3 of the lines class budget measurement form. Its dispatch is noted at 2026-12-05T21:17:59Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-05T21:25:02Z (date -u, the hold note), with the harness's two-space indent removed (16409 bytes, sha256 72ce9ee0ca639e11bb7af2c17e3a9ce4021991027fba844e553a018023b596fb); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-05T21:17:54.724Z to 2026-12-05T21:23:55.513Z, the model claude-opus-5-5 only (23 records); tool_use items Read 18, Glob 2, Grep 8 as the script counts them over the records (the completion notice figure was not recorded in the hold note, so the counts stand as the script gives them); no call named the main checkout. No call refused. It is a read for the advisor, not a gate verdict.*

---

LINES AM 3: TAKEN 11; COPIED 28; NOT USED 3; SUPPORT ITEMS THAT CANNOT SERVE MemorySampler
main @ 4c949646 (the read checkout D:/wt/read-1205m, which the brief names as main at 4c949646. I did not check its HEAD: I have no shell, and its git folder is under the path the brief forbids). This is a narrow read, words only. It has no verdict.

## Amendment 3, whole

### Amendment 3 — the architect's narrow read for reading (B), before any code, fixture, build or run (class 5: a ruling narrows what the piece copies). No outcome has been seen.

Read report: state/consults/2026-12-05-lines-class-budget-measurement-amendment-3-narrow-read-architect.md. Each Old below is superseded by its New. No line above is edited. I found each Old once in the form at main 4c949646 by searching it.

ADV-2026-12-05-28 items 2 and 5 rule this amendment. It gives the words for that ruling's reading (B), item 1. It replaces §2 item 1's reason for the copy. Amendment 1's item 1 was left out to wait for this reason. It also replaces H13 whole, in place of Amendment 2's item 4, which was left out. It replaces H2's and H10's words on the canary, extends H11 with one bullet, and replaces I1's last clause, §7's estimate and the second sentence of §8 item 2. Item 9 records the items taken from `support`, as ruling item 2 asks. By ruling item 3, these words land with no further gate read once the custodian's script check has passed (paraphrase).

1. §2 item 1, the reason. Old (verbatim, byte-copied from the form):
```text
- **Why a copy and not a shared module** (the drafter's decision, for the gates): a shared module would change `kernel/tests/slice_budgets.rs`, the instrument whose run of record the verdict section is about to cite (`slice-budgets-verdict-section`). Integration-test files in this crate each carry their own plumbing.
```
New:
```text
- **What is shared and what is copied** (ADV-2026-12-05-28 item 1, reading (B)): `kernel/tests/support/mod.rs` is this crate's shared measurement module. Its header says, in paraphrase, that `kernel/tests/slice_budgets.rs` and two other older harnesses each carry their own copy of the canary and of the memory binding; that the module was made so that a fourth copy would not be; and that those three are frozen instruments, deliberately not migrated. This harness is not one of the three. It declares `mod support;` and takes from it the machine instruments H13 lists as taken. From the slice harness it copies only what `support` does not hold, or holds in a form that cannot serve this harness; H13 says which, and why. Taking from `support` changes no line of `kernel/tests/slice_budgets.rs` or of `kernel/tests/support/mod.rs`. A change to either is outside §2 item 5 (I5, §8 item 2).
```

2. §2 item 1, H2. Old (verbatim, byte-copied):
```text
Copied unchanged: `RECV_DEADLINE`, `DATASET`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS`, `TRACE_POLL` and the canary's constants.
```
New:
```text
Copied unchanged: `RECV_DEADLINE`, `DATASET`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS` and `TRACE_POLL`. The canary's constants, `CANARY_ITERS_SHORT` and `CANARY_ITERS_LONG`, are taken from `support` (H13), where they have the slice harness's values, 40_000_000 and 400_000_000.
```

3. §2 item 1, H10. Old (verbatim, byte-copied):
```text
- **H10. Canary:** copied, four points, with the 20-second settle.
```
New:
```text
- **H10. Canary:** four points, with the 20-second settle, at the slice harness's four places and with its four labels, each taken by `support`'s `Canary::take` (H13). Each point's printed line gives the short and long minimums and no median. Each point's JSON carries its label (H11).
```

4. §2 item 1, H11. The bullet is kept, and one bullet is added after it. Old (verbatim, byte-copied):
```text
- `"free_disk_bytes"` names its drive;
```
New:
```text
- `"free_disk_bytes"` names its drive;
- `"canary"`'s four points are each `support`'s `Canary::json` (H10, H13). Each point's object begins with a `"label"` key, written by Rust's Debug formatting of the label, followed by the slice harness's four keys `"short_ms"`, `"short_min_ms"`, `"long_ms"` and `"long_min_ms"`. `"short_iterations"` and `"long_iterations"` read `support`'s constants (H2);
```

5. §2 item 1, H13, whole. Old (verbatim, byte-copied):
```text
- **H13.** `refuse_debug`, `hardware_profile`, `json_escape`, the plumbing (`connect`, `params`, `start`, `grant`, `cancel`, `Collected`, `drain`, `rows_in`, `host`, `evidence_dir`), `procmem` with both of its `cfg` arms, and `MemorySampler`: all copied, with the refusal message naming this test's command.
```
New:
```text
- **H13.** Each top-level item of `kernel/tests/slice_budgets.rs` is in one of the three groups below and is named once. An `impl` block goes with its type. The `use` declarations are the slice harness's, changed only as the H items need, with `mod support;` and one `use support::{…};` added.
  - **Taken from `support`** (`kernel/tests/support/mod.rs`, not changed). Each is brought in by name, never by a glob import, and none is defined in this file: `canary_ms` (reached through the taken type, not called by name), `CANARY_ITERS_SHORT`, `CANARY_ITERS_LONG`, `Canary`, `procmem` (both `cfg` arms), `pct`, `sorted`, `json_f64s`, `json_escape`, `hardware_profile` and `refuse_debug`. The last is given a string that names this test's command. Each differs from the slice harness's own copy only as Amendment 3 item 9 records.
  - **Copied**, byte-identical as §2 item 1 binds, apart from the changes the H items list: `RECV_DEADLINE`, `DATASET`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS`, `Client`, `MemorySampler` (it is copied because `support`'s type of that name cannot serve: it keeps the private-commit samples only and gives no working-set peak, which the artifact's `"peak_working_set_bytes"` (H11) needs; `support`'s is not brought in), `json_u64s`, `TRACE_POLL`, `TracedCancel`, `start_trace` (its label as H7 gives it), `read_traced_cancel`, `case_scores`, `summary`, `json_opt`, `json_opt_f64s`, `connect`, `params`, `start`, `grant`, `cancel`, `Collected`, `drain`, `rows_in`, `host`, `evidence_dir`, and `measure_the_slice_against_docs_08`, renamed `measure_the_lines_class_against_docs_08` and changed as H1 and H3 to H12 list.
  - **Not used:** `CLASS_FEATURES` and `CLASS_AVG_VERTICES`, whose place H2's `LINES_` constants take; and `free_bytes_on_c`, whose place H9's function for the fixture path's drive takes. `support` holds a public function of that name, which reads C: only, and it is not taken.
```

6. §5, I1. Old (verbatim, byte-copied):
```text
`peak_resident_bytes`, and the slice harness's copied pieces.
```
New:
```text
`peak_resident_bytes`, the slice harness's copied pieces, and each item H13 takes from `support`: public in `kernel/tests/support/mod.rs`, and differing from the slice harness's own copy only as Amendment 3 item 9 records.
```

7. §7, the estimate. The fourth sentence, on the form's size, stays with Amendment 2 item 5. The budget line is not edited. Old (verbatim, byte-copied):
```text
**Estimate:** `lines_budgets.rs` about 1,150 added. The slice harness is about 1,155 lines. The generator (H3) adds about 70, and the polygon fixture block and C:-only helper it replaces are about 40.
```
New:
```text
**Estimate:** `lines_budgets.rs` about 1,000 added. The slice harness is 1,153 lines (the reviewer's form gate, check 5, at f4b1f09c). The generator (H3) adds about 70, and the polygon fixture block and C:-only helper it replaces are about 40. The items H13 takes from `support` are about 185 of the slice harness's lines with their doc comments, and they are not carried. `mod support;` and its `use` add about 8. Each figure but the line count is an estimate.
```

8. §8 item 2, its second sentence. Amendment 1 item 8 holds the first. Old (verbatim, byte-copied):
```text
Or a change to the budget, `CANCEL_TRIALS`, `pct`, the percentile carried, the NOT SCORED rule, the after-cancel gate or the resident bound.
```
New:
```text
Or a change to the budget, `CANCEL_TRIALS`, `pct`, the percentile carried, the NOT SCORED rule, the after-cancel gate or the resident bound. Or: an item H13 names as taken from `support` that this file defines; a glob import from `support`; an item H13 names as copied or not used that is brought in from `support`; or any change to `kernel/tests/support/mod.rs`.
```

9. Record: the items H13 takes from `support`. I read `kernel/tests/support/mod.rs` and `kernel/tests/slice_budgets.rs` whole at main 4c949646, and each taken item is `pub` in `support`. In paraphrase, the differences from the slice harness's own copy are these:
   - `canary_ms`: the same body. Only the doc comment differs.
   - `CANARY_ITERS_SHORT`, `CANARY_ITERS_LONG`: the same values. Only the doc comments differ.
   - `Canary`: it differs in three ways.
     - `support`'s type has a public `label` field, public fields throughout, and `#[derive(Clone)]`.
     - Its `take` prints the short and long minimums with no medians.
     - Its `json` writes a `"label"` key first, by `{:?}` formatting, and then the same four keys in the same order and formats. That holds for the four labels, which carry no quote, backslash or control character.
     - Its `short_min` and `long_min` have the same text, but they call `support`'s `sorted`.
   - `procmem`: `pub mod` in both `cfg` arms.
     - Windows arm: `Counters` has the same fields in the same `#[repr(C)]` order, and `sample` is the same. Only the doc comments differ.
     - Non-Windows arm: `Counters` adds `peak_working_set`, and `sample` returns `None` as before.
     - Nothing the harness reads (`private_usage`, `working_set`) differs.
   - `pct`: does not differ. The body is the same; `support`'s copy is `pub` and has no doc comment.
   - `sorted`: it differs.
     - `support`'s copy sorts with `total_cmp`. The slice harness's sorts with `partial_cmp(..).unwrap()`.
     - With a NaN in the input, the slice harness's copy panics. `support`'s orders a NaN with the sign bit clear after +∞ and one with the sign bit set before −∞.
     - `support`'s also puts −0.0 before +0.0, where the slice harness's keeps their input order.
     - On input with no NaN and no signed zero, the two give the same order.
   - `json_f64s`: does not differ.
   - `json_escape`: the same body. One inline comment's wording differs, and `support` has no doc comment.
   - `hardware_profile`: does not differ. The body is the same; `support`'s copy is `pub` and has no doc comment.
   - `refuse_debug`: it differs.
     - It takes a `harness: &str` argument.
     - Its message is `support`'s own: it begins with that argument and ends by telling the reader to run with `--release`. The slice harness's message names its own command.
     - The assertion is the same, `!cfg!(debug_assertions)`, evaluated in this test crate.
     - This harness passes a string that names its own command, as H13 requires.

Superseded index: §2 item 1's reason for the copy (item 1); H2's sentence on the copied constants (item 2); H10 (item 3); H11's `"free_disk_bytes"` bullet, kept and extended (item 4); H13 (item 5); I1's last clause (item 6); §7's estimate, its first three sentences (item 7); §8 item 2's second sentence (item 8).

## Name lists for the custodian's check

**A. `kernel/tests/slice_budgets.rs`: top-level named items, as declared, in file order. All are private (no `pub`).** There are 42 names:
- Constants: `RECV_DEADLINE`, `DATASET`, `CLASS_FEATURES`, `CLASS_AVG_VERTICES`, `CANCEL_TRIALS`, `STREAM_RUNS`, `SELECTIVITY_RUNS`, `MEMORY_SAMPLE_MS`.
- Type alias: `Client`.
- `canary_ms` (fn), `CANARY_ITERS_SHORT` (const), `CANARY_ITERS_LONG` (const), `Canary` (struct, with an impl).
- `procmem` (mod). It is declared twice, once under `cfg(windows)` and once under `cfg(not(windows))`.
- `MemorySampler` (struct, with an impl).
- Functions: `pct`, `sorted`, `json_f64s`, `json_u64s`.
- `TRACE_POLL` (const), `TracedCancel` (struct, with an impl).
- Functions: `start_trace`, `read_traced_cancel` (async), `case_scores`, `summary`, `json_opt`, `json_opt_f64s`.
- Functions: `connect` (async), `params`, `start` (async), `grant` (async), `cancel` (async).
- `Collected` (struct, derives Default).
- Functions: `drain` (async), `rows_in`, `host` (async), `evidence_dir`, `json_escape`, `hardware_profile`, `free_bytes_on_c`, `refuse_debug`.
- Test: `measure_the_slice_against_docs_08` (async).
- Not named items: the three `impl` blocks and the `use` declarations.

**B. `kernel/tests/support/mod.rs` (the only file under kernel/tests/support/): top-level named items, with visibility, in file order.** Every named item is `pub`:
- `canary_ms` (pub fn), `CANARY_ITERS_SHORT` (pub const), `CANARY_ITERS_LONG` (pub const), `CANARY_MAX_SPREAD` (pub const), `Canary` (pub struct; its fields and its methods `take`, `short_min`, `long_min` and `json` are pub), `phase_spreads` (pub fn).
- `procmem` (pub mod, declared twice, once per `cfg` arm; each holds pub `Counters` and pub fn `sample`).
- `MemorySampler` (pub struct; `start`, `finish` and the `cadence_ms` field are pub), `Watchdog` (pub struct), `WATCHDOG_GRACE` (pub const).
- `refuse_debug`, `hardware_profile`, `media_type`, `free_bytes_on_c` (each pub fn), `MIN_FREE_BYTES` (pub const), `require_disk`, `file_facts`, `sorted`, `pct`, `json_f64s`, `json_usizes`, `json_escape`, `summarize` (each pub fn).
- `FIVE_GB_FEATURES`, `FIVE_GB_AVG_VERTICES`, `FIVE_GB_HOLE_EVERY`, `FIVE_GB_SEED`, `FIVE_GB_CHUNK`, `FIVE_GB_ROW_GROUP_ROWS` (each pub const), `spec_5gb` (pub fn).
- The `use` declarations are private. The module carries `#![allow(dead_code)]`.
- All 11 items H13 takes are in B and are `pub`.

## Open points
- I read at main 4c949646, as the brief directs. ADV-2026-12-05-28 item 2 words it as "read at the form's commit", and I did not read `support` at f4b1f09c. I1 rechecks this at the dispatch base.
- `procmem` is declared twice in each file, once per `cfg` arm, and H13 names it once. The custodian's script should count names, not declarations.
- Several names occur inside other names (`start` in `start_trace`, `json_opt` in `json_opt_f64s`). The script should match whole backticked tokens. H13's New holds no prose word equal to an item name.
- `sorted`'s NaN ordering matters only if an input can be NaN. I did not read `Trace::segment_ms` (in `engine/src/trace.rs`), so the reviewer's build gate should read it. The other inputs are durations measured with `Instant`.
- §7's constants line, "Carried unchanged from the slice harness: … and the canary's iterations." (paraphrase of the span), is outside the ruling's list and is left as it is. The values are equal, but the constants are now taken rather than carried. The advisor decides whether it needs a line.
- The form's §9 architect bullet and my form gate's check 9 ask for one proposed node with no slot, recording that the two harnesses carry the same client and trace plumbing, which is still copied under (B). I did not read PLAN.yaml to see whether that node exists. This turns on ADV-2026-12-05-26 item 5.

## Files read
- D:/wt-data/lines-am3-1205/ref/ADV-2026-12-05-28.md: whole. Its hash was not recomputed.
- D:/wt-data/lines-am3-1205/ref/SIZES.txt: whole.
- D:/wt/read-1205m/governance/forms/kernel/LINES-CLASS-BUDGET-MEASUREMENT-PREREGISTRATION.md: whole, then a search to find each Old once.
- D:/wt/read-1205m/kernel/tests/slice_budgets.rs: whole.
- D:/wt/read-1205m/kernel/tests/support/mod.rs: whole. A Glob showed it is the only file under support/.
- D:/wt/read-1205m/state/consults/gates/2026-12-05-lines-class-budget-measurement-form-gate-architect.md: whole.
- D:/wt/read-1205m/state/consults/gates/2026-12-05-lines-class-budget-measurement-form-gate-reviewer.md: whole.
- D:/wt/read-1205m/docs/08_Testing.md: part, the Performance budgets and Benchmark matrix sections, to the Measured line.
- Beyond the brief's list:
  - D:/wt/read-1205m/docs/PREREGISTRATION-TEMPLATE.md: the pre-declared amendment classes only, to choose the class.
  - D:/wt/read-1205m/kernel/tests/*.rs: a search for `mod support;` and `use support::` lines only, for the form of the import.

REPORT PATH: state/consults/2026-12-05-lines-class-budget-measurement-amendment-3-narrow-read-architect.md

No call was refused.
