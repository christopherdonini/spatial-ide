REPEATED GEO MEMBER, MAIN IN: PUBLISHED 43d732556377e47a00b054cc32c4fad7d6b7d67f; main 7fd44e884; item 108 bytes equal yes; rest of the file equal to main's yes; other files changed by hand 1 (engine/README.md); tests exit 0, 0; cites exit 0; quotes exit 0; test-claims exit 0

Merge: one conflict, KNOWN-LIMITATIONS.md only; resolved with main's item 107 in place, a blank line, then mine as 108 (script w-70-resolve.mjs). Comparison script w-71-cmp.mjs, exit 0: file with my item cut out equals main's file byte for byte; my item with "108. " cut off begins with the ruled fence (2130 bytes, sha256 a63b464e... matches), followed by my one comment line.
README: "Declared limits" 107 became 108, and the Open and admission row's cite became "KNOWN-LIMITATIONS 108". At main the list held no entry for main's 107 (it ended at 53); main's 107 is a shell item, I did not add it. No other mention of the number in my six files or test comments (grep).
Numstat against main (second parent): KNOWN-LIMITATIONS 6/0, engine/README 2/2, error.rs 5/2, geoparquet.rs 352/0, engine test 500/0, kernel test 83/0 (same six files, 948). Against my first parent the diff is main's drift (docs and state files only, nothing of mine).
Runs: git diff --check exit 0; verify-cites PASS; verify-quotes PASS; verify-test-claims PASS (the exit codes were printed in output the tool cut; PASS lines read from logs w-72, w-73, w-74); one hold (m-08): engine geo_metadata_declared_twice 7 passed, rc 0 (w-75-eng.log); kernel geo_metadata_declared_twice_skp 1 passed, rc 0 (w-76-ker.log). Pushed alone; ls-remote shows the branch at the head above; status clean. No pull request.
Departures: the verify scripts' own exit codes were not individually visible (see above); the trailer carries the harness's Claude-Session line as well as the Co-Authored-By line. 
REPORT PATH: state/consults/gates/2026-12-23-what-the-geo-metadata-declares-names-piece-2-main-in-worker-report.md
No call was refused.

---

The custodian's note, not the worker's words: main taken into the branch of piece 2 of the names group before its build gates, as it arrived (1972 bytes, sha256 26aab2b4b403b37d88bb3d414a461874fda027f4b5d8b6ed7641fc9de6675416). The head, the merge's base and the changed files were read from git by the custodian and agree with it.
