# PR 371 at 0553e573: the second narrow read of the merge 2bcd3d1f and the words commit, PASS WITH NOTES

*Filed by the custodian. The report of the second reviewer (Opus), the narrow read of PR 371 at 0553e573 on every point of ADV-2026-12-11-14 item 4, from the repository alone (ADV-2026-12-11-16 item 3); the first read, stopped on a refusal, is filed beside it at `state/consults/gates/2026-12-11-identity-scan-refuses-a-null-by-name-main-in-narrow-read-reviewer.md`; by the facts script its first call was at 2026-12-11T10:18:56.738Z and its last at 2026-12-11T10:27:52.218Z, on claude-opus-5-5 alone, its calls Bash 94, Read 22, SubagentHandback 1; the 47 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T10:28:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20067 bytes, sha256 29a041d7cd74a81efcb09a7a5909c3d723922c8a61e157572cf25978c0b583d1). Nothing is changed.*

---

SECOND NARROW READ AT 0553e573694fb34e153b168285eb4b5a34402a47: PASS WITH NOTES; both sides and one resolution: yes; the fence: yes; the merged code does something neither piece does alone: no; Amendment 37 item 8 true: yes; identity_source everywhere: yes; mutations to observe again: none; verdicts carry forward: the Correctness verdicts of the architect's build gate (f6614e15), the reviewer's build gate (6e5a0b83) and the D3 narrow read (73f95dd8), and the mutation evidence M-1 to M-9; the suites' evidence reopens and the run at H re-establishes it; the worker's run stands for W2: yes; posture: a changes nothing, b changes nothing, c changes nothing; the words commit: yes; findings: 1, of which before the merge: 1 — cut/identity-scan-refuses-a-null-by-name @ 0553e573694fb34e153b168285eb4b5a34402a47

Pre-checks: HEAD is W2. `ls-remote origin refs/heads/cut/identity-scan-refuses-a-null-by-name` prints W2. The porcelain is empty. H's parents are P (73f95dd8) and M (1b335dee), and their merge base is BASE (f7770e1a). M is an ancestor of R (4b194200). Nothing was built, run or mutated.

## 1. Both sides and one resolution: yes

My scripts were n-01.mjs (output n-01.out), n-15 (`git merge-file -p` on blob copies in my data folder, output to stdout) and n-16.mjs. I did not use `git merge-tree`.
- **Every path.** I compared mode and blob across the four trees.
  - 1299 paths differ from BASE to H.
  - 5 paths only P changed, and H's blob equals P's for each.
  - 1293 paths only M changed, and H's blob equals M's for each.
  - Both sides changed one path: `engine/src/dataset.rs`.
  - No path disagrees with its side. H holds no path that neither P nor M holds.
- **`engine/src/dataset.rs`, two checks.**
  - `git merge-file -p P BASE M` gives one conflict block, and only one. It is the scan statement in `admit_identity`: P's `SELECT …, count("{c}") \` / `FROM read_parquet('{p}')` against M's `SELECT …max("{c}") \` / `FROM {src}`. Replacing that block with ADV-2026-12-11-14 item 2's fence gives H's file byte for byte (130402 bytes each).
  - Hunks at -U0: H against P has 11 hunks, and each is one of M's own 11 hunks against BASE. H against M has 9 hunks, and each is one of P's own 9 hunks against BASE. None is unmatched.
  - Why the files conflicted: P's hunk on the `SELECT` line and M's hunk on the `FROM` line are adjacent. The resolution keeps P's `SELECT` line and M's `FROM {src}` line with its `src = read_parquet_file_only(…)` binding. It is a pairing of two own lines, and it holds no new line.
- **Conflict markers.** Marker-like lines occur at H in one file only, `state/consults/2026-12-07-colour-by-refill-keeps-the-view-main-in-at-df7b24a6-worker-report.md`. Only M changed that file, and the lines are present at M. None comes from this merge.

## 2. The resolved lines equal the fence: yes

My script was n-02.mjs. The fenced block of ADV-2026-12-11-14 item 2 is 118 bytes, LF only. It occurs exactly once at H and once at W2, at line 2149 of `engine/src/dataset.rs`. It starts a line and lies inside `admit_identity`.

## 3. Does the merged code do anything neither piece does alone? No

**What `{src}` stands for.** It is `read_parquet_file_only("'<duckdb_literal_path, single quotes doubled>'")`, that is `read_parquet('<path>', hive_partitioning = 0)`. This is M's spelling, the same one `probe_schema` and `covering_sample` use. `{c}` is the identifier with its double quotes doubled, the same binding at P, M and H. The scan's five aggregates (P's) all read that one source (M's).

**Callers that reach it.** `admit_identity` is called from `Dataset::open_inner` and nowhere else in product code. The other call is in `engine/src/dataset.rs`'s test module, and the set-aside arm (c) calls it recursively.
- `open_inner` is reached from `Dataset::open`, `open_with_asserted_crs`, `open_with_declared_identity`, `open_with_connections`, `open_cancellable` and `open_cancellable_setting_aside_file_id`.
- In the kernel: `Catalog::open_cancellable` and `Catalog::open_cancellable_setting_aside_file_id` (`kernel/src/lib.rs`), reached from `SkpHost::open_under` (`kernel/src/skp.rs`). `open_under` is reached from `open_dataset` and from a project reopen (`kernel/src/project/mod.rs`), and each passes the request's `set_aside_file_id`.
- `Dataset::open` is also called from `kernel/src/bin/publish-bundle.rs`. It has no choice, so it meets the null refusal as a plain open does.

**A single file whose own `id` holds a null, opened with the choice of row position, at W2 (= H in code):**
1. The shell's `rowPositionOptions` sets `setAsideFileId: true`. `admitDataset` sends `set_aside_file_id: true`, and `open_under` takes `catalog.open_cancellable_setting_aside_file_id`, then `open_inner(…, true, …)`.
2. The prelude runs as on M: the partition check, the file check, `probe_schema` (file-only, M), the name alignment (`m != n`, M), geo, CRS, covering and `sanity_check`.
3. `admit_identity(None, true)`:
   - Arm (a) passes, because nothing is declared.
   - Arm (b) passes, because the file has an `id`.
   - Arm (c) calls `admit_identity(None, false)`. That call:
     - takes source `IdSource::File`, column `id`;
     - runs the not-addressable and type checks, which pass for an integer;
     - runs one guarded scan, adding one to the counter. It returns rows=100, distinct=99, min/max over the non-null values, and present=99;
     - passes the negative check;
     - finds `nulls = 1`, and the null arm returns `IdentityUnusable { column: "id", detail: W-1, candidates, identity_source: "file:id" }`.
4. `set_aside_outcome` arm (d) maps any `IdentityUnusable` to `Ok(new_session_ordinal_set_aside(candidates without id))`.
5. The descriptor is read, the lease is released and the dataset is admitted on the session tier. `describe.identity.source` is `session-ordinal:file_row_number` and `set_aside_column` is `id`. This is K2's assertion, in `kernel/tests/skp_admission_remediation.rs`, written at P on text-id's arms already in BASE.

**Why no.**
- **At M alone,** the same open reaches arm (d) through the repeat arm. With any null, `count(DISTINCT c)` ≤ `count(c)` < `count(*)`, so `distinct != rows` always held. The variant, the candidates and the end state are identical. P's null arm fires only on inputs M's repeat arm already refused, and with the same variant.
- **At P alone,** the order (negative, null, repeat, then arm (d)) is the same. The only joint effect is that P's count reads the file's own columns, which is M's change. For a path with no `<name>=<value>` folder this is the same read. For one with such a folder, M's fix is what applies, to all five aggregates alike.
- No branch is added and no order changes.
- On the plain open (no choice), the refusal is P's W-1 or W-2, carried with `file:id`. The shell's `rowPositionOffer` conditions (code, column `id`, `identity_source` `file:id`, no identity, no choice) all hold, so the offer appears as it did at M through the repeat refusal.

**Amendment 37 item 8, clause by clause (paraphrased):**
- Read at P = 73f95dd8: true. P is H's first parent.
- "the scan counts the values that are not null": true at W2. `count("{c}")` is the fifth column, read at index 4 as `present`.
- "a null is refused before the check for repeats": true. The null arm comes after the negative check and before `distinct != rows`.
- "One null among 100 otherwise unique integers … null in 1 of 100 rows": true on the plain open. distinct (99) == present (99), so the detail is W-1 alone. On the chosen open, the same detail is built inside arm (c) and is consumed by arm (d). No refusal is shown and the file opens. Item 8 claims nothing of that open, and the code contradicts nothing it says.
- T1 asserts the detail, the column and the absence of the shared-identity words: true at W2. It also asserts `file:id`. The file is P's own, unchanged since then.
- "No part of the case is left over": true of the engine message. The shell comment that the confirming read named is fixed by W2 (item 8).

## 4. `identity_source` on every refusal: yes

There are six product constructions at H. Five are in `admit_identity` (no-such-column, not-addressable, negative, null and repeat). The sixth is `identity::admit_column_type`. Each sets `identity_source: source.as_envelope_value()`. The field is a non-optional `String` on the variant, so no site can omit it. No site passes a constant.

The kernel builds no instance. `error_of` (`kernel/src/skp.rs`) passes the field through. A search of kernel/src, protocol and src-tauri for `identity_unusable` finds no other builder.

## 5. The mutations: none to observe again

This comes from the words beside each test at W2 and from the form's §4 rows, with the reviewer build gate's mutation lines for detail. M-1 (null check removed), M-2 (always W-1), M-3 (only Int64/UInt64), M-4 (`is_nullable`), M-5 (`rows - distinct`), M-6 (null check before the negative check), M-8 (`Query`) and M-9 (`identity_source` valued as a file's own) all edit the null arm or the negative arm. None edits the statement.

M-7 is, per the reviewer build gate, a second `execute_guarded` call with its own `fetch_add` in the null arm, re-running the scan. T7 asserts only the counter delta, which is 2 whatever the call reads. I read the record as ADV-2026-12-11-16 item 2 reads it.

Every fixture path is under `../target/fixtures/identity-null` or `../target/fixtures/admission-remediation` from the crate manifest, and no segment holds `=`. So `hive_partitioning = 0` changes nothing these tests read. No mutation's proof rests on the statement's source.

## 6. The rule of 2026-10-05 (`governance/AUTONOMY.md` §22, carry-forward sentence)

**The diff since the gates.** From the gated heads to W2, the changes are 6e5a0b83 (doc words), 73f95dd8 (a comment), the merge (main's 1293 paths, among them engine source: `dataset.rs`'s file-only reads and the `m != n` alignment; `cancel.rs` tests only; `identity.rs` and protocol doc comments; and kernel source outside `skp.rs`, `lib.rs` and `project`) and W2 (a JSX comment).

**The applicability check.** The piece's claims are:
- a null is refused by name with W-1 or W-2;
- this happens in one guarded scan, after the negative check and before the repeat check;
- no-null outcomes are unchanged;
- `identity_source` is set;
- the wire mapping is unchanged;
- arm (d) admits the null refusal.

The code of every one of these is byte-identical to P's (item 1: every H-vs-M hunk is P's own). `error_of` and `open_under` are unchanged from BASE to M. The one changed line on the path is the scan's source, which is the same read for every fixture (item 5).

**What carries forward:**
- the Correctness verdicts (and the architect's Architecture verdict) of the architect's build gate at f6614e15, PASS WITH NOTES;
- the Correctness verdict of the reviewer's build gate at 6e5a0b83, PASS WITH NOTES;
- the D3 narrow read at 73f95dd8, PASS. Its comment line is unchanged at W2;
- the mutation evidence: M-1 to M-9, observed at 69e36325 and again at 6e5a0b83.

**What does not carry forward:** the suites' green and CI at 6e5a0b83 and 73f95dd8. The source, the tests and the kernel the piece's tests meet changed under the merge, so that evidence reopens. It is re-established by the merge worker's run at H (`cargo test --locked -p spatial-engine -p spatial-kernel`, exit 0, 0 failed, as its report records; I did not see its log) and by CI at W2, which I did not read.

**The worker's run at H stands for W2: yes.** `git diff --name-only H W2` lists one .tsx file, and the change is inside a JSX comment `{/* … */}`. No Rust file, Cargo manifest or Rust test reads that file, which I checked by searching .rs, .toml, .mjs, .yml and .json files for its name.

## 7. Posture, for `git diff M W2` and for the resolved lines

- **(a) docs/09 (read whole at W2): changes nothing**, both. The diff touches no network access, grant, listening socket, predicate admission, credential or AI path. The new detail carries counts only. The one identifier in SQL keeps its schema-membership bound and its escape.
- **(b) Data-plane admission (ADR-019, ADR-020): changes nothing**, both. The diff touches no file of kernel/src, protocol or the data plane.
- **(c) What the page may call: changes nothing**, both. Neither `commands.rs` nor any file under `frontends/shell/src-tauri/capabilities/` is in the diff. The .tsx change is a comment that is not rendered.

## 8. The words commit: yes

My script was n-10.mjs.
- `git diff --name-only H W2` prints only `frontends/shell/src/admission/IdentityDeclarationForm.tsx`.
- ADV-2026-12-11-16 item 4's fences, each taken from its first column with no line break:
  - Old: 41 bytes, sha256 152ffa97…d11db372, once at H on line 50.
  - New: 101 bytes, sha256 40244c5c…dd70151b.
  - Both hashes match Amendment 10 item 4.
- H's file with the pair applied equals W2's byte for byte.

**The new comment against `admit_identity` at W2, clause by clause:**
- "only after the scan": true, because `present` comes from the scan.
- "by the null check": true for a column with a null and no negative value. That covers the all-null column too, since min is NULL and the negative check is skipped.
- "or by the negative check when it also holds a negative value": true, because the negative check returns first.
- Context: no product route sends `skip_uniqueness_check`, since the wire has no field for it (`kernel/src/skp.rs` doc). So no declared column skips the scan.

**Scope.** The file is in Scope by Amendment 10 alone. Amendment 10 is on main at R, and W2's copy of the form predates it (H took M's form). It will merge without conflict, because only main changed the form.

## 9. The size

- `git diff --shortstat M W2`: 7 files changed, 526 insertions(+), 21 deletions(-).
- `git diff --numstat M W2`:
  - `engine/src/dataset.rs`: 39 / 13
  - `engine/src/error.rs`: 7 / 6
  - `engine/src/fixture.rs`: 164 / 0
  - `engine/tests/identity_null_refusal.rs`: 201 / 0
  - `engine/tests/identity_null_refusal_scan_count.rs`: 49 / 0
  - `frontends/shell/src/admission/IdentityDeclarationForm.tsx`: 1 / 1
  - `kernel/tests/skp_admission_remediation.rs`: 65 / 1
- `git diff --shortstat P W2`: 1295 files changed, 160194 insertions(+), 1203 deletions(-).
- M to H alone: 6 files, 525 / 20, which matches Amendment 10 item 2.

## Findings

**1. Documentation (record), `governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md` §7 and Amendment 10 item 2. Must be fixed before the merge. Words only.**
- **What goes wrong.** §7's counting command takes `<base>` as "the recorded base", which is f7770e1a. Read literally at W2, `git diff --numstat f7770e1a...W2` with §7's exclusions gives 131 files and 26620 lines, because main's drift is now reachable from W2. That reads as a class-8 overrun of 650 lines and 7 files.
- Amendment 10 item 2 counts against 1b335dee, which gives 7 files and 547 lines, but it does not say that this replaces the command's `<base>`.
- Separately, W2 meets the 7-file ceiling exactly. §2.7's `engine/README.md` pointers ("Lead-data writes them at the merge"), if committed on this branch, would be an eighth file.
- **Fix:** one appended item in the closing amendment (append-only, so it is not a pair). Proposed words, mine and not the human's: "§7's count after main came in: `<base>` in §7's counting command is read as 1b335deeb71f55e5c57131a1624f26378223c86d, the merge 2bcd3d1f's second parent; at 0553e573 it gives 7 files, 547 lines (526 insertions, 21 deletions), under 650 and 7. §2.7's `engine/README.md` pointers are written on main after the merge, not on this branch."
- **Clause check:** the 7 files, 547, 526 and 21 come from my run of the command with M as base. The second parent is from `rev-parse`. The last sentence is a choice for the custodian. If the pointers land on the branch instead, that is an eighth file and is recorded as class 8.

No Correctness, Evidence or Architecture finding.

## Where my answers differ

**From the first read** (its items 1 to 5): none in substance. Its finding 1 is now fixed with the advisor's New, which corrects the first read's "before the repeat check" for the negative-first order. It did not reach items 6 to 8.

**From the worker's report** (opened after n-18 recorded my answers):
- The report calls its hunks at 2150 and 2152 "the resolved lines". By hunk, they are M's own two hunks (the `FROM` line and the `src` binding). The resolution adds no line. This is a matter of description only.
- Its run (a) says "held from 08:15Z". By the filing's facts line, the worker's first call was at 08:20:05Z, so that start time cannot be right. The worker says it did not capture it. The exit codes are what stand. A filed report is not edited, so this is not a finding.

## End state, files read, departures

**End state:** HEAD 0553e573694fb34e153b168285eb4b5a34402a47, and the porcelain is empty.

**Read, from R by `git show`:**
- whole: ADV-2026-12-11-14; ADV-2026-12-11-16; the first read's hand-back; the merge worker's report;
- the piece's form: §2 to §7 whole, Amendments 2 to 10 whole, and the heading list;
- the text-id form: Amendment 37 whole;
- AUTONOMY: §22, by grep for the 2026-10-05 and carry-forward sentences, which I then read;
- the four gate reports of the piece: headers, and their mutation lines by grep;
- the PR 369 narrow read: header and item 1 by grep;
- ADV-2026-12-10-26: item 7 by grep;
- the text-id confirming read: Check 6, by grep.

**Read at W2/H/P/M/BASE in the checkout, through git:**
- `engine/src/dataset.rs`: `open_cancellable` to `open_inner`'s start, `open_inner`'s identity call, `read_parquet_file_only` to `run_identity_scan` whole, and the test call site; the diffs BASE..P and BASE..M;
- `engine/src/identity.rs`: `admit_column_type`, and the BASE..M diff;
- `engine/src/error.rs`: the BASE..W2 diff;
- `engine/src/fixture.rs`: the BASE..W2 diff;
- `engine/src/cancel.rs`: BASE..M hunks (all inside `mod tests`);
- `kernel/src/lib.rs`: the two `open_cancellable*` functions;
- `kernel/src/skp.rs`: the set-aside branch of `open_under`, and `error_of`'s `IdentityUnusable` arm;
- `kernel/src/project/mod.rs`: the reopen's `open_under` call;
- `AdmissionPanel.tsx`: `declarationOptions` to `carriedChoiceLine`;
- the three test files of the piece, whole or by diff, and the kernel test's `dir`, `fixture` and request builders;
- `IdentityDeclarationForm.tsx`: the diff H..W2;
- docs/09: whole;
- `KNOWN-LIMITATIONS.md`: item 85's lines, by a grep hit;
- protocol `commands.rs`: the BASE..M diff.

**Not read:**
- the text of ADR-019 and ADR-020 (names only; the diff touches none of their code);
- the capabilities file (listed by `ls-tree` only);
- CI at W2;
- the worker's logs;
- the gate log;
- the form's §0, §1 and §8 to §11.

**Departures:**
- One early command began with `cd /d` (Git Bash's D: root). It listed nothing, and every later path was absolute.
- Scripts n-01, n-02, n-10 and n-16 were written and run in the same Bash command.
- The four n-13 copies share one number with distinct names. Nothing was overwritten.
- TMP and TEMP were not set, and no script wrote a temp file.
- I used `git merge-file -p` on copies in my data folder, writing to stdout. This is not in the brief's list, but it is read-only.
- The first line ends with the branch @ commit, as the reviewer definition's round-25 rule asks. This is beyond the brief's fixed form.

Files written, all in D:/wt-data/null-rv2-1211/rv: n-01.mjs, n-01.out, n-02.mjs, n-02.out, n-03-dataset-W2.rs, n-04-textid-form-R.md, n-05-inr.rs, n-06-inrsc.rs, n-07-form-R.md, n-08-form-W2.md, n-09-adv16.md, n-10.mjs, n-11-docs09.md, n-12-autonomy-R.md, four n-13-*.md, n-14-pr369-read.md, n-15-blobs/ (p.rs, b.rs, m.rs, h.rs), n-15-merged.rs, n-16.mjs, n-17-adv14.md, n-18-my-answers-before-worker-report.txt, n-19-first-read.md, n-20-worker-report.md.

REPORT PATH: state/consults/gates/2026-12-11-identity-scan-refuses-a-null-by-name-main-in-narrow-read-second-reviewer.md

No call was refused.
