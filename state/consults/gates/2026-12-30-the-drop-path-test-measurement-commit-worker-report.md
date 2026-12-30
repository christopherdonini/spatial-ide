THE DROP PATH TEST, THE MEASUREMENT at a49f1bd7a on 18c3125f0: passes yes; alone 2 before-change, 0 across-change, 98 between, 0 after-drop, misses 0; busy 3 before-change, 0 across-change, 95 between, 2 after-drop, misses 2; the instrument shows both orders yes; lines 150 of 150.
REPORT PATH: state/consults/gates/2026-12-30-the-drop-path-test-measurement-commit-worker-report.md

File: D:\wt\mc-build-1226\kernel\tests\drop_path_order_measure.rs, one test, committed, not published. fmt check exit 0. Worktree clean after the commit.

Step 3, printed:
DROP-PATH-MEASURE os=windows series=alone repeats=100 before-change:event=2,none=0 across-change:event=0,none=0 between:event=98,none=0 after-drop:event=0,none=0 change-to-check-end-ms:min=-1.739,max=7.312 start-to-change-ms:max=12.522
DROP-PATH-MEASURE-MISS os=windows series=busy repeat=77 class=after-drop change=6.952 drop=512.155 check-begin=733.255 check-end=736.562
DROP-PATH-MEASURE-MISS os=windows series=busy repeat=78 class=after-drop change=3.752 drop=504.467 check-begin=631.185 check-end=632.503
DROP-PATH-MEASURE os=windows series=busy repeats=100 before-change:event=3,none=0 across-change:event=0,none=0 between:event=95,none=0 after-drop:event=0,none=2 change-to-check-end-ms:min=-65.961,max=729.610 start-to-change-ms:max=78.568
Compiler line: 363 of `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`, no `None`.

Step 4. sha256 before and after each restore: 146acc08e83fd217ab052f0b7f56ab465e2fa50d2fc11a4c97acb52f4e0fcc54 (also the committed file).
(i) removed `std::thread::sleep(Duration::from_millis(500));`. Changed sha256 30906e0d23f8. Test passed.
DROP-PATH-MEASURE os=windows series=alone repeats=100 before-change:event=0,none=0 across-change:event=0,none=0 between:event=0,none=0 after-drop:event=0,none=100 change-to-check-end-ms:min=4.918,max=30.394 start-to-change-ms:max=4.653
DROP-PATH-MEASURE os=windows series=busy repeats=100 before-change:event=5,none=0 across-change:event=0,none=0 between:event=0,none=0 after-drop:event=0,none=95 change-to-check-end-ms:min=-79.903,max=1285.966 start-to-change-ms:max=204.105
195 MISS lines, all after-drop. First:
DROP-PATH-MEASURE-MISS os=windows series=alone repeat=0 class=after-drop change=2.798 drop=2.800 check-begin=9.910 check-end=10.988
(ii) that same sleep line moved from below the change of the file (and its mark) to above it. Changed sha256 2938e7333ba3. Test passed.
DROP-PATH-MEASURE os=windows series=alone repeats=100 before-change:event=0,none=100 across-change:event=0,none=0 between:event=0,none=0 after-drop:event=0,none=0 change-to-check-end-ms:min=-523.248,max=-275.246 start-to-change-ms:max=538.715
DROP-PATH-MEASURE os=windows series=busy repeats=100 before-change:event=0,none=94 across-change:event=0,none=0 between:event=0,none=0 after-drop:event=0,none=6 change-to-check-end-ms:min=-588.918,max=422.928 start-to-change-ms:max=674.423
200 MISS lines. Samples:
DROP-PATH-MEASURE-MISS os=windows series=alone repeat=0 class=before-change change=519.720 drop=519.724 check-begin=32.968 check-end=34.024
DROP-PATH-MEASURE-MISS os=windows series=busy repeat=16 class=after-drop change=561.091 drop=561.095 check-begin=868.828 check-end=870.066

**Step 4 (ii) is not wholly as expected:** no repeat had an event, but under load 6 are after-drop, not before-change. In the sample the check began over 300 ms after the change, so the class fits its stamps.

For reading the macOS lines:
- The change mark is put after the change returns, and the new file time can be on disk before it. So a `before-change` repeat can have an event (seen above). Only one with no event shows order A.
- `post_check_end` is stamped before the producer records the change (engine/src/stream.rs). A `between` miss whose check-end is right at the drop could be that gap rather than a lost end. The test still fails on it, as ruled. Not seen here.
- On this laptop under load, order B happened with the half second in place. This says nothing yet about macOS.

Busy threads: `write_geoparquet` and `std::fs::remove_file` in a loop. By reading, that path is `CancelToken::new` and `is_cancelled`, the parquet writer and the polygon encoder; engine/src/fixture.rs and engine/src/wkb.rs hold no "trace". The mark in engine/src/cancel.rs is inside `cancel()`, which is not called.

Test time, as the harness printed it: step 3 133.73s; (i) 235.04s; (ii) 358.37s. Step 3 build 10m 55s.
Holds, 2026-12-30: step 3 from 19:01:08Z to 19:14:21Z; step 4 from 19:22:04Z to 19:32:51Z. Both waited their turn, both released, floors held.

Departures:
1. Brief against form: the form has the worker publish the branch, the brief says not to. I did not publish.
2. The trace starts before the mint (`viewport_query`), which is also before `create`: the producer is spawned at the mint. So start-to-change includes the mint.
3. 150 lines, not about 110. The first draft was 169; I tightened it before any build. rustfmt is not switched off anywhere.
4. A busy thread that panics also fails the test (the thread scope passes it on). None did.
5. The file was untracked at step 4, so it was restored from a saved copy, not by `git checkout`.
6. The compiler line is not in cargo's plain output; I appended it to the step 3 log from the DuckDB build script's output in my build folder.
7. The commit also carries the `Claude-Session` line, as recent commits do.

Not done: commit 2; publishing; any run of `session_end_event` or the workspace; clippy; verify-cites. Logs and scripts are in D:\wt-data\dp-build-1230.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
