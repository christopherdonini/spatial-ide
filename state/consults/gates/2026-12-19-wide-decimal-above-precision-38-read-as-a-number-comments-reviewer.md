VERDICT: PASS — the wide decimal's comment commit 2c1a7472: files 1; comment lines only yes; bytes the ruling's yes; closed 5 of 5; ceiling 260 of 300; untrue elsewhere none; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/wide-decimal-above-precision-38-read-as-a-number @ 2c1a7472cfa52af45ab8413c14e6a651c5e27226 (parent P = 3166d3ae4320e81b090e385df3940bbb69ccc2c0). Records read at origin/main = e329aa8fdae139d89cbc7327cfdd7d810da5b42c after `git -C D:/wt/wd-build fetch -q origin` (fetch_rc=0). Worktree D:/wt/wd-build is at C, porcelain empty, and its engine/src/dataset.rs matches `git show C:` byte for byte (cmp rc 0). Everything is in r-01-state.txt.

There are no Correctness, Evidence or Documentation findings.

## Item 1: C's files
The command was `git -C D:/wt/wd-build diff --numstat P C`, exit 0, file r-03-item1-numstat.txt:
```
25	18	engine/src/dataset.rs
numstat_rc=0
files=1
```
engine/src/dataset.rs is the only file. The two counts differ because of lines that read the same in an Old block and its New block. My script (r-08-replace.mjs, log r-09-item3-replace.log) counts these by place: 1, 0, 2, 1, 1, 1, which makes 6. The block totals are Old 24 and New 31, as the ruling says. 24 − 6 = 18 lines out and 31 − 6 = 25 lines in, which equals git's numstat. The six unchanged lines are where git's six hunks leave them: the first line of places 1, 4, 5 and 6, and the first two lines of place 3.

## Item 2: comment lines only
The command was `git -C D:/wt/wd-build diff -U0 P C` (exit 0, r-04-item2-diff.txt), then a grep count (r-05-item2-count.txt, rc 0):
```
changed_lines=43
added=25
removed=18
not_comment=0
hunks=6
```
None of the changed lines fails to begin with `//` after spaces: the count is 0.

## Item 3: the bytes are the ruling's
The figures (r-07-item3-figures.txt, rc 0):
```
P lines=2862 bytes=139468 sha256=8b0418d9d55a3fa349e3515e62fa89323fb1f7dae6fc4e5383bca3cdd1316620
C lines=2869 bytes=140153 sha256=e751e1318a6c5e035769f8d036b78f609be8a8be42c9e1b1c94445f09a610b55
```
For the replacement, I wrote D:/wt-data/wd-comments-rev-1219/r-08-replace.mjs as a quoted here-document and ran it with `timeout 60 node` against r-02-ruling.md and the files at P and C. The log is r-09-item3-replace.log, exit 0, and every PASS line is printed from its own comparison:
```
PASS fenced blocks found 12, expected 12
PASS P lines 2862 vs ruling 2862
PASS P bytes 139468 vs ruling 139468
PASS P sha 8b0418d9d55a3fa349e3515e62fa89323fb1f7dae6fc4e5383bca3cdd1316620 vs ruling 8b0418d9d55a3fa349e3515e62fa89323fb1f7dae6fc4e5383bca3cdd1316620
PASS C lines 2869 vs ruling 2869
PASS C bytes 140153 vs ruling 140153
PASS C sha e751e1318a6c5e035769f8d036b78f609be8a8be42c9e1b1c94445f09a610b55 vs ruling e751e1318a6c5e035769f8d036b78f609be8a8be42c9e1b1c94445f09a610b55
PASS place 1: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 1: Old 3 lines, New 4 lines, lines standing the same in both 1; longest New line 99 chars
PASS place 2: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 2: Old 7 lines, New 8 lines, lines standing the same in both 0; longest New line 99 chars
PASS place 3: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 3: Old 5 lines, New 6 lines, lines standing the same in both 2; longest New line 98 chars
PASS place 4: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 4: Old 2 lines, New 3 lines, lines standing the same in both 1; longest New line 96 chars
PASS place 5: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 5: Old 5 lines, New 6 lines, lines standing the same in both 1; longest New line 97 chars
PASS place 6: Old block occurs 1 time(s) in the file at P, expected 1
INFO place 6: Old 2 lines, New 4 lines, lines standing the same in both 1; longest New line 99 chars
INFO totals: Old 24, New 31, same 6; Old-same 18, New-same 25
PASS block line totals 31 in, 24 out vs ruling 31 in, 24 out
PASS block totals less same lines 25 in, 18 out vs git numstat 25 in, 18 out
PASS P with each Old replaced once by its New equals C byte for byte (140153 vs 140153 bytes)
exit=0
```
No new line is longer than 100 characters; the longest is 99. I did not run the format check, because the brief forbids cargo.

## Item 4: closed
I read the code at C (r-06-dataset-at-C.rs): the `covering_unusable_reason` field, the 12.1(d) part of `open_inner`, `Dataset::covering`, `no_covering_bbox_detail` and its callers, `sanity_check`, `CoveringFinding` and its `detail`, `declared_wide_decimal`, `judge_covering` and `field_path_exists`.
- **Reviewer D1 = architect Doc-1 → place 5 (`sanity_check`). True.**
  - The match has three arms: `NotAddressable`, then `Absent`, then `DeclaredWideDecimal`.
  - "The first two reasons" are the two that existed before the decision moved, in their old order.
  - The third arm is the new one, as the comment says.
- **Reviewer D2 → four places, each true:**
  - **Place 1, the field doc.** `open_inner` sets `covering_unusable_reason = covering_finding.as_ref().map(CoveringFinding::detail)` and `covering = None` whenever there is a finding. `judge_covering` produces `DeclaredWideDecimal` for the third case. The value is `None` exactly when there is no covering or no finding.
  - **Place 3, `Dataset::covering`.** It returns `self.covering`, which is `None` in all three cases.
  - **Place 4, `no_covering_bbox_detail`.** It formats the stored reason, and the stored reason now includes `DeclaredWideDecimal::detail`.
  - **Place 6, `judge_covering`.** The order matches the code:
    1. `covering_not_addressable_reason` first.
    2. `Err` returns in the loop, whatever was seen earlier.
    3. Then `absent.map(..).or(wide)`. `wide` is set at the first path, in xmin/ymin/xmax/ymax order, whose leaf `declared_decimal` is `Some`, and `declared_wide_decimal` filters on `*p > 38`.
- **Architect Doc-2 → place 6.** True, as above.
- **Architect Nit → places 2 (`open_inner`) and 4 (`no_covering_bbox_detail`).** Both now name the third case, and both are true:
  - The open returns `Ok`, and `judge_covering` returns `Ok(Some(..))` for this case.
  - The bbox refusal is the `self.covering().ok_or_else(..)` at the top of `build_index_observed` and `build_row_group_index_observed` (engine/src/dataset.rs), and of `build_sql` (engine/src/stream.rs). It runs before any lease.

That is 5 of 5 closed. The reviewer's own Nit (the fixed temporary folder) is not among the five; ruling item 3 leaves it for an S3 plan line.

## Item 5: the ceiling
The command was `git -C D:/wt/wd-build diff --numstat origin/main...C -- engine/src/dataset.rs`, exit 0, file r-10-item5-ceiling.txt:
```
230	30	engine/src/dataset.rs
numstat_rc=0
merge_base=13e7165bc9f6d6cb47efb9e452f323baa32e9734
sum=260
PASS sum 260 against ceiling 300
```
The ceiling of 300 is the form's §7 row as Amendment 1 item 10 reads it. §7's table itself still reads 280, and the amendment supersedes it. 260 is within both.

## Item 6: untrue elsewhere
None found.
- **Other comments** (greps in r-12-greps.txt):
  - The `CoveringFinding` doc ("the two places that record it") and the variant docs agree with the new words.
  - The second line of the field doc ("`covering` above is already `None` whenever this is `Some`") still holds.
  - In `judge_covering`, the first line's "the covering-case form, §2.4" and the new line's "the wide-decimal form, §2.4" each name their own form.
- **The form.** §2.4's order (U+0000; ambiguous, misbound or inconsistent paths refuse; the first absent path; then the first wide leaf only if no path is absent) is what place 6 now says. §8 items 6 (message texts) and 7 (`pub` items) are untouched, because the commit changes comment lines only.
- **KNOWN-LIMITATIONS paragraph** (the diff of commit 3166d3ae, r-14-kl.txt). It says "recorded as unusable, with a reason that names the first such column and its precision", and that "a query for an area is refused" while "the file opens". The new comments say the same.
  - The comments' "a column the file declares" also covers a nested leaf. This matches the code: `declared_decimal` is set at any depth, and `field_path_exists` reads the leaf's. The paragraph's covering sentence does not deny it.

One observation outside the commit, and not a finding of this gate: in `build_index_observed`, the `why` literal holds a run of spaces, ", so there is nothing to" followed by about 22 spaces, then "index in this slice". It is already on origin/main (r-15-literal.txt, count 1 there), and C does not touch it.

## Posture
- (a) docs/09: changes nothing. The commit changes comment lines only, so no statement, grant, network, extension or parser is touched.
- (b) ADR-019 and ADR-020: change nothing. No ticket, origin, session or stream code changes.
- (c) What the page may call, its commands and `capabilities/`: changes nothing. No command, capability file, payload or message text changes.

## Files read
All of these are under D:/wt-data/wd-comments-rev-1219/ (r-01 to r-15):
- From origin/main:
  - state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-21-the-wide-decimals-build-gates-the-words-for-the-six-stale-comments-and-what-follows.md (r-02)
  - governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md: §2, §7, §8, §9, §10, §11 and Amendments 1 and 2 (r-11-form.md)
  - the build-reviewer report, §7 to §9 (r-11-rev.md)
  - the build-architect report, §3 to §7 (r-11-arch.md)
- engine/src/dataset.rs at P and at C (r-06)
- `git grep` of engine/src at C (r-13)
- the KNOWN-LIMITATIONS.md diff of 3166d3ae (r-14)

## Departures from the brief
- For the ceiling, I noted that the form's §7 table still reads 280 and Amendment 1 item 10 reads 300. I measured against 300, as the brief says.
- I read a small part of engine/src/stream.rs (`build_sql`'s caller line, via `git grep` at C) to confirm the bbox-refusal path for place 2.
- Nothing else. No build, test, npm, cargo, app or port. No hold. No file of the worktree was changed.

No call was refused.

---

*Custodian's filing note (2026-12-19): the reviewer's hand-back, whole, as it arrived; by the facts script, opus alone, its calls on the main checkout by working folder only. It read 2c1a7472cfa52af45ab8413c14e6a651c5e27226, the head of pull request 457. Its observation of a run of spaces inside a message literal of build_index_observed is outside this commit and already on main; it goes to the custodian's daily list, not to this piece.*
