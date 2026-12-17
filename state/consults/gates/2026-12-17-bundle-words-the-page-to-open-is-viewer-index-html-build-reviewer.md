BUNDLE WORDS AT 67cf29bd, REVIEWER: PASS WITH NOTES; diff the form's three files within the ceiling yes; worker checks recomputed equal 7 of 7; clauses signed true 11 of 11; mod.rs comment only yes; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none; findings 0, of which before the merge 0

Reviewed: cut/bundle-words-the-page-to-open-is-viewer-index-html @ 67cf29bd4627e5384d20fa67f9e289a996e31aba (BASE b40883626adc1e119a9ddbd25c300931f3b14251, form and rulings read at MAIN 0b0b186bb239fca69808ef0e21cf6bd55a02af28).

**Start checks** (all as the brief expects, so I went on): rev-parse HEAD printed H (exit 0); status --porcelain printed nothing (exit 0); ls-remote printed H for the branch (exit 0); cat-file -t MAIN printed commit (exit 0); df -m: D: 191035 MB free, C: 98275 MB free (exit 0). Both are above the floors.

## Questions

**1. Does the diff match the form's change? Yes.**
- `diff --numstat BASE...H` lists only the three Scope files: KNOWN-LIMITATIONS.md 5/4, README.md 2/2 and kernel/src/bundle/mod.rs 1/1. That is 15 lines against the ceiling of 20 (exit 0, rv/n-01-numstat.log).
- I read `diff BASE H` whole (exit 0, rv/n-02-diff.log). It has three hunks:
  - the README bullet's last two lines;
  - item 12's text, re-wrapped from 3 lines to 4, and its comment line;
  - one `//!` line in mod.rs.
- H's only parent is BASE (rev-list --parents, exit 0, rv/n-25-parents.log).
- The form was added at 9c12278b, which is an ancestor of BASE (merge-base --is-ancestor, exit 0, rv/n-29-form-add.log). Record line 1 was appended later, at 8251214d.

**2. Do the worker's checks recompute equal? Yes, all of them.**
- My script is rv/n-09-checks.mjs and its log is rv/n-10-checks.log, which ends "CHECKS: 13 EQUAL, 0 NOT-EQUAL" and rc=0.
- It reads the six fences from the form at MAIN. Each matches the form's stated size and sha256 without a trailing LF: New R 235 bytes, Old R 186, New K 148, C 319, Old L 38, New L 57.
- None of the three files has a CR byte at BASE or at H.
- The form lists seven checks; I ran them as 13 sub-checks:
  - numstat gives the three files alone, 15 lines, within 20: equal.
  - README: New R occurs once in H's joined bullet and Old R zero times: equal. With New R put back to Old R, H's joined bullet equals BASE's: equal.
  - Item 12: New K occurs once in H's joined text: equal. With New K and its one space taken out, the text equals BASE's: equal.
  - C occurs once in the file, on item 12's comment line, just before ` -->`: equal. With C removed, the line equals BASE's line: equal.
  - mod.rs: New L occurs once, and no whole line equals Old L. Read as Record line 1 reads it, this holds: Old L is found once as a substring, inside New L. Equal. With New L put back to Old L, the file equals BASE byte for byte: equal.
  - Changed line widths: README 100, 98 and 60; item 12's text lines 99, 96, 96 and 84. All are at most 100, with the comment line not covered, as Record line 1 reads it. The comment line is 580 characters at H and 261 at BASE. Equal.
  - No other line changed: README lines outside the bullet equal BASE; KNOWN-LIMITATIONS lines outside item 12's text and comment equal BASE; mod.rs differs in one line only (Old L to New L). Equal ×3.
- Extra checks, not on the form, all true:
  - a greedy re-wrap of H's joined text reproduces H's lines, both in the README (two-space indent) and in item 12 (four-space indent);
  - Old L is a whole line exactly once at BASE.
- A second script, rv/n-22-clause-c.mjs (log rv/n-23-clause-c.log, rc=0), confirms that the form's New R and New K equal ADV-2026-12-16-29's first and second fences byte for byte.

**3. Does the worker's output match the diff? Yes; the only difference is how a span is drawn.**
- w-08-checks.log reports 14 PASS and 0 FAIL, rc=0. Every result agrees with mine.
- The one difference is presentation. The worker reports the README's changed span as lines 27-28. I report the joined-bullet span as lines 26-28, because I start at the line where Old R begins, which is unchanged. The two are consistent with the diff hunk.
- The KNOWN-LIMITATIONS span agrees: BASE 151-154, H 151-155.
- w-09-numstat.log is byte-equal to my numstat (cmp, exit 0).
- w-11-check.log shows rc=0 and no output. My own `diff --check BASE H` also gave rc=0 and no output (rv/n-30-diff-check.log).
- w-13 and w-14 end "verify:cites PASS" and "verify:quotes PASS", each with rc=0. I did not re-run them, because the brief allows no runs but git and my own scripts.

**4. Clauses against the code at H, by symbol.**

The three facts first:
- **F1** (renderer/bundle-viewer/scripts/serve-bundle.mjs, the handler passed to `createServer`, read at H in rv/n-11-serve-bundle.mjs.txt):
  - the handler appends `index.html` only when `rel` ends with `/`;
  - when `statSync` fails, or the target is not a file, it answers `res.writeHead(404).end('not found')`;
  - the `server.listen` callback prints an address ending `/viewer/index.html`.
- **F2** (kernel/src/publish/mod.rs `run_inner`, `Staging::create`, `Staging::write`, `Staging::finalize`, `viewer_bundle_path`; kernel/src/bundle/mod.rs constants):
  - The staging directory is `.<name>.staging-<hex>`, beside the destination, and is renamed onto it.
  - Inside it, the publish writes only `DATA_DIR` ("data", with its partitions), `STYLE_PATH` ("style.json"), `VIEWER_DIR` ("viewer", every asset prefixed `viewer/` by `viewer_bundle_path`), `MANIFEST_PATH` ("manifest.json") and `BUILD_INFO_PATH` ("build-info.json").
  - No file is written at the root other than the three JSON files.
- **F3:** `viewer/NOTICE.txt` is written beside `viewer/index.html` and `viewer/app.js`. The chain:
  - renderer/bundle-viewer/build.mjs writes `dist/index.html`, `dist/app.js` and `dist/NOTICE.txt`;
  - the shell's `bundled_viewer` (frontends/shell/src-tauri/src/publish.rs) reads `dist` through `ViewerAssets::from_dir`;
  - `bundled_viewer_license` sets `notice_path` to "NOTICE.txt";
  - `admit_viewer_license` refuses a `notice_path` that names no supplied asset, so every shell publish carries `viewer/NOTICE.txt`;
  - the doc on the bundle module's manifest type says the path is bundle-relative (`viewer/NOTICE.txt`).

New R:
- R1 "The bundle is a folder holding the data, a viewer page and a manifest": **true** (F2, F3).
- R2 "it opens in a browser, with your style": **true** by symbol. `STYLE_PATH` is written from `style.canonical_json()`, and the viewer reads `style.json` relative to `BUNDLE_BASE` (renderer/bundle-viewer/src/main.ts). That a map is seen rests on the walkthrough's record, not on any run of mine.
- R3 "once the folder is served over HTTP": **true** (F1).
- R4 "at `viewer/index.html` under the served address": **true**. F1's printed address; F3 with `viewer_bundle_path`; `BUNDLE_BASE = new URL('../', window.location.href)`.
- R5 "and the application does not serve it": **true**. git grep for createServer, TcpListener, tiny_http, hyper, axum, warp and actix in the shell's src-tauri/src and Cargo.toml and in kernel/src found nothing (exit 1, rv/n-19-server-grep.log).

New K:
- K1 "The page to open is `viewer/index.html` under the served address": **true** (F1, F3).
- K2 "the folder's own address holds no page": **true** (F2: nothing at the root but three JSON files and two folders).
- K3 "and that script answers `not found` there": **true**. Under F1, `/` becomes `/index.html`, `statSync` fails, and the answer is 404 'not found'.

C:
- C1 "ADV-2026-12-16-29 item 2": **true**. Item 2 orders the clause.
- C2 "the handler passed to `createServer` adds the page name only to a path ending in a slash, "if (rel.endsWith('/')) rel += 'index.html';"": **true**. The quoted span, verbatim and byte-checked by script, is one whole trimmed line inside the handler (rv/n-23-clause-c.log).
- C3 "answers a path that holds no file with "res.writeHead(404).end('not found');"": **true**. Same byte check, inside the handler. A path that resolves outside the root gets 403 first, but C does not claim otherwise.

Total: 11 of 11 clauses true. None is untrue, so nothing goes to the advisor.

**5. mod.rs changes in comments only, and New L is true. Yes.**
- One line changes, inside the module doc's ```text layout fence, so no doctest is affected.
- New L is true of the publish (F3).

**6. Main since BASE: nothing.** `diff --name-only BASE MAIN` over the three files printed nothing (exit 0, rv/n-24-main-since-base.log). BASE is an ancestor of MAIN (exit 0).

**7. The form's other lines: nothing outside its Scope changes.**
- Checks 7a to 7c and 2b/3b cover this: no other README sentence, no other item of KNOWN-LIMITATIONS (no item is renumbered), no other line of mod.rs.
- `diff --name-only BASE...H -- release` printed nothing (rv/n-27-release.log).
- The commit message (rv/n-26-commitmsg.txt, trailer lines left out) and both worker reports claim no publish or serve, nothing of release/v0.2 and nothing of file://.

**8. Posture:**
- (a) What docs/09 covers: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call: changes nothing. No viewer, shell, capability, protocol or engine path is touched.
- (d) Integration binaries: reaches none. The one kernel change is an inner doc comment and emits no code. Nothing was built to compare bytes, because the brief allows no build.

**Commands and exit codes:** every git read named above exited 0, except the server grep, which exited 1 (no match, which is the expected result). My two node scripts exited 0. Each exit code is written as the last line of its file in D:/wt-data/bundlewords-g1-1216/rv, files n-01 to n-30.

## Findings

None.

**Notes (not findings; nothing is asked of the piece):**
1. **The form's F3 points at the wrong file.** It says kernel/src/publish/viewer_assets.rs's "list of viewer assets names NOTICE.txt". The only `NOTICE.txt` in that file is in the test `traversal_and_absolute_paths_are_refused_before_anything_is_written`, in its list of paths that should be accepted. viewer_assets.rs writes nothing. The fact itself holds, through build.mjs, `bundled_viewer`, `bundled_viewer_license` and `admit_viewer_license`, as set out under question 4. The form is append-only, so I propose no words.
2. **K2 holds of what the bundle contains.** Another static server may show its own folder listing at the root. The sentence's subject, "that script", is the walkthrough's script, and nothing at the root is a page, so I sign K2 true.
3. **The worker's first report misstates the comment line's width.** It says item 12's comment line was "about 500 characters on main"; it was 261 at BASE. Record line 1 says only "past that width", which is true.

## Files and departures

**Files read** (paths shortened; each read by git show or git grep at the commit named, from D:/wt/bundlewords):
- At MAIN:
  - the form;
  - ADV-2026-12-16-29 and ADV-2026-12-16-47;
  - lead-data's reading;
  - both worker reports.
- At BASE and H: README.md, KNOWN-LIMITATIONS.md and kernel/src/bundle/mod.rs.
- At H:
  - renderer/bundle-viewer/scripts/serve-bundle.mjs;
  - kernel/src/publish/viewer_assets.rs;
  - kernel/src/publish/mod.rs;
  - frontends/shell/src-tauri/src/publish.rs;
  - renderer/bundle-viewer/build.mjs.
- Searched by git grep at H:
  - renderer/bundle-viewer/src/main.ts;
  - kernel/src/bin/publish-bundle.rs;
  - frontends/shell/src-tauri/src (origin.rs appeared in the results);
  - frontends/shell/src-tauri/Cargo.toml;
  - kernel/src.
- In the worker's folder: w-06-left.log, w-08-checks.log, w-09-numstat.log, w-11-check.log, w-12-commitmsg.txt, and the tails of w-13-cites.log and w-14-quotes.log.

**Paths needed and not given:** the brief did not name kernel/src/publish/mod.rs, frontends/shell/src-tauri/src/publish.rs, renderer/bundle-viewer/build.mjs, renderer/bundle-viewer/src/main.ts or kernel/src/bin/publish-bundle.rs. I needed them to sign F2 and F3, and read each at H inside the worktree, which the brief allows.

**Departures:**
1. One command included a stray `cmp` against a path that does not exist, D:/wt-data/bundlewords-g1-1216/build-1216-none, in my gate folder's parent. It read nothing, wrote nothing, and its result was discarded.
2. An early command printed parts of the worker's w-13 and w-14 logs in an order I had not meant. It was read only, and I re-read the files properly afterwards.
3. I did not re-run verify-cites or verify-quotes, because the brief allows no runs but git and my own scripts.

**Disk at the end:** D: 191034 MB free, C: 99505 MB free.

REPORT PATH: state/consults/gates/2026-12-17-bundle-words-the-page-to-open-is-viewer-index-html-build-reviewer.md

No call was refused.
