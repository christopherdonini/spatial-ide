# The reload keys: the main-in of main at 68cb82c0, the worker's report (two hand-backs)

*Filed by the custodian. The worker (by the facts script, claude-sonnet-5-5 (44); its records 2026-12-13T15:30:55Z to 2026-12-13T15:54:48Z; its 13 calls matched to the main checkout are by the tool's working directory alone, none names a path there) ran the main-in under ADV-2026-12-13-13 items 1 to 3, 5 and 6. It stopped at its step 4, the cite check, and handed back; that message was saved by the Write tool with the harness indent removed (2900 bytes, sha256 fa3b5c4b83150e946bfc0ec68452c9c53b7d4ef2934676f549dfd5fb838d60dd). It went on under ADV-2026-12-13-19 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-19-the-reload-keys-main-in-stopped-at-its-cite-check-the-second-attempt-once-the-two-stale-shortened-target-entries-removed.md`) and handed back once more (2722 bytes, sha256 577f9e19585e970f592a3b6eb0d4a4397b6582584d8674e1cc1b3c9ab397428b). Both are below the rule, unchanged. The custodian read the three logs' last lines (rc=0 each), the branch's head on origin (7d0ce1df79c82263f1a1fa468129f440df5750ce) and its two commits by git.*

---

## The first hand-back

KEYS MAIN-IN AT bed1709a: STOPPED at step 4: verify-cites exit 1 (2 shortened-target list errors); merge commit made locally, not pushed, no runs made

Step 1 (w-01-entry.txt): HEAD = bed1709a720b611903a833a60728b52905778d05; status empty; branch cut/reload-asking-first-or-off-in-the-installed-build; ls-remote printed K; cat-file M = commit, T = tree. Disk (w-01b-disk.txt, MB available): C: 43853 (floor 40960), D: 240146 (floor 30720). Ref check (w-00-refcheck.mjs, rc=0): KNOWN-LIMITATIONS.resolved.md 321505, e2e-README.resolved.md 135409, ADR-037.resolved.md 37441, MERGE.txt 855, ruling-13.md 5255, all sha256 equal to the sizes files; ALL-OK.

Step 2: merge --no-ff --no-commit rc=1; the unmerged list was exactly KNOWN-LIMITATIONS.md, docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md, frontends/shell/e2e/README.md. Three resolved files copied and added. Index check (w-04-check.txt), CHECK-OK: cached-vs-T lists the three; staged sha256 of each equals SIZES.txt; no unmerged; cached-vs-M lists exactly the nine MERGE.txt paths; numstat "2 0 Cargo.lock" and "7 0 Cargo.toml", two lines only.

Step 3: commit -s rc=0 with the ruled message. Heads (HEAD, HEAD^1, HEAD^2): c8c163d2e4311dda5e55ebd8b2ccbd144c04645a, bed1709a720b611903a833a60728b52905778d05, 68cb82c066a63e44d01188321fbd90f7b1e67904. H = c8c163d2e4311dda5e55ebd8b2ccbd144c04645a, local only.

Step 4: verify-cites rc=1 (full log w-05-cites.txt: 310 advisory lines, then the FAIL). Last lines, verbatim:
verify:cites FAIL — 2 shortened-target list error(s):
  - {"path":"state/consults/2026-11-29-one-shared-build-folder-for-dependencies-architect-consult.md","cite":"frontends/shell/src-tauri/Cargo.toml:105-107","commit":"c7fa750167013d8ba89c1ad90a76dece25b38040"}: the cite resolves in the tree as written
  - {"path":"state/consults/2026-11-29-one-shared-build-folder-for-dependencies-architect-consult.md","cite":"frontends/shell/src-tauri/Cargo.toml:99-104","commit":"c7fa750167013d8ba89c1ad90a76dece25b38040"}: the cite resolves in the tree as written
(Paraphrase: a pinned cite in that consult is flagged as resolving in the merged tree, apparently because the branch's 7 added Cargo.toml lines shift it; the consult file is main's, untouched by the merge.) The error is not a refusal of a call.

Steps 5 to 8 not run: no npm ci, verify, cargo test, or push. Porcelain after step 4: empty. The branch tip on origin is still K.

Departures: none. Off-scope: none done.

Files written (all in D:/wt-data/keys-mainin-1213/w): w-00-refcheck.mjs, w-00-refcheck.txt, w-01-entry.txt, w-01b-disk.txt, w-02-merge.txt, w-03-check.mjs, w-04-check.txt, f-msg-merge.txt, w-05-cites.txt. D:/wt-data/keys-mainin-1213/tmp created, empty.

Self-check: interfaces read from the actual refs; claims point to the logs above; no user-facing text written; model Sonnet 5.5, no override, no handoff.

No call was refused.

## The second hand-back

KEYS MAIN-IN AT bed1709a: PUBLISHED 7d0ce1df79c82263f1a1fa468129f440df5750ce; merge c8c163d2e4311dda5e55ebd8b2ccbd144c04645a; list 7d0ce1df79c82263f1a1fa468129f440df5750ce; npm ci exit 0; verify exit 0; cargo test exit 0; cite check exit 0

Second attempt (steps 4a to 8), from H.
4a: HEAD = H, porcelain empty. Ref check (w-05b-ref19.txt, rc=0): ruling-19.md 2387 and list-remove.json 710, sha256 equal to SIZES-19.txt, ALL-OK.
4b: list script (w-05d-list.txt, rc=0): "after sha 716a3c44c12d3411602444389cbc5a02ce676f5bdd21e2a7b1c2c0ee384bd3a9 bytes 13479" then "LIST-OK". Numstat: "0	2	scripts/plan/verify-cites-shortened-target.json". Commit rc=0. Heads (HEAD, HEAD^): L = 7d0ce1df79c82263f1a1fa468129f440df5750ce, H = c8c163d2e4311dda5e55ebd8b2ccbd144c04645a.
4c: verify-cites rc=0 (w-05e-cites.txt); last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5255 file(s) resolves. (310 loose reference(s) advised above.)"
Step 5: npm ci rc=0 (w-06-ci.log). Last line before the rc is the npm warn "npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow." Porcelain empty.
Step 6: verify rc=0 (w-07-verify.log). Vitest: "Test Files  141 passed (141)", "Tests  1758 passed (1758)". Other parts: "== 76 passed, 0 failed ==" and "== 30 passed, 0 failed ==". The node-test and cargo-style lines in the log show no failures. Porcelain empty.
Step 7: cargo test --locked rc=0 (w-08-cargo.log). Finished `test` profile in 13m 21s. Result lines:
- src\lib.rs: test result: ok. 129 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 10.89s
- src\main.rs: test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
- tests\sole_caller_scan.rs: test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
- Doc-tests spatial_ide_shell_lib: test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
Porcelain empty. Diff of the two Cargo files from M to L: "2	0 Cargo.lock", "7	0 Cargo.toml" only.
Step 8: one push, bed1709a..7d0ce1df. ls-remote: 7d0ce1df79c82263f1a1fa468129f440df5750ce refs/heads/cut/reload-asking-first-or-off-in-the-installed-build.

Files written in D:/wt-data/keys-mainin-1213/w: w-05a-ref19.mjs, w-05b-ref19.txt, w-05c-list.mjs, w-05d-list.txt, f-msg-list.txt, w-05e-cites.txt, w-06-ci.log, w-07-verify.log, w-08-cargo.log, m-01-hold.txt, m-02-hold.txt, m-03-hold.txt. The first attempt's files stay as before. The target D:/wt-targets/keys was created by cargo.
Departures: none. The report path in the brief was not written, since the final message is the report.

No call was refused.
