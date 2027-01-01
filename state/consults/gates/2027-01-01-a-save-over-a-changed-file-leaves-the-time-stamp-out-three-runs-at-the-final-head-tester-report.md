A SAVE OVER A CHANGED FILE at ddbb5999999854e0efcc38276d10f01cb4c4c56b: E-UNANSWERED PASS as it stands; under K1 RED at its own check; clippy exit 0, 0 findings in this piece's lines; windows lost none.

Logs are in D:/wt-data/ed-build-0101/runs83/logs: h3-hold.log, reopenA.log, reopenB.log, clippy.log. Times are from `date -u`, 2027-01-01.

**Run A, green:** `node e2e/reopen.mjs`, start 18:42:03Z, end 18:44:39Z, exit 0.
PASS: R1 (5225ms), R2 (9193ms), R3 (103ms), R4 (29ms), R5 (6693ms), R6 (4288ms), R7 (62ms), R8 (6867ms), R9 (11944ms), R10 (14169ms), E-CHANGED (14467ms), E-REFUSED (16184ms).
`[E-UNANSWERED] PASS (53540ms): the line stood over the changed copy; a save before an answer left modified_ns not-reported; it stood again; the button's filter and match steps were ok and it went; after that save, no notice`

**Audit log and Console rows of A:** I cannot give them.
- audit/ holds no file after the three launches, though SPATIAL_IDE_AUDIT_LOG was set for each. I infer the suite takes no audited action.
- The saved ledger (out/reopenA-console-ledger.json) is the webview's browser console and holds no record_step text. The suite reads the Console panel from the page and does not print the rows.
- What stands for them is the step's PASS. It passes only with the filter.apply and match style.set record_step rows at ok, after the first filter and colour and again after the button, and with modified_ns not-reported and the other observed members equal.
- Each ledger (A and B) has one console error, a failed resource load with 404.

**Run B, red under K1:** same command, its own launch, start 18:44:51Z, end 18:49:55Z, exit 1.
PASS: R1 (5274ms), R2 (9086ms), R3 (91ms), R4 (38ms), R5 (6211ms), R6 (4294ms), R7 (55ms), R8 (7129ms), R9 (13430ms), R10 (15580ms), E-CHANGED (16195ms), E-REFUSED (15904ms). The statuses are as in A; the row counts inside the notes differ somewhat.
Failing line, whole (the Summary repeats its text):
`[E-UNANSWERED] FAIL (23451ms): E-UNANSWERED: observed reads {"byte_size":409872,"modified_ns":"1786639885057000000","footer_length":4191,"footer_sha256":"e2e2fba53767a23e745d87c43a6dc9649341f66f97e99ea2584443209b35a589"} after that save, {"byte_size":409872,"modified_ns":"1786639825057995700","footer_length":4191,"footer_sha256":"e2e2fba53767a23e745d87c43a6dc9649341f66f97e99ea2584443209b35a589"} before`
This is the step's own check on `observed` after the save before an answer: that save wrote the moved copy's time.

**The change** (facts/k1.diff; numstat 1 and 1, in kernel/src/project/mod.rs only), applied 18:44:49Z:
```
-        if self.recorder.leaves_time_out(name, filter, colours) {
+        if false && self.recorder.leaves_time_out(name, filter, colours) {
```
**It is out again:** checkout exit 0 at 18:50:04Z, then head as ordered and status empty. The same at 18:52:14Z.

**Run C, clippy:** `cargo clippy --locked -p spatial-kernel -p spatial-engine --all-targets` from the checkout's root, 18:50:04Z to 18:51:27Z, exit 0, no errors, 16 distinct warnings.
- Kernel: skp.rs 2, lib.rs 2, permission/boundary.rs 1, publish/mod.rs 1, bin/publish-bundle.rs 1, tests/session_end_drop_path.rs 1, tests/partitioned_refusal_offers_no_declaration.rs 1.
- Engine: app_dirs.rs 1, dataset.rs 1, tests/nan_filter_cost.rs 2, tests/lod_tier_builder.rs 1.
- Renderer (linted as a dependency): canonical.rs 1, style.rs 1.
- **In this piece's lines: none.** No finding lies in any file the piece changed. Its Rust files are engine/src/descriptor.rs, kernel/src/dataset_ref.rs, kernel/src/project/mod.rs, kernel/src/session_history.rs and kernel/tests/project_reopen.rs (compared with facts/piece-U0.diff).

**The build**
- `npm run build` exit 0, 18:34:09Z to 18:35:15Z.
- Warm-up, 18:35:16Z to 18:39:37Z, exit 0: program time 07:51:46.988Z before, 18:39:21.979Z after, inside the warm-up. Its list names spatial-engine, spatial-ide-shell and spatial-kernel, not libduckdb-sys.
- Run A: 18:39:21.979Z before and after. No second compile this time; its list holds three .d files and no crate.
- Run B: 18:39:21.979Z before, 18:47:44.180Z after. Its list names spatial-ide-shell and spatial-kernel.
- Clippy left the program at 18:47:44.180Z. Its list names 164 crates (facts/clippy-written.txt), among them duckdb, libduckdb-sys, spatial-data-plane, spatial-engine, spatial-kernel, spatial-renderer and spatial-skp. The libduckdb-sys outputs show CXX as Some(clang-cl) only.

**Hold** h3, 18:34:08Z to 18:51:33Z, released (exit 0). The floor held at each reading, the last of the hold included.

**Windows:** the warm-up printed "the window stayed: true". The suite prints no such line for A or B, and neither log reports a closed page or browser. Each launch ended its own app; my script found nothing to end.

**Left:** nothing running (no shell process, 9223 and 5180 free). **The program in D:/wt-targets/ed-b-0101 was built under K1. I did not rebuild it, as no rebuild was ordered; do not use it as it stands.**

**Departures:** the 12 passing steps are given by status and time only, to fit the length; their whole lines are in the logs. The audit and Console rows are missing, as above. Nothing else.

**What this does not show:** one run of each, on one machine, on the dev build. Save and open went through the e2e hooks, not the file picker. K1 is the only change tried. Clippy did not cover the shell's crate. Nothing can be said of panic lines, as each copy of app.log is 0 bytes. I did not look again at where the button sits. I looked at no place beyond the order.

**Tester role:** observed model claude-sonnet-5-6, variant tester-high, no model override observed. One context handoff: my context was compacted after I first read this order and before any of it ran; I read the order whole again before the hold. Harness: (1) save and open use the test hooks, the rest the app's window; (2) each result above points to a log; (3) I wrote no results file; (4) E-UNANSWERED reached its assertion in both runs, passing in A and failing in B. No performance measurement was made.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-three-runs-at-the-final-head-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
