*Filed by the custodian: the architect's consult on the human's item 5 of the message filed at `state/directives/2026-11-29-the-humans-message-room-on-drive-d-sizes-rebuildable-output-removed-to-60-gb-free-a-30-gb-floor-a-consult-on-one-shared-build-folder.md` (whether all worktrees can share one build folder for their dependencies). No change is made by it, and it rules nothing. The architect (claude-opus-5-5) was dispatched before 2026-11-29T14:16:27Z (date -u, taken after the dispatch). By the facts script its records run from 2026-11-29T14:16:19.049Z to 2026-11-29T14:23:41.115Z, every one on claude-opus-5-5; it made 10 Glob calls, 48 Grep calls, 60 Read calls and its hand-back, and none of its calls names the main checkout. It read the detached read checkout D:/wt/read-1129c at main 6718d6d5594c8a626e3bc93c09acd4423a40e036: its `path:line` cites are at that commit. Its hand-back is below as received, with the harness indent removed: 17921 bytes, sha256 28cd7bcd88281dd593c3611c05dc544441c718d79a6f0777c7a881086c920af6. Its words are the architect's. Its sizes M2 are the custodian's sums of every file, a hard-linked file counted twice.*

---

main (detached read checkout D:/wt/read-1129c) @ 6718d6d5594c8a626e3bc93c09acd4423a40e036. Verdict: none. This is a consult with no diff, and it rules nothing.

**Answer.** Not safely as one shared CARGO_TARGET_DIR. The records show three times that a shared target serves stale path-crate builds. Cargo also serialises builds on one target, and two worktrees' binaries would overwrite each other. A "dependencies only" target is not a mechanism I found in the repository or in the libduckdb-sys build script. A prebuilt library is reachable only by turning off `bundled`, and that touches ADR-021, ADR-030 and the human's build-of-record sentence. The two routes that keep per-worktree targets are a read-only seed of the warm DuckDB unit (there is a recorded precedent) and a compiler cache. They save build time; only a hard-linked seed saves disk. Even fully shared, DuckDB still compiles at least twice, because the root lockfile and the shell's lockfile resolve different `cc` versions.

---

### 1. What it would save (arithmetic)

**Inputs that are measured** (from records, or from your facts):
- **M1. One DuckDB build-script unit is 5.0 GB.** A reviewer copied it between two targets, and the unit had the same hash in both (`state/consults/gates/2026-10-20-publish-approval-ttl-ten-minutes-gate1-reviewer.md:112`).
  - A conflicting record: `cargo clean -p libduckdb-sys` reported 52.8 MiB removed (`state/consults/2026-10-27-admitted-integer-overflow-silent-wraparound-p0-second-run-tester-high-report.md:83`). I cannot reconcile the two; I use the 5.0 GB figure.
- **M2. Your per-worktree target sizes:** 24612 + 21659 + 20385 + 14097 + 13882 + 13830 = 108,465 MB. Hard links are counted twice.
  - My reasoning: cargo copies final binaries out of `deps/` by hard link, so these sums overstate real use.
- **M3. Recorded DuckDB build durations on this machine, at 8 jobs.** These are cargo's own lines or worker estimates, not docs/08 measurements:
  - 10m01s (`state/consults/gates/2026-10-28-stream-fetch-overflow-fixed-detail-gate1-reviewer.md:100`)
  - about 11 min (the 2026-10-20 gate report, line 111)
  - about 18 min (`state/consults/2026-10-07-geometry-lines-cut-worker-report-1.md:102`)
  - about 19 min (`state/consults/2026-10-14-b2-piece-1b-recording-stage-2-worker-report.md:63`)
  - 23m27s for the shell workspace (`state/consults/2026-10-28-admitted-integer-overflow-silent-wraparound-correction-round-1-worker-report.md:27`)
  - 34m50s (`state/consults/gates/2026-10-28-corpus-line-files-gate1-reviewer.md:97`)
- **M4. CI:** 41 min cold against 5m08s and 6m54s with the cache (`.github/workflows/product-ci-rust.yml:109-113`). Those are runner figures, not this machine's.
- **M5. Drive D:** 476,923 MB in total and a 30 GB floor (your facts).

**Estimates** (mine, labelled):
- **E1. Build-bearing worktrees on D:** about 10. `state/CUT-STATE.md:4` lists sit-v02, idr, m5a, casefold, a2save, reload, recov, keys, textid and scale.
- **E2. DuckDB units per target:** at least 1. There are more where a `-p`, check or release build ran: one feature-set difference already forced a rebuild (`2026-10-07…-report-1.md:98,102`).
- **E3. Distinct DuckDB units if everything were shared:** at least 2, one per lockfile.
  - The root lockfile has `cc` 1.4.0 and `find-msvc-tools` 0.1.9 (`Cargo.lock:367-368`, `:637-638`). The shell's has `cc` 1.4.2 and 0.1.10 (`frontends/shell/src-tauri/Cargo.lock:706-707`, `:1400-1401`).
  - The profiles also differ. The root sets `debug = false` for every dependency (`Cargo.toml:63-64`); the shell sets it for libduckdb-sys only (`frontends/shell/src-tauri/Cargo.toml:105-107`).
  - My reasoning: either difference changes the build-script unit's hash.

**Disk:**
- For the six targets in M2, with at least one unit each: at least 6 × 5,000 MB = 30,000 MB of DuckDB units. Shared, that would be 2–3 units, 10,000–15,000 MB. **Saving: about 15,000–20,000 MB of 108,465 MB (14–18 %).**
- Across all of E1, with an average of 1.5 units per target: about 15 × 5,000 = 75,000 MB against 10,000–15,000 MB. **Saving: about 60,000–65,000 MB (estimate).**
- Other registry dependencies (arrow, parquet, geo, tauri and the rest): **not measured.** My guess is a few GB per target.
- Path crates and test executables are not saved by any option; they stay per worktree. My estimate is that each test executable statically links DuckDB, so this part stays large.

**Time:**
- About 10–35 min of an 8-job build per new worktree and per unit (M3), so about 20–60 min per piece that builds both the workspace and the shell (estimate).
- How many cold builds happen per week is not in what I read.

### 2. What it would break

- **Fixtures and evidence (mostly unaffected).**
  - Tests write to the checkout's own `target/` through `CARGO_MANIFEST_DIR/../target/...`, not through CARGO_TARGET_DIR. Examples: `kernel/tests/end_to_end.rs:38`, `kernel/tests/session_generation.rs:347`, `kernel/tests/slice_budgets.rs:407`, `:497-498`. My grep found 61 test files naming `target/fixtures` or `target/slice-evidence`.
  - So moving cargo's output does not move fixtures.
  - Exception 1: on Windows, `engine/tests/common/mod.rs:26-27` reads the main checkout's absolute path. That is already shared today.
  - Exception 2: `CARGO_TARGET_TMPDIR` does live under the cargo target (`engine/tests/common/mod.rs:134`; `kernel/tests/no_generation_in_persisted_artifacts.rs:424-425`). Both use per-process-id folders, and the engine's has a lock and a sweep (`mod.rs:124-127`, `:138`). My estimate is that the risk is low (process-id reuse only).
  - The real fixture hazard is the one already recorded: a worktree `target/` mixes data with build output (`governance/AI_DEVELOPMENT.md:161-174`). Removals under the floor must stay surgical.
- **Two builds at once.**
  - Cargo holds a build-directory lock, and a second build waits on it, as recorded at `2026-10-14…-report.md:63`. A shared target therefore turns two slots into one queue inside cargo.
  - The waiting call still holds its machine hold and runs down its timeout. A call killed during the DuckDB build script discards that build (`state/consults/2026-10-21-bundle-redaction-scan-not-in-product-publish-o0-worker-report.md:17`); on a shared target, it discards it for everyone.
  - Final artefacts collide. A path crate's test executable had the same name across two exports (`state/consults/gates/2026-11-22-cancel-requested-stamp-order-g1-reviewer.md:13`). The shell executable resolves to `$CARGO_TARGET_DIR/debug/spatial-ide-shell.exe` (`frontends/shell/e2e/lib.mjs:325`).
  - My reasoning: worktree B's build overwrites A's binaries, or its link fails while A's app is running, and an e2e run can launch another worktree's build. Proving ownership by the executable's path (`governance/AI_DEVELOPMENT.md:190`) stops distinguishing the two.
- **The machine queue.**
  - Holds are per command (`state/directives/2026-10-06-machine-script-adopted.md:14-15`). Nothing in the repository gives the script a notion of a target lock; the script itself is outside the repository and I did not read it.
  - With a shared target, two granted shared holds would serialise inside cargo, so the holds would no longer describe what is running.
  - A timed or exclusive run (`governance/AI_DEVELOPMENT.md:636-643`) needs its binaries in "a directory nothing else writes to" (paraphrase of `kernel/scripts/pin-tree.mjs:24-34`). A shared target cannot give that.
- **Stale path-crate artefacts.** Recorded three times:
  - `kernel/scripts/pin-tree.mjs:17-24` (2026-08-05)
  - `state/consults/2026-10-25-session-generation-t1-t3-reobservation-build-worker-report.md:27`
  - `state/consults/gates/2026-11-22-cancel-requested-stamp-order-g1-reviewer.md:13`
  - **Mechanism (my reasoning; cargo's source not read):** a path crate's unit hash does not depend on the checkout's absolute path, and freshness is decided by source mtimes. A worktree whose files are older than another worktree's last build of the same unit is served that build.
  - This conflicts with `governance/AI_DEVELOPMENT.md:201-202`, which treats a worktree path as a new package id. The three incidents support my reading; neither reading is proven here.
  - Mutation observations need their own targets: `governance/forms/engine/ADMITTED-INTEGER-OVERFLOW-SILENT-WRAPAROUND-PREREGISTRATION.md:238`, and `state/consults/gates/2026-10-25-session-generation-t1-t3-reobservation-gate1-architect.md:56`.
- **Rebuild thrash from tracked environment variables.**
  - A variable the build script tracks, if it differs between callers, re-runs the DuckDB build in place. The form names `CC_ENABLE_DEBUG_OUTPUT` (`…PREREGISTRATION.md:267`) and the alternating-rebuild risk (`:286`).
  - The libduckdb-sys build script tracks `duckdb.tar.gz` and `DEBUG` (`build_bundled_cc.rs:99`, `:127-133`).
  - Sharing a target multiplies this.
- **No protection.** The Guardian protects only the main checkout's `target/` and its data folders (`tools/mods/spatial-guardian/hooks/register.js:805-816`). It allows `cargo clean` when CARGO_TARGET_DIR names some other folder (`:862-868`). A shared target on D: would be unprotected, and one removal under the floor would make every worktree build cold.

### 3. Ways it could be done (none ruled)

- **A. One shared CARGO_TARGET_DIR.**
  - Saves: the most disk and time (item 1), but still at least 2 DuckDB units.
  - Breaks: everything in item 2. The e2e recipe that points worktrees at the main checkout's shell target (`governance/AI_DEVELOPMENT.md:198-208`) is today's precedent, and it carries the same staleness hazard.
- **B. A target for dependencies only.**
  - I found no such mechanism in the repository or in libduckdb-sys.
  - My recollection of cargo's documentation (not read here): `build.build-dir` separates intermediate files from final artefacts, but it does not separate registry crates from path crates. Shared, it would bring the same staleness. Its support at the pinned toolchain 1.100.0 (`.github/workflows/product-ci-rust.yml:218`) is unchecked.
  - **The nearest working form is B1, a seed.** Build the DuckDB unit once from main's lockfiles, then copy it, or hard-link it on D:, into each new worktree's own target before its first build. This was done once at `…ttl-ten-minutes-gate1-reviewer.md:112-115`; it needed a touch because cargo ordered by mtime (`:113-114`).
  - A copy saves time only. A hard link also saves disk.
  - My estimate of the risk: any re-run writes clang-cl's `.o` files in place and would corrupt the shared copy. Making the seed read-only turns that corruption into a loud failure.
  - A seed is valid only for one lockfile and profile pair (E3).
- **C. A prebuilt DuckDB through libduckdb-sys's documented variables.**
  - The variables are `DUCKDB_LIB_DIR`, `DUCKDB_INCLUDE_DIR`, `DUCKDB_STATIC` and `DUCKDB_DOWNLOAD_LIB` (`D:/caches/cargo-registry/src/index.crates.io-1949cf8c6b5b557f/libduckdb-sys-1.10505.0/build.rs:140-297`; `README.md:250-284`).
  - These are read only when `bundled` is off (`build.rs:27-30`). `json` and `parquet` both imply `bundled` (`README.md:132-133`), and the engine enables all three (`engine/Cargo.toml:48`).
  - So C needs the engine's features changed, and it then reaches:
    - ADR-021's statically linked parser property (`docs/adr/ADR-021-row-filter-on-viewport-query.md:203-220`; `engine/Cargo.toml:27-38`).
    - The human's build-of-record sentence (clang-cl) and the overflow test that pins it (`engine/Cargo.toml:40-47`).
    - ADR-030's scope statement 3 and its guards (2) and (3), which read the pinned crate's tarball (`docs/adr/ADR-030-conveyed-artifact-notice-set.md:74`, `:78`).
    - The NDEBUG requirement under clang-cl (`frontends/shell/src-tauri/Cargo.toml:99-104`).
  - `DUCKDB_DOWNLOAD_LIB` is a network fetch at build time, and it yields `duckdb.dll` (`build.rs:299-333`, `:456-459`), which the shipped app would then have to carry.
  - A self-built static library (`DUCKDB_STATIC`, `build.rs:178-181`) would need a build procedure of its own outside cargo.
  - Costs: one compile per machine, but the largest change by far.
- **D. A compiler cache for the C++ units** (for example sccache).
  - My recollection, not read: `cc` accepts a wrapper given as the first word of CXX.
  - Saves: most of each DuckDB compile on a cache hit (estimate), with targets still per worktree. Disk goes up by the size of the cache.
  - Breaks or touches:
    - CXX is set in `.cargo/config.toml:3`, and the human's build-of-record sentence names that value (`engine/Cargo.toml:41`).
    - Setting the wrapper in the environment instead overrides the config (`engine/Cargo.toml:43-47`). That is the "machine variable presented as the build of record" that `…PREREGISTRATION.md:239` blocks.
    - Evidence scripts that count units naming clang-cl (`2026-10-28…-correction-round-1-worker-report.md:27-35`) would read differently.
    - It needs a new tool installed on the machine.
- **E. Today's practice, from the records.**
  - Per-worktree targets on D: (`state/directives/2026-11-14-advisor-ruling-adv-2026-11-14-09-sweep-what-is-dead-on-c-new-worktree-targets-on-d-report-what-was-freed.md:33-37`).
  - Keep the newest warm target per piece and remove the spare (`state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-11-c-comes-first-room-on-c-before-the-keys-rebuild-a-spare-target-on-d-goes-first.md:21-28`).
  - Reuse one target in sequence, with in-flight branches merging main before their next build (`…PREREGISTRATION.md:286`; `state/CUT-STATE.md:334`, `:343`).
- **F. Align the two lockfiles' `cc` and `find-msvc-tools` versions and the dependency profiles,** so that one seed (B1) serves both manifests. This is a lockfile change in both trees. My estimate is that it does not reach ADR-030's set, because build dependencies are outside `cargo tree -e normal` (`ADR-030…md:70`).

### 4. What needs the human

- **The root `.cargo/config.toml`** (any `target-dir` or CXX wrapper). It is tracked, and its value is named in the human's build-of-record sentence (`engine/Cargo.toml:40-41`). A cargo configuration outside a worktree is the human's (ADV-2026-11-14-09 item 4(d), at the directive's `:36`). A `target-dir` set there would also reach the tauri-build installer path (`.github/workflows/tauri-build.yml:80-81`, `:98`) and the e2e default (`lib.mjs:325`).
- **CI workflows.** Options C and F reach them. A, B1 and D, set through the environment, need none: CI's own cache already compiles once (`product-ci-rust.yml:113-116`, `:126-127`).
- **The Guardian mod (a hook).** Protecting a shared or seed target needs a change at `register.js:799-869`. A mod merge waits for the human's typed approval (`state/CUT-STATE.md:6`, items (11) and (15)).
- **The machine script** (outside the repository). Agents may not change it (`state/directives/2026-10-06-machine-script-adopted.md:22`). If holds have to account for a target lock under A, that is the human's.
- **docs/ and ADR texts, licensing and dependencies.** Option C reaches ADR-021 and ADR-030, a licensing red line, and the engine's dependency features. Dependency-tree changes stay with the human (`governance/AI_DEVELOPMENT.md:630`).
- **An install on the machine.** Option D needs one. The precedent is the clang-cl install, H1 (`…PREREGISTRATION.md:254-255`).
- **The per-worktree-target rule itself.** It is an advisor ruling under the human's delegation (ADV-2026-11-14-09 item 4(a)) and the advisor's or the human's to change. `governance/AI_DEVELOPMENT.md:172-174` would need editing under a gate.
- **Relocating fixtures out of `target/`.** This is already a pending decision for the human (`governance/AI_DEVELOPMENT.md:166-168`).

No file was quoted verbatim; everything above is paraphrase or my reasoning, labelled where it is not read.

**Files read** (all under D:/wt/read-1129c unless a full path is given):
- Full: `Cargo.toml`, `.cargo/config.toml`, `engine/Cargo.toml`, `frontends/shell/src-tauri/Cargo.toml`, `state/directives/2026-11-14-advisor-ruling-adv-2026-11-14-09-…md`, `state/directives/2026-10-06-machine-script-adopted.md`, `state/consults/2026-10-25-session-generation-t1-t3-reobservation-build-worker-report.md`.
- In part:
  - `governance/AI_DEVELOPMENT.md` (lines 160-249, 340-379, 630-649)
  - `governance/AUTONOMY.md` (lines 240-259, plus grep hits)
  - `governance/forms/engine/ADMITTED-INTEGER-OVERFLOW-SILENT-WRAPAROUND-PREREGISTRATION.md` (lines 225-294)
  - `state/CUT-STATE.md` (lines 1-12, plus grep hits)
  - `kernel/scripts/pin-tree.mjs` (lines 1-45)
  - `tools/mods/spatial-guardian/hooks/register.js` (lines 780-889)
  - `frontends/shell/e2e/lib.mjs` (lines 228-327)
  - `.github/workflows/product-ci-rust.yml` (lines 88-247)
  - `.github/workflows/product-ci-shell.yml` (lines 1-40, 160-229)
  - `docs/adr/ADR-021-row-filter-on-viewport-query.md` (lines 196-220)
  - `docs/adr/ADR-030-conveyed-artifact-notice-set.md` (lines 68-81)
  - `engine/tests/common/mod.rs` (lines 1-60, 120-149)
  - `state/consults/gates/2026-10-20-publish-approval-ttl-ten-minutes-gate1-reviewer.md` (lines 104-119)
  - `state/consults/2026-10-28-admitted-integer-overflow-silent-wraparound-correction-round-1-worker-report.md` (lines 20-35)
  - `state/consults/2026-10-27-admitted-integer-overflow-silent-wraparound-p0-second-run-tester-high-report.md` (lines 76-89)
  - `state/consults/2026-10-14-b2-piece-1b-recording-stage-2-worker-report.md` (lines 58-65)
- Grep only: `Cargo.lock`, `frontends/shell/src-tauri/Cargo.lock`, the other workflows, `CONTRIBUTING.md`, the kernel and engine tests, `state/directives/2026-11-28-…-11-….md`, `state/directives/2026-11-23-…-12-….md`, plus the state/consults grep hits cited above.
- Outside the checkout, in full: `D:/caches/cargo-registry/src/index.crates.io-1949cf8c6b5b557f/libduckdb-sys-1.10505.0/build.rs`, `build_bundled_cc.rs` and `README.md`.
