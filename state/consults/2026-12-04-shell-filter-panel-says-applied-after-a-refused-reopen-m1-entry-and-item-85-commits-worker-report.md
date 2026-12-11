# shell-filter-panel-says-applied-after-a-refused-reopen: M1's entry (94fcea74) and item 85 (efb93707), ADV-2026-12-04-16 item 2, the worker's report

*The worker's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (3947 bytes, sha256 98193432a117ef9cfa90ca3f56e5020ce2f5cea9e4f829a6bb69c5e62133aac5). It was dispatched as logged at 2026-12-04T06:37:04Z and its message was received before 2026-12-04T06:38:26Z (date -u, the hold note). The report does not give its two scripts' sizes and hashes; by the file system at filing they are: w4-01-m1-entry.mjs, 2301 bytes, sha256 b2cc2cc3bd982681ca61ccd8149cf4e7bddcf696ced32eaed0c3dbf912f17f1a; w4-04-item-85.mjs, 2090 bytes, sha256 78248f0672db2ff8c32c18417675563482cbf04105110ac7c436f728874ce223. By the facts script, its records run from 2026-12-04T06:37:00.102Z to 2026-12-04T06:38:02.393Z, 19 on claude-sonnet-5-5; its calls: Bash 20, Read 2, Write 4, SubagentHandback 1. Of the calls the script lists as naming the main checkout, all 10 are the Bash tool's starting folder. The ruling it applies: `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-16-the-filter-panel-series-green-m1-entry-as-observed-both-commits-to-one-worker-a-refusal-quoted-whole.md`.*

---

PUSHED: efb93707f2217f026de0ee79920a4a6fe4f870a0

Pre-checks: HEAD was e36c127f8fd5e7fd3b668bffa10c2db2871f88ae, porcelain empty.

Script w4-01-m1-entry.mjs, run once, exit 0 (I did not record its size or sha256).
- The failing log line is found once, its sha256 matches 496b855b…5aba, and its text after `): ` stands once in backticks in the series report.
- The anchor stands once, the next line is empty, there is no CR and no earlier `// M1:`.
- reopen.mjs went from 33128 bytes, sha256 3600b47d5a76ab2e050964ae2edd46e9fbcbd3ecee649020aff5d9fc53ec5fa9, to 33738 bytes, sha256 d8d5483f632259f726f3b84b0865c6dc675f3b7e9ac77b5ff9c211d0d902137b. The read-back matched by bytes.
- It printed the inserted lines: `//`, the M1 line, the Expected line, the Observed line, and `//   [E-REFUSED] FAIL (10915ms): E-REFUSED: the not-applied line reads null, expected "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'"`.

w4-02-checks.txt, whole:
$ node --check
exit 0
$ numstat
5<TAB>0<TAB>frontends/shell/e2e/reopen.mjs
$ diff
(the diff: five `+//` lines after the anchor line `// RECORDED MUTATIONS: entries are added by the commit that observes them.`, the same five lines the script printed)
$ porcelain
 M frontends/shell/e2e/reopen.mjs
$ added lines not +//
0

Commit 1: 94fcea7485e0446406a9fbad9735be532e705966
Message: "test: the reopen suite's header records M1, observed at E-REFUSED (ADV-2026-12-04-12)", then the Co-Authored-By line and the `-s` sign-off.
`git show --stat`: frontends/shell/e2e/reopen.mjs | 5 +++++, 1 file changed, 5 insertions(+).

Script w4-04-item-85.mjs, run once, exit 0 (I did not record its size or sha256).
- The new text was extracted at 10859 bytes with the sha256 given. Lines 237 and 238 matched both given sha256 values, and there was no CR.
- The line count was unchanged, lines 237-238 equal the new text by bytes, and every other line is unchanged.
- KNOWN-LIMITATIONS.md went from 264291 bytes, sha256 abc8526b31603698441bb9a2189bdf871d6f8e8832d70eaafd048b479e7d2843, to 265857 bytes, sha256 22438fae3ce6d2bc00e5d80722c4f7459326405dc8e6ca6463c161fd7f4ee2da.

w4-05-checks.txt (23721 bytes), content by section:
- numstat: `2<TAB>2<TAB>KNOWN-LIMITATIONS.md` alone.
- porcelain: ` M KNOWN-LIMITATIONS.md` alone.
- the full diff is in D:/wt-data/fpanel/work/w4-05-checks.txt. It is two long lines out and two in at hunk @@ -234,8 +234,8 @@. I did not reproduce it here because of its length.

Commit 2: efb93707f2217f026de0ee79920a4a6fe4f870a0
Message: "docs: KNOWN-LIMITATIONS item 85's two lines as ADV-2026-12-04-11 item 7 gives them", then the Co-Authored-By line and the `-s` sign-off.
`git show --stat`: KNOWN-LIMITATIONS.md | 4 ++--, 1 file changed, 2 insertions(+), 2 deletions(-).
`git log --oneline -3`:
efb93707 docs: KNOWN-LIMITATIONS item 85's two lines as ADV-2026-12-04-11 item 7 gives them
94fcea74 test: the reopen suite's header records M1, observed at E-REFUSED (ADV-2026-12-04-12)
e36c127f test: E-REFUSED selects the Layer tab first: R2 leaves the Style tab selected, which hides the filter input (ADV-2026-12-04-14)

Push (`git push -q origin HEAD`): no output, so it did not error.
ls-remote: efb93707f2217f026de0ee79920a4a6fe4f870a0	refs/heads/cut/shell-filter-panel-says-applied-after-a-refused-reopen
`git diff --stat e36c127f HEAD`: KNOWN-LIMITATIONS.md | 4 ++--; frontends/shell/e2e/reopen.mjs | 5 +++++; 2 files changed, 7 insertions(+), 2 deletions(-).

Departures: none from the brief's steps, except that I did not paste the KNOWN-LIMITATIONS diff or the scripts' sizes and hashes in full. No refusal occurred. I did not read the main checkout, any transcript or any background task output. I did not read D:/wt-data/fpanel/work files other than the ones I wrote, apart from the `ls` listing of the folder.

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-m1-entry-and-item-85-commits-worker-report.md
