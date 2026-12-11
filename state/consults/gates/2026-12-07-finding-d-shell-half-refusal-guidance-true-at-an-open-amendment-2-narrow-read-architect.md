# Finding D's shell half, refusal guidance true at an open: the architect's narrow read of Amendment 2 (HOLDS WITH NOTES; D-1 words before the merge)

*Filed by the custodian through a script from the final message of the architect (Opus), asked under ADV-2026-12-07-07 item 3 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-07-finding-d-shell-halfs-amendment-2-the-architects-four-pairs-a-declaration-before-code-and-g3s-commit-as-read.md`). Gate-log row 1037, PASS WITH NOTES, the verdict HOLDS WITH NOTES in its note; by the facts script its first call was at 2026-12-07T03:53:29.687Z and its last at 2026-12-07T03:55:22.030Z, on claude-opus-5-5 alone, its calls Grep 12, Read 20, Glob 6, SubagentHandback 1. Received before 2026-12-07T03:55:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6531 bytes, sha256 0bd2e80e40f150f30ae2ea40ffa55da41bfc9b383a849904632f5c70dcf6a615). Nothing is changed. D-1 is appended as Amendment 3 under ADV-2026-12-07-08 item 4 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-08-finding-d-shell-halfs-red-run-void-for-s-2-and-s-3-one-run-after-the-generator-and-d-1-as-amendment-3.md`).*

---

**Verdict: HOLDS WITH NOTES** (Amendments 1 and 2 together, as the words the code may be built on). Form read on main @ a1d6124ed424b81d298ed6bef244def1d94c0c20 (D:/wt/read-1207a); code read on cut/relink-after-refusal @ 4e422392454b1c1129dddf8401797b3597d759d8 (D:/wt/read-363). I have no git tool, so both ids come from the brief, not from the checkouts.

The code may start. There are no Correctness or Evidence findings. There is one Documentation finding, D-1. It must be fixed before the merge, not before the code.

REPORT PATH: state/consults/gates/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-amendment-2-narrow-read-architect.md

## Per item

1. **Holds.** The label is the one ruling item 2 asks for: "a declaration before code, written before any code and before any outcome on a gate's finding", with no class named. It reads items 1, 2 and 10 of Amendment 1 under that label, "and not as class 3". The added sentence "Amendment 1's heading stands as it landed." repeats the ruling's "Nothing above is edited" and adds no rule. Amendment 1 item 3 keeps class 3, which is correct: it only moves a cite.

2. **Holds.**
   - Old: a Grep of the form shows it once above Amendment 2, inside Amendment 1 item 1. Its other occurrence is Amendment 2's own copy.
   - New: identical to my E-A first New (consult, Findings).
   - True at 4e422392. In `kernel/src/skp.rs`, the fixture `RacingCoverageLossArm::arm` returns `ArmOutcome::Watching`. The test `tests::a_coverage_loss_racing_admission_refuses_with_its_own_code_and_leaves_no_mark` asserts the code, `names().is_empty()`, `st.live.is_empty()`, `st.invalidated.is_empty()` and that no event arrives.
   - "For a `Change`" also holds: in `kernel/tests/source_watch_ordering.rs`, `a_signal_between_arming_and_admission_refuses_the_open` (a `Change` on an injected watching arm) makes no generation assertion. Its doc comment says the no-generation clause "stays unproven here". The form gives that as a paraphrase, not marked verbatim.

3. **Holds, with note D-1.**
   - Old: once above Amendment 2, inside Amendment 1 item 2.
   - New: identical to my E-A second New.
   - In `SkpHost::open_dataset`, the `Watching` arm refuses when `recorded.is_some() || !resolves_unchanged`. On that refusal it re-reads the latch after `drop(watch)`, maps `Some(signal) => engine_error_of_pre_admission_signal(signal)`, and maps `None` to `EngineError::SourceCoverageLost` with its own placeholder detail. K15's `RacingCoverageLossWatch` delivers `CoverageLost` from `Drop` while the latch is still `PreAdmission`, and the test asserts `engine.source_coverage_lost`.
   - D-1: read literally, "with no signal recorded it refuses" would also cover the admitting path, where no signal is recorded and `resolves_unchanged` is true. That is my own wording from the Amendment 1 read.

4. **Holds.**
   - Old: once above Amendment 2, inside Amendment 1 item 11.
   - New: identical to my F-2 New.
   - All three paths exist at 4e422392 (Glob): `frontends/shell/src/console/recorder.ts`, `frontends/shell/src/testUtils/terminalShapes.ts` and `kernel/tests/typed_terminal_codes.rs`.
   - Read in place inside Amendment 1 item 11, "this amendment", "item 4" and "item 6" name Amendment 1 and its items. Amendment 1 item 4 adds the last two files, and Amendment 1 item 6 names `consoleRecorder`. 24 + 3 = 27.

5. **Holds.**
   - Old: once above Amendment 2, inside Amendment 1 item 11.
   - New: identical to my F-3 New.
   - All nine named paths exist on main at a1d6124e (Glob): three under `state/consults/`, four under `state/directives/` and two under `state/drafts/`. None exists in the branch checkout at 4e422392 (Glob over the same patterns finds no files).

6. **Holds.** It carries ruling item 3: the architect reads the four pairs alone, before code; row 1036's FAIL cannot stand when the code starts; if the read holds, the code starts on PR 363's branch at once. Its last clause, that the stop "runs at the build's start", adds no rule. It restates Amendment 1 item 11's "when the code is built on PR 363's branch as it then stands". In item 6, "items 4 and 5" are Amendment 2's own.

**The intro's sentence of reading** ("In item 4's New, the words this amendment, item 4 and item 6 name Amendment 1 and its items, as the architect wrote them of it."): **true** (see item 4). The intro's other claims hold too: each Old stands once above Amendment 2, and the Amendment 1 item each pair names (1, 2, 11, 11) is the one it stands in (Grep with `-o`).

## Findings

**D-1 (Documentation; must fix before the merge, not before the code; my own wording, not the human's, so the worker applies it with no re-gate and the PR body lists it).** Append it as an amendment item that reads in place of the words in Amendment 2 item 3's New.
- Old «and with no signal recorded it refuses as» (checked: once in the form as it now stands, Grep count 1)
- New «and when it refuses with no signal recorded after the watch is dropped, it refuses as»
- Clause check against `kernel/src/skp.rs`, `SkpHost::open_dataset`, `Watching` arm:
  - "when it refuses": the branch `if recorded.is_some() || !resolves_unchanged`.
  - "no signal recorded after the watch is dropped": the latch is re-read after `drop(watch)` and `recorded` is `None`.
  - "refuses as `engine.source_coverage_lost` with a detail of its own": `None => EngineError::SourceCoverageLost { detail: "[P6 placeholder] a notification arrived for this source before admission, but its kind could not be recovered after disarming" }` (the detail paraphrased from a continued string literal).
  - No operator can see this case in the shipped app. It is kernel prose in §0.

## Posture

Beyond its own words, Amendment 2 changes no test, mutation, prediction or budget row, and no file of the piece. Item 4 widens the list of files the stop compares, not the files the piece changes, so the piece still changes 5 files.
- **docs/09:** changes nothing.
- **ADR-019 and ADR-020:** changes nothing.
- **Page calls:** changes nothing.

Files read:
- On main: the form (§0 item 1, Amendment 1 whole, Amendment 2 whole), the ADV-2026-12-07-07 ruling (whole), and my Amendment 1 narrow read (whole).
- On the branch: `kernel/src/skp.rs` (`engine_error_of_pre_admission_signal`, both arms of `SkpHost::open_dataset`, `RacingCoverageLossWatch`/`RacingCoverageLossArm`, K15); `kernel/tests/source_watch_ordering.rs` (K6, the GS helper, GS1 and GS2); Globs for the three F-2 paths and the nine F-3 paths.

No call was refused.
