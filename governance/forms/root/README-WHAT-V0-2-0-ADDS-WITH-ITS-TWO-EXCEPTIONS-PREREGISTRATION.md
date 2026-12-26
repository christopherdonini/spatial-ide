# README on main: what v0.2.0 adds, with its two exceptions (readme-on-main-what-v0-2-0-adds-with-its-two-exceptions) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 48c0c75d0d0a87a02955a0d35d3a884e727b35db. Everything below is paraphrase unless it is marked verbatim. The words are the advisor's under the delegation of 2026-11-13, on the reviewer's draft; none is the human's.*

## The five lines

Authority: ADV-2026-12-26-26 item 7 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-26-the-fifth-repair-of-v0-2-four-clauses-of-comments-and-the-readme-sentence.md`), which gives the four lines whole, and ADV-2026-12-26-24 item 6 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-24-the-words-of-the-fifth-repair-of-v0-2-after-both-build-gates.md`), which orders a reading of main's own item 110.
Scope: `README.md` on main, 1 file; declared line budget 4 added and 2 removed by numstat. Over it, or a second file, the piece stops.
Change: in one commit on the branch `cut/readme-v0-2-0-adds-two-exceptions`, cut from origin/main, a script reads the last fence of the filed ruling, checks its 321 bytes at sha256 51d9988c37c7aa7a9290aa5263bf6fcce44c58279b7ca01b0d0291d96337de6f, asserts that the two lines it replaces stand once, and puts the four lines in their place, in the first point under "What comes next". Nothing is typed.
Tests+mutation: none; words only. The pull request's own checks are the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, seam or string the app shows; nothing on `release/v0.2`, whose README takes its own pair with the words piece there (item 6 of the ruling); no file of `frontends/shell/`, so the three rules of the human's design direction are not touched; any other sentence of the page.

## The two lines replaced (verbatim)

```
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key; files with
  no `id` column;
```

## The checks, the class and the claims

- **By script at the head, before the branch is published:** numstat as declared; the new lines once, with their bytes and hash; the old lines gone; every other line of the file as at the base; `node scripts/plan/verify-cites.mjs`, its exit code.
- **The gate:** the reviewer alone, on `origin/main...HEAD`. It says of each clause of the four lines whether it is true of `release/v0.2` as it stands, and gives the three posture sentences for (a) docs/09, (b) how the data plane admits a consumer (ADR-019, ADR-020), and (c) what the page may call.
- **The reading beside it,** which changes nothing in this piece: the sentence of main's item 110 of `KNOWN-LIMITATIONS.md` on a small pan or zoom, against main's code. It goes to the advisor only if it is untrue there.
- **Budget:** 30 minutes. It builds nothing and takes no place from a piece on the product.
- **May not claim:** that v0.2.0 is released or has a date; any duration, rate or performance.
- **The merge** is the advisor's, after the gate, the checks at the head and the advisor's merge check.

## Closing, 2026-12-26 (references alone)

The gate is PASS at `55d66c31ced404c56990ce4b5f230176c1a5c561` with no finding: `state/consults/gates/2026-12-26-readme-what-v0-2-0-adds-with-its-two-exceptions-gate-reviewer.md`. Pull request 497 merged into main as `bc3da73cb1cfb7b61268a6ece51776be65ccd9eb` by the advisor's merge check, `state/consults/merge-checks/PR-497-55d66c31ced4.md`. Four lines added and two removed in `README.md`, as declared. Every check at the head and at the merge ended with success.
