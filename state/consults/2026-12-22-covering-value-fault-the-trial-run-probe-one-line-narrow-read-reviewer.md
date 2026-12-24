COVTRIAL LINE READ: PASS; one line added and no other byte yes; before every timed span yes; every child's result and stop found yes; ordinary run unchanged yes; hashes match; probe's new hash b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326; reviewed: detached HEAD @ d9be1ca76ab973c70daa66c7f5312f914088828f plus the untracked probe

Correctness: no finding. Evidence: no finding. Documentation: no finding.

This was a read only: nothing was built or run. In point 3, only the make child has real output behind it; the other kinds are traced in the code.

## Checks

**Hashes,** from r-line-01-hashes.txt (exit 0); all three match the brief:
```
1c45b91b8501aa5bf5dd5bc959a71249f9add17290f733f098063489daa7b2e4 *D:/wt-data/covtrial-1221/adv-2026-12-22-03.md
07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6 *D:/wt-data/covtrial-1221/logs/t-11-probe-before-line.rs
b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
```

**HEAD and porcelain at the start,** from r-line-02-head.txt:
```
d9be1ca76ab973c70daa66c7f5312f914088828f
head exit 0
?? engine/tests/covtrial_probe.rs
status exit 0
```

**HEAD, porcelain and the probe's hash at the end,** from r-line-05-end.txt:
```
d9be1ca76ab973c70daa66c7f5312f914088828f
head exit 0
?? engine/tests/covtrial_probe.rs
status exit 0
b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326 *D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs
sha exit 0
```

## The diff, whole

From r-line-03-diff.txt (diff exit 1, meaning the files differ):
```
1646a1647
>     println!();
```

## The four points

**1. The change.** One line was added, and no other byte of the probe changed. I took that one line (16 bytes with its newline) out of the probe as it is now and compared the rest with the probe as it was. Output of r-line-04-bytes.mjs (exit 0), whole; its last two lines belong to point 3:
```
bytes before 83200 now 83216 inserted 16 at byte 60298
PASS the probe now, less that one line, equals the probe before, byte for byte
sha256 of the probe now less the line 07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6
PASS carriage returns: before false now false
driver's search on the child output as it was: found false
driver's search on the same text with the empty line put in: found true
```
The line stands in `child_cell`, after the `match` on `COVTRIAL_CELL` and directly before `Cell::decode`, as item 2 of the ruling has it.

**2. Before any timed span.** The line lies before every timed span, in the child and in the driver.

In the child, `child_cell` prints the line on the test's own thread before it calls any kind of child:

| Kind | Its spans | Where they start |
|---|---|---|
| `q`, `x` | `drain_ms`, `drain_raw_ms`, `drain_taken_ms`, `read_bytes` | In `run_statement` and `drain_loop`, after the connection and its setting |
| `a` | `read_bytes` only, no clock | In `child_a`, after the setting |
| `r6` | `tile_first_ms`, `tile_total_ms`, `file_drain_ms` | In threads `child_r6` spawns later, after the barrier |
| `p`, `make` | none | no clock and no read count |

In the driver:
- `run_child` takes one clock, `started`, after the spawn. The child's empty line falls inside that clock's life.
- That clock is only compared with the ceiling, to kill a child that runs too long. It is never printed, returned or written to a table, so it is not a measured span.
- `timed_run` and `timed_run_r6` take no clock of their own. Every time they record comes from the child's result line.

**3. It mends the fault.** With the line in place, both searches in `run_child` find their line for every kind of child.
- **The cause, in child.out:** the harness writes `test child_cell ... ` with no newline, so the child's first print joined that line. The empty line now ends it, and the child's next print starts a line of its own.
- **The result line:** `emit` prints the marker, then a tab, then the pairs, in one `println!`. It strips newlines and tabs from the values. It is the first and only normal print of `child_make`, `child_q`, `child_x`, `child_a`, `child_p` and `child_r6`.
- **The stop line:** `stop` prints one whole line starting with its marker. Every `stop` in a child comes after the empty line, including those in `Cell::decode`, in the unknown-kind arm and in `child_r6`'s threads. Each `println!` holds the output lock for its whole line, so two threads cannot mix theirs.
- **Nothing else prints before them:** the engine's own `println!` calls (cancel.rs, predicate.rs) are all inside its `#[cfg(test)]` modules, which are not built into the library this test links.

No child can print its result or its stop by a way the empty line does not reach. A child can still end with neither line, and the driver does not need the markers then:
- A panic or a crash gives a nonzero exit, which is stop 14.
- A child past the ceiling is killed by the driver, which is stop 5.
- An empty `COVTRIAL_CELL` returns silently, but `Cell::encode` never makes one.

**4. An ordinary test run.** With the variable unset or empty, `child_cell` returns before the new line, so it prints nothing and does nothing, as before. The six drivers still print their own "skipped" lines in such a run. That is old behaviour and unchanged.

## Findings

None.

## Seen outside the read

None of these changes the verdict.

**The make step's second run**
- **The first S is not read again.** With `COVTRIAL_FILES` set to files-2, `file_path` resolves only there. The probe lists no folder and has no fixed path to files. The new folder lies under the run folder, so `env_path` accepts it, and `drive_make` creates it. `child_make`'s refusal to overwrite looks only in files-2.
- **STOP.txt is never read by the probe.** `stop` only appends to it. The first stop line stays at its head, so anyone reading that file later must not take it for a new stop.
- **No stale record is left.** The first stop came before `drive_make` wrote make.tsv or files-sha256.tsv, and the out folder holds neither, so both start clean.
- **The probe does not compare the two S files.** Item 4's comparison by hash is the tester's to make.

**Things to settle before step 5**
1. **child.out will be lost.** `run_child` creates D:/wt-data/covtrial-1221/tmp/child.out afresh for each child, so step 5's first child overwrites the output that shows this fault. Of the files I opened, it is the only one holding the first S's printed sha256, though that can be made again from the kept file. If it is wanted as evidence, it must be copied first.
2. **Steps 6 to 10 need files-2 too.** The PREFIX in brief-steps-4-to-11.md still names the old files folder. With it, `check_files_unchanged` would look for BA in the old folder and end with stop 0. That is a loud stop, not a wrong result.
3. **That brief also names the probe's old hash,** 07f2bc65..., for step 4 and step 11, where a difference is a stop.

**A like fault in the driver's own logs**
- Each driver's first print also joins the harness's words. t-09-make.log shows `test drive_make ... /c above floor`.
- The probe reads no driver log, so nothing in it breaks. A person or script searching those logs by line start would miss the first line: the first floor line in make, and the first `PASS sha256` line in the other drivers.
- A driver's stop is still found at a line start, because `stop` also writes the line to stderr and the step's command joins the two.

REPORT PATH: state/consults/2026-12-22-covering-value-fault-the-trial-run-probe-one-line-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one line, by ADV-2026-12-22-03 item 3, whole as it arrived, its lines without the two-space indent the message frame adds (7604 bytes, sha256 62763585dc4199a03bb207935a2f02ad8a90020dcb4c09b4dce1e5553ae631a6). The trial is a consult and not gate evidence (ADV-2026-12-21-14 item 11), so no gate-log row.*
