# The retry form: the listing of held branches per file again, with lib.rs, state.rs and the grandparent form (Amendment 2 item 14); one branch outside the eight

*Filed by the custodian before any code, as the form's Amendment 2 item 14 asks. The listing below was made at main b3889c6b, after `git fetch --prune origin`, by a read-only git script of the custodian's (3164 bytes, sha256 1b96c1a24c7363bb97f6fcefb46e8659f05c119fc93ee01529cdc6fe6948683e), the same method as the first listing (`own-commit-branches-per-file.txt`): for each branch on the remote with commits not on main, its own commits, merges left out, from main to its head, over the scopes named in the listing's second line; `release/v0.2` left out. Its output, 21928 bytes, sha256 3a75b2afff9a967c525f3f4a05ac4794a8254fe6916bef99505ffbca92a630d9, is kept in the piece's data folder on D: and is reproduced whole below. Nothing is changed.*

## What it says for the piece

- **The three files Amendment 2 item 14 adds.** `frontends/shell/src-tauri/src/state.rs`: no held branch. `governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md`: no held branch. `frontends/shell/src-tauri/src/lib.rs`: four, cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/reload-ends-the-old-pages-opens (c166343b).
- **One branch outside the eight:** `cut/reload-ends-the-old-pages-opens` (c166343b), the piece called B, whose node is in-progress. Its own commits on lib.rs, by `git log --no-merges` from main to its head: `5ce0525a` and `c888f37a`. By the form's Amendment 2 item 14 it goes to the advisor before code. It changes neither code file of the piece, so the base as §9's Order has it is not moved by it. `cut/reload-asking-first-or-off-in-the-installed-build` (one of the eight) is built on B's head.
- **`KNOWN-LIMITATIONS.md`** gains one branch beside the first listing: `cut/v0-2-known-limitations-item-76-online-only-first-open` (74dfbda2), merged into `release/v0.2` by PR 401, its node done. Like PR 396's branch, it reaches main only by the one merge after the tag, which this piece does not wait for (ADV-2026-12-11-02 item 3); it does not count.
- **The other files the piece changes** are as the first listing has them: `kernel/src/skp.rs` six branches (two old ones that do not count), `kernel/tests/source_watch_ordering.rs` four, and none for `kernel/tests/injected_watch/mod.rs`, `kernel/README.md`, `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` and the form itself.
- **The Files table, §9's Order and the base** are read with this listing by the advisor (Amendment 2 item 14); the form is not edited by this consult.

## The listing, whole

```text
origin/main b3889c6b unmerged heads 43 (release/v0.2 left out: origin/release/v0.2 (68e6997b))
scopes: kernel, engine/src/watch.rs, engine/src/error.rs, engine/tests, frontends/shell/src/admission, frontends/shell/src/project, KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md, frontends/shell/src-tauri/src/lib.rs, frontends/shell/src-tauri/src/state.rs, governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md, governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md
A file under these scopes that is not listed is changed by no unmerged branch by its own commits.

## The piece's files
kernel/src/skp.rs: 6 | cut/b1-close-nul-names (15078450), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/kernel-ticket-drop-followups-p1-base (7ba142da), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/source_watch_ordering.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
KNOWN-LIMITATIONS.md: 10 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/shell-migration-milestone-5-pr-b (c903e6b3), cut/shell-scale-display (56897cb4), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd), cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
kernel/tests/injected_watch/mod.rs: none
kernel/README.md: none
governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md: none
frontends/shell/src-tauri/src/lib.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/reload-ends-the-old-pages-opens (c166343b)
frontends/shell/src-tauri/src/state.rs: none
governance/forms/kernel/WATCH-GRANDPARENT-SPAWN-SIGNAL-PREREGISTRATION.md: none
governance/forms/kernel/OPEN-TRIED-ONCE-MORE-AFTER-A-NOTIFICATION-BEFORE-ADMISSION-PREREGISTRATION.md: none

## Every file under the scopes changed by an unmerged branch
KNOWN-LIMITATIONS.md: 10 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/shell-migration-milestone-5-pr-b (c903e6b3), cut/shell-scale-display (56897cb4), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd), cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/src/error.rs: 5 | cut/b1-close-nul-names (15078450), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
engine/tests/admission_format_semantics.rs: 2 | cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/admission_property_campaign.rs: 2 | cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/b1_projection_hostile_covering.rs: 1 | cut/b1-close-nul-names (15078450)
engine/tests/b1_projection_hostile_names.rs: 4 | cloud/wave2-A2 (c37b4270), cut/b1-close-nul-names (15078450), cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/covering_case_collision.rs: 2 | cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/identity.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
engine/tests/identity_null_refusal.rs: 1 | cut/identity-scan-refuses-a-null-by-name (73f95dd8)
engine/tests/identity_null_refusal_scan_count.rs: 1 | cut/identity-scan-refuses-a-null-by-name (73f95dd8)
engine/tests/identity_refusal_names_its_source.rs: 3 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
engine/tests/lod_tier_builder.rs: 2 | cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/read_parquet_file_only_scan.rs: 2 | cut/v0-2-known-limitations-item-76-online-only-first-open (74dfbda2), cut/v0-2-open-path-hive-key-and-footer-column-fix (774bdb32)
engine/tests/text_id_set_aside_scan_counts.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
engine/tests/text_id_set_aside_session_tier.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
engine/tests/wave1_a3_crafted_geoparquet.rs: 1 | cloud/wave1-A3 (db9527fe)
engine/tests/wave1_a3_predicate_parser_depth.rs: 1 | cloud/wave1-A3 (db9527fe)
engine/tests/wave2_a1_projection_checks.rs: 1 | cloud/wave2-A1 (12d0d9bd)
frontends/shell/MANUAL-WALKTHROUGH.md: 8 | cut/a-second-save-is-announced (478d2222), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/shell-migration-milestone-5-pr-b (c903e6b3), cut/shell-scale-display (56897cb4), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src-tauri/src/lib.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/reload-asking-first-or-off-in-the-installed-build (bed1709a), cut/reload-ends-the-old-pages-opens (c166343b)
frontends/shell/src/admission/AdmissionPanel.test.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/AdmissionPanel.tsx: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/DescribeSummary.tsx: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/RefusalBlock.test.tsx: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/RowPositionChoice.tsx: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/admitDataset.test.ts: 5 | cut/b1-close-nul-names (15078450), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/admitDataset.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/describeSummaryText.test.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/describeSummaryText.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/admission/formatRefusal.test.ts: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
frontends/shell/src/admission/formatRefusal.ts: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
frontends/shell/src/project/RecoveryOffer.test.tsx: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
frontends/shell/src/project/RecoveryOffer.tsx: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
frontends/shell/src/project/openProject.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/project/reopenNotices.test.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/project/reopenNotices.ts: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/project/saveProject.test.ts: 5 | cut/a-second-save-is-announced (478d2222), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
frontends/shell/src/project/saveProject.ts: 1 | cut/a-second-save-is-announced (478d2222)
kernel/src/lib.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/src/permission/audit/log.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/permission/audit/reader.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/permission/audit/record.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/permission/grant.rs: 2 | cut/g3-export-of-a-new-local-folder (95b5f2b3), probe/port-2-case-policy-red (6c86c2c5)
kernel/src/project/mod.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/src/project/store.rs: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
kernel/src/publish/ceilings.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/publish/error.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/publish/mod.rs: 1 | cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/src/recovery.rs: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
kernel/src/session_history.rs: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
kernel/src/skp.rs: 6 | cut/b1-close-nul-names (15078450), cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/kernel-ticket-drop-followups-p1-base (7ba142da), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/dataset_ref.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/describe_crs_unit.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/manual_walkthrough_fixtures.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/no_generation_in_persisted_artifacts.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/partitioned_refusal_offers_no_declaration.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_lock_crash.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_relink_inside_folder_skp.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_reopen.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_reopen_skp.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_save.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/project_save_skp.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/publish.rs: 2 | cut/b1-close-nul-names (15078450), cut/g3-export-of-a-new-local-folder (95b5f2b3)
kernel/tests/publish_identity_tier.rs: 5 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/record_step_crs.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/record_step_match.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/recovery.rs: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
kernel/tests/recovery_crash.rs: 1 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a)
kernel/tests/session_end_event.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/session_history.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/session_history_crash.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/session_reference.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/single_file_bracket_name_open.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/skp_admission_remediation.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/skp_projection.rs: 1 | cut/b1-close-nul-names (15078450)
kernel/tests/source_watch_ordering.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/source_watch_windows.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/text_id_reopen_recorded_declaration.rs: 3 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/text_id_set_aside_not_saved_or_published.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/typed_terminal_codes.rs: 5 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/g3-export-of-a-new-local-folder (95b5f2b3), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/watcher_first_read_windows.rs: 4 | cut/b2-piece-1c-step-3-recovery-offer (e42bb55a), cut/identity-scan-refuses-a-null-by-name (73f95dd8), cut/text-id-opens-for-the-session-by-row-position (13ef1a77), cut/text-id-reopen-with-a-recorded-declaration (8fc701bd)
kernel/tests/wave1_a4_refusal_codes.rs: 1 | cloud/wave1-A4 (a7835b1b)
kernel/tests/wave2_a1_projection_audit.rs: 1 | cloud/wave2-A1 (12d0d9bd)
kernel/tests/wave2_arm_thread_lifetime.rs: 1 | cloud/wave2-C (5e821564)
kernel/tests/wave3_a_portability_audit.rs: 1 | cloud/wave3-A (8a2ba65f)

## The unmerged heads
cloud/adr-docs-audit 659eeeb3
cloud/e1-rules d1e162f4
cloud/fixtures-linux ce9ebf9e
cloud/gate-analytics d4440313
cloud/kl-audit c8ff597e
cloud/linux-measurements 46fc379d
cloud/suite-linux e4291b23
cloud/v0-2-drafts 7036ca77
cloud/wave1-A1 aa7ead13
cloud/wave1-A2 271f04b8
cloud/wave1-A3 db9527fe
cloud/wave1-A4 a7835b1b
cloud/wave1-A5 20b5619d
cloud/wave2-A1 12d0d9bd
cloud/wave2-A2 c37b4270
cloud/wave2-C 5e821564
cloud/wave3-A 8a2ba65f
cloud/wave3-C 7b302599
cut/a-second-save-is-announced 478d2222
cut/b1-close-nul-names 15078450
cut/b2-piece-1c-step-3-recovery-offer e42bb55a
cut/ci-windows-duckdb-probe 157c2878
cut/e2e-launched-app-webview-data-folder 211ca157
cut/g3-export-of-a-new-local-folder 95b5f2b3
cut/identity-scan-refuses-a-null-by-name 73f95dd8
cut/kernel-ticket-drop-followups-p1-base 7ba142da
cut/publish-approval-ttl-ten-minutes d1a1e771
cut/reload-asking-first-or-off-in-the-installed-build bed1709a
cut/reload-ends-the-old-pages-opens c166343b
cut/shell-migration-milestone-5-pr-b c903e6b3
cut/shell-scale-display 56897cb4
cut/text-id-opens-for-the-session-by-row-position 13ef1a77
cut/text-id-reopen-with-a-recorded-declaration 8fc701bd
cut/v0-2-known-limitations-item-76-online-only-first-open 74dfbda2
cut/v0-2-open-path-hive-key-and-footer-column-fix 774bdb32
cut/workspace-rustfmt 460c5a1b
fix/adr-index-drift-adr029 4dcd4d3f
governance/adr-index-guard 2ea7f478
governance/verify-mutation-header-token 87c11b02
probe/port-2-case-policy-red 6c86c2c5
probe/port-2-macos-no-fail-fast c99c3c55
record/residency-125-note-2 206b756e
wip/governance-f-scripts 810f6f15
```
