TESTS FOLDER BUILD: PUBLISHED 975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9; base 6b1e309ccbc23ddcc6b0691da0a276c07fde6490; commits 1; files 1; +69/-37; ceiling held yes; build exit 0; run exit 0, passed 12, failed 0; fmt exit 0; cites exit 0

Commit: 975cdfb2a "test: engine: the wide-decimal tests make their fixtures in a folder per test (engine-wide-decimal-tests-temp-folder-per-test)". Numstat: 69 37 engine/tests/wide_decimal_set_aside.rs (106 total, ceiling 120). Status porcelain empty; ls-remote shows the branch at 975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9.

Change (diff not pasted in full; it is the one commit):
- New `Dir(PathBuf)` guard. `Dir::new(test)` builds `spatial-engine-wide-decimal-{test}-{pid}-{counter}` under `std::env::temp_dir()` (AtomicUsize counter), clears it, creates it. `Drop` removes it, so a panic also removes it.
- `fixture(dir, name)` replaces the shared OnceLock/HashMap. The original `add(...)` writer lines and arguments are untouched, and `add` writes only the requested fixture into the test's own folder. I kept those lines at their original indentation by wrapping them in a block, to hold the line count down.
- Each of the 12 tests got `let dir = Dir::new("<test fn name>");`. Its `fixture(..)` calls became `fixture(&dir, ..)`.
- No assertion changed, and no test was added, removed or renamed. I also edited the module doc comment's "this run's own temp folder" to "the test's own temp folder"; that is a doc-comment edit in the same file.

Steps 4 and 5 (PREFIX as the brief gives it; both ran in a shared hold):
- Build: `cargo test --locked -p spatial-engine --test wide_decimal_set_aside --no-run`, with `timeout 3600`. Exit 0, log w-01-build.log, hold file m-01-hold.txt. Last lines:
```
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8m 04s
  Executable tests\wide_decimal_set_aside.rs (D:/wt-targets/tf-1219\debug\deps\wide_decimal_set_aside-b66191689e258b48.exe)
rc=0
```
- Run: the same command without `--no-run`, with `timeout 1800`. Exit 0, log w-02-run.log, hold file m-02-hold.txt. Summary:
```
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.40s
rc=0
```
- Each hold file has a MACHINE_HOLD line (shared, SpatialIDE, cores 0-15, affinity FFFF) and a MACHINE_RELEASED line.
- Neither log passed 20 MB.
- No `spatial-engine-wide-decimal` folder was left in the test TMP folder after the run.

Step 6 search of the file at the head, `spatial-engine-wide-decimal` and `temp_dir`:
```
64:            "spatial-engine-wide-decimal-{test}-{}-{n}",
67:        let path = std::env::temp_dir().join(name);
```
The fixed folder name appears only inside the per-test folder's name.

Other step 6 checks:
- `cargo +1.100.0 fmt --all --manifest-path D:/wt/tf-1219/Cargo.toml -- --check` exited 0 (w-03-fmt.log).
- `verify-cites.mjs` exited 0: "verify:cites PASS — every rooted (in-tree) path:line reference across 6020 file(s) resolves. (310 loose reference(s) advised above.)" (w-04-cites.log).

Floors: /c and /d were above floor before step 1, after step 5 and at the end.

Departures from the brief:
- I did not run the step 1 format check at B before the change. I ran `cargo fmt` (apply) while editing, and the check at the head exited 0.
- My first two layouts came to 143 and 144 changed lines, over the ceiling, so I redesigned the fixture function before committing. Only the 106-line version was committed.
- I sent one needless no-op `echo` call while the first background call ran. It was harmless.
- I used python3 for nothing. The edits were awk, sed and a shell heredoc.

Off-scope noticed, not done: none.

REPORT PATH: state/consults/gates/2026-12-19-engine-wide-decimal-tests-temp-folder-per-test-build-worker-report.md

No call was refused.
