# kernel/src/project/mod.rs: a panic while the reopen's `opened` reply is built frees the project's lock and closes the dataset (node (d), `opened_of`'s four panic sites) — preregistration, full form

*Committed by the custodian on 2026-11-22 from lead-data's draft (`state/consults/2026-11-22-opened-of-panic-sites-lead-data-draft.md`; the hand-back 22710 bytes, sha256 f984d107c3ecb249a1a0ce37be9b9195c01e4cec6b18d577f692551bc82bc920): its text from the title to the line before its end mark, byte for byte, with this note put after the title. The note after the end mark stays in the consult. OPEN-5: the node is `opened-of-panic-sites-free-the-lock`, and the path is the one the draft suggests.*

*The class (ADV-2026-11-22-32, `state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-32-node-g-open-1-the-draft-stands-as-the-form-open-7-the-week-not-extended-the-fuller-class-go-on-with-d.md`, item 2).* §1 names it under item 2 of ADV-2026-11-16-06 and under `governance/AUTONOMY.md` §21a to §21c: full under both, so the class is full, with both gates. A new refusal on the wire would also make it full (ADV-2026-11-21-15 item 4 (iii); OPEN-1 (B)). OPEN-1 to OPEN-4 go to the advisor with the form gate's verdict.

*The pins' hashes, by the custodian's script,* as the draft's Drafted by line says: each is the sha256 of the cited whole lines with LF at 08783d073376686eba767d5a65bb89675bd40b38. The other `path:line` cites are at that commit too and carry no hash.

- `state/directives/2026-11-21-advisor-ruling-adv-2026-11-21-15-the-proposed-nodes-graded-and-ordered-until-the-tag-a-product-piece-merges-only-on-v0-2s-list-or-the-humans-word.md:24` @ 08783d073376686eba767d5a65bb89675bd40b38 sha256:815ec4b50958b614a5a412aa204618c17d447b81a04793221abca4193c84fa29
- `state/directives/2026-11-20-advisor-ruling-adv-2026-11-20-01-pr-340s-gate-findings-nine-old-new-pairs-both-gates-take-a-second-attempt.md:110` @ 08783d073376686eba767d5a65bb89675bd40b38 sha256:e671386c01988db008f868c1f5071fb8cfda883e37dab07f17b10db6bffed2fa
- `state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-11-no-place-under-the-cap-stands-idle-before-the-sitting-a-free-place-starts-the-next-piece-without-asking.md:17` @ 08783d073376686eba767d5a65bb89675bd40b38 sha256:2309a40d4900497ca174db94b226b62be1f72a1e7bf0c304b6a88105d39a6074
- `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:3905` @ 08783d073376686eba767d5a65bb89675bd40b38 sha256:41af9b463edfe075f43e2a97e79d7609bfaf5427f24a9a069acd4e9acd1e3c66

**Authority:**
- ADV-2026-11-21-15 item 4 (iii), node (d) (`state/directives/2026-11-21-advisor-ruling-adv-2026-11-21-15-the-proposed-nodes-graded-and-ordered-until-the-tag-a-product-piece-merges-only-on-v0-2s-list-or-the-humans-word.md:24` @ 08783d07). Its words: "(d) is not reachable with a file the reader accepts, by both gates of that part"; "the class is set at the form (a new refusal on the wire makes it full class)"; "(d) carries the reviewer's note on `opened_of`'s doc."
- ADV-2026-11-20-01 item 5 (`state/directives/2026-11-20-advisor-ruling-adv-2026-11-20-01-pr-340s-gate-findings-nine-old-new-pairs-both-gates-take-a-second-attempt.md:110` @ 08783d07). The node is proposed "with both gates' shapes, not placed and not on v0.2's list".
- ADV-2026-11-22-11 item 2, last bullet (`state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-11-no-place-under-the-cap-stands-idle-before-the-sitting-a-free-place-starts-the-next-piece-without-asking.md:17` @ 08783d07): "each is built and gated on its branch now, and its merge request waits for the tag."
- Carried note: B2-1C form Amendment 53 item 2, second bullet (`governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:3905` @ 08783d07).
- PLAN node: the custodian names it when placing it (ADV-2026-11-21-15 item 2). Working name: `opened-of-panic-sites-free-the-lock`.
- The reuse index (tools/reuse.mjs in the reuse clone at 89bbac37, 2026-11-22, exit 1) gave, byte for byte:
  `No prior art recorded for "lock held after failed open". Research it before planning an implementation.`
  This form records that miss. Its own research is §0's reading of the code.

**Drafted by:** lead-data, on the custodian's brief, read only in the read worktree at main 08783d073376686eba767d5a65bb89675bd40b38. Every `path:line` below is at 08783d07. The custodian adds span hashes by script, because the drafter had no Bash. Every pin is historical: for the code, the piece's base on main is authoritative.

**Committed before any code.** Append-only once committed. An amendment written after any outcome has been seen says so in its first line.

**Gating:** full, with both gates (§9). See §1 for why.

**Merge:** the code ships in the app and the piece is not on v0.2's list. Its merge request waits for the tag or for the human's word (ADV-2026-11-21-15 item 1, line 11: "A product piece outside the list may be built and gated on its branch; its merge request waits for the tag or for the human's word, and I tell them when one is ready").

## §0. Disclosure

**Reasoned from code.** Nothing was run.

**The findings, in their own words:**
- The reviewer's P3b-2 gate (`state/consults/gates/2026-11-20-b2-piece-1c-save-and-reopen-p3b-2-gate-reviewer.md`):
  - :39: "**(i)** None of the four panics can be reached:"
  - :43: "Every file the reader accepts passes through `file.rs`'s `style_document` canonical check and `space()`'s provenance and definition checks before `opened_of` runs. So the canonical round trip, and the closed word sets, hold for any file that reaches it."
  - :45: "**(ii)** If a reply did panic, only a session end followed by `release_ended`, or quitting, would free the lock. This is not a finding, because the panic cannot be reached. Note to the advisor, with a proposed shape: map each of the four to `SkpError::protocol` and release the open's lock before replying."
  - :181: "`opened_of`'s doc clause "with no line" is ambiguous. Clarify it in the same pass."
- The architect's P3b-2 gate (`state/consults/gates/2026-11-20-b2-piece-1c-save-and-reopen-p3b-2-gate-architect.md`):
  - :21: "**(i) None of the four can be reached with a file the reader accepts.**"
  - :27: "The saved entry and its lock would stay in `Projects`, with the dataset live in the catalog and no handle at the client."
  - :29: "The panics are unreachable, so this is not a finding. One optional hardening: build the reply before pushing the entry. I do not propose it as a change."
  - Its line numbers (966, 980, 1003, 1008) are at ddd74c34. At 08783d07 the same sites are at 972, 986, 1009 and 1014.
- The advisor's merge check (`state/consults/merge-checks/PR-340-231b32cc388b.md:32`) lists, among the cases "Not covered, by name": "`opened_of`'s four panic sites."
- The B2-1C form, Amendment 54 (`governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:4215`), records: "S-PANIC's words claim no free lock (item 12)".

**The four sites** (`kernel/src/project/mod.rs:967-1046`):
1. `style.expect("a style the reader accepted is canonical")` at :972, on `to_canonical_string` at :971.
2. `serde_json::from_str(&style).expect("canonical JSON is JSON")` at :986.
3. `unreachable!` on an observation word at :1009.
4. `unreachable!` on an admission word at :1014.

**What holds the lock when one of them unwinds** (from :868-887 and :905-913):
- `open_project` has already run `recorder.reopened` (:868-869) and pushed `SavedProject { _lock: lock, .. }` into `Projects::saved` (:870-877). It then returned (:878-887).
- So the `saved` guard, the cancel-key registration (`_end_open_on_drop`, :709) and every other local of `open_project` are dropped before `opened_of` runs (:913). No mutex is held and none is poisoned.
- Three things stay:
  - the entry, which holds the `ProjectLock` (:126-138), an OS file lock freed when it is dropped or when the process ends (`kernel/src/project/store.rs:221-223`, :255-259);
  - the dataset, live in the catalog with its generation and watch;
  - the in-memory history binding (`kernel/src/session_history.rs:392-401`; it writes nothing).
- `release_ended` (:259-266) keeps an entry while the catalog holds its dataset and its session is live. The client never got the handle, so it cannot close it.

**Callers:**
- The shell binding (`frontends/shell/src-tauri/src/commands.rs:214-216`) runs the command on `spawn_blocking`. A panic becomes a `JoinError`, and the binding maps it to `SkpError::protocol("open_project_panicked", …)`, that is `skp.open_project_panicked`. The binding catches the panic; nothing frees the lock.
- The test rig (`kernel/tests/project_reopen_skp.rs:168`) calls the command with no catch.
- The 18 direct `open_project` callers (`kernel/tests/project_reopen.rs`, `kernel/tests/project_lock_crash.rs`, and the one in mod.rs) never call `opened_of`.
- No `panic = "abort"` is set in any `Cargo.toml`, so a panic unwinds.

**Reachability:**
- Sites 3 and 4: the word sets are closed at their sources. `differing_components` pushes only `size`, `mtime`, `footer-length` and `footer-hash` (`engine/src/descriptor.rs:432-451`). `DatasetRef::check` pushes only `crs` and `identity` (`kernel/src/dataset_ref.rs:334-340`).
- Site 1: the reader accepts a style only if it round-trips canonically (`kernel/src/project/file.rs:434-445`).
- Site 2: its input is the canonical writer's output for a fixed-depth document (`renderer/src/style.rs:424-439`).
- No accepted file reaches any of the four. A constructed `Opened`, whose fields are `pub` (`kernel/src/project/mod.rs:535-547`), reaches site 1 (a `Value::Literal(f64::NAN)` opacity gives `CanonicalError::NonFinite`, `renderer/src/canonical.rs:105-108`, :297), site 3 and site 4. Nothing reaches site 2, even then.

**Intake:**

| Item | Disposition |
|---|---|
| The lock and dataset left held after a panic in the `opened` reply | In |
| The reviewer's note on `opened_of`'s doc ("with no line") | In (§2 item 4) |
| Removing the four panics themselves | OPEN-1 |
| (g): the shell closes the handle when `describe` fails after `opened` | Out: its own node and draft; Scope kept disjoint (§8 item 2) |
| S-PANIC's words (`frontends/shell/src/project/reopenNotices.ts:105-106`) | Out: OPEN-3 |

## §1. May and may not claim

**May claim:** when a panic unwinds out of building the `opened` reply, before it leaves `Projects::open_project_command`:
- the catalog no longer holds the reopened dataset;
- `Projects::saved` holds no entry for it;
- the project's open lock is free.

**May not claim:**
- that the four sites cannot panic (under OPEN-1 (A) they stay as assertions);
- anything about a panic elsewhere in `open_project`;
- anything about the shell's notice, any `docs/08` figure, or any platform beyond the ones CI runs.

**Class, in the ruling's own words.** ADV-2026-11-16-06 item 2 (a) (`state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md:25`) gives the full form and both gates to "concurrency, cancellation or undo classes". The project lock is a cross-process exclusion, and this piece changes when it is released. Item 2 (b) (:26) ends: "In doubt, the piece is full."

Under OPEN-1 (A) the fix adds no refusal on the wire. The piece is full for the lock, not for the wire.

**After the week.** Item 0 (:13) says the ruling "runs for a week from 2026-11-16". If the build is dispatched after that, `governance/AUTONOMY.md` §21a governs. Its guarantee category ends "or any property currently under test" (:327): the lock's lifetime is under test (W-4's "held" case, `kernel/tests/project_reopen_skp.rs:421-426`; K-O26, by the reviewer's gate :88). §21c's bound also requires "no new user-visible behaviour" (:351), and a reopen that is now not refused after such a panic is new behaviour. The class is the same, full, with both gates to an affirmative PASS (:331).

**Unchanged:**
- The wire: no refusal, code, field or message. SKP-V0 §12 (`protocol/skp/SKP-V0.md:1390-1458`) and `protocol/skp/src/v0/commands.rs:699-869` are untouched.
- Persistence formats: the project file, `folders.json`, `locations.json` and the lineage files.
- Reader checks: `kernel/src/project/file.rs`.
- `open_project`'s body and signature, so the entry is still kept before the reply is built (:870-877).
- The binding, and the operation class. The architect's N-8 (gate :139): "ADR-006: P3b-2 does not change the reopen's operation class."

**Seams.**
- The binding receives the same `JoinError`. The guard runs on the panicking blocking thread during the unwind, before the task's `JoinHandle` resolves, so the lock is free by the time `skp.open_project_panicked` is replied.
- No `pub` item is added and no interface changes, so no end-to-end test is owed. The gate checks this reading.
- (g)'s K1 relies on the entry being kept before the reply is built. That order is unchanged, and the guard acts only during an unwind out of the reply, which K1 does not cause.

## §2. The change (OPEN-1 (A), recommended)

All of it is in `kernel/src/project/mod.rs`:

1. **A private `Projects::reply_of(&self, o: Opened) -> OpenedProject`.**
   - Its product caller is `open_project_command`'s `Reopen::Opened` arm (:913), which now calls it in place of `opened_of(*o)`.
   - It makes a private guard holding `&self` and the handle, calls `opened_of(o)`, and returns the reply.
2. **The guard's `Drop`.** Only when `std::thread::panicking()`, it:
   - closes the dataset through the host, exactly as the existing `close` closure does (:834-837), dropping the result;
   - then calls `self.release_ended()`.

   This is the shell's own close hand-off order (`commands.rs:142-144`), run inline. No lock is held on entry. `release_ended` takes `saved` before the catalog and the generations (:251-252). Nothing else changes.
3. **`open_project_command`'s doc** (:889-893) gains one sentence: a panic while the `opened` reply is built closes the reopened dataset and frees its lock before the panic leaves the call.
4. **`opened_of`'s doc** (:965-966), carrying the reviewer's note. Draft words, not the human's; the reviewer's clause check applies:

   "The `opened` reply: the workspace in its wire form, whole, as the reader accepted it; the view's state; the check's names; and the two lineage facts, with no text of a lineage file's lines and no rule text: a refusal carries a line number where it has one. It panics if the style does not write again as canonical JSON, or if the check names a word the wire has none for. No file the reader accepts reaches either, and [`Projects::reply_of`] closes the dataset and frees the lock if one fires."

   Clause check:
   - "a line number where it has one": `lineage_refusal_of` (:1049-1059): `OverBound` has an optional line, `Damaged` a line, the other two none.
   - "no rule text": `Damaged { line, .. }` drops it (:1055). This matches SKP-V0 §12.2 (`protocol/skp/SKP-V0.md:1424`).
   - "No file the reader accepts reaches either": §0, Reachability.
5. **Portability.** No `cfg`. `File::unlock` and the in-process second-handle refusal are what W-4's "held" case already relies on, on every CI platform. R3 does not engage.

## §3. Fixtures and predicted outcomes

The in-test fixture is F1, written by `spatial_engine::fixture::write_geoparquet` (dev-dependency with `fixture`, `kernel/Cargo.toml:38`). It is saved and closed as `Rig::saved` does (`kernel/tests/project_reopen_skp.rs:133-142`), under a temp folder named for this test alone and removed first. It is generated per run and not hash-verified (disclosed).

| # | Scenario | Base (P0 commit) | After |
|---|---|---|---|
| S1 | reopen, then `check` set to `Differs { observed: ["not-a-wire-word"], admission: [] }`, then `reply_of` | panics; catalog still holds the handle; lock held | panics at site 3; catalog lacks the handle; no entry; lock free |
| S2 | as S1 with `admission: ["not-a-wire-word"]` | as S1 | panics at site 4; same three facts |
| S3 | as S1 with `workspace.style.fill_opacity = Value::Literal(f64::NAN)` | as S1 | panics at site 1; same three facts |
| S4 | reopen, then `reply_of` unmutated | reply; catalog holds; lock held | same |

## §4. Tests, one mutation each

Placement: `kernel/src/project/mod.rs`'s `#[cfg(test)] mod tests`, so the test can reach the private `reply_of` and `saved`.
- The test defines its own watch arm, a `ChecksOnly` stub of about 8 lines, as `kernel/src/skp.rs:2402-2419` does, because that one is private to `skp`.
- No sleep, no spawned thread, no timeout, no test-only hook in product code.
- The panic is caught with `std::panic::catch_unwind(AssertUnwindSafe(..))`.

**P0, before the fix.** Commit 1 adds the tests and `reply_of` as a plain pass-through to `opened_of`, with no guard. K-D1 fails at assertion (ii) of case S1. The run is recorded with its commit id. Commit 2 adds the guard.

**K-D1** `a_panic_while_the_opened_reply_is_built_frees_the_lock_and_closes_the_dataset` (S1 to S3, in order on one rig; each case reopens, which itself proves the previous case freed the lock). In each case it asserts:
- (i) `catch_unwind` is `Err` and its `String` payload contains the site's own message (:1009, :1014, :972);
- (ii) `host.catalog().get(handle)` is `None`;
- (iii) `saved` holds no entry with that dataset;
- (iv) `store::ProjectLock::try_lock(&root, &project)` is `Ok`, and the probe lock is dropped.

Mutations:
- **M1:** empty the guard's `Drop` body. K-D1 fails at (ii).
- **M3:** call only `release_ended`, without the close. K-D1 fails at (ii).
- **M4:** close only, without `release_ended`. K-D1 fails at (iii).

**K-D2** `a_reply_built_without_a_panic_keeps_the_entry_and_the_lock` (S4). Asserts:
- the reply's `dataset` is the handle;
- the catalog holds it;
- `try_lock` is `Err(LockRefused::Held)`.

Mutation **M2:** drop the `thread::panicking()` condition. K-D2 fails at the catalog assertion.

Each mutation is observed by applying it, running the named test, recording the failing assertion and the commit in a `RECORDED MUTATION:` doc line, and reverting. A `verify-mutation` run is not an observation.

**Site 2 has no test.** No accepted file and no constructed `Opened` reaches it. The guard does not depend on the site, and K-D1 shows that for three sites. No interface is invented for it.

## §5. Predictions, declared unchanged, invalidators, falsification

**Predictions:**
- P0 fails as §4 says.
- K-D1 and K-D2 pass on the fix, and each fails under its mutations as §4 says.
- Every other kernel test passes.

**Declared unchanged:**
- `kernel/tests/project_reopen_skp.rs` W-1 to W-7, W-4's "held" case included;
- `kernel/tests/project_reopen.rs` (K-O26 among them);
- `kernel/tests/project_lock_crash.rs`; `kernel/tests/project_save_skp.rs`;
- `kernel/src/project/mod.rs::tests::each_save_failure_maps_to_its_own_code_with_the_kernels_text`;
- the shell's `openProject.test.ts` S-PANIC row (:92).

**Invalidators:**
- **I1 (stop, to the custodian):** an accepted file reaches a site. It is then reachable and regraded (ADV-2026-11-21-15 item 7).
- **I2 (stop, to the custodian):** the fix needs a refusal, a code or any diff under `protocol/`. That is OPEN-1 (B), full class on the wire, a question.
- **I3 (invalid run):** P0 passes. Recorded as class 2.
- **I4 (stop):** the guard needs a lock held on entry, or a changed lock order.
- **I5 (stop):** a declared-unchanged test fails.
- **I6 (stop):** a `pub` item or test-only hook is needed.

**Falsification:** after such a panic leaves `open_project_command`, the lock is held or the dataset is in the catalog; or a reply built without a panic loses its entry.

## §6. Instruments

Assertions only:
- catalog membership, `saved` membership, `try_lock`'s outcome, and the panic payload;
- `verify-cites`, `verify-quotes`, `verify-test-claims` and `verify-mutation`, each named with the tool's commit (round 15 (c)).

## §7. Declared values and ceilings

- No new constant.
- Size: at most 240 changed lines, insertions plus deletions, over 1 file (`kernel/src/project/mod.rs`). Estimate: about 40 product and doc lines, about 160 test lines.
- Counting: `git diff --numstat <merge-base>...<head> -- . ':!<this form>' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit.
- An overrun is class 8, and this line is never edited to match.

## §8. Block-on-sight

1. Any diff outside `kernel/src/project/mod.rs`, this form, PLAN and records.
2. Any diff to (g)'s five paths: `frontends/shell/src/admission/admitDataset.ts`, `frontends/shell/src/project/openProject.ts`, their two test files, `kernel/tests/project_reopen_skp.rs`.
3. Any change to the wire, SKP-V0, a persistence format, `file.rs`, `store.rs`, the binding, a lockfile, a dependency or a workflow.
4. `open_project`'s body or signature changed; the entry pushed later than :870-877's place.
5. A new `pub` item; a `cfg(test)` branch in product code; a test-only hook.
6. The guard releasing on a path that is not an unwind; a lock held when the guard runs.
7. A sleep, a thread or a timeout in K-D1 or K-D2; a platform ignore.
8. A declared-unchanged test's assertions edited.
9. A record that calls a `verify-mutation` run an observation; a mutation recorded without its commit.
10. A §7 overrun not recorded as class 8, or §7 edited.
11. Record form: a line cite into `governance/DECISIONS-PENDING.md`; a hash at a branch commit; a bare self-line.
12. A merge before the tag without the human's word; a squash or rebase merge.

## §9. Gates

**Architect** checks:
- docs/01's never-block rule: the guard runs on the blocking thread;
- the lock's lifetime documents (`store.rs:221-223`, `mod.rs:133-136`, `mod.rs:558-560`);
- ADR-006; ADR-018 vocabulary;
- the caller rule (`reply_of`'s caller) and §1's seam reading;
- (g)'s K1 reading;
- §8, item by item.

**Reviewer** checks:
- the full diff;
- P0 and M1 to M4 observed again;
- §7 recounted;
- §2 item 4's clause check.

**Suites, green before either gate:**
- `cargo test --locked -p spatial-kernel` on Windows, inside the machine's holds; `cargo clippy`; `cargo fmt --check`;
- the four verify scripts and `verify:plan`; CI's `node --test` scripts suite;
- the branch's CI, read before gating.

**Operator:** none, since no accepted file reaches the change.

After the merge, lead-data writes the owner's-index pointer (`kernel/README.md`, Project save row).

## §10. Amendments (opens empty, append-only; classes 1 to 9)

### Amendment 1 — 2026-11-22 — after the architect's form gate (attempt 1, PASS WITH NOTES): its nine Documentation findings, and the advisor's rulings on OPEN-1 to OPEN-4

Written after the gate's outcome was seen. The words of D-1 to D-9 are the architect's, from its report (`state/consults/gates/2026-11-22-opened-of-panic-sites-free-the-lock-form-gate-architect.md`), copied by the custodian's script, each old text checked to occur once above. The rulings of item 2 are the advisor's, ADV-2026-11-22-40 (`state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-40-node-d-open-1-to-open-4-the-unwind-guard-the-seam-accepted-s-panic-unchanged-for-the-advisors-reason-d-5s-words.md`), under the human's delegation of 2026-11-13, not the human's words. There is no re-read (ADV-2026-11-22-40 item 5).

#### 1. The gate's Documentation findings

Each new text replaces its old text above, read in place.

**D-1** (the architect's place: §0, Callers, third bullet).

Old:

````text
- The 18 direct `open_project` callers (`kernel/tests/project_reopen.rs`, `kernel/tests/project_lock_crash.rs`, and the one in mod.rs) never call `opened_of`.
````

New:

````text
- Of the 18 direct `open_project` calls, the 17 in `kernel/tests/project_reopen.rs` and `kernel/tests/project_lock_crash.rs` never reach `opened_of`; the 18th is `open_project_command`'s own (:905), the one path that does.
````

**D-2** (the architect's place: §1, After the week).

Old:

````text
§21c's bound also requires "no new user-visible behaviour" (:351), and a reopen that is now not refused after such a panic is new behaviour.
````

New:

````text
§21c's size bound is also crossed: §7's estimate, about 200 changed lines, passes its 150 (:350). Its behaviour bound (:351) is not relied on, since no accepted file reaches the change.
````

**D-3** (the architect's place: §1, Unchanged).

Old:

````text
`protocol/skp/src/v0/commands.rs:699-869`
````

New:

````text
`protocol/skp/src/v0/commands.rs:699-920`
````

**D-4** (the architect's place: §1 May not claim; §8 item 6).

Old:

````text
- anything about a panic elsewhere in `open_project`;
````

New:

````text
- anything about a panic elsewhere in `open_project`;
- that the process survives a panic inside the guard's own close: a second panic during the unwind aborts it, and the operating system then frees the lock (`kernel/src/project/store.rs:221-223`);
````

Old:

````text
6. The guard releasing on a path that is not an unwind; a lock held when the guard runs.
````

New:

````text
6. The guard releasing on a path that is not an unwind; a lock held when the guard runs; an `unwrap`, `expect` or `panic!` added on the guard's path.
````

**D-5** (the architect's place: §2 item 4, the doc words and their clause check).

Old:

````text
   "The `opened` reply: the workspace in its wire form, whole, as the reader accepted it; the view's state; the check's names; and the two lineage facts, with no text of a lineage file's lines and no rule text: a refusal carries a line number where it has one. It panics if the style does not write again as canonical JSON, or if the check names a word the wire has none for. No file the reader accepts reaches either, and [`Projects::reply_of`] closes the dataset and frees the lock if one fires."
````

New:

````text
   "The `opened` reply: the workspace in its wire form, whole, as the reader accepted it; the view's state; the check's names; and the two lineage facts, with no text of a lineage file's lines, no rule text and no error text: a refusal carries a line number where it has one. It panics if the style does not write again as canonical JSON, if that JSON does not read back, or if the check names a word the wire has none for. No file the reader accepts reaches any of these, and [`Projects::reply_of`] closes the dataset and frees the lock if one fires."
````

Old:

````text
   - "no rule text": `Damaged { line, .. }` drops it (:1055). This matches SKP-V0 §12.2 (`protocol/skp/SKP-V0.md:1424`).
````

New:

````text
   - "no rule text and no error text": `Damaged { line, .. }` drops the rule (:1055) and `Unreadable { .. }` the operating system's error (:1056). This matches SKP-V0 §12.2 (`protocol/skp/SKP-V0.md:1424`).
````

Old:

````text
   - "No file the reader accepts reaches either": §0, Reachability.
````

New:

````text
   - "No file the reader accepts reaches any of these": §0, Reachability.
````

**D-6** (the architect's place: §2 item 3).

Old:

````text
3. **`open_project_command`'s doc** (:889-893) gains one sentence: a panic while the `opened` reply is built closes the reopened dataset and frees its lock before the panic leaves the call.
````

New:

````text
3. **`open_project_command`'s doc** (:889-893) gains one sentence: a panic while the `opened` reply is built closes the reopened dataset and frees its lock before the panic leaves the call. `release_ended`'s doc (:247-258), which names its callers, gains `reply_of`'s guard among them.
````

**D-7** (the architect's place: §4, K-D1).

Old:

````text
each case reopens, which itself proves the previous case freed the lock
````

New:

````text
each case reopens; since `open_project` runs `release_ended` before it takes the lock (:780), that reopen shows only that the previous case closed the dataset, and (iv) is what shows the lock free
````

**D-8** (the architect's place: §4, the wiring into `open_project_command`).

Old:

````text
Mutation **M2:** drop the `thread::panicking()` condition. K-D2 fails at the catalog assertion.
````

New:

````text
Mutation **M2:** drop the `thread::panicking()` condition. K-D2 fails at the catalog assertion.

Mutation **M5:** the `Reopen::Opened` arm calls `opened_of(*o)` in place of `self.reply_of(*o)`. No test fails, since K-D1 and K-D2 call `reply_of` directly. It is observed as `cargo build --locked -p spatial-kernel --lib` warning that `reply_of` is never used, which the unmutated build does not warn, and recorded with the warning's text and the commit in a `RECORDED MUTATION:` doc line.
````

**D-9** (the architect's place: §8 item 1).

Old:

````text
1. Any diff outside `kernel/src/project/mod.rs`, this form, PLAN and records.
````

New:

````text
1. Any diff outside `kernel/src/project/mod.rs`, this form, `governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.*`, `site/**` and `state/**`, the set §7 excludes from the count.
````

#### 2. OPEN-1 to OPEN-4 (ADV-2026-11-22-40 items 1 to 4)

- OPEN-1: (A), the unwind guard, as §2 has it (item 1).
- OPEN-2: accepted, its product caller proved as D-8 above has it (item 2).
- OPEN-3: S-PANIC's words do not change in this piece (item 3). The reason the draft's note gave is replaced by the advisor's: "the piece proves the release for a panic while the reply is built and claims nothing for any other, so it does not change what the notice withholds".
- OPEN-4: accepted; the doc words are D-5's above (item 4).

#### 3. The class and the order

The class is full, with both gates (ADV-2026-11-22-40 item 6). The build starts when this amendment is on main and a place is free. Before the build, the custodian tells the advisor of D-4, D-7 and D-8 (ADV-2026-11-22-40 item 5): D-4 adds a line to what may not be claimed and a clause to §8 item 6, D-7 changes the reason K-D1 gives, and D-8 adds the mutation M5. The merge request comes after the tag.

Read the last amendment first.

Nothing above is edited.

### Amendment 2 — 2026-11-23 — the closing: section 1's sentence and the build gates' records (ADV-2026-11-23-08 items 1 and 2)

Read by the custodian at main 5624f60fb3116b131e525baea1998841964ddf9a. The words outside the fences are the custodian's and are references only. Each fence is copied by script from the filed gate report its pin names; the pin gives the lines, the commit and the sha256 of those lines with their line ends. The ruling is `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-08-node-d-the-architects-sentence-into-section-1-the-reviewers-reading-in-the-closing-the-deny-attribute-in-idle-time.md`.

#### 1. Section 1 gains this sentence (ADV-2026-11-22-41 item 2; ADV-2026-11-23-08 item 1)

The architect's build gate, its note 1 for the closing amendment, byte for byte, `state/consults/gates/2026-11-23-opened-of-panic-sites-free-the-lock-build-gate-architect.md:127-127` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:a44438c029c4c4ce12156f4cc49845662f840fbf20f966ce838a9761c0c7a27e:

````text
No test shows that the product caller calls `reply_of`: K-D1 and K-D2 call it directly. That `open_project_command`'s `Reopen::Opened` arm calls it is shown by reading the arm and by M5, observed at 378c6cfcd42b21691fe40a438d3fc54f0a4cbb4c: with the arm calling `opened_of(*o)`, `cargo build --locked -p spatial-kernel --lib` warns "method `reply_of` is never used", which the unmutated build does not, and every test of `cargo test --locked -p spatial-kernel` passes.
````

#### 2. The reviewer's records, in the reviewer's words (ADV-2026-11-23-08 item 2)

- Its D3 sentence, the reviewer's reproduction at 2d7ae14b08a92d6fc406ce827e15a36c3bfb92b7, `state/consults/gates/2026-11-22-opened-of-panic-sites-free-the-lock-build-gate-reviewer.md:62-62` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:e06d8f98c8bbb6959931780736447a9fb1bec49f663049aabfce70ab74bd5f7e:

````text
No test fails when the `Reopen::Opened` arm stops calling `reply_of` (M5): that the product caller calls it is shown by reading (`kernel/src/project/mod.rs:917` at 2d7ae14b08a92d6fc406ce827e15a36c3bfb92b7) and by M5's warning under `cargo build --locked -p spatial-kernel --lib`, "method `reply_of` is never used".
````

- Its M5 check: the commit, the command, both warnings of the mutated build, the unmutated build, and the tests under the mutation, `state/consults/gates/2026-11-22-opened-of-panic-sites-free-the-lock-build-gate-reviewer.md:104-110` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:532c54e3ce4ac9902a87f79b7b0448565909ebd030881684da831fd9cf18c0e2:

````text
**4. M5, made at commit 2d7ae14b08a92d6fc406ce827e15a36c3bfb92b7.** Line 917 now calls `opened_of(*o)` (`<S>/dr-m5-diff.txt`).
- `cargo build --locked -p spatial-kernel --lib` exits 0 (`<S>/dr-m5-build.txt`). It gives two warnings:
  - "warning: method `reply_of` is never used" at kernel\src\project\mod.rs:926:8, with "= note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default";
  - "warning: struct `ReplyGuard` is never constructed" at mod.rs:937:8;
  - then "warning: `spatial-kernel` (lib) generated 2 warnings".
- Unmutated, the same build exits 0 with no warning (`<S>/dr-m5-base-build.txt`).
- `cargo test --locked -p spatial-kernel --no-fail-fast` exits 0: 62 result lines, 522 passed, 0 failed, 47 ignored. Every test passed (`<S>/dr-m5-tests.txt`).
````

- Its CI answer, with the files it read, `state/consults/gates/2026-11-22-opened-of-panic-sites-free-the-lock-build-gate-reviewer.md:111-119` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:57db7ade0023840b839ca04d0a3119c3344039c2ee90f0eed8c1b21082858cf1:

````text
- **CI:** no job would fail on the warning. I read these files at the head:
  - `product-ci-rust.yml`, whole: `cargo build --workspace --tests --locked`, `cargo test --workspace --locked`, `-- --list --ignored`. No env, no RUSTFLAGS, no `-D`.
  - `product-ci-shell.yml`, its job: cargo test and two `cargo check` runs on src-tauri, which lint only that crate.
  - `tauri-build.yml`, whole, and `release-artifacts.yml`'s jobs: `npm run tauri build`.
  - `rust-fmt.yml`'s job: fmt only.
  - The two adr-003 spike workflows: spike crate only.
  - `governance-ci.yml`'s env lines: tokens only.
  - The config they load: `.cargo/config.toml` sets only the C++ env. There is no `[lints]` or rustflags in the root, kernel or src-tauri Cargo.toml, and no `#![deny(` or `#[deny(` anywhere in kernel/src.
  - Nothing runs clippy in CI.
````

- D1, the two tests outside M2's set that fail under M2, with their assertions and the commit, `state/consults/gates/2026-11-22-opened-of-panic-sites-free-the-lock-build-gate-reviewer.md:24-32` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:2fd17f57b539a3f939f63205874192f31addfc7a0723ec91e8f34189c72c4857:

````text
**D1 — record. M2 fails two tests outside its set.** The closing amendment must record them.
- Under M2 (lines 944 and 949 deleted), `cargo test --locked -p spatial-kernel --no-fail-fast` exits 101: 519 passed, 3 failed, 47 ignored.
- K-D2 fails at its catalog assertion, "the catalog does not hold the dataset" (mod.rs:1663), as §4 says.
- Also failing, in `kernel/tests/project_reopen_skp.rs` (declared unchanged in §5; its text is unedited):
  - `a_saved_project_reopens_through_the_command_from_its_wire_request`, at :120 "recorded" (skp.unknown_dataset);
  - `each_reopen_refusal_reaches_the_wire_as_its_code_with_no_path_it_was_not_given`, at :361 (skp.project_open_elsewhere answered `opened`).
- Through the command, M2 closes the dataset after a reply that succeeded. The run is `<S>/dr-m2-suite-nff.txt`.
- The worker ran only K-D2. K-D2's `RECORDED MUTATION M2` line is true, but it is not the whole outcome.
- The closing amendment records the two extra tests, their assertions and the commit 2d7ae14b08a92d6fc406ce827e15a36c3bfb92b7.
````

The two sentences name different commits: 378c6cfcd42b21691fe40a438d3fc54f0a4cbb4c, in section 1's sentence, is the worker's observation of M5; 2d7ae14b08a92d6fc406ce827e15a36c3bfb92b7, in D3, is the reviewer's reproduction (ADV-2026-11-23-08 item 2).

#### 3. The architect's notes 2 to 6, by reference

- They stand as the gate wrote them, `state/consults/gates/2026-11-23-opened-of-panic-sites-free-the-lock-build-gate-architect.md:129-133` @ 5624f60fb3116b131e525baea1998841964ddf9a sha256:95f796e25395a833051e174c694c5b4f72d699ad8d41eca4066f3cc90a246d8f.
- Note 5's question is answered by the reviewer's CI answer in item 2.
- Note 2's count is recounted by the reviewer in its narrow read of the deny attribute's commit (ADV-2026-11-23-08 item 3).
- The gates are gate-log rows 855 (the reviewer, PASS WITH NOTES) and 856 (the architect, PASS WITH NOTES).

#### 4. Still to come

- The deny attribute's commit on PR 361, its narrow read and its amendment, in idle time (ADV-2026-11-23-08 items 3 and 4). If they are not done when the merge is due after the tag, the custodian tells the advisor.

Read the last amendment first.

Nothing above is edited.

### Amendment 3 — 2026-11-23 — the deny attribute's narrow read: section 1 gains the reviewer's sentence (ADV-2026-11-23-08 item 3)

Read by the custodian at main 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9. The words outside the fence are the custodian's and are references only. The fence is copied by script from the filed gate report its pin names; each pin gives the lines, the commit and the sha256 of those lines with their line ends. The rulings are `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-08-node-d-the-architects-sentence-into-section-1-the-reviewers-reading-in-the-closing-the-deny-attribute-in-idle-time.md` (item 3) and `state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-14-commit-4a5f886d-as-ruled-section-31-c-grades-no-finding-pr-361s-new-comment-line-the-moves-accepted.md` (item 3, the comment line).

#### 1. Section 1 gains this sentence, after the architect's of Amendment 2 item 1 (ADV-2026-11-23-08 item 3)

The reviewer's sentence from the run part of its narrow read, its line with its label, byte for byte, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:118-118` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:f55ec846f10a8f190a22cf3427981ea5835d85301f5ad88efcdbebdc6f734e2e:

````text
M5 sentence: At 0922c90a38ad91bf7922cf9a6baf0f8ed1344397 with M5 applied, `cargo build --locked -p spatial-kernel --lib` and `cargo build --locked -p spatial-kernel --all-targets` each exit 101 on the `#[deny(dead_code)]` error "method `reply_of` is never used", while `cargo test --locked -p spatial-kernel --lib --no-run`, the unit-test build in which K-D1 and K-D2 still call `reply_of`, exits 0.
````

#### 2. The deny attribute's commits and the narrow read

- On PR 361: 12946382bbe766e686ec245f2ddfd625fdabab6c, the attribute and its comment line; 0922c90a38ad91bf7922cf9a6baf0f8ed1344397, the comment line written again by the worker with nothing built, after the read part's F1.
- The read part, at 12946382bbe766e686ec245f2ddfd625fdabab6c with nothing run: `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-1-reviewer.md`, no gate-log row.
- The run part, at 0922c90a38ad91bf7922cf9a6baf0f8ed1344397: `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md`; its verdict and the head it read, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:5-6` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:1c4c745e00b21ffe3d9ef3331e4a668f93d43049c1c4d8f522af234b2143ea11; gate-log row 860 (the reviewer, PASS WITH NOTES).

#### 3. The architect's verdict, carried forward (ADV-2026-11-23-08 item 3)

- The architect's build gate, gate-log row 856 (PASS WITH NOTES), stands for the head 0922c90a38ad91bf7922cf9a6baf0f8ed1344397. The run part finds nothing of correctness or evidence, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:122-122` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:42755d863cc6da9fb84841c1ef1d1af36507c0f68ba9856a240dc4233029be59.

#### 4. What stays a record of its own commit

- Amendment 1 item 1's M5 entry, which observes M5 as a warning, and the test doc line `RECORDED MUTATION M5` in `kernel/src/project/mod.rs` are records of 378c6cfcd42b21691fe40a438d3fc54f0a4cbb4c, the commit they name. Neither is edited. Item 1's sentence is what the build does at 0922c90a38ad91bf7922cf9a6baf0f8ed1344397. The run part's D1, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:124-124` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:9657e704bc0089b72718f93f827857d1eaf8bf6d827c180ec0467237297b3a4a, and N1, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:125-125` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:d8e90d5cd6eeb1f24104f0721227e933197b70962b8cece8e7c7f41eafcf803a.
- Its N2, `state/consults/gates/2026-11-23-opened-of-panic-deny-attribute-narrow-read-part-2-reviewer.md:126-126` @ 22edbb7c1a7c3ffcd1c4604041824091e6ec02e9 sha256:84a3ea437e98b1d9380c0693e36da90f7c15497d497934e32f4d26ebaf955479, is a note on its own run.

#### 5. Amendment 2 item 4

- What it names, the deny attribute's commit, its narrow read and its amendment, is done by items 1 to 3. PR 361 merges after the tag (ADV-2026-11-23-08 item 4).

Read the last amendment first.

Nothing above is edited.

### Amendment 4 — 2026-11-27 — the merge no longer waits for the tag (ADV-2026-11-27-04 item 4): references only

1. **The rulings.** The human's message of 2026-11-26 approved ADV-2026-11-26-01 (`state/directives/2026-11-26-the-humans-message-adv-2026-11-23-34-and-adv-2026-11-26-01-approved-two-additions-release-v0-2-into-main-once-the-architect-reads-what-assumes-main-two-text-id-lab-facts.md`). Read with ADV-2026-11-27-02 item 1, no merge into main waits for the v0.2 tag. ADV-2026-11-27-04 item 4 asks this form to record it.
2. **What changes, with no line edited:**
   - §8 item 12: a merge before the tag without the human's word is no longer a block. A squash or rebase merge still is.
   - Amendment 3 item 5: PR 361 no longer merges after the tag.
   - The opening Merge line is read the same way (the custodian's reading).
3. **The body** is brought to the head (ADV-2026-11-27-04 item 3). It names the commits through 0922c90a38ad91bf7922cf9a6baf0f8ed1344397, the gates (rows 855, 856 and 860) and the merge-in.
4. **The merge-in and the verdict.**
   - Main 4b9fd558d0437b3249e1bba58334a6d55074c199 was merged in at 5eebf80f75d6be4844ac017bc639f0ad2e018528 (ADV-2026-11-26-15 item 4). Its narrow read passed (`state/consults/gates/2026-11-27-held-prs-preparation-merge-in-narrow-read-reviewer.md`, row 926).
   - The advisor's MERGE verdict for that head, written ahead of the merge, is filed at `state/consults/merge-checks/PR-361-5eebf80f75d6.md`.
5. **The merge.**
   - It waits for the advisor's merge check, the sitting's checkout with its filed start, and the human's app to be closed (ADV-2026-11-27-02 item 1).
   - It also waits for PRs 358, 359 and 360, which come before it in the merge order (ADV-2026-11-27-04 item 6).
   - It does not go into `release/v0.2`.

Read the last amendment first.

Nothing above is edited.

### Amendment 5 — 2026-12-04 — the custodian's: merged; main's runs; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 361 is merged at its head `5eebf80f75d6be4844ac017bc639f0ad2e018528` by the merge commit `246f695235cf614c86b276782649b70f0bec6686`, at 2026-11-29T16:16:31Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-361-5eebf80f75d6.md`.
2. **Main's runs at the merge commit,** read by gh at the filing (2026-12-04T08:54:13Z), each completed success: Exposure scan 46283080317; Governance CI — plan, queue, site 46283080314; Pages — plan, site, deploy 46283080289; Ported notices 46283080346; Product CI — Rust workspace 46283080397; Product CI — shell 46283080350; Rust fmt 46283080391.
3. **The closing records,** by literal paths, as logged in the hold note (date -u): the worktree dpanic on C:, removed at 2026-11-29T20:29:38Z, its branch `cut/opened-of-panic-frees-the-lock` kept; the build output D:/wt-targets/dpanic/debug, removed by 2026-12-01T03:21:55Z; the folder D:/wt-targets/dpanic itself, removed at 2026-12-04T08:52:53Z. Kept: D:/wt-targets/dpanic-target, which holds fixtures (the hold note, 2026-11-30T23:38:57Z); and the data folder D:/wt-data/dpanic, which holds the tests' leftover folders, junctions among them, whose removal goes to the advisor in the daily batch.
4. **The node is done** in PLAN.yaml, with evidence `{pr: 361}` and its done date 2026-11-29, the merge's. These records come five days after the merge: the series at the port came first.

Read the last amendment first.

Nothing above is edited.
