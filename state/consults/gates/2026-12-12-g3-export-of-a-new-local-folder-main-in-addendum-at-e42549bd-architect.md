# G3 (cut/g3-export-of-a-new-local-folder): the architect's addendum at e42549bd after the main-in, BLOCK

*Filed by the custodian. The report of the architect (Opus), G3's addendum after the main-in and the cites commit, under ADV-2026-12-11-30 item 4 and ADV-2026-12-11-31 item 3; by the facts script its first call was at 2026-12-12T00:30:27.864Z and its last at 2026-12-12T00:39:14.508Z, on claude-opus-5-5 alone, its calls Read 64, Grep 50, SubagentHandback 1. Received before 2026-12-12T00:40:12Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20149 bytes, sha256 8744682cb84cda2042694ed0e2306c0248df05596b91d414ddd3604eb12a838c). Nothing is changed. Its F1 went to the advisor as a ruling question, with the reviewer's findings on the same case.*

---

G3 MAIN-IN ADDENDUM AT e42549bd056d4179c0435b47256a460435ec203f, ARCHITECT: BLOCK; arms and try_insert as ruled and no more: yes; ADR-037 and the reload form true at a page end: no; posture in those points and effects alone: yes; docs/09, ADR-019, ADR-020, ADR-037, page calls: changes nothing, changes nothing, changes nothing, changes, changes nothing; findings: 2, of which before the merge: 2; read cut/g3-export-of-a-new-local-folder @ e42549bd056d4179c0435b47256a460435ec203f

**Verdicts under AUTONOMY §22:**
- **Correctness: block, on one finding (F1).** A sentence of ADR-037 §4 states a limit (a lapse after 600 s) that the code at N no longer has. In the case that sentence covered, an export now outlives its page. Under ADV-2026-12-11-31 item 3, this goes to the advisor before anything changes.
- **Evidence: pass,** for what this addendum covers. I ran nothing.
- **Documentation: one must-fix finding (F2).**

**Why §31's leave does not apply.** The fix for F1 is an appended note to an accepted ADR. That is red-line text, so §31's leave to apply words without a re-gate does not cover it, and neither does its rule that a case ordinary use cannot reach does not block. The advisor rules either the words or a code change. If the words alone are ruled, I check only those words.

## 1. The two arms and try_insert

**Yes: as ruled, and nothing more.**

`merge-cc.patch` holds exactly three `++` lines, which are lines that match neither parent:
- `kernel/tests/publish_identity_tier.rs`, `a_set_aside_open_is_refused_in_the_current_view_scope_and_at_the_boundary_in_both_scopes`: `Ok(())` becomes `Ok(_)`.
- `kernel/tests/text_id_set_aside_not_saved_or_published.rs`, `publish_refuses_a_set_aside_open_as_session_tier`: the same change.
- `frontends/shell/src-tauri/src/page.rs`, `a_page_end_cancels_registered_publishes`: the three-line `assert!(rig` / `.publishes` / `.try_insert("attempt-1".to_string(), token.clone()));`. It has the 8-space and 12-space indents of ADV-2026-12-11-33 item 1, and its tokens are ADV-2026-12-11-31 item 1's.

Every other hunk in the combined diff takes each of its lines from one parent:
- `package.json`;
- `commands.rs`, the imports;
- `lib.rs`, the managed-state comments and `Pages`.

**Lines of M beyond a plain merge that no ruling orders: none.**

**The arms assert what they asserted.**
- Each still panics on any `Ok`. At H, `preflight_pinless` returns a value: `compose_summary` reads `facts.style_hash` from it, so `Ok(())` could not be the arm.
- The second `Ok(_)` in `publish_identity_tier.rs`, at the session-tier test, is H's own and is not in the combined diff (ADV-2026-12-11-33 item 3).

**try_insert is ruled and correct.**
- `RunningPublishes::try_insert` at N returns `true` when the key is absent. The rig's registry is new, so the assert holds and the token is registered as before.
- At N, `page.rs` has no `publishes.insert` left.
- The worker's runs: shell build rc 0, and both format checks clean (`mainin-3-worker-report.md`).

## 2. A page end (ADV-2026-12-11-31 item 3)

**The code at N.**
- `run_end` cancels keys, then calls `RunningPublishes::cancel_all`, then closes the page's names.
- G3's export registers only in `run_exclusive`, by `try_insert`. `run_export` calls it after `binding_publish_export` has awaited the Save picker's answer. Nothing is registered before the picker or while it is open, and no command closes a dialog (the only `dialog()` calls in `commands.rs` open pickers).
- `ExportInputs` holds an `Arc<Dataset>`. `SkpHost::close_dataset` removes only the catalog's entry.

**So, by the code (no run): if a page end lands while the export's Save picker is open, and the picker is then accepted, the export outlives its page.** Its token is registered after `cancel_all` has run. It then runs the taken-name check, the comparison against the digest the old page sent, the pin, the grant, and on an approved answer the write. The new page shows nothing of it: `subscribePublishProgress` filters on the key, and each open mints its own handle (`DatasetHandle::mint`).

**Each sentence quoted below is verbatim. `(…)` marks a path-and-line cite I left out; nothing else is removed.**

**ADR-037**

| § | Sentence (verbatim) | At N |
|---|---|---|
| §3 2 (i) | "Cancel every registered publish by the path the exit uses: `RunningPublishes::cancel_all` (…), which `on_exit_requested` calls (…)." | True (`run_end`; `on_exit_requested` calls `self.cancel_all()`). |
| §3 2 (iv) | "Write one session-log line, with the counts of opens closed, keys cancelled and publishes cancelled." | True (`publishes_cancelled=`). |
| §3 3 | "The end is written against these calls as they are: the kernel's `SkpHost::cancel`, `SkpHost::close_dataset` and `Projects::release_ended`, and the binding's own `RunningPublishes::cancel_all`." | True. |
| §4, running row | "Cancelled by the path the exit uses (§3 (i))." | True for an export past its picker: it is registered before its blocking work. |
| §4, running row | "It leaves what a publish cancelled on that path leaves, as (…) establishes it, and this ADR claims nothing further about its destination." | True (the exit path at N is `lib.rs`'s `ExitRequested` arm). |
| §4, running row | "ADR-018 says what the cancel owes." | True. |
| §4, prepare row | "If its token is registered, it is cancelled by that same path." | True only because nothing matches it: N has no prepare. The pin it covered now runs inside the registered export. |
| §4, prepare row | "A prepare still in its native picker is not reached, because no command can dismiss that dialog (…)." | Not true as written: there is no prepare. What it says holds for the export's own picker. |
| §4, prepare row | "Its pending attempt, which no page holds, lapses at its time limit of 600 s (…)." | **Not true.** There is no pending attempt. The `EXPORT_GRANT_LIFETIME` doc says the grant "replaces the 600 s pending attempt". On the picker's accept, the export runs to a write (F1). |
| §4, prepare row | "This read did not establish whether a prepare writes anything; the form establishes it." | True as history. |
| (d) Lost | "a publish dialog, or a running publish (§4);" | True of what the page held. The native picker was never the page's. |
| (d) Remains | "a save or an export that completed (§4);" | True. At N this also covers F1's late export. |
| Other | "The new page does not tell the user that a publish was cancelled at the reload, unless the piece on the reload keys changes that (What this ADR does not decide)." | True. |
| Other | "The session-log line of §3 (iv) records the cancel." | True. |
| ADR-006 | "A publish it cancels is a class-3 operation, cancelled through that operation's own audited path (§4)." | True. |
| docs/01 | "The end cancels the old page's cancellable work rather than waiting for it." | True, with the same exception for the picker that applies on main. At N, the work after a late accept includes the write (F1). |

**The reload form** (`RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md`)

| § | Sentence (verbatim) | At N |
|---|---|---|
| §0, section 3 | "**`RunningPublishes::cancel_all`** (…), the call the exit path makes (…)." | True. |
| §0, section 3 | "**A publish prepare at a reload** (ADR-037 §4, the prepare row, which leaves this to the form)." | True as a pointer. |
| §0, section 3 | "By this read, a prepare writes nothing to disk: its pin only reads the source (…), and its grant and its pending attempt live in memory and die with the process (…)." | True as the record of a read at its base. **Not true of N** for the case it covered: no prepare and no pending attempt exist, and that case now ends in a write. |
| §0, section 3 | "The build gate's reviewer confirms this against `prepare_with_query` at the base." | True as history (`prepare_with_query` is absent at N). |
| §0, section 3 | "If a write is found, the row's words go to the advisor before ADR-037 lands (ADV-2026-11-26-16 item 5)." | Its condition is now met by the late export. ADR-037 has landed, so the route is ADV-2026-12-11-31 item 3's. |
| §1 | "After a main-window `Started`, the opens the previous page made are closed off the hook's thread, their project locks are freed, and its registered publishes are cancelled." | True (registered ones). |
| §2 4 | "`parts` holds `Arc<SkpHost>`, `Option<Arc<Projects>>`, `Arc<RunningPublishes>` and two closures, `stop_poll` and `log`, that the `Started` arm builds in `lib.rs` from a clone of the `AppHandle`." | True (`EndParts`, `start_page_end`). |
| §2 5 (i) | "(i) under the mutex, the ended page's in-flight keys are read; with the mutex released, `SkpHost::cancel` for each, then `RunningPublishes::cancel_all`." | True. |
| §2 5 (iv) | "`publishes_cancelled` is `RunningPublishes::cancel_all`'s return: the number of tokens registered when it ran, each of which it cancels, a token the page had already cancelled and that is still registered included (…)." | True. |
| U-5 row | "a registered token is cancelled and counted" (mutation "M-U5: `cancel_all` dropped") | True. |
| Architect's reads | "ADR-006 (the end is neither a workspace mutation nor a side effect; a cancelled publish keeps its own audited path);" | True. |
| Seams | "`RunningPublishes::cancel_all(&self) -> usize` (…)" | True. |

## 3. The constitution, H..N

- **docs/09: changes nothing.**
  - The file is not in `main-in-stat.txt`.
  - The host part of H..N adds no command, capability, conf, CSP or dependency.
- **ADR-019: changes nothing.**
  - The file is unchanged.
  - No ticket or data-plane admission line is in the host diff.
- **ADR-020: changes nothing of G3's.**
  - The file differs from H only by main's own "Note 2026-11-26" on the `Started` arm.
  - No origin, CSP or conf line changes, and no line of the `Finished` arm.
- **ADR-037: changes.**
  - The file comes in from main.
  - G3's flow makes the §4 prepare row untrue at N (F1).
  - §3, §5 and its other sentences on publishes hold.
- **The page's calls to the host: change nothing.**
  - H..N has no hunk in the handler list.
  - Main's command hunks add only Tauri-injected `State<Arc<Pages>>`.
  - The page's arguments to `binding_publish_summary` and `binding_publish_export` are unchanged.
  - Main's own changes to `skp/client.ts` and `skp/types.ts` come in as main has them. I did not read their lines.

## 4. The posture sentence

At e42549bd056d4179c0435b47256a460435ec203f the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.

- **The merge brings no new posture of its own.** It adds no command, grant path, write path, capability or dependency.
- **A page end cancelling a running export is a cancel.** That is item 2's first effect: cancelling is all it can do. On main, ADR-037 already cancels publishes the same way.
- **F1's late export stays inside the four conditions of point 1:**
  - it writes only on the operator's own accept, in the picker the app opened;
  - the destination comes from that picker;
  - one export;
  - the digest comparison is intact. The inputs were taken before the picker, and the new page cannot change them.
- **F1 is a lifecycle finding, and a finding that an ADR sentence is now untrue. I hold that it does not touch the posture.** If the advisor holds otherwise, it goes to the human under their item 6.

## 5. What carries forward

**My verdict at H carries to N for G3's own lines.** The combined diff shows no G3 product line changed. `publish.rs` and `state.rs` are not in the host diff, and G3's parts of `commands.rs` take H's side.

**It does not carry as the verdict at N.** F1 comes from G3's flow meeting main's page end, which neither side had alone. At H no page end existed; on main, the picker case lapsed with no write.

**H's F1** (the references the closing amendment owed): I have not re-read it at N. MAIN's commit subject says Amendment 12 was completed, but I did not read the form at N.

## 6. Findings

### F1. An export outlives its page; ADR-037 §4's prepare row is untrue at N

**Place:** `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`, §4, the row "A publish prepare". Against it in the code: `commands.rs` `binding_publish_export`, `publish.rs` `run_export` and `run_exclusive`, and `page.rs` `run_end`.

**Class:** Correctness (a stated limit the code does not support).
- **Blocking:** yes. §31's leave does not cover red-line text.
- **Before the merge:** yes, to the advisor first (ADV-2026-12-11-31 item 3).
- **Words only:** the advisor chooses. Option (a) is words. Option (b) is code: for example, `run_export` refuses when the calling page ended while its picker was open. That would change what the code does, so it would be a class-9 scope addition with both gates.

**How it is reached:** a page end while the owned picker is open.
- A dev full reload (dev-only) reaches it.
- A suite's `page.reload()` (instrumented) reaches it.
- A navigation by a script in the page reaches it. The shipped page has none: my search of `frontends/shell/src` for `location.reload`, `.reload(` and `location.href =` found nothing.
- Ctrl+R, F5 and the context menu do not, if the window takes no input while its picker is open. That is the human's item 4 effect, which G3's form records as a declared gap; no run shows it yet.

Whose wording: ADR-037's words are the architect's, accepted by the advisor, and not the human's. An amendment is red-line, so the words below are a proposal for the advisor.

Old: none. It is appended; the row stays as it was accepted.

New:
```text
## Note 2026-12-12 — the export of a new local folder (G3) replaces the publish prepare

From the merge of G3, §4's row "A publish prepare" describes a flow that no longer exists: there is no prepare command, no pending attempt and no 600 s limit. The export command opens its own native Save picker and registers nothing while it is open, so a page end does not reach it: no command can dismiss that dialog. If the picker is then accepted, the export registers its token after the end has run and goes on as any export goes on: the taken-name check, the comparison with the digest of the summary the old page was shown, the pin, the grant and, on an approved answer, the write. The new page shows nothing of it. Ctrl+R, F5 and the context menu do not end the page while the picker is open if, as G3's form reads it and no run yet shows, the window takes no input then; a dev full reload, a suite's `page.reload()` and a navigation by a script in the page do. A running export is cancelled as §3 (i) has it.
```

Clause check against the code:
- **"no prepare command, no pending attempt and no 600 s limit":**
  - a search of `src-tauri/src` for `binding_publish_prepare`, `PendingAttempts` and `prepare_with_query` finds nothing;
  - `lib.rs`'s managed-state comment says "No pending attempt is kept between the summary and the export";
  - the doc of `EXPORT_GRANT_LIFETIME` (60 s) says "replaces the 600 s pending attempt".
- **"opens its own native Save picker and registers nothing while it is open":** `binding_publish_export` builds `save_file` and awaits `rx`. `try_insert` is reached only through `run_export`, then `run_exclusive`, after that await.
- **"no command can dismiss that dialog":** every `dialog()` call in `commands.rs` opens a picker; none closes one.
- **"registers its token after the end has run":** in `run_exclusive`, `try_insert` comes after the picker's answer, so a `cancel_all` that has already run cannot reach that token.
- **"the taken-name check … the write":** `export_with_progress` runs, in order: `NameTaken`, then `compose_summary` and the digest comparison, then `ensure_pinned_with_progress`, `preflight`, the grant, `AuditLog`, and `boundary::execute` with `ShellPickerApproval`.
- **"The new page shows nothing of it":** `subscribePublishProgress` returns early unless `attempt_id === attemptId`. Each open mints its handle, so the key differs.
- **"if … the window takes no input then":** `.set_parent(&window)`. Whether the window then takes no input is the human's item 4 effect and the form's declared gap.
- **"a dev full reload, a suite's `page.reload()` and a navigation by a script":** each raises `Started`, per ADR-037 §1 and its Context.
- **"A running export is cancelled as §3 (i) has it":** `run_end` calls `cancel_all`.

### F2. The cites commit's count is not in the record yet

**Place:** the further amendment of G3's form ordered by ADV-2026-12-11-30 item 5.

**Class:** Documentation.
- **Blocking:** no.
- **Before the merge:** yes.
- **Words only:** yes.

The worker's report gives "pairs 2 of 2; entries 66", not the count the ruling asks for. Whose wording: not the human's.

Old: none. It is an addition.

New:
```text
Cites commit e42549bd056d4179c0435b47256a460435ec203f: 61 cites — the 60 unresolved at cc93270f592eab151203c6ccf207c097c8f35964 (verify:cites FAIL), carried by 56 entries added to scripts/plan/verify-cites-shortened-target.json (four are repeated by path and cite), and KNOWN-LIMITATIONS item 5's comment, whose ReaderCeilingExceeded Display cite now names lines 453 to 459 of kernel/src/publish/error.rs; verify:cites PASS at e42549bd.
```

Clause check:
- `verify-cites-at-cc93270f.txt` ends with "FAIL — 60 unresolved", followed by 60 lines.
- The JSON hunk adds 56 entries (hunk header "-8,5 +8,61").
- The four repeats are:
  - `PublishDialog.tsx`, lines 249-250, in the consult-gate-findings form (twice);
  - the same span in the 2026-11-14 architect draft (twice);
  - `PublishDialog.tsx`, lines 228-231, in the milestone-5 form (twice);
  - `PublishDialog.tsx`, line 254, in the drift-sweep check (twice).
- At N, lines 453 to 459 of `error.rs` are the `ReaderCeilingExceeded` arm of `Display`.
- `verify-cites-at-e42549bd.txt` reads PASS.

## Files read

**D:/wt-data/g3-nr-mainin-1212/ref:**
- read whole: `SIZES.txt`, `adv-11-30.md`, `adv-11-31.md`, `adv-11-33.md`, `adv-10-23-filed.md`, `both-sides.txt`, `merge-cc.patch` (in two reads), `main-in-stat.txt`, `addendum-3b53a1b5-architect.md`, the four worker reports;
- `main-in-host.patch`: the `commands.rs` and `lib.rs` hunks (lines 1 to 276), with its `page.rs` part read through `merge-cc.patch`;
- `cites.patch`: lines 1 to 21 and a search of its +/- lines;
- `narrow-read-3b53a1b5-reviewer.md`: lines 1 to 30;
- `verify-cites-at-cc93270f.txt`: its summary lines and the FAIL list (lines 377 to 437);
- `verify-cites-at-e42549bd.txt`: its PASS line.

**D:/wt-data/g3-r11g-1211/ref:**
- read whole: `human-2026-12-06.md`, `human-2026-12-11.md`, `adv-10-42-draft.md`, `adv-06-11-draft.md`;
- `form.md`: by search only.

**D:/wt/g3 at N:**
- ADR-037: whole.
- The reload form: lines 80 to 239 and 462 to 489, plus a search for publish words.
- `commands.rs`: lines 395 to 639, plus a search for `dialog()`.
- `publish.rs`: lines 225 to 584 and 580 to 1049, plus a search for `600`.
- `lib.rs`: lines 645 to 674.
- `page.rs`: by search, its whole text read through `merge-cc.patch`.
- `state.rs`: not read, because it is not in the host diff.
- Read under "N's files", beyond the files named:
  - `kernel/src/skp.rs`: `close_dataset`, and a search for `DatasetHandle`;
  - `kernel/src/publish/error.rs`: lines 448 to 461;
  - `frontends/shell/src/publish/client.ts`: lines 155 to 189;
  - searches of `frontends/shell/src`, `kernel/tests`, `KNOWN-LIMITATIONS.md` and ADR-020.

## Paths needed and not given

- **G3's form at N** (its path): this leaves unread whether H's F1 is closed by Amendment 12.
- **The tauri-plugin-dialog and rfd sources at their locked versions:** whether an owned picker disables the window is left to the form's declared gap.
- **CI and the suites and e2e series at N:** these are ADV-2026-12-11-30 item 4's, and I have not seen them.

## Departures

None. The `verify-cites` outputs are inputs that `SIZES.txt` lists.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-main-in-addendum-at-e42549bd-architect.md

No call was refused.
