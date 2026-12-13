# The identity route: the two comment pairs of Amendment 23, the worker's report: pushed as 2c8463b1

*Filed by the custodian. The report of the worker (Sonnet) on the commit of Amendment 23; by the facts script its first call was at 2026-12-10T11:12:50.590Z and its last at 2026-12-10T11:14:50.862Z, on claude-sonnet-5-5 alone, its calls Bash 30, Read 2, SubagentHandback 1; the 15 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T11:15:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3403 bytes, sha256 5055fcd637297b08deaa16ad9967737626e06bc179ceadb86d65650d04eb0083). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: at 2c8463b1 each of the two files equals its text at abd8fd4d with its one pair applied, byte for byte, and the commit changes no other file. From main at 7214196d the piece is: 45 files changed, 918 insertions(+), 182 deletions(-).*

---

TWO COMMENT PAIRS: PUSHED 2c8463b125036cf73cdcfac3a11926c904f81a57; count +7/-2 over 2 files (this commit); OPEN: none

Pairs: w-01.mjs applied both. F-1 (AdmissionPanel.tsx): before old 1/new 0; after old 1 (inside new)/new 1. F-2 (formatRefusal.ts): before old 1/new 0; after old 0/new 1.

Clauses vs code:
- F-1 holds: nextFormFamily (AdmissionPanel.tsx lines 53-55) returns null for engine.crs_assertion_conflict before consulting the prior family; formFamilyForCode also gives null for it.
- F-2 holds: fromOffer (AdmissionPanel.tsx ~line 335) makes the prior family "identity"; nextFormFamily returns the prior family for any code that starts no family. formFamilyForCode gives null for engine.identity_ordinal_partitioned_unsupported, so the form stays (a submitted CRS form too). partitioned_source_detail (engine/src/dataset.rs line 1895 on) refuses a directory first, and for [ ] { } refuses unless path.is_file(). That matches "gone, or a folder at the path" and "helps only once the file is back". I read only dataset.rs on the engine side and did not check which kernel refusal code the folder case emits.

Comment-only: 9 changed lines in the diff, 0 not starting with // after spaces.

Diff (the old line of each pair is abbreviated with "..."; new text equals pairs.json exactly):
AdmissionPanel.tsx
-      // A declaration ... (`engine.query` is the case) keeps the identity form: it is how the user declares again.
+      // A declaration ... (`engine.query` is the case) keeps the identity form: it is how the user declares again. One such code does not: `engine.crs_assertion_conflict` gives no form, whatever came before (`nextFormFamily`).
formatRefusal.ts
-      // sends the same path and is refused again. A single file whose name holds `*` or `?` is
+      // sends the same path and is refused again. A form already offered stays (`fromOffer` in
+      // `runAdmitPath`, `nextFormFamily`): when a file whose name holds one of those four characters is
+      // gone, or a folder is at the file's path, by the time a declaration from the session-tier offer
+      // or a form's submit runs, this text shows with the identity form, or with the form that was
+      // submitted, and that form helps only once the file is back at its path.
+      // A single file whose name holds `*` or `?` is

Runs (each in its own shared hold, from D:/wt/idr/frontends/shell, TMP/TEMP=D:/wt-data/idr-words-1210/tmp):
- tsc --noEmit: exit 0. Log D:/wt-data/idr-words-1210/w/r-01-tsc.log.
- vitest run src/admission: exit 0, 11 files / 111 tests passed, 5.13 s. Log D:/wt-data/idr-words-1210/w/r-02-vitest.log.
- Hold logs m-01-hold.txt and m-02-hold.txt in the same folder. The first run waited about 1 minute for the machine turn.

Commit 2c8463b1 via git commit -s -F w/msg.txt; one non-forced push. Diff count 7214196d..HEAD: 45 files changed, 918 insertions(+), 182 deletions(-).

State: HEAD = origin head = 2c8463b125036cf73cdcfac3a11926c904f81a57; porcelain empty. df at start C: 47094 MB, D: 65623 MB; at end C: 47093 MB, D: 65548 MB.

Departures: no report file written at the REPORT PATH, because subagent report-file writes are refused; this message is the report. The script is node (w-01.mjs); the only other file in w is msg.txt.

REPORT PATH: state/consults/gates/2026-12-10-identity-declaration-route-for-session-tier-two-comment-pairs-worker-report.md

No call was refused.
