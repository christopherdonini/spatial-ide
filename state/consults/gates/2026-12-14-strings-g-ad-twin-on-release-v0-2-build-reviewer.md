# G-AD's twin on release/v0.2: the reviewer's full build gate at e76f4d73

*Filed by the custodian. The report of the reviewer's full build gate of PLAN node strings-g-ad-twin-on-release-v0-2 (node:strings-g-ad-twin-on-release-v0-2@build-gate-reviewer), reading the branch cut/strings-g-ad-twin-on-release-v0-2 at e76f4d736703e1cd465ae4ad73d01d089776d057 against release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1 (draft PR 414), under the form `governance/forms/frontends/G-AD-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` as committed at 60b9464033c3a1870820be61d80759ab25aadf4d. By the facts script its first call was at 2026-12-14T20:06:34.746Z and its last at 2026-12-14T20:14:22.880Z; model claude-opus-5-5 only; calls: Bash 58, Read 54, Grep 2, SubagentHandback 1. 29 Bash calls started in the main checkout, the default starting folder; none named it in its command. Received before 2026-12-14T20:22:35Z. The report as handed back, 17895 bytes, sha256 6b14fc6b5bed6a066d6d99122cb3c5c58ab41df98605f12562c1b6b7c73079d6.*

*Gate-log row 1125 (state/gate-log.json).*

---

G-AD TWIN BUILD AT e76f4d736703e1cd465ae4ad73d01d089776d057, REVIEWER: PASS WITH NOTES; strings byte-equal: 15 of 15; other News byte-equal: 4 of 4; clauses untrue: 0; carried clauses borne out: 12 of 14; D-7 closed; 4 files, 55 lines; M-AD1 and M-AD2 as the form: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1

Reviewed: cut/strings-g-ad-twin-on-release-v0-2 @ e76f4d736703e1cd465ae4ad73d01d089776d057 (base B = 4c7f9dd553866f8291b9780634bd23f614168ed1). PR 414, draft, base release/v0.2, head H (r-18).

Preflight (r-01-preflight.txt, exit 0): `rev-parse HEAD` printed H; `ls-remote` printed H; `status --porcelain` was empty.

Verdicts by AUTONOMY §22. Correctness: none. Evidence: none. Documentation: finding 1, which must be fixed before the merge.

## Items

**1. The fifteen strings** (r-02-strings.mjs: a script error, exit 1, replaced by r-03-strings.mjs; output in r-03-strings.out, exit 0)
- Each New was taken from the twin form's §0.1 fence. For strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 15, 18, 20, 21, 23 and 25, the script found all of the following, so the count is 15 of 15:
  - it equals source-a.md's text after "N: " (for 15, string-15-message.md's text after "For string 15 I want instead: ");
  - it equals G-AD's New fence at b02f32e9;
  - its constant at H is declared once, on one line;
  - the literal equals the New. For 4 and 5 it is one space plus the New;
  - the quoted literal and the New text each occur once across reopenNotices.ts and saveProject.ts;
  - the twin form's Old equals the line at B, and that line is gone at H.
- U+2019 occurs once each in 7 and 9.
- Clause by clause at H, by file and symbol. Every clause is true; none is untrue and none is cannot say:
  - **1.** "already open in this window": true. `reopenRefusalPlace` (openProject.ts) gives it only when `fieldValue(refusal,"project") === heldProject`. "It was left unchanged": true. In `Projects::open_project` (kernel/src/project/mod.rs), `ProjectLock::try_lock` maps `Held` to `OpenElsewhere` before any `write_machine_file` or `replace`. T-18 exists in App.reopen.test.tsx.
  - **2.** "opened with the current data": true. The not-found path (`data_at`) or the re-link path leads to `host.open_under` on the current file, and `check` comes from `file.dataset.check(&ds)`. "The data differs … when it was saved{parts}": true. `reopenApply` shows it only for a non-empty check without a re-link.
  - **4 and 5.** True. `partsOf` fills `{observed}` from `ObservedChange` (size, mtime, footer-length, footer-hash; `opened_of`) and `{admission}` from `AdmissionChange` (crs, identity). Each part is added only when its list is non-empty, with one joining space.
  - **6.** True. `Data::NotFound(Some(name))` arises only in `data_at`'s machine-location arm, when the recorded path is missing. Its name is the last component of that path, passed through `bounded`, and then `fileNotFoundNotice` fills it in.
  - **6 and 7**, "Choose the data file to reconnect it to the project": true. `RELINK_CHOICE` leads to `handleRelink`, then to `reopenPath` with `relink`, and `open_project` opens the chosen path and writes `locations.json` from the relinked bytes. On this route no project-relative locator exists, so the next open's `data_at` takes the machine location, which is the chosen file.
  - **7.** True. `data_at` returns `NotFound(None)` when there is no `locations.json` or no entry for the dataset's uri.
  - **9.** True, all three clauses. `read_lineage` (session_history.rs) gives `NotTheRecordedOne` for a present folder file or machine file whose lines do not hash to the recorded member, and never returns such a file as the lineage. `lineagePlaces` shows S16 for either.
  - **10.** True, both clauses. `Projects::save` always writes `Lineage::NotKept`. A later save of an open with a Kept file on disk is refused with `SaveFailure::LineageNotKept` before any write. S17 shows only when the member is Kept: `previous_file` is non-null only for Kept, and so are `Recorded` and `RecordedWithLinesAfter`.
  - **12.** True. `view_state` gives `SavedInAnotherSpace` when the data's space differs or is absent ("no space"). `reopenApply` shows the notice and sets `view` to null, so the fit runs.
  - **15.** True, all three clauses:
    - "not opened in this window": the `refused` outcome of `admitProject`;
    - "Any statements … came from the project file": `OpenProjectRequest` (protocol/skp/src/v0/commands.rs) carries only skp, folder, cancel_key, answer and relink, and `open_project` builds `OpenDatasetRequest`'s `crs_assertion` and `identity` from `file.dataset.admission()`;
    - "None were entered in this window": `runAdmitPath` sets `formFamily` to null for a reopen (AdmissionPanel.tsx; T-11).
  - **18.** True. The `open_project` command (src-tauri commands.rs) maps a `spawn_blocking` join failure to `SkpError::protocol("open_project_panicked", …)`. `SkpError::protocol` writes the code as `skp.{name}` (error.rs), and that code routes to S-PANIC. "may still be holding … until you close it": true as hedged. If the panic happens after `saved.push`, the lock stays in `saved`, for example in `opened_of`'s `expect` or `unreachable!`. If it happens before, the lock is dropped on unwind.
  - **20.** True, all three clauses. `readStyleDocument` sets `colourByNotRestored` when the match column is not in `projectionFor(describe)` (App.tsx `handleReopened`), and keeps the rest. A save sends `toStyleDocument(input.style)`, the style shown (`workspaceOf`).
  - **21.** True. When `readStyleDocument` returns null, `DEFAULT_STYLE_STATE` is applied. A save then sends the default.
  - **23.** True. `judge` (resolver.rs) gives `MachineRecordedOnly(ThroughLink)` for data inside the folder that was reached through a link. With only the machine record, another machine has no location for the data.
  - **25.** True. `Projects::save` returns `FolderHoldsProject` on a first save when `symlink_metadata(target)` succeeds, and `skp_error_of` maps that to `skp.project_folder_holds_project`. `createProjectSaver` shows the New exactly, with no timed suffix. D-4 stays declared.
  - **Placeholders:** the same at B and at H for all 15 (r-26-header-rest.out).

**2. Gap D-7** (reads only; the outputs are r-04-symbols.out, r-05-codes.out, r-06-protocol-fn.out, r-09-file-rs.out and r-10-misc.out)
- The 11 kernel and protocol clauses marked "carried" or "KL n" in §2.1 are each borne out at H, as item 1 shows. They are the clauses of strings 1, 2, 6 (KL 73), 6 and 7 (KL 62), 7, 9, 10 (KL 71), 15 (hive-key comment), 18, 23 (KL 69) and 25.
- The §2.2 clauses marked "carried" are ruling provenance, not code:
  - the header's "the rest from ADV-2026-11-20-05 item 2" is borne out: all 13 non-human constants at H equal that item's rows byte for byte, with the marker stripped (r-26);
  - the header's "S8's by the human's approval of ADV-2026-11-21-12": cannot say;
  - the bullet's "the words the worker of step 1 wrote … ADV-2026-11-21-14 item 2": cannot say.
  - Both cannot-say clauses are byte-carried from B's Old, and H does not touch what they say.
- KL items 62, 69, 71 and 73 and the hive-key comment each hold at H. Item 71's paraphrase "a line says that a save of it will be refused" stays true of New 10. The hive-key item quotes only R-ENG's unchanged first sentence.
- D-7 is closed for kernel and protocol.

**3. The other News** (r-12-other-news.mjs; output in r-12-other-news.out, exit 0, 4 of 4)
- **Header:** it equals §2.2's eight-line fence with the 4-space indent removed. It occurs once, directly after the opening `/**`, and is followed by the unchanged bullets. The 5-line Old is present at B and gone at H.
  - Line 1 is unchanged and true.
  - The list of 12 names matches the 12 Part AD constants; "S19" is `VIEW_NOT_APPLIED`.
  - "approved with ADV-2026-12-06-14 item 4, which keeps the space …" is true. Item 4 of adv-06-14-draft.md keeps the joining space, and the human's message approves ADV-2026-12-06-14.
  - "R-ENG's words are the human's of 2026-12-06": true. The ruling cite ADV-2026-12-06-34 item 2: cannot say (the ruling was not given; it is consistent with both forms).
  - "copied by script from the filed source …": true. w-01-texts.mjs reads source-a.md and string-15-message.md, and w-05-change.mjs writes from those texts.
  - The two provenance clauses are as in item 2.
- **saveProject.ts bullet:** it equals PR 412's four added lines, once at H, and the Old is gone. "strings 23 and 25 … approved with item 4 … copied by script from the filed sources" is true. "Every other string … step 1 … ADV-2026-11-21-14 item 2" is carried, cannot say.
- **Test line:** it equals PR 412's added line, once. Its clause is true: with an empty admission list, `partsOf` adds no admission part, and "how the data was opened" occurs once in New 5 and in neither New 2 nor New 4.
- **e2e includes:** both equal PR 412's added lines, once each. "File differences: mtime." equals New 4 with mtime. "Differences in how the data was opened" is New 5's prefix and is absent from New 2 and New 4. Both are true for E-CHANGED's mtime-only change.

**4. The Olds and the kept text** (r-03, r-12 and r-13-old-span.mjs; output in r-13-old-span.out, exit 0)
- Every §0.1 Old, the header Old, the bullet Old, the test Old and the two e2e Olds are gone at H. No Old fragment remains anywhere outside governance/, state/ and site/.
- These are each one line, byte-equal at B and H: `RELINKED_FILE` (string 3), `WORKSPACE_TEXT` (string 19), the W-TEXT doc, the R-ENG doc comment, the S12 doc and the doc above string 23.

**5. The ceiling** (r-15-git.out)
- numstat B to H: reopen.mjs 2/2, reopenNotices.test.ts 1/1, reopenNotices.ts 21/18 and saveProject.ts 6/4. That is the four §7 files only, 30 + 25 = 55, within the ceiling of 80.
- The three-dot count is the same, and round.diff is byte-equal to `git diff B H` (cmp exit 0).

**6. No merge of main** (r-15)
- The merge-base of origin/release/v0.2 and H is B, which is also origin/release/v0.2.
- `rev-list B..H` gives H alone. H has one parent, B.

**7. Declared unchanged:** none changed. round.diff touches only the 15 literal lines, the header, the bullet, one test line and two e2e lines. No builder, `partsOf`, `reopenRefusalPlace`, `lineagePlaces`, `reopenApply`, `admitProject`, `hiddenTextMembers`, saver branch, strings 3 and 19, R-ENG doc, command, `capabilities/`, kernel, engine, protocol, ADR, walkthrough, KNOWN-LIMITATIONS or e2e README changes.

**8. Tests, mutations and the byte check** (r-19-mut-read.out, r-20-bytecheck-read.out, r-21-checks-read.out, r-22-verify-read.out and r-23-vm-and-tests.out)
- **Test lines:** the only test line changed is the literal's line in reopenNotices.test.ts. The two reopen.mjs lines are suite lines sanctioned by §2.3.
- **Mutations:** w-10-mut.mjs applies `check.admission.length >= 0` (M-AD1), and for M-AD2 also restores the literal to "admission". It reverts both files in `finally` and compares their hashes.
  - The "before" hashes (dd4121… and c28a0e…) equal H's blobs and the files on disk now (r-19).
  - M-AD1: vitest exit 1, with 1 failed and 2 passed of 3. `the changed-file notice names each component` failed at "an empty list is not named", line 31, column 105, at H. The other two tests of the file (`the slots are filled as given…` and `replaces hidden characters…`) passed.
  - M-AD2: exit 0, 3 of 3 passed.
  - Both runs report restored=true. This matches the form.
- **Byte check** (w-06):
  - Step 1 reads the 15 constants with a JSON parse against the filed sources and G-AD's fences, and reports that the W-TEXT and RELINKED_FILE lines equal B's. Its regex's character class can cross a newline, so "within one line" is not strictly enforced. My r-03 matches within one line and gets the same result, so this is not a finding.
  - Step 2: both spans and both includes, with no admission-remediation const. As asked.
  - Step 3: it uses `noticeText`'s regex. reopen.mjs's `noticeText` uses the identical pattern.
  - Step 4: does not arise.
  - Step 5: the bullet equals PR 412's four lines.
  - Log: BYTE CHECK OK. It covers §4.4 and its step 5.
- **Checks** (w-07): these real checks cover the change: only four files, 55 ≤ 80, no docs/walkthrough/KL/admission-remediation, no Old left, every removed line a named Old, and the five lines that stay. The exception is its "added lines" line; see finding 1.
- **verify** (w-08-verify.log): rc=0, 123 test files, 1570 tests passed. The log does not name a commit. Product CI — shell at H passed.
- **verify-mutation:** no record calls a `verify-mutation` run an observation of a mutation. The only hit is the form's own rule.
- The worker report names the test text by line with "Mutations at head e76f4d73…", so the commit id is named.
- I ran no test.

**9. The e2e README** (r-14-readme.out)
- It is out of the piece; its diff from B to H is empty.
- The Reopen entry's R4 ("S9's own-window place"), R9 ("S11 names it") and E-CHANGED ("the notice names `mtime` alone") stay true at H. No sentence of it is made untrue.
- The twin's `reopen.mjs` series (§4.5 and §9) is not in my reference set, so I cannot say whether it has run.

**10. CI** (`gh pr checks 414`, exit 0, r-16-pr-checks.out; with workflow names, r-17-pr-checks-workflows.out, exit 0)
- pull_request runs:
  - DCO sign-off ("every commit is signed off"): SUCCESS;
  - Exposure scan ("no profile path in the range"): SUCCESS;
  - Ported notices ("ported-notices"): SUCCESS;
  - Product CI — shell ("typecheck · build · vitest · cargo test", and "tauri build (NSIS, build-only, no signing)"): SUCCESS.
- Push runs, also present: Ported notices SUCCESS; Product CI — shell, both jobs SUCCESS.
- None is running. No workflow differs from Amendment 1 item 8. Governance CI, Rust fmt, Product CI — Rust workspace and Product CI — bundle viewer did not start. The only difference is the extra push-event runs of two expected workflows.

**11. Block-on-sight:** none seen. On item 1: the form commit 60b94640 is at 18:38:02Z on main, the span check was generated at 18:38:15Z and filed at 2a6fa166, and H is at 19:28:35Z (r-24-order.out). Items 13 to 16 are none seen.

**12. Posture**
- (a) docs/09: changes nothing. Only display text and comments change, and no command, capability, approval or audit path is touched.
- (b) ADR-019 and ADR-020 data-plane admission: changes nothing. No data-plane code is touched.
- (c) Page calls (commands.rs and `capabilities/`): changes nothing. Neither is touched.

**13. Findings**
1. **The vacuous check in w-07.**
   - Place: D:/wt-data/twin-gad-build-1214/w/w-07-checks.mjs, and the worker report's "Step 5 output" list.
   - What: the line reads, verbatim: `ok(added === 6 + 21 - 0 - 0 + 1 + 2 + 0 || true, "added lines " + added);`. It cannot fail, yet "ok added lines 30" is reported among the checks. The figure itself is borne out by numstat at H (30 added; r-15).
   - Class: Documentation. Must fix before the merge: yes. Words only: yes.
   - Fix: the PR body or the closing amendment says that line is a print, not a check, and cites the numstat at H for the 30 lines added.

## Files read
- **Reference folder:** SIZES.txt, round.diff, numstat.txt, worker-report.md, twin-form.md, gad-form-at-b02f32e9.md (§0.1 to §2.2, §4.2 to §5, §7 to §10, Amendments 3 to 5), source-a.md, string-15-message.md, pr412-net.diff (by script and grep), span-check-output.md (header), adv-06-14-draft.md, human-approval-06-32-14-11.md and adv-11-20-05.md.
- **Worker's folder:** w-01-texts.mjs/.log, w-05-change.mjs/.log, w-06-bytecheck.mjs/.log, w-07-checks.mjs/.log, w-08-verify.log (head and tail), w-09-msg.txt, w-10-mut.mjs/.log, w-10-M-AD1.log and w-10-M-AD2.log.
- **D:/wt/twin-gad at H:**
  - frontends/shell/src/project/: openProject.ts, reopenNotices.ts, saveProject.ts and reopenNotices.test.ts (by grep);
  - frontends/shell/src/style/document.ts (`readStyleDocument`);
  - frontends/shell/src/attributes/projection.ts;
  - frontends/shell/src/App.tsx (the `reopenApply` call);
  - frontends/shell/src/admission/AdmissionPanel.tsx (by grep);
  - frontends/shell/src/App.reopen.test.tsx (by grep);
  - frontends/shell/e2e/reopen.mjs (`noticeText`) and frontends/shell/e2e/README.md (by grep);
  - frontends/shell/src-tauri/src/commands.rs (`open_project`);
  - kernel/src/project/mod.rs (`save`, `open_project`, `open_error_of`, `opened_of`, `data_at`, `view_state`), resolver.rs (`judge`, `reached_through_link`), file.rs (by grep), store.rs (`try_lock`);
  - kernel/src/session_history.rs (`read_lineage`, `lineage_file`), kernel/src/skp.rs (`open_under`) and kernel/src/dataset_ref.rs (by grep);
  - protocol/skp/src/v0/commands.rs (`OpenProjectRequest`) and protocol/skp/src/v0/error.rs (`protocol`);
  - KNOWN-LIMITATIONS.md items 62 and 64 to 75, and the hive-key item's comments.

## Paths needed and not given
These are needed for three provenance clauses, which I marked cannot say:
- the ADV-2026-11-21-12 directive (S8's provenance);
- ADV-2026-11-21-14 (item 2);
- ADV-2026-12-06-34 (item 2).

## Departures from the brief
1. r-04 ran `cd D:/wt/twin-gad && git grep …`. The brief says no cd and the `git -C` form. It was read-only, and every other git call used `-C`.
2. r-15-git.out holds the raw output of `git cat-file -p H`, including the author, committer and trailer email addresses, in my folder. This report carries none of them.
3. r-02 stopped on a script error (exit 1) and was replaced by r-03, a new file made by sed from r-02. Nothing was overwritten.
4. I added `gh pr checks 414 --json …` (r-17) and `gh pr view 414` (r-18) to get workflow names and the PR head.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-reviewer.md

No call was refused.
