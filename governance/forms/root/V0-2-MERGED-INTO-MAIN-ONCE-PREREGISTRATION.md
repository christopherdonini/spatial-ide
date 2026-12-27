# The one merge of `release/v0.2` into main (v0-2-merged-into-main-after-the-tag) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main `b4b10b39ef7b6f95678bd96179aad050d11435e4`, on the custodian's paper of 2026-12-27 and the advisor's one ruling on it. Everything below is paraphrase.*

## The five lines

Authority: the human's message of 2026-11-26, that the release branch is merged into main once, after the tag, so that main carries the sitting's sentences; ADV-2026-12-17-05 item 5, approved by the human (`state/directives/2026-12-17-the-humans-message-adv-2026-12-17-05-approved.md`); ADV-2026-12-27-03 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-03-the-merge-of-release-v0-2-first-then-the-approved-readme-and-nothing-in-between.md`), that this merge comes before the README piece; ADV-2026-12-27-04 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-04-the-merge-of-release-v0-2-into-main-the-seven-questions-ruled-by-the-quicker-way.md`), the ruling on each side. The short form and the single gate are its item 9.
Scope: on main, 8 files: `QUICKSTART.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/package.json`, `frontends/shell/package-lock.json`, `frontends/shell/src-tauri/Cargo.toml`, `frontends/shell/src-tauri/Cargo.lock`, `frontends/shell/src-tauri/tauri.conf.json`; declared line budget 1,300 lines, added plus removed by numstat against main. Over it, or a ninth file, the piece stops.
Change: one merge commit with both parents on the branch `cut/v0-2-merged-into-main`, cut from main at the commit that files this form; its second parent is `6e98e0326e2c995f2cd5625776c9ea294eb216de`, the commit of the tag `v0.2.0`. Its tree is main's tree whole, with the named list laid in by one script (bytes 5706, sha256 `318338e7577885207875627f8fe6bcaf77e2b57f6e30a77f34dc689da825427c`), and nothing typed: the version 0.2.0 of the shell's own package at six places; the branch's `QUICKSTART.md` whole, its eleven pointers to the list of limitations made links to that file at the tag; the branch's last note of ADR-028 appended at the end with one line on where it comes from; and the branch's result logs of the human's sitting in fifteen sections of the walkthrough, with row L5's words.
Tests+mutation: none; no code and no test changes. The pull request's own checks are the run, with the macOS result, since a `Cargo.toml` and lockfiles change.
Out-of-scope: `README.md` and `KNOWN-LIMITATIONS.md` stay as main has them (ADV-2026-12-27-04 items 4 and 8); every row of the walkthrough but L5; the branch's note in row K3; every test; no code, CRS, persistence, wire or string the app shows; no dependency; no tag and no release. The three rules of the human's design direction are not touched: no control, map move or operation changes.

## The checks, the class and the claims

- **In the walkthrough, fifteen result logs:** in thirteen sections main has changed nothing since the two parted, and the branch's section goes in whole. In Part G's log main has added a blank re-run entry, and in Part T's a dated note: each stays, after the branch's log.
- **By script at the head, before the branch is published:** the two parents; the eight files and no ninth against the first parent; numstat; the script's own output; `node scripts/plan/verify-cites.mjs` and `node scripts/plan/verify-test-claims.mjs` of the branch and `node scripts/plan/verify-quotes.mjs` on each of the three documents, beside the same commands at the first parent. On the walkthrough the last one fails at the first parent already, on old quotes: no quote fails at the head that does not fail there.
- **The gate: the reviewer alone, on the merge commit.** By a script of the reviewer's own: outside the eight files the tree equals main's, byte for byte; in the eight, each added line stands in the branch's file, or is one of the named changes; in each `Cargo.toml` and lockfile only the version of the project's own package changes. By reading:
  1. row L5's words against main's code, signed or not. Not signed, main's row comes back in a commit of its own with a narrow read, and the row goes to the advisor;
  2. each item number of `QUICKSTART.md` against the list at the tag, and the list of what main's page said that the branch's does not, for a node of the next release's page;
  3. for each of the items of `KNOWN-LIMITATIONS.md` that differ with no ruling (1, 2, 4, 7, 9, 10, 14, 15, 42, 51, 64, 85 and 104), whether the branch holds a sentence of the human's that main does not. Such a sentence goes to the advisor;
  4. for each of the 44 test names that stand on the branch and not in main's copy of the same file, the test on main that covers it. One with none goes to the advisor before the merge request;
  5. the three posture sentences for (a) docs/09, (b) how the data plane admits a consumer (ADR-019, ADR-020), and (c) what the page may call.
- **Stops:** a dependency entry that changes in a lockfile; a ninth file; a conflict the script does not name; any refusal.
- **After it, as pieces of their own:** the approved README; the docs piece of `KNOWN-LIMITATIONS.md` with a new opening, the branch's items that are true of main, and the words of walkthrough row N9, which the plan leaves to this merge.
- **Budget:** 60 minutes for the build, 90 for the gate. No build of the app, no app start, no timed run.
- **May not claim:** that main's app is v0.2.0, which it is not: main holds more. That a row of the walkthrough was run again on main; the logs are of the build of the sitting. Any duration, rate or performance.
- **The merge** into main is the advisor's, after the gate, the macOS result, and the advisor's merge check.

## Amendment 1, 2026-12-27 (the closing amendment, class 1: references and figures only; pull request 506 at `5742723809a09763f5572c82398b99e7ff45a5f0`)

Nothing of the piece changes with this amendment.

- **The commit.** One merge commit, 574272380. Its parents are main at `b9618b1b7b880f48bff10d1e14f6090eb40550a1` and `6e98e0326e2c995f2cd5625776c9ea294eb216de`, the commit of the tag v0.2.0. The worker's report: `state/consults/gates/2026-12-27-release-v0-2-merged-into-main-worker-report.md`.
- **The size.** Eight files, 1,017 lines added and 241 removed, 1,258 of the 1,300 declared. No ninth file; every other file equals main's.
- **The version.** From 0.1.0 to 0.2.0 at six places in five files. No dependency entry changed.
- **The gate.** The reviewer, at the head: PASS WITH NOTES, with nothing that blocks (`state/consults/gates/2026-12-27-release-v0-2-merged-into-main-gate-reviewer.md`). Its answers to the form's five questions:
  1. The words of row L5 are signed against main's code.
  2. No item number of `QUICKSTART.md` is wrong. What main's old page said and this one does not is listed for the node `the-next-release-page-what-the-old-quickstart-said`.
  3. No sentence of the human's stands on the branch alone.
  4. Of the 44 tests, 34 are covered on main, nine are overtaken by a later change of main's, and one has none. That one went to the advisor before the merge request, and ADV-2026-12-27-07 item 1 rules it (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-07-the-merge-of-release-v0-2-the-test-with-no-cover-the-note-and-the-record-files-link.md`): it does not hold the merge, and the product line behind it has a node, `a-first-look-that-cut-a-row-may-still-count-as-holding-every-row`.
  5. For docs/09, for how the data plane admits a consumer (ADR-019, ADR-020) and for what the page may call, the merge changes nothing.
- **The note at ADR-028** is the last in that file and speaks of the branch, as its heading and its closing line say. Three of its statements are not main's rule, and ADV-2026-12-27-07 item 2 leaves the note as it is.
- **The result logs.** Eighteen logged rows have words on main that differ from the words that were judged at the sitting; the gate's report lists them. No record may read those logs as a row run again on main.
- **The checks at the head,** all green: DCO sign-off 52047811507, Rust fmt 52047811437 and 52047754991, exposure scan 52047811412, ported notices 52047811387 and 52047754982, the plan's checks 52047811454 and 52047755121, the shell 52047811744 and 52047755026, and the Rust workspace 52047754947 on Windows, Linux and macOS.
