VERDICT: PASS WITH NOTES — cut/version-fields-0-2-0-on-release-v0-2 @ abce3342eed39cf991f9f30487661d2975e30b47: the piece changes exactly six lines, each only `0.1.0` to `0.2.0`; each lock file changes only the app's own entry; every base and head figure matches the form's table; the form's Out-of-scope line holds; the shell's own CI jobs were still running at HEAD when I read them.

Paraphrase throughout, except where a quote is marked verbatim. Gate range BASE...HEAD, with BASE = 1a9fec289866093cc5e2ba505407f0e6c24303db. Every file I wrote is in D:/wt-data/vf-gate-1219/r, numbered r-01 to r-27, and none was overwritten.

## Step 1: the bytes

Script D:/wt-data/vf-gate-1219/r/r-05-step1.sh, run as `timeout 120 bash … | head -c 200000 > r-06-step1.out`, exit 0. It runs these against D:/wt/vf-v02:
- `merge-base BASE HEAD`
- `log BASE..HEAD`
- `diff --numstat BASE...HEAD`
- `diff --name-status BASE...HEAD`
- `diff -U0 BASE...HEAD`
- for each of the five files at BASE and at HEAD, `git show <c>:<f>` piped through `wc -l`, `wc -c`, `sha256sum`, a count of carriage returns and the last byte.

Node script D:/wt-data/vf-gate-1219/r/r-07-compare.mjs, run as `timeout 120 node … > r-08-compare.out`, exit 0. It parses the form's table rows from r-01 and recomputes each figure from `git show`. It compares BASE and HEAD line by line, checks that the changed line numbers are the form's, and checks that each changed line equals its base line with its single `0.1.0` replaced by `0.2.0`. Each pass line is printed from its own comparison.

What it showed:
- The merge base is BASE.
- There is one commit, abce3342, whose parent is BASE. It is signed off, and the DCO check passed.
- numstat: `package-lock.json` 2 added and 2 removed; `package.json`, `Cargo.lock`, `Cargo.toml` and `tauri.conf.json` 1 and 1 each. That is 6 and 6 in all, every file status M, and no file outside `frontends/shell/`.
- r-08: all 10 figure rows PASS (5 files × BASE and HEAD, lines/bytes/sha256 equal to the form's table). Every file has no carriage return and ends with a newline.
- The changed lines are exactly tauri.conf.json [4], Cargo.toml [13] (the line before it is `name = "spatial-ide-shell"`), package.json [4], Cargo.lock [4217] (the line before it is `name = "spatial-ide-shell"`), and package-lock.json [3, 9] (each follows a `"name": "spatial-ide-shell"` line).
- Each of the six lines PASSes the check that `0.1.0` became `0.2.0` and nothing else changed. Line counts are unchanged and no other line differs. Final line: `ALL-PASS`.

## Step 2: the lock files

Script r-09-step2.sh, output in r-10-step2.out, exit 0. It reads, at HEAD:
- Cargo.lock lines 4205–4300
- every `spatial-ide-shell` occurrence
- every `0.1.0` or `0.2.0` version line with its name line
- the path-crate blocks (those with no `source`)
- the header
- the Cargo.toml head and its path dependencies
- package-lock.json lines 1–40, its `spatial-ide-shell` occurrences and its `0.1.0` or `0.2.0` version lines
- the heads of package.json and tauri.conf.json.

**`frontends/shell/src-tauri/Cargo.lock` changes only the `spatial-ide-shell` entry: its `version` line, from `0.1.0` to `0.2.0`, and no other line of the file.**
- The name occurs once in the file, on the entry's own name line. No other `[[package]]` lists it as a dependency, so no dependency list needs a versioned reference.
- It is a path crate: no `source`, no `checksum`. Its version line is therefore the only place cargo records its version.
- The other `0.1.0` entries (`vswhom`, `windows-threading`) and the other path crates (`spatial-data-plane`, `-engine`, `-kernel`, `-renderer`, `-skp`, all `0.0.0`) are unchanged. Their manifests are outside the diff.
- On my reading, the lock file needs no other change for the new `Cargo.toml`.

**`frontends/shell/package-lock.json` changes only the app's own entry: the top-level `version` and `packages[""].version`, each from `0.1.0` to `0.2.0`, and no other line of the file.**
- The name occurs only on the top-level name line and on `packages[""]`'s name line.
- `package.json` has no `workspaces` key, and there is no link entry for the root.
- The root's dependency ranges are unchanged.
- On my reading, the lock file needs no other change for the new `package.json`.

## Step 3: the form's claims

Scripts and outputs:
- r-11-step3.sh → r-12-step3.out, exit 0
- r-13-occ.sh → r-14-occ.out, exit 0
- r-15-readers.sh → r-16-readers.out, exit 0
- r-17-shellci.out and r-18-shellci-on.out: `git show HEAD:.github/workflows/product-ci-shell.yml` filtered by grep and sed, exit 0
- r-26-quotes.mjs → r-27-quotes.out, exit 0

The search: `git grep -c -F '0.1.0' HEAD -- frontends/shell/` with the two lock files excluded, then with `-n`, and the same at BASE. Also a search for version readers: `CARGO_PKG_VERSION`, `package_info`, `getVersion`, `app.version`, `npm_package_version`, and imports of `package.json`.

- **Scope:** holds. 5 files, 6 and 6, the named lines, within budget.
- **Change:** holds. One commit; the merge base is the tip of `origin/release/v0.2` as the checkout sees it (`rev-parse` gives BASE). Only the six lines changed.
- **Tests+mutation:** mostly holds.
  - The shell workflow has no branch filter. Its `pull_request` paths include `frontends/shell/**`, its install step is `npm ci`, and its `cargo test` and `cargo check` steps carry `--locked`.
  - No product code reads the shell's version. No reader turned up under `frontends/shell/`. The one `.version` match in `src-tauri/src/publish.rs` is the viewer build record's `u32` format version, not the crate's.
  - The kernel and engine versions are not touched.
  - The search sentence is incomplete; see D1.
- **Out-of-scope:** true on every clause (§21d), so no block on sight.
  - No ADR, security, wire or guarantee category.
  - No code, test, capability file or command: `git diff` over `capabilities`, `src`, `src-tauri/src`, `docs`, `protocol`, `kernel`, `engine` and `renderer` is empty.
  - No on-screen string: the window title is `Spatial IDE`, and nothing in the window shows the version.
  - The other two `0.1.0` crates in `Cargo.lock` are untouched, no dependency version moved, and nothing changed on main.
- **The form's two verbatim quotes:** each matches its source byte for byte. The first is from draft ADV-2026-12-17-05, item 3. The second is from ADV-2026-12-17-30, item 3.

## Step 4: the CI

`timeout 60 gh pr view 455 --repo <owner>/spatial-ide --json headRefOid,statusCheckRollup`, output in r-19-gh.out, exit 0. It was summarised by a node one-liner into r-20-gh-summary.out, exit 0.

`headRefOid` is abce3342eed39cf991f9f30487661d2975e30b47, which matches HEAD. Checks:

| Check | Workflow | Result |
|---|---|---|
| "every commit is signed off" | DCO sign-off | SUCCESS |
| "no profile path in the range" | Exposure scan | SUCCESS |
| ported-notices | Ported notices | SUCCESS (×2) |
| "cargo fmt --check (workspace and src-tauri)" | Rust fmt | SUCCESS (×2) |
| "typecheck · build · vitest · cargo test" | Product CI — shell | IN_PROGRESS (×2) |
| "tauri build (NSIS, build-only, no signing)" | Product CI — shell | IN_PROGRESS (×2) |

The workflow that carries `npm ci` and `--locked` had not concluded when I read it.

## Step 5: posture

Script r-21-posture.sh → r-22-posture.out, exit 0; r-23-posture2.sh → r-24-posture2.out, exit 0; one `sed` over `publish.rs` → r-25-publish.out, exit 0.

- (a) What docs/09 covers: **changes nothing.** No capability, CSP, command, network, file-access or audit surface is touched; `security.csp` and `capabilities/default.json` are unchanged.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No file outside `frontends/shell/` changes, and nothing in `protocol/` or the kernel.
- (c) What the page may call (the app's commands and the files under `capabilities/`): **changes nothing.** No command and no capability file changes.
- **Integration binaries:** the change reaches none.
  - No other crate depends on `spatial-ide-shell`, and the root workspace's binaries are untouched.
  - The shell's own app binary carries the new version in its file properties and the installer's name, through `tauri_build::build()` and `bundle`. That is the piece's purpose.
  - The shell's own test binary `src-tauri/tests/sole_caller_scan.rs` reads no version.

## Step 6: the three rules

The form's sentence holds. Nothing the window shows, scrolls or moves is changed: no source file, no string and no capability changed, and no code reads the version. The version is visible only in the installer and the program's file properties.

## Findings

**Correctness:** none.

**Evidence:** none blocking. Note N1 below is the one open evidence item.

**Documentation (must be fixed before the merge):**
- **D1.** The form's Tests+mutation line says that, outside the two lock files, `0.1.0` occurs under `frontends/shell/` only in the three fields and in `MANUAL-WALKTHROUGH.md`'s history rows. The `git grep` at BASE (r-12) also finds one line in `frontends/shell/RESIDENCY-DEBT-1B.md`, a history note naming "the v0.1.0 tag". One of the five `MANUAL-WALKTHROUGH.md` lines is in Part N (its N9 row, quoting a KNOWN-LIMITATIONS heading), not a history row. Neither occurrence is a version field, and neither needs to change.
  - The form is on main and append-only, so the fix is to record it in this piece's closing record or the PR body. It is not the human's wording. Exact words: "By the reviewer's search at the head, outside the two lock files `0.1.0` occurs under `frontends/shell/` only in history text: five lines of `MANUAL-WALKTHROUGH.md` (Parts M and N) and one line of `RESIDENCY-DEBT-1B.md`; none is a version field and none is touched."
  - Clause check against r-12 and r-14: five matches in `MANUAL-WALKTHROUGH.md`, in Part M's rows and line context and in Part N's N9; one match in `RESIDENCY-DEBT-1B.md`; no other file; none is a `version` key. At BASE the three fields were the only other matches.

## Notes for the advisor

- **N1.** The merge check should see both `Product CI — shell` jobs (typecheck · build · vitest · cargo test, and tauri build) green at abce3342. Their `npm ci` and `cargo … --locked` steps are the piece's only run. My static reading finds that neither lock file needs another change, but it does not replace that run.
- **N2.** The commit's `Signed-off-by` trailer carries an email address, which the DCO check accepts. File r-06 in my folder contains it, so do not copy r-06 into a record whole.
- **N3.** KNOWN-LIMITATIONS on the branch already names the installer `Spatial IDE_0.2.0_x64-setup.exe`. This piece is what makes that name true (productName plus version).

## Files read

- r-01 to r-04, written by `git show 87e815ea6045e1b8aeb688245e1fc99a3df19dbe:<path>` for the form, ADV-2026-12-17-30, the ADV-2026-12-17-05 draft and the approval, each read whole.
- My own outputs r-06, r-08, r-10, r-12, r-14, r-16, r-17, r-18, r-20, r-22, r-24, r-25 and r-27, plus r-19 by script.
- Through git in D:/wt/vf-v02:
  - the five changed files at BASE and HEAD
  - `.github/workflows/product-ci-shell.yml`
  - `src-tauri/build.rs`, `tauri.conf.json` and the `src-tauri` tree listing
  - a span of `src-tauri/src/publish.rs` (the viewer build-record reader)
  - grep results over `frontends/shell/`, `docs/09_Security_and_Privacy.md`, ADR-019 and ADR-020, `.github/` and the whole repository (for `0.1.0`).
- I did not read the worker's folder D:/wt-data/vf-1219/w.

## Departures from the brief

- I added `--repo <owner>/spatial-ide` to the one gh call, so that gh did not resolve the repository from the current folder (C:/dev/spatial-ide, which is off limits). It was otherwise the call as given, made once.
- I ran `mkdir -p` on my existing, empty folder before the first script. It was a no-op.
- I ran these checks beyond the six steps: the form's two verbatim quotes against their sources (r-26 and r-27), and read-only greps for version readers.

REPORT PATH: state/consults/gates/2026-12-19-version-fields-0-2-0-on-release-v0-2-build-reviewer.md

No call was refused.
