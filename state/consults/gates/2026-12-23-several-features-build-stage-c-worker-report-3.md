SF BUILD C, FINISHED: PUBLISHED 09bf4cf1470ebda8759ad1df485472cc9546189e; wide-decimal 0; the fixture's sha256 as on record yes; floors held yes; tree clean yes

### Input check
`sha256sum D:/wt-data/sf-build-1222/fixtures-c/wide-decimal.parquet` gives `0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a`. That is the recorded hash of the green run of 2026-12-19. The suite's own FIXTURES step printed the same hash before and after the run (see below). The constant `FIXTURE` in `e2e/wide-decimal.mjs` reads `SPATIAL_E2E_WIDE_DECIMAL_FIXTURE` when set. I set it to `D:/wt-data/sf-build-1222/fixtures-c/wide-decimal.parquet` in the command's environment.

### The run
- Command: `bash D:/wt-data/sf-build-1222/wc/c-98-one-suite.sh e2e:wide-decimal`, with that variable set.
- It ran inside a shared hold, `-MaxWaitMinutes 120`, hold file `m-34-hold.txt`. It shows `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ...` and `MACHINE_RELEASED ... affinity=FFFF (cores 0-15)`. No exit 96 to 99.
- Log: `c-102-wide-decimal-2.log`.
- Exit: 0.
- Inside the hold, in order:
  - `floor.sh` start: "/c above floor", "/d above floor", rc 0.
  - `appfree.sh`: "app free after 0 s", rc 0.
  - The suite: exit 0.
  - Clean-up of my own processes: "stopped: 0". The suite had closed its own app: tasklist and the 9223/5180 rows count 0 and 0 afterwards.
  - `floor.sh` end: both above, rc 0.
- Summary lines (byte-copied from the log):
  - `E-OPEN      PASS    the field list shows d as Decimal256(39, 0); the Feature tab's line reads "Fields not shown in this view: d."; the Table's columns ["id","k","zone"]; Colour by offers ["","zone"]`
  - `E-FILTER    PASS    "d" = 1 was refused as skp.filter_column_not_filterable; "k" = 3 applied ({"texts":["\"k\" = 3"],"applied":"Applied: \"k\" = 3"})`
  - `E-REOPEN    PASS    the reopen was admitted; ...` (text longer than I copy here; PASS)
  - `FIXTURES    PASS    wide-decimal.parquet sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a -> 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a`
- The audit log named in no output (no output named `SPATIAL_IDE_AUDIT_LOG` or `publish.jsonl`). The app's log folder was listed by name only by `c-48-run-suite.sh`; nothing was opened or hashed.

### Publish
Done in a call of its own: `git -C D:/wt/sf-build-1222 push -q origin cut/several-features-under-the-pointer` (no output, exit 0). Then, in a second call, `git ls-remote origin refs/heads/cut/several-features-under-the-pointer` printed `09bf4cf1470ebda8759ad1df485472cc9546189e	refs/heads/cut/several-features-under-the-pointer`. HEAD of the worktree is the same, `git status --porcelain` is empty, and `git status -sb` shows the branch even with its origin. No commit was made before the push; pull request 469 was not touched.

### Processes I stopped
None this run (the clean-up printed "stopped: 0"). Nothing of mine runs now.

### Series total (reports 1 to 3)
Green: typecheck, `npm test`, build, the whole several-features suite (22 of 22), the cost option short and `--main` runs, selection, regression, attributes, table (4 of 4), command-bar, wide-decimal. `e2e:source-changed` was struck by the coordinator.

### Departures
None new. The earlier ones stand: the one file I read in C:/dev/spatial-ide in report 2 (`filter-zoned.parquet`, by `sha256sum`), and `floor.sh` and `appfree.sh` run as the first commands of the script each hold wraps rather than on the hold line itself.

REPORT PATH: state/consults/gates/2026-12-23-several-features-build-stage-c-worker-report-3.md

No call was refused.

---

The custodian's note, not the worker's words: the third and last report of stage C, whole, as it arrived (3609 bytes, sha256 52a03bb75b23594a9c28e24c780f4c76da4f093b2199b6c49bee96cafd595a20). The remote branch, the head and the clean tree were checked by command.
