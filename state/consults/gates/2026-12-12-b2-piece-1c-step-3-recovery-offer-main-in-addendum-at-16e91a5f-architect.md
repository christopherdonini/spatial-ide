# PR 370 (b2-piece-1c-step-3-recovery-offer): the architect's addendum on the main-in at 16e91a5f, PASS

*Filed by the custodian. The report of the architect (Opus), the short addendum on PR 370's main-in at 16e91a5f (ADV-2026-12-12-09 item 6); by the facts script its first call was at 2026-12-12T07:09:30.746Z and its last at 2026-12-12T07:13:17.793Z, on claude-opus-5-5 alone, its calls Read 34, Grep 26, SubagentHandback 1; its final message names the main checkout's git folder for this worktree as a path it needed and was not given. Received before 2026-12-12T07:13:49Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10503 bytes, sha256 31266a6883ec88fcee66e2158156c7c61b42798c98b2b8fcf8357f893c978525). Nothing is changed. Gate-log row 1092.*

---

370 MAIN-IN ADDENDUM AT 16e91a5f885a354e3dc1f233d30b633d4196a44f, ARCHITECT: PASS; Note and Amendment 1 together: no clause untrue; recover_session's gate beside G3's page check: holds; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 0, of which before the merge: 0 (cut/b2-piece-1c-step-3-recovery-offer @ 16e91a5f885a354e3dc1f233d30b633d4196a44f)

No Correctness or Evidence finding. No Documentation finding. Nothing goes to the advisor under item 6's last sentence, and nothing goes to the human under item 9.

**1. ADR-037: the Note of 2026-12-12 and Amendment 1, read together at N.** No clause of either makes a clause of the other untrue. I checked each place where they touch:
- **The page's opens and their keys (§2).**
  - Amendment 1 item 1 adds the names and keys of a null-`dataset` `recover_session`.
  - The Note adds no open and no key. The export puts nothing into `Pages`: it only reads the page number, through `Pages::current_page`. It registers its token in `RunningPublishes`, which is not among the page's opens.
  - Amendment 1 item 6 says `open_under` has three routes. That is still true at N. A Grep of the checkout's `*.rs` finds three callers: `SkpHost::open_dataset` in `kernel/src/skp.rs`, the project's open in `kernel/src/project/mod.rs`, and `kernel/src/recovery.rs`. G3 adds no route.
- **The page end and its order (§3).**
  - The Note's item 3 says the number is raised before the publishes are cancelled. That is true: `Pages::page_started` raises `State::page` inside its critical section on the hook's thread, and `run_end` later cancels the in-flight keys (the recover's among them) and then calls `RunningPublishes::cancel_all`.
  - Amendment 1's row, "Cancelled through its key (§3 (i))", is the first of those two steps. The two texts describe the same order.
- **The open gate (§5).**
  - Amendment 1 item 3 says the gate is awaited by `open_dataset`, `open_project` and a null-`dataset` `recover_session`, and that "No other command waits".
  - The Note claims no wait for an export.
  - At N, neither `binding_publish_export` nor `binding_publish_export_e2e_destination` calls `Pages::admit`. So "No other command waits" stays true. The list after its colon does not name the export commands, but it is a list of examples and the sentence is universal.
- **The residual under Consequences.**
  - Amendment 1 item 1 makes a null-`dataset` recover an open command wherever the Consequences name `open_dataset` and `open_project`. So the residual covers it.
  - The Note's item 5 extends the same residual to an export.
  - The two texts add to the residual and contradict nothing in it. Amendment 1's row ends "No open is left that no page can reach", the same words as the accepted `open_dataset` row. That sentence already stood beside the residual in the accepted text, and the Note changes nothing about it.
- **The frames.**
  - The Note's "Nothing above this heading is edited" holds.
  - Amendment 1's "Nothing above this heading is edited" also holds, and the Note now stands above Amendment 1's heading. Every passage Amendment 1 names (§2, §4, §5, Consequences (e), and "What this ADR does not decide") is above both texts.
  - There is one empty line between the two texts, as ADV-2026-12-12-09 item 3 orders.

**2. The gate for `recover_session` beside G3's page check (page.rs and commands.rs at N).**

Where the two meet:
- **The lock: they share one, and that is true but harmless.**
  - `Pages::current_page` takes the `Pages` mutex for one read of `State::page`, with no change and no bump.
  - `recover_on_page` takes the same mutex only inside `Pages::admit`, `try_admit` and `Pages::settle`, and only between awaits.
  - Neither holds it across a wait, a kernel call or the picker.
- **The order and the page number: they do not meet.**
  - `State::page` is written only by `Pages::page_started`.
  - The recover reads it in `admit`, `try_admit` and `settle`. The export reads it in `binding_publish_export` (and its e2e twin) when it enters, and again in `run_export` through its `page_current` closure.
  - Neither writes it, so each sees the same end at the same point.
- **The registry entries: they do not meet.**
  - The export writes only `RunningPublishes`, through `run_exclusive` and `try_insert`, under the key `prepare_cancel_key`.
  - The recover writes only the `in_flight`, `waiting` and `names` fields of `Pages`'s `State`, and the kernel's cancel-key registry.
  - The `cancel` command (`Pages::cancel`) never reaches `RunningPublishes`, and `binding_publish_cancel` never reaches `Pages`.
- **The catalog entry: they meet here, and it is handled.**
  - `export_inputs` reads `SkpHost::catalog().get`. A recover's open adds an entry, which is removed either by the end's `close_one` or by a late close in `settle`.
  - This is the same meeting that `open_dataset` and the export already have. The Note's comparison covers it: suppose the old page exports a recovered name and holds its inputs while the picker is open. The page end closes that name, and then `run_export` answers `Cancelled` before any work.
  - The new page never receives a late-closed name, except under the named residual.

Whether the page end handles each as its ADR text says:
- **The recover: true.**
  - At the gate, `try_admit` answers the cancelled refusal when its page is no longer current.
  - In flight, `run_end` cancels its key. The test `a_page_end_cancels_a_recover_in_flight_and_leaves_its_record` covers this.
  - When it completes after its page ended, `settle` does the late close. The test `a_recover_whose_reply_arrives_after_its_page_ended_is_closed` covers this.
  - A new page's open waits for an earlier page's recover. The test `a_new_pages_open_waits_for_an_earlier_pages_recover` covers this.
- **The export: true.**
  - Nothing is registered before the picker answers. Then `run_exclusive` registers the token, and the first thing its body does is the comparison.
  - When the key is already held, it answers `ExportRunning` and makes no comparison (Note item 7).
  - The order is read in the code, as Note item 3 says.
  - G3's tests use the real `Pages` at N: `an_export_whose_page_ended_before_its_picker_answered_runs_nothing` and `an_export_of_the_current_page_runs_and_writes_no_page_line` in `publish.rs`, and `a_page_end_cancels_registered_publishes` in `page.rs`.
  - I ran none of these tests. These answers come from reading the code and checking that the named tests exist and what they assert.
- **Doc lines.** The gate's doc line, the module doc's gate sentence and `current_page`'s doc are each true at N. `current_page` has product callers: the two export commands.

**3. The posture at N (ADV-2026-11-29-06), against the piece's posture as its gates gave it at H.**
- **The baseline at H.** The form records it in Amendment 69 item 7 and Amendment 71 item 9: docs/09 changes nothing; ADR-019 and ADR-020 change nothing; what the page may call changes, by the piece's three commands, on the human's word on ADV-2026-11-27-39. The Amendment 85 round's two reads gave "changes nothing" for all three.
- **What the merge itself changed.** The merge's combined diff (`merge-cc.patch`) differs from both parents only in three places: the ADR's order, one `use` line in `commands.rs` (`Settled` and `Ticket` beside main's export types), and the gate's doc line in `page.rs`.
- **(a) docs/09: changes nothing.**
  - The merge adds no socket, grant, credential, log path or stored data.
  - The two session-log lines, the branch's `recovery-discarded` and main's page-ended line, are fixed words, and each came from its own side.
- **(b) ADR-019 and ADR-020: change nothing.**
  - Main's host changes (`main-in-host.patch`) do not touch `on_page_load`, `PinnedOrigin`, `DataPlaneConfig` or the data plane.
  - The piece's `Started` arm is unchanged.
- **(c) The page calls: change nothing beyond H.**
  - The piece's additions to the handler list at N are still exactly `list_recoverable`, `recover_session` and `discard_recoverable`.
  - The export commands beside them are main's (G3), not the piece's.
  - `capabilities/default.json` is not among the paths both sides changed, and the merge's combined diff does not touch it.

**4. Findings.** None.
- One observation for the reviewer's `lib.rs` read under item 5, which is outside item 6's limits and not a finding here. At N, `lib.rs` holds two private session-line writers with identical bodies: the branch's `write_host_line`, called by `discard_recoverable`, and main's `log_fixed_line`, called by the two export commands. Each doc comment is true at N. Whether to keep both is a code question, not a question of the posture or the ADR.

**Files read:**
- `D:/wt-data/recov-nr-mainin-1212/ref/`: `adv-12-09.md` whole, `SIZES.txt`, `both-sides.txt`, `merge-cc.patch` whole, and `main-in-host.patch` (its `lib.rs` and `page.rs` parts in full, the rest by Grep of hunk headers).
- `D:/wt/recov` at N:
  - the ADR, whole;
  - `page.rs`, whole;
  - `commands.rs`, its first 820 lines;
  - `lib.rs`, its `start_page_end`, `write_host_line` and `on_page_load` arm, its setup tail, its handler list and `log_fixed_line`;
  - `publish.rs`: `run_export`, `RunningPublishes`, `run_exclusive`, and the two page tests with their helpers;
  - `capabilities/default.json`;
  - the recovery form, by Grep for posture and the amendment headings;
  - the posture ruling, whole;
  - the Amendment 85 round's architect read, whole, and its reviewer read, by Grep for posture;
  - the checkout's `.git` file;
  - a Grep of `*.rs` for `open_under(`, and two Greps of `kernel/src` and `*.rs` for catalog insert helpers (no match).

**Paths needed and not given:** the worktree's git directory, which is under `C:/dev/spatial-ide/.git/worktrees/recov` (off limits). Without it I cannot confirm by git that the checkout's HEAD is N. Instead I matched the merged hunks of `merge-cc.patch` against the files in the checkout, and they agree.

**Departures:**
- The first line also names the branch and the commit, as Round 25 item 2 requires.
- I did not recompute the sha256 values in `SIZES.txt`, because I have no hashing tool.
- Grep was run once over all `*.rs` files of the checkout, for `open_under(`. The brief allows a search of the checkout's files.
- I used no Glob.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-main-in-addendum-at-16e91a5f-architect.md

No call was refused.
