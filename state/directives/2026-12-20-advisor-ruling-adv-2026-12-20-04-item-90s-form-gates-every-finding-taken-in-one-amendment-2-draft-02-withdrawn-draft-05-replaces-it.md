Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-20. On item 90's two form gates, attempt 1 (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): the reviewer's FAIL, the two proposed amendments, and the draft for the human. None of this is the human's words.

Read by me: your two messages; both gate reports as filed on main at 8a2e682c, whole; in the form with Amendment 1, its sections 2.3 to 2.7, 3, 4, 5 and 6 and the merge-order lines of section 11; my ruling ADV-2026-12-19-14, item 4; the template's list of amendment classes, its classes 1 to 6 whole; the first paragraph of the containment form's Amendment 2. In the kernel's `publish-bundle` source: its usage lines, its reading of `--limit` and the query it builds. In the engine's stream source: the end of the statement builder, where the order and the limit are appended, the publish plan's ordering, and the test module's NaN file writer. Not read: the gates' scripts and their outputs; the probes' reports; the containment's T9; anything of DuckDB's own. Nothing was run.

1. **Every finding of both gates is taken.** The reviewer's FAIL rests on E-1 and E-2, and both are right: a new test that no mutation names and that is not declared, and predictions that cannot be read from a test that stops at its first failure. Amendment 2 clears them in its items 3 and 4. The architect's E-1 to E-3 and Doc-1 to Doc-5 are taken in items 1, 2, 3, 7, 8, 9 and 10, its N2 in item 12 and its N3 in item 10. The reviewer's D-1 to D-5 are taken in items 3, 5, 8, 10 and 11.

2. **Amendment 2,** appended at the form's end in a commit of its own, byte for byte from this fence: 27 lines, 5743 bytes, sha256 0278f711feff4e4e1e1d095d29042bfc2a4a45854014321841f85a9d5649b14a. The fence's final newline is part of it, and one empty line stands between Amendment 1's last line and the fence's first:

```text
### Amendment 2

Made after the two form gates, attempt 1, were read, the architect's PASS WITH NOTES and the reviewer's FAIL (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect.md and state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer.md), and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and most of the words are the two gates'; the choice between them, items 6 and 11, and the last clause of item 10 are the advisor's (ADV-2026-12-20-04); none is the human's.

1. §4, engine unit tests, adds U4 `a_cancelled_area_stream_never_returns_its_connection`: the containment's T9 with an area and no filter in place of its filter, on a file giving more than `MAX_QUEUED_BATCHES` + 2 batches in the area; the first batch arrives, the cancel, the terminal `Cancelled`; the next `Admission` lease has another physical id and `disabled_optimizers` reads empty. Main: green (a guard; ADV-2026-12-19-14 item 4's third test, for this setting). Mutation M8: the `Err` arm of `stream_inner`'s producer closure runs `FLOAT_FILTER_RESET` and `release_healthy` when `setting_live` is set; U4 red. §4's third bullet under "Declared without a mutation or a test" is withdrawn.

2. §4, engine unit tests, adds U5 `an_area_setting_that_fails_ends_the_stream_with_its_phase_word`: on a fresh `Admission` lease whose connection has run `SET lock_configuration = true`, `prepare_float_filter` with a `FloatFilter` from `Dataset::float_filter` for an area query with no filter returns `EngineError::Query` whose text begins `area setting: `, and `setting_live` reads false; the lease is then dropped, which discards it. It names no new item, so it compiles on main. Main: red. Mutation M9: case (c)'s SET error carries `FLOAT_FILTER_SETTING_PHASE`; U5 red. If the bundled DuckDB does not refuse the SET after `lock_configuration`, the worker writes no U5 and no M9, records that in the PR body, and §4's first bullet under "Declared without a mutation or a test" stands as Amendment 1 item 1 has it; otherwise that bullet is withdrawn.

3. §4, Mutations. M2 is applied to the text of the constant `AREA_SETTING_SET`, which then holds the containment's two names; its row reads: U1, U2; E3, predicted by D-12. M5's row reads: U3, U2. K3 joins "Declared without a mutation or a test" as a guard: the Whole dataset's statement carries no area comparison, so no mutation inside §2's change reaches its rows.

4. U2 and E4 check every case and every stream and fail once, naming each that differs, as engine/tests/nan_filter_rows.rs's `assert_no_mismatch` does. R2 and R4 record the names; §5's per-case predictions for U2, E4's "red on both", and M3's and M4's streams are read from them.

5. U2 and U3 write their files with the `nan_filter` module's `write_nan_file`; U3's area holds every row.

6. §5 and §6 take the new rows. §5's Predictions gain: U4 is green on both; U5, where it is written, is red on main and green after. R2 runs U4 and U5 with U2 and U3. R4 runs M1 to M9.

7. §6, R3: §5's "every existing test's outcome" covers the Rust tests of frontends/shell/src-tauri, which link the change (§9 (d)); their evidence is the branch's CI run, named by run id in the PR body beside R3.

8. §2.4. Its "For every stream with an area" reads: for every stream with an area under which `AREA_SETTING_SET` runs (§2.3, case (c), and case (d) at step 4). Its list also takes, in engine/src/stream.rs, the doc comments of `prepare_float_filter`, `Dataset::float_filter`, `FloatFilter` and its `setting_live`, and `FLOAT_FILTER_SET` and `FLOAT_FILTER_RESET`, each made true for a statement with an area; comment and doc-comment lines only, read for truth by the build gates. In engine/src/trace.rs each clause is added as new lines and no existing doc line is rewrapped (§7's 12).

9. §5 gains invalidator 8: K3 red, on main or after. Invalidator 2's K2 case and invalidator 8 each stop the build and go to the advisor, who brings them to the human before the merge, since §3, change 2's "before" is what the human is asked to take.

10. §3, change 2. In its first "Before" bullet, "every other feature's stored smallest x (or y) in the file" reads: every other stored smallest x (or y) in the file that is a number. Its "After" holds on the files §1 names; files from other writers are §5's declared gap. Its bullet on `publish-bundle` reads: `publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset; given `--limit` as well, it carries at most that many features, the lowest ids first, in either case, so with `--bbox` a feature this piece leaves out can make room for the next id.

11. §3, change 2's sentence on when the advisor brings the change, and §11's merge order, read with Amendment 1 item 4 and with this item. The form gates' first attempt ran once draft ADV-2026-12-20-02 was filed. That draft is withdrawn, the two gates having marked four of its sentences, and draft ADV-2026-12-20-05, filed as a draft, replaces it. Each form gate's read of this amendment marks each sentence of the new draft as Amendment 1 item 4 has it. The advisor puts the new draft to the human once, when both reads have marked every sentence of it as holding. The merge waits on the human's answer.

12. §6, R6: the harness opens S at the path `FileId::S` names in kernel/tests/first_batch_factorial.rs and uses the extent `ViewId::FarQuarter` gives there, rebuilt in the harness since both are private to that test file; S's size and sha256 are compared with the cost run's S as §6 has it.
```

3. **Where the two gates differed, and my choice.**
   - The cancel test under the area setting (U4) and the test of the area setting's failure (U5) are taken, as the architect proposes. ADV-2026-12-19-14 item 4 asks for a cancel during a statement that carries the setting, and without U5 the new phase word has no test. If the bundled DuckDB does not refuse the SET, item 2 says what follows, and no ruling is needed.
   - M2 is applied to the constant's text, as the reviewer proposes, so that U1 is reached.
   - The amendment claims no class of the template's list, as the containment's Amendment 2 did. Its mutations' failures are recorded by name at R4.
   - Item 10's last clause is mine: with a limit and an area, a feature that is no longer selected leaves its place to the next id. It follows from the order and the limit, which I read.

4. **The reviewer's A-1.** The further Note to ADR-021 is an ADR amendment in the sense of AUTONOMY section 21a, which is one reason this piece carries the full form and both gates at each stage. Its words are the advisor's: the delegation of 2026-11-13 gives the advisor the human's rulings on everything but its item 4, that item does not name ADR texts, and the human's standing instruction to the advisor lists ADR notes among what the advisor rules. The Note of 2026-12-19 was made so. I do not settle a doubt about the delegation itself: a gate that still holds, after this, that the Note needs the human's typed words says so in its report, and the question then goes to the human.

5. **Draft ADV-2026-12-20-02 is withdrawn.** It was never put to the human. Draft ADV-2026-12-20-05 replaces it: `PASTES/ADV-2026-12-20-05.md` in my folder, 2132 bytes, sha256 141d13cb74f25ab37cf3d2dcc59de03db92744935156f8c29d5a041805c099d3. File it as a draft, and mark the filed copy of the withdrawn one as withdrawn, in a note of yours. The four marks are taken so:
   - item 1, the sentence on what the fix does: bound to the files the piece's tests write, in the reviewer's sense, as two sentences;
   - item 1, the sentence on `publish-bundle`: the architect's words, with item 10's last clause;
   - item 4, first sentence: the reviewer's words, with "trial runs" for "probes" and as two sentences;
   - item 4, last sentence: the architect's words.
   An "approved ADV-2026-12-20-02", if one is ever typed, comes to me before anything is done on it.

6. **The order.** Amendment 2's commit, then two reads at that commit, together:
   - the reviewer's form gate, attempt 2, on the form with both amendments, ending in a verdict on the whole form. A step whose attempt-1 result rests on text Amendment 2 does not change may be carried over, and the report names each step carried over;
   - the architect's read of Amendment 2, each item with the form's rows it changes, ending in a verdict line. Its attempt-1 verdict on the rest stands.
   Each marks each sentence of draft ADV-2026-12-20-05 holds, untrue or cannot say, with its words for any sentence marked otherwise. Such a mark comes to me at once. Nothing is built before both reads end PASS or PASS WITH NOTES.

7. **The human.** I put the new draft to the human once, when both reads have marked every sentence of it as holding, and not at night. The piece's merge waits on the answer; an answer other than a plain yes comes to me before anything more is built.

8. **Noted, nothing ordered:** the reviewer's extra local ref in its span check, which is in `release/v0.2`; the architect's N1 on the ceiling for KNOWN-LIMITATIONS, where an overrun is class 8.

Work this ruling orders: Amendment 2's commit; draft ADV-2026-12-20-05 filed as a draft and the withdrawn draft marked; the reviewer's form gate attempt 2 and the architect's read of Amendment 2, each marking the new draft's sentences.
