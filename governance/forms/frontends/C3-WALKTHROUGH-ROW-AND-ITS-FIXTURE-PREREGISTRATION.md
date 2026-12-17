# kernel tests and frontends/shell docs on main: C-3's walkthrough row AL1 and its fixture entry, a file whose first look holds every feature and over half the render budget (c3-walkthrough-row-and-its-fixture) — five-line

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. The five lines are the custodian's, written from the architect's draft (`state/drafts/2026-12-17-c3-walkthrough-row-and-its-fixture-architect-draft.md`) as ADV-2026-12-17-50 rules it. The fixture entry and Part AL are the draft's two fences (its sections 1 and 3: 82 and 23 lines, sha256 0543fade944e5de484d050cf23956cffbde6d878341529856fc5feebf790d109 and b514801fe8beccf1a1254259c79b574b3d3e190d3e2e17e0d688be35704831ae), which the worker's script takes from the filed draft; this form does not copy them (ADV-2026-12-17-50 item 1). The words are the custodian's and the architect's, not the human's.*

## The five lines

Authority: C-3's fix form (`governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`), §9 Operator, as its Amendment 1 item 13 amends it; C-3's merge, PR 436, merge commit 662b86bb1570976ac23b89f3c2812729d37d874e. ADV-2026-12-17-47 items 2 and 3 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-47-a-new-fixture-for-c3s-walkthrough-row-the-architect-drafts-the-row-and-its-entry-one-five-line-piece.md`), which order a new entry made by the existing generator and the reviewer's making of the file. ADV-2026-12-17-50 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-50-c3s-row-draft-taken-as-filed-open-point-1-yes-the-tester-opens-the-file-once-before-the-gate.md`), which takes the architect's draft and rules its eight open points. The PLAN node `c3-walkthrough-row-and-its-fixture`.

Scope: two files. `kernel/tests/manual_walkthrough_fixtures.rs`: one entry, `generate_the_ten_large_rings_fixture`, under `#[ignore]`, appended after the file's last line; it writes `ten-large-rings.parquet` into the file's existing `dir()`. `frontends/shell/MANUAL-WALKTHROUGH.md`: a new Part AL appended after the file's last line, which is the last line of Part AK's result log; it holds a heading, an opening paragraph, a "Before AL1" paragraph, a one-row table (AL1) and a blank result log. No existing line changes. Declared ceiling: 120 changed lines by `git diff --numstat origin/main...HEAD` (insertions plus deletions; the two fences hold 105), with 0 deletions. The piece stops if it goes over the ceiling, deletes any line, or touches a third file.

Change: one commit by a worker, on a branch cut from main at or after this form's commit, which is after 701addfd46fab1a847f2882bbfefcf8a76789893 as ADV-2026-12-17-50 item 3 requires; the piece is not built on E-1's row branch. Before it appends, the worker checks that Part AK is the walkthrough's last Part. A script appends the Rust fence to the kernel file and the text fence to the walkthrough, each byte for byte, reading both from the filed draft; none of it is typed. The only change allowed to the Rust fence is rustfmt's own to its code lines (`cargo fmt` on the package `spatial-kernel`), and the commit message names each such change, or says there was none. The generator (`write_geoparquet` and its `GeometryMode::RowsWithBounds` path) does not change. The commit holds no product code and no string the app shows.

Tests+mutation: the entry is a fixture generator under `#[ignore]`, outside the default suite. It asserts its own total's bounds and tests no product code, so no mutation is declared. The checks, in order:
- **The worker,** in the foreground, each with its exit code: the numstat (two files, within the ceiling, 0 deletions); a script that cuts each appended block off the head's file and finds the rest equal to the base's file byte for byte, and each block equal to the draft's fence byte for byte but for rustfmt's named changes; `cargo fmt --check` on `spatial-kernel`; `node scripts/plan/verify-cites.mjs` with the 600000 ms limit; `node scripts/plan/verify-quotes.mjs`.
- **The reviewer makes the file once** (ADV-2026-12-17-47 item 3), on D:, under the machine's hold, by running the entry, and gives the file's rows and its total of vertices as the entry printed them and as read from the file.
- **The tester's one trial** (ADV-2026-12-17-50 item 5): row AL1's steps once, on a dev build of the piece's branch, through the e2e harness, under the holds and both drives' floors; the report gives what that item lists, as read from the app. If all of it is what the row expects, an amendment to this form names the report and the piece goes to its gate. If anything differs, nothing is gated: a shape that does not draw, an error or the over-budget sentence is recorded first as a finding (the human's rule of 2026-11-22), and the report goes to the advisor. The trial is an agent's, not the Operator gate.
- **The gate,** the reviewer alone (ADV-2026-12-17-50 item 6): each clause of the draft's clause tables (its sections 2 and 3) read at the piece's head, by symbol; by script, the two fences against the draft's, each status sentence the row quotes against `residencyStatusText` in `frontends/shell/src/residency/residencyStatus.ts`, and the Watch sentence against C-3's form §9 as its Amendment 1 item 13 amends it; `cargo fmt --check` and clippy on the kernel's tests, each in the foreground with its exit code and any warning in the entry's lines; the three posture sentences, and whether the change reaches an integration binary (by the custodian's reading, only the kernel's `manual_walkthrough_fixtures` test binary, in an ignored test).

Out-of-scope: the piece touches none of §21a's four categories: no ADR, no security posture, no data plane or wire, and no stated guarantee or invariant. Also outside it: any product code, test of product code, or string the app shows; the generator; `KNOWN-LIMITATIONS.md`; every existing row and result log of the walkthrough, and its fixture lists (ADV-2026-12-17-50 item 3); the e2e suites; the three clauses the draft did not write (N1 to N3); `release/v0.2`; macOS and Linux; the packaged build; the row's Operator run, which stays queued for the human with a blank log.

Budget: 90 minutes for the worker's commit; the reviewer's making of the file, the tester's trial and the gate are timed apart.

## The open points as ruled (ADV-2026-12-17-50; paraphrase)

- 1: yes. An entry that builds its own rows and writes them through the generator's existing path for given rows is the generator with no new code path; the entry of 9,000 features is not taken.
- 2, 3, 4, 7 and 8: as the draft recommends. The Watch stays as C-3's form has it; ten rings of 190,000 positions; the Zoom to layer step stays; the piece is built on main at or after 701addfd (the draft's section 3 names E-1's row branch, which is merged; the ruling's item 3 takes main), and the worker checks that Part AK is the last Part; no row is added to the fixture lists.
- 5: the file is opened once before the gate, by the tester, not by the human.
- 6: rustfmt's own changes only, named in the commit message; the reviewer runs the format check and clippy on the kernel's tests.
- Rule (00): at this form's commit no pull request is open, so no path is shared.

## The three rules (ADV-2026-12-17-39 item 4, `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md`)

The human's three rules, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`, byte-copied, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

The piece touches none of the three. The architect's reading, the draft's section 4, byte-copied:

- **Rule 1** (an operation names its records beside its button): not touched. The piece adds a test-only entry and walkthrough words, and no operation or button.
- **Rule 2** (scrolling never changes a closed control): not touched. No shell code changes.
- **Rule 3** (opening a tool never moves the map): not touched. The row uses Zoom to layer, an explicit move, and does not change it.
