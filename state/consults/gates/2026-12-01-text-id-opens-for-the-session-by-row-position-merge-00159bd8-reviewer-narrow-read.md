*Filed by the custodian: the hand-back of the reviewer's narrow read of text-id's merge commit 00159bd8a3234a23e029347b43d466f43594ccd0 (the form `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`, Amendment 22). It gives no gate verdict and takes no gate-log row. The merge's worker report is `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-merge-00159bd8-worker-report.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T02:11:17Z, and its report was received before 2026-12-01T02:17:32Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T02:10:24Z to 2026-12-01T02:16:31Z, 81 on claude-opus-5-5; its calls: Bash 80, Read 10, Grep 2, SubagentHandback 1; 40 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 13525 bytes, sha256 364edd4cfc1580c49e8c60cc7bdfec19409294bb371e96e79f30932e73642d45. Its words are the reviewer's.*

---

NARROW READ: text-id's merge 00159bd8 (reviewer): held; brought the route's commit only; both-sides files clean; executable lines brought none; series at b7a3dae6 stands; own diff unchanged; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0
cut/text-id-opens-for-the-session-by-row-position @ 00159bd8a3234a23e029347b43d466f43594ccd0 (code read by git in D:/wt/textid; records read at main 5f588a2680364fb1981a7b6daa57e297a23fec63 in D:/wt/read-1201c; the merge worker's logs in D:/wt-data/textid/routein-1201; my logs in D:/wt-data/textid/routein-nr-1201, nr-01 to nr-17)

Everything below is paraphrase unless it is marked verbatim. Line numbers point into 00159bd8 unless they name another commit. This is a narrow read. It gives no gate verdict and takes no gate-log row.

**Starting and ending state.** At the start and again at the end, `git -C D:/wt/textid rev-parse HEAD` printed 00159bd8a3234a23e029347b43d466f43594ccd0, and `git status --porcelain` printed nothing. The read checkout stayed at 5f588a26 with a clean status. I made no edit, commit, stash, checkout, reset or push, and I ran no build, test, npm, cargo, app or e2e. The one git command that wrote anything is disclosed in §4: it wrote tree objects into the object store.

## 1. What the merge brought (nr-01 to nr-06)
- **The topology.** The parents of 00159bd8 are b7a3dae6 and 50a6b0f5. The parent of 50a6b0f5 is 7fa66a68. The merge-base of b7a3dae6 and 50a6b0f5 is 7fa66a68, which is an ancestor of b7a3dae6 (through fc6d4b00). `git log b7a3dae6..00159bd8` lists only 00159bd8 and 50a6b0f5, so the route's one commit is all the merge brought in.
- **The files.** `git diff --name-status b7a3dae6 00159bd8` and `git diff --name-status 7fa66a68 50a6b0f5` give byte-identical output (`cmp`): three files, each M.
  - `frontends/shell/MANUAL-WALKTHROUGH.md`
  - `frontends/shell/src/admission/AdmissionPanel.tsx`
  - `frontends/shell/src/skp/types.ts`
- **The numstat** is identical on both sides: 1/1, 6/1 and 1/1.
- **The added and removed lines.** The `+` and `-` lines of the two diffs, without the `+++` and `---` headers, are byte-identical and in the same order (`cmp`): 11 lines on each side. The per-file sha256 of those lines also match for all three files (nr-06).
- **The worker's own checks** (ri-03-check.txt) report EQUAL with counts 2, 7 and 2. Those checks ran on the staged index before the commit. Mine ran on the commit, and they agree with the worker's.
- **The commit message's claim** is that the merge resolves nothing by hand. It holds:
  - `git show --cc 00159bd8` prints no hunk.
  - The tree that `git merge-tree --write-tree` gives in §4 equals the commit's tree.

## 2. The files both sides changed (nr-07, nr-08)
- **The intersection.** The names in 7fa66a68..b7a3dae6 (text-id's side, 170 files) and in 7fa66a68..50a6b0f5 (the route's 3 files) have three files in common: the same three as above.
- **The merged result, read against both sides,** for each file:
  - The `+`/`-` lines of 7fa66a68..b7a3dae6 equal those of 50a6b0f5..00159bd8. So text-id's side arrives whole.
    - MANUAL-WALKTHROUGH.md: 35 lines on each side.
    - AdmissionPanel.tsx: 86 on each side.
    - types.ts: 11 on each side.
  - The `+`/`-` lines of 7fa66a68..50a6b0f5 equal those of b7a3dae6..00159bd8 (§1). So the route's side arrives whole.
  - No line of either side is lost or doubled.
- **The hunks do not overlap.** Text-id's hunks in AdmissionPanel.tsx sit at its import, the `owner` doc, the new offer functions after `declarationOptions`, `reopenPath` and the render. The route's two hunks are inside the `openLivenessText` doc (272-276) and the D1/D2 doc (426). In types.ts, text-id changes `SKP_VERSION`, `set_aside_file_id`, `set_aside_column` and `OpenProjectRequest`, and the route changes the `candidate_columns` doc line (150). In the walkthrough, text-id adds its own Part, and the route changes row AG4 (2116).

## 3. Whether the series still stands for the merged head
**Whether a line is executable.** None of the 11 lines is executable (nr-14 shows each hunk at `-U0`).
- MANUAL-WALKTHROUGH.md:2116, row AG4 (-1/+1): walkthrough text. Its only change is "Open GeoParquet" becoming **Open GeoParquet…** and "Open the disclosure" becoming "open the disclosure".
  - No script, workflow or test parses the walkthrough's rows (nr-12; the second search, of `scripts/`, `.github/` and the shell's scripts, finds nothing).
  - Its mentions in e2e files are comments or fixture-regeneration messages.
- AdmissionPanel.tsx:272-276 (+5): JSDoc lines inside the `/** … */` block of `openLivenessText`.
- AdmissionPanel.tsx:426 (-1/+1): a JSDoc line above `DECLARE_IDENTITY_LABEL`. Only "each is shown" becomes "D1 is shown".
- types.ts:150 (-1/+1): a JSDoc line of `IdentityInfo.candidate_columns`. Only the cite "(§8's" becomes "(`SKP-V0.md` §8's".
- No type, test, fixture, suite or Rust file changes. `git diff --name-only b7a3dae6 00159bd8` over `docs`, `engine`, `kernel`, `protocol` and `frontends/shell/src-tauri` lists 0 files.
- **The one test that reads this text.** `src/admission/noCut2Language.test.ts` reads every `src` `.ts`/`.tsx` file line by line and flags "cut-2" on non-comment lines. Each added line starts with ` *`, and none holds "cut-2", so it passes by construction.
- **Other source scanners** (nr-13): noCoordinateLeak, the boundary tests, the console tests and citationIntegrity. Their patterns either strip comments, look only at import specifiers, or scan other folders. None matches these lines.

**The comments the merge brought, at the merged head.**
- **The `openLivenessText` paragraph (272-276).** It names one case: a declared open that the engine refuses before any scan. Each clause holds at 00159bd8:
  - **A declared name the file lacks:** `engine/src/dataset.rs:2075-2081`. A `Mapped` miss returns `IdentityUnusable`, with detail "the file has no such column".
  - **A name nothing can address:** `dataset.rs:2097-2102` (`not_addressable_for_field`).
  - **A non-integer column:** `dataset.rs:2105` calls `identity::admit_column_type` (`engine/src/identity.rs:372-391`). It admits only the eight integer widths of `is_admitted_integer_type` (357-363).
  - **"each before any scan":** all three return before the scan closure at `dataset.rs:2142-2152`.
  - **Text-id's new set-aside arm at `dataset.rs:2024-2045`.** It runs only when `set_aside_file_id` is set. The shell never sends `identity` together with the choice: `declarationOptions` (199-202) and `refusedDeclarationOptions` (206-209) strip `setAsideFileId`, and a reopen's options carry no `identity`. So no new in-flight case reaches the declared-identity line.
  - **`skip_uniqueness_check` is never set by the shell.** The shell's `IdentityDeclaration` is `{ column: string }` (types.ts:39-41), and nothing under `frontends/shell/src` names it.
  - **Delay and visibility.** `OPEN_LIVENESS_DELAY_MS` is still 200 (138). The line shows only while an open is in flight, by `openLivenessTextShouldShow` (263-265).
  - The route's narrow read of 50a6b0f5 notes a sample-read caveat about `sanity_check`. It is unchanged here: the sanity check still sits before the identity scan (`dataset.rs:571`).
- **The D1/D2 doc (425-427).** D1 and D2's constants (428-429) are untouched on both sides, so "D1 is shown as the words commit set it" stays as the route left it.
  - D2's code reading holds at the merged head. The offer's submit is `admitPath(declareOffer.path, declarationOptions(…))` (654), and `admitPath` is `runAdmitPath` with the same path (474-482).
  - The one behaviour text-id adds there: `declarationOptions` now drops the row-position choice. That does not touch the three clauses.
- **types.ts:150.** `protocol/skp/SKP-V0.md` at 00159bd8 has §8 "Change log" (heading at 584) and its "### skp/0.15" entry (1188). That entry names both exclusions: a name that holds a comma and a name nothing can address. The new cite resolves.
- **Row AG4** only aligns its wording with AG3's (**Open GeoParquet…**). It changes no step.
- **Text-id's own comments in these files.** No code beside them changed in the merge: the merge changed comment lines only, and text-id's lines arrive unchanged (§2). So each of them reads at 00159bd8 exactly as it read at b7a3dae6, where the read parts judged them.
  - No text-id line refers to the route's old texts.
  - The old D-1 text "each is shown as the words commit set it" still stands in `IdentityDeclarationForm.tsx:57` and `RowPositionChoice.tsx:7`. Neither is in this merge, and in each the "each" refers to that file's own two strings.

**E-1 and M-25 at b7a3dae6 stand for 00159bd8.** The reasons:
- 00159bd8 differs from b7a3dae6 only by the 11 non-executable lines above.
- No Rust, fixture, generator, suite or e2e file differs, so the app the series drove and the fixture `text-id-no-integer-refused.parquet` are the same.
- The shell's served or built JavaScript differs only in comments. The vite config (`frontends/shell/vite.config.ts:91-92`) minifies outside TAURI_DEBUG, and the dev server executes no comment.
- M-25's one mutated line, `{rowOffer !== null && (`, occurs exactly once at both commits: line 724 at b7a3dae6, line 729 at 00159bd8. The mutation would therefore hit the same code.
- Text-id's branch CI is green at 00159bd8 (§5).

## 4. Text-id's own diff (nr-08, nr-09)
Every `+` and `-` line of text-id's own diff stands at the merge.
- **What I compared.** For all 170 files, the sha256 of the `+`/`-` lines of `git diff 7fa66a68 b7a3dae6 -- <f>` equals that of `git diff 50a6b0f5 00159bd8 -- <f>`: 0 files differ.
- **The whole diff:** the names (`--name-status`), the numstat and the full `+`/`-` stream (24157 lines) are each byte-identical (`cmp`).
- **The means, in full:**
  - `git diff`, `git show`, `git rev-list`, `git log`, `git merge-base`, `git grep` and `git ls-tree`, none of which writes anything.
  - `git merge-tree --write-tree b7a3dae6 50a6b0f5`, which **writes tree and blob objects into the object store** and writes no ref, index or working file. It printed tree f1f17f26f7ee17615b859a5b024d7b7669f00929 with exit code 0. That equals `00159bd8^{tree}`, so the commit is exactly the automatic merge.

## 5. CI at the head (nr-15, nr-16)
`gh run list --branch cut/text-id-opens-for-the-session-by-row-position` shows two push runs at 00159bd8, both completed:
- 46558816309, Product CI — shell: success (2026-12-01T02:08:44Z to 02:13:32Z).
- 46558815998, Ported notices: success.

None is in progress. No Rust, fmt or governance workflow ran at 00159bd8. That fits a push whose diff from the last pushed head (b7a3dae6) touches only shell files. At b7a3dae6 itself, Product CI — shell and Ported notices were green. The other workflows were last green at 2df8b4ae.

## 6. The posture (ADV-2026-11-29-06 item 2), for what the merge changed
- **(a) docs/09, read whole at 00159bd8 (63 lines): changes nothing.** The 11 lines are two JSDoc paragraphs, one JSDoc cite and one walkthrough row. None of them touches anything docs/09 covers: network grants, capability grants, attribution or logging, the threats it lists (data-borne prompt injection, plugin escape, credential redaction, irreversible actions), the loopback data plane's token and Origin, `csp`, the predicate parser's static linking, or telemetry.
- **(b) ADR-019 and ADR-020: changes nothing.** 0 files under `protocol`, `engine`, `kernel` or `frontends/shell/src-tauri`, and no data-plane code or comment changes.
- **(c) What the page may call: changes nothing.** No file under `capabilities/`, and no Tauri command or `invoke` call is added or changed. The only `.ts`/`.tsx` lines changed are comments.

## 7. Findings
None.

**Notes, not findings:**
- **The form does not record this merge yet.** On main at 5f588a26, the text-id form's last amendment is Amendment 21 (the series). No amendment names 00159bd8 as the head the run parts read, as Amendment 12 did for fc6d4b00. The brief says the merge's worker report is not filed yet, so I count this as pending filing, not a gap.
- **The mutation script's guard.** ts-17-mutate.mjs, per the series report, recorded the AdmissionPanel.tsx blob sha256 at b7a3dae6 (930c0d48…). At 00159bd8 the blob is a561150d4b4cb61fb01bc1c24ccd5ac6842b9e64e4ef64cf4691147dc175899d. That matters only if M-25 is ever re-run at this head. Its anchor line is unchanged and occurs once.
- **The bullet after the route's paragraph** ("anything else in flight … nothing more specific and honest to say") predates both sides. Text-id's set-aside open, which re-scans the refused integer `id` (`dataset.rs:78-82`), falls under that bullet's plain line. A native-id first open already did the same before text-id, so the merge introduces nothing here. It is left for the run parts to weigh if they wish.
- **The commit's sign-off trailer.** The commit message of 00159bd8 has a sign-off trailer with an email address that the worker's prepared message (ri-04-msg.txt) does not have. The same trailer is on b7a3dae6, fc6d4b00 and 50a6b0f5, so it comes from the committing git's configuration, not from this merge. I do not reproduce the address.

**Files:**
- D:/wt-data/textid/routein-nr-1201/nr-01-topology.txt to nr-17-own-comments.txt (my logs)
- D:/wt/textid/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/textid/frontends/shell/src/skp/types.ts
- D:/wt/textid/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/textid/engine/src/dataset.rs
- D:/wt/textid/engine/src/identity.rs
