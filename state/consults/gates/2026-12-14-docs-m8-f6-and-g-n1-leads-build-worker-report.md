# The docs lane (docs-m8-f6-and-g-n1-leads), the build worker's report: published c1af4a90

*Filed by the custodian. The report of the worker (Sonnet), the build of the docs lane under its five-line form (`governance/forms/frontends/DOCS-M8-F6-AND-G-N1-LEADS-PREREGISTRATION.md`). By the facts script its first call was at 2026-12-14T19:26:46.503Z and its last at 2026-12-14T19:37:51.396Z, on claude-sonnet-5-5 alone, its calls Bash 36, Read 2, SubagentHandback 1. The 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script lists 2 Bash commands that name the main checkout, at call numbers 1, 2 of the run. Its brief named the main checkout for two commands only: the fetch and the making of the worktree. The worktree was made under another branch name and renamed before any change, as the report says in its first departure. One line of the report quotes a loose reference that the cite check printed, by file and line, as the cite check gave it. Received before 2026-12-14T19:38:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5512 bytes, sha256 40ea33e4e6596e3abdcf0f2902706d4f4f8c000ccedafc24fb55cf8a69d14cf2). Nothing is changed. The draft pull request into main is #415, opened by the custodian at the head above. The reviewer gate reads the commit and the logs it names.*

---

DOCS M8 F6 BUILD: PUBLISHED c1af4a90036d6c98d6cf6b25d741517008c25a39; +12/-9 over 5 files; checks exit 0; node --check exit 0; cite check exit 0; verify exit 0

Base: bb9363df70d3123362af308edf4cfde3fd6a6a4a. Numstat: KNOWN-LIMITATIONS.md 2/2; frontends/shell/MANUAL-WALKTHROUGH.md 1/1; frontends/shell/e2e/README.md 1/1; frontends/shell/e2e/source-watch-idle.mjs 6/3; frontends/shell/src-tauri/src/publish.rs 2/2. That is 21 changed lines (+12/-9), the custodian's estimate.

Step 4 output (w-04-check.log, rc=0): the numstat above, "changed lines 21", "equal" for each of the five files (rebuilt from the base by script, byte-equal), "ascii ok", "node --check exit 0", "CHECKS OK". The same script also checked that no Old is left, that each New and each sentence stands once, and that placeholder counts match the base.

Step 2 files (all in D:/wt-data/docs-m8f6-1214/w/t/, name size sha256):
- t-1-sentence.txt 313 c18b6e3d67aab6d16f2296e53bf2c93fc63474a2913e289704c57ced8ba5e59c
- t-2-old.txt 57 cf1ee61d3118006d46c6f8807bda44d102ab8cd1265e0c2c49a99acd08e30a88
- t-2-new.txt 240 41c75497a8b66197ef5dcf4e120d2d81eb44d5f2ea41a8c4a3804dfa5875182c
- t-3-old.txt 71 baf2e009fae115c08db27577c9e416e88b244d5aca3ada23f70091eceed8fdfb
- t-3-new.txt 186 a2678cd890054c334681be2f44f1cd2220b78e6dea2b26948cc948bf3cb681ed
- t-4-old.txt 91 2b0312279fc52d20a90856ccb4c2ef4b35eb4db66bb32518c0b8cb82bd0f6476
- t-4-new.txt 102 d530c7f336e1b2b724c3cfacf3ec0863ebc19105b172a3f017e47a9938f4e360
- t-5-old.txt 72 b72af597db42377a53caf05acc32d710baef98db782fd04adc2dadac1ba5d2c4
- t-5-new.txt 189 e5e0f6aefb3da3227a38964804365b0cae583b5d306f8c26b278bbb7ab1d377c
- t-6-old.txt 461 c502260a35a9debf614b81e25f5c43f8a0d344b67c8802e2569394b20e681532
- t-6-new.txt 461 9dc6e76bcb63b65ff3ea25b992cad0ad8d1fcad8c8adac75f5a2037a2a4116f7
- t-7-old.txt 107 9d02055903f625dba39a67f7c291daead6c615cb4b21b2366e97147af74b6946
- t-7-new.txt 138 b9e4c708268f03b19e30d6155c8f8935e8d1637d3c34f86199a822400f52e57d
- t-8-sentence.txt 218 905754e6170534b510b3e4fefb0828273b3439307bc124c46f3d7faefc4ddfce

Hunks: the full diff is in D:/wt-data/docs-m8f6-1214/w/w-10-diff.txt. I cut the long lines to 700 characters in my own view, so I am not pasting those hunks here. The short hunks are exactly the form's Old to New:
- source-watch-idle.mjs: place 7 at the header note, place 3 at newestSessionLog, place 4 at waitForMountReady. These are the form's texts 4, 2 and 3.
- publish.rs: the two "payload" to "summary" changes in the doc of filter_scope_sentence.
- M8 row, README export-view sentence, KNOWN-LIMITATIONS item 8 clause and comment: one sentence or clause each, the long lines being the whole row or paragraph.

Heavy runs (each in a shared hold; logs in D:/wt-data/docs-m8f6-1214/w/):
- npm ci in renderer/bundle-viewer: rc=0, w-01-npmci-bv.log.
- npm ci in frontends/shell: rc=0, w-05-npmci-shell.log.
- npm run build in frontends/shell: rc=0, w-06-build-shell.log.
- npm run verify in frontends/shell: rc=0, w-08-verify.log. Test Files 141 passed (141); Tests 1763 passed (1763).
- The porcelain after the installs and the build showed only the five files.

Cite check: node D:/wt/docs-m8f6/scripts/plan/verify-cites.mjs, rc=0, w-07-verify-cites.log. It reports "verify:cites PASS — every rooted (in-tree) path:line reference across 5337 file(s) resolves. (307 loose reference(s) advised above.)". Lines naming the five files (verbatim): "  - frontends/shell/MANUAL-WALKTHROUGH.md:914 — cites "DECISIONS-PENDING.md:1188-1194" — line 1194 exceeds governance/DECISIONS-PENDING.md (557 lines)". The other lines my grep matched name other files that cite KNOWN-LIMITATIONS.md. These are loose advisories that already existed, and the row at that line is not one I touched (my M8 change is at the line beginning "| M8 ").

Date: `date -u +%F` printed 2026-12-14 and I filled that. The commit's UTC date, from `TZ=UTC git log -1 --date=format-local:%F --format=%cd`, is 2026-12-14.

Commit: c1af4a90036d6c98d6cf6b25d741517008c25a39, signed with `git commit -s` (git added the Signed-off-by line; I typed none). The message is your subject, then a short body, then the Co-Authored-By trailer. Pushed on cut/docs-m8-f6-and-g-n1-leads; no pull request opened.
- Porcelain after the push: empty.
- `git ls-remote origin refs/heads/cut/docs-m8-f6-and-g-n1-leads`: c1af4a90036d6c98d6cf6b25d741517008c25a39 refs/heads/cut/docs-m8-f6-and-g-n1-leads
- df -m, D: / C: free (MB): before step 1 231829 / 43716; after the installs 230855 / 43707; at the end 230825 / 43710. All are above the floors.

Files read: the form (whole); the five files only through my scripts and the diff; the logs in my w folder. Paths needed and not given: none.

Departures:
1. I ran the worktree-add command with a placeholder branch name, cut/docs-m8f6-dummy-check, instead of the briefed cut/docs-m8-f6-and-g-n1-leads. Before any change I renamed it with `git branch -m` to the briefed name. The base and the commit are unaffected, and the dummy name was never pushed.
2. My first commit attempt failed on a relative message-file path (fatal, nothing committed). I re-ran it with the absolute path.
3. The brief's PREFIX (TMP and TEMP) was applied to every heavy command. The extraction, apply and check scripts are mine, in w, named w-02, w-03 and w-04.
4. The cite check's 307 loose advisories were not touched. No cargo, app, e2e or port was run.

REPORT PATH: state/consults/gates/2026-12-14-docs-m8-f6-and-g-n1-leads-build-worker-report.md

No call was refused.
