COVTRIAL PROBE LINE: DONE; one line added yes; old hash 07f2bc65, new hash b0500f4a

The ruling copy D:/wt-data/covtrial-1221/adv-2026-12-22-03.md matched its stated size (1989 B) and sha256 (1c45b91b...a7b2e4) before I read it whole. I built nothing, ran nothing and took no hold.

Diff (D:/wt-data/covtrial-1221/logs/t-12-probe-line.diff; diff exit code 1, files differ; 8 lines):
```
--- D:/wt-data/covtrial-1221/logs/t-11-probe-before-line.rs	2026-12-22 14:11:49.458414700 +0100
+++ D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs	2026-12-22 14:11:58.230172000 +0100
@@ -1644,6 +1644,7 @@
         Ok(v) if !v.is_empty() => v,
         _ => return,
     };
+    println!();
     let c = Cell::decode(&raw);
     match c.kind.as_str() {
         "make" => child_make(&c),
```
It shows one added line and nothing else. The line is in `child_cell`, after the `match` on `COVTRIAL_CELL` (whose empty-variable arm returns first, so an ordinary run prints nothing) and just before `let c = Cell::decode(&raw);`. It is indented four spaces and has no comment. The driver's two searches (`run_child`) are not touched.

Hashes and sizes:
- Before the line (the probe, and the copy D:/wt-data/covtrial-1221/logs/t-11-probe-before-line.rs made with `cp -n`, exit 0): `07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6`, 83200 bytes.
- After the line (D:/wt/covtrial-1221/engine/tests/covtrial_probe.rs): `b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326`, 83216 bytes (16 more: the line and its newline). `file` reports ASCII text.

Git (reads only):
```
HEAD d9be1ca76ab973c70daa66c7f5312f914088828f
porcelain: ?? engine/tests/covtrial_probe.rs
```
Porcelain shows only the probe, untracked.

For the reviewer, nothing else of the probe was edited. The line lies in the child test body, before the cell is decoded and so before any timed span (every span opens inside a child cell function the cell dispatch reaches after it). I did not compile the probe, so the line is unbuilt. S.parquet and the rest of the run folder are untouched.

REPORT PATH: state/consults/2026-12-22-covering-value-fault-the-trial-run-probe-line-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (2189 bytes, sha256 1ddf7a205c7a8b5115d508d223b254c68e9b738af6d87fa1b264a01e37812a4b). Its REPORT PATH line gives a name of the tester's own; it is filed under this one. The custodian hashed the changed probe and read the diff: one added line.
