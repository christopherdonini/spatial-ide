# b2-piece-1c-step-3-recovery-offer: the reviewer's addendum to its narrow read of recover's correction at d59ac680: M-K44L, run once (ADV-2026-12-01-15 item 3)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The step was sent to the reviewer (claude-opus-5-5) after its read, as logged at 2026-12-01T13:22:41Z, and its message was received before 2026-12-01T13:25:12Z (date -u, the hold note). By the facts script, its records, the read's and this step's, run from 2026-12-01T13:04:45Z to 2026-12-01T13:24:43Z, 120 on claude-opus-5-5; its calls: Bash 112, Read 22, SubagentHandback 3; 56 of its calls name the main checkout only as the shell's starting folder. 6086 bytes, sha256 0aeb1cdef3e8c658ba20b27a468b5e688b12f4b4043f21e1cb1caff0e71fe68d. Its words are the reviewer's. Its read is filed at `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-reviewer-narrow-read.md`. This step is no gate verdict and takes no gate-log row; its result is evidence and no proof.*

---

M-K44L (reviewer): K-C44b red at round 1, listing 1; restored sha256 match; porcelain empty

Addendum to the narrow read of cut/b2-piece-1c-step-3-recovery-offer @ d59ac680200dafb23ac1cfdb1288831163ea31a7. Run once, under ADV-2026-12-01-15 item 3 and the form's Amendment 58 item 4, with the records at 33628ca6febb3036fcf785eba158582bdabaf4c4.

**Result:** K-C44b went red under M-K44L at round 1 of 200, listing 1. The mutant was built and tested, and the file is back to HEAD's bytes. This is evidence and no proof. It was not run again.

**Checks before**
- `git -C D:/wt/recov rev-parse HEAD` printed d59ac680200dafb23ac1cfdb1288831163ea31a7.
- `git -C D:/wt/recov status --porcelain` printed nothing.
- `df -m /c /d`: C: 41040 MB free, D: 69442 MB free. Both were above their floors (40960 and 30720), so the step went ahead.
- I made D:/wt-data/recov-nr3-1201/tmp with mkdir -p.

**The mutation**
- It was one Bash command: a quoted heredoc passed through `tee D:/wt-data/recov-nr3-1201/nr-03-mutate.mjs` into `node --input-type=module -`. So the script ran inline from stdin, and tee kept a byte copy of its text.
- Script size 1661 bytes, sha256 8eed8ce88de811bfd1e135bf82de6ed9c52344d8d82b3dca84e52ab02a05a386. Its text, verbatim:

```
// M-K44L: in list_recoverable only, the gate dropped right after the state lock block, before the walk.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
const WT = "D:/wt/recov/";
const FILE = "kernel/src/recovery.rs";
const SAVED = "D:/wt-data/recov-nr3-1201/nr-04-recovery.rs.orig";
const sha = (b) => createHash("sha256").update(b).digest("hex");
const count = (hay, needle) => { let n = 0, i = 0; while ((i = hay.indexOf(needle, i)) !== -1) { n += 1; i += needle.length; } return n; };
const committed = execFileSync("git", ["-C", WT, "show", "HEAD:" + FILE], { maxBuffer: 1 << 26 });
const now = readFileSync(WT + FILE);
if (sha(now) !== sha(committed)) throw new Error("the working file is not the committed file");
if (existsSync(SAVED)) throw new Error(SAVED + " exists: never overwritten");
writeFileSync(SAVED, now);
const edits = [
  ["            (held_names(&state), project)\n        };\n        let mut judged = Vec::new();\n",
   "            (held_names(&state), project)\n        };\n        drop(gate);\n        let mut judged = Vec::new();\n"],
  ["        drop(gate);\n        // Every lock is released", "        // Every lock is released"],
];
let body = now.toString("utf8");
for (const [o, n] of edits) {
  if (count(body, o) !== 1) throw new Error("an Old occurs " + count(body, o) + " times: " + JSON.stringify(o));
  body = body.replace(o, () => n);
}
writeFileSync(WT + FILE, body, "utf8");
console.log("M-K44L: before " + sha(now) + " (saved " + sha(readFileSync(SAVED)) + "), mutant " + sha(readFileSync(WT + FILE)));
```

- Its output (exit 0): the file before was 67633b1c5f0f933a9e180da62b3be7e3f3a54eafd9c8d10b7e6bd65553653c4f, the saved copy has the same hash, and the mutant is 2c1bec601654f5dbca63dbe3532cf978a1d6a26456fc8b50e5deb2a6eb9237d5.
- The saved copy is D:/wt-data/recov-nr3-1201/nr-04-recovery.rs.orig.
- What `git -C D:/wt/recov diff` showed for the mutant, in `kernel/src/recovery.rs` and in `list_recoverable` only:
  - `drop(gate);` was added after the state lock's block `};`, at HEAD's line 568, before `let mut judged`;
  - the `drop(gate);` at HEAD's line 608, before "// Every lock is released", was removed.

**The run**
- One Bash call of the brief's shape, in the background: cd first, then the shared hold, then `cargo test -p spatial-kernel --test recovery two_listings_of_one_run_released_together_each_offer_the_record`, with CARGO_TARGET_DIR=D:/wt-targets/recov and TMP and TEMP set to D:/wt-data/recov-nr3-1201/tmp, then the release.
- Log: D:/wt-data/recov-nr3-1201/nr-05-mk44l-test.log.
- Exit code 101. That is cargo's code for a failed test, not the script's 96 to 99.
- The log shows `Compiling spatial-kernel v0.0.0`, finished in 44.65 s, so the mutant was built before the test ran.

**K-C44b's result: red at round 1 of 200, listing 1.** The log's lines 12 to 15, verbatim:

```
thread 'two_listings_of_one_run_released_together_each_offer_the_record' (52136) panicked at kernel\tests\recovery.rs:1035:13:
assertion `left == right` failed: round 1 of 200, listing 1: the record is offered
  left: Ok(([], false))
 right: Ok((["unsaved-744c6208bef271f715706507de56a9f3"], false))
```

Line 22, verbatim: `test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 27 filtered out; finished in 0.94s`

- **What it shows:** with the gate released before the walk, two listings of one run, released together, met each other's locks on the first round. One of them answered with no record and `more` false.
- K-C44b was not green under this mutant, so ADV-2026-12-01-15 item 3's condition for telling the advisor before the port is not met. It was run once and not started again.

**The restore**
- It was one Bash command, the same tee-into-node shape. Script D:/wt-data/recov-nr3-1201/nr-06-restore.mjs, 900 bytes, sha256 944a7230cceb7929ff08e109f0aebc1ca890965d740ae6ae17a0babd4f63c77a.
- It checks the saved copy against `git show HEAD:kernel/src/recovery.rs` before it writes. It writes the saved bytes back and compares the sha256 again.
- Output (exit 0): restored 67633b1c5f0f933a9e180da62b3be7e3f3a54eafd9c8d10b7e6bd65553653c4f, HEAD 67633b1c5f0f933a9e180da62b3be7e3f3a54eafd9c8d10b7e6bd65553653c4f, MATCH.

**Checks after**
- `git -C D:/wt/recov rev-parse HEAD` printed d59ac680200dafb23ac1cfdb1288831163ea31a7.
- `git -C D:/wt/recov status --porcelain` printed nothing.
- `df -m /c /d`: C: 41040 MB free, D: 69442 MB free, the same as before.
- No git write was made. Nothing was written in D:/wt/recov except the mutant and its restore. The test's TMP folder D:/wt-data/recov-nr3-1201/tmp is left in place.

REPORT PATH: state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-reviewer-narrow-read.md
