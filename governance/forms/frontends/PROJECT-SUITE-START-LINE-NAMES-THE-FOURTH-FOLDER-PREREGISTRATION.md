# The project suite's start-of-run line names all four of its folders (project-suite-start-line-names-the-fourth-folder) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main bcd4eca7f273437871cf3565b00007b1e7508c2b. Everything below is paraphrase unless it is marked verbatim; the pair is byte-copied by script from the ruling at main. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-11-08 item 1 (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-08-the-reload-pieces-o-1-to-the-docs-lane-after-its-merge-o-2-stays-the-m4-banner-placed.md`): O-1, the reviewer's note outside the reload piece's round, goes to the docs lane after that piece is on main, as one pair, with the five-line form and the reviewer, class (b), a fix of the e2e harness's words. The reload piece is on main by PR 403, merged as 06fd9313c3f5f95bb80e85e8f42979d15aa849cf.
Scope: `frontends/shell/e2e/project.mjs`, 1 file; declared line budget 1 added and 1 removed. Over it the worker stops.
Change: in the one line of the file that holds the Old below, the Old becomes the New below, byte for byte; no other byte of the file changes. Each line of the pair begins with one space and ends with a backtick, as the ruling gives it.
Tests+mutation: none; words only. The line is printed before the first step and no step reads it (the ruling, item 1). The piece's own check is `node --check` on the file at the head. No run of the suite is made for it; the next run of the suite on record shows the four folders.
Out-of-scope: no other line of the suite or of any file; no code path, test, ADR, CRS, persistence, wire, MCP surface or seam; O-2 stays as it is (item 2); G3's banner above the M4 test (item 6) is not in this piece; the sitting folder is not touched.

## The pair, verbatim, byte-copied by script from ADV-2026-12-11-08 item 1 at main

Old:
```text
 the folders are ${FOLDER_ONE}, ${FOLDER_TWO} and ${FOLDER_THREE}`
```

New:
```text
 the folders are ${FOLDER_ONE}, ${FOLDER_TWO}, ${FOLDER_THREE} and ${FOLDER_FOUR}`
```

## The facts at main's head

- At bcd4eca7f273437871cf3565b00007b1e7508c2b, the Old stands once in `frontends/shell/e2e/project.mjs`, at line 457, the line that prints the fixture's hash, the run's store and the folders. The New does not stand in the file.
- `FOLDER_FOUR` is declared once, at line 75, and E-1 saves into it at line 424.
- The two held branches that carry the file change nothing of their own in it (the ruling, item 1), so the piece is cut from main.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives the file alone, 1 added and 1 removed;
  - the head's file equals the base's file with the Old replaced by the New once;
  - `node --check` on the file exits 0;
  - one commit, signed off.
  No build, test or suite run is made: the pull request's own CI is the run.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-11-08 item 1).
- **The reviewer** checks:
  - the pair against the ruling, byte for byte, and that no other byte of the file changes;
  - that `FOLDER_FOUR` is the folder E-1 saves into, so the line is true of the run;
  - the posture, below.
  A clause it cannot sign goes to the advisor before any commit changes.
- **Posture** (ADV-2026-11-26-21 item 4; ADV-2026-11-29-06 item 2). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives the three sentences in so many words. A "changes" or a "cannot say" brings the piece to the advisor.
- **Budget:** 30 minutes, the node's.
- **Gate range:** `origin/main...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay on main.
- **May claim:** that the project suite's start-of-run line names all four folders the suite makes.
- **May not claim:** any run, step result, duration or performance; anything of the reload piece's verdicts.
- **The merge** is the advisor's (ADV-2026-11-26-21 item 1), after the gate, the pull request's CI and the advisor's merge check. The merge request carries: the pull request's CI by run id and conclusion; the commit of main the branch was cut from; the changed line byte-copied from the head; the reviewer's gate by its path and gate-log row.
